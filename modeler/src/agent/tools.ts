import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import { tool, createSdkMcpServer } from "@anthropic-ai/claude-agent-sdk";
import { AnimationSpec, ModelSpec, PaintOp, RampSpec } from "../bbmodel/spec";
import { checkAnimation, poseModel } from "../anim/animate";
import type { Animation, OutlineNode } from "../bbmodel/model";
import { listStyles, loadReference, readIndex, readProfile, styleDir } from "../analyze/style";
import { validate } from "../analyze/validate";
import { reviewChecks } from "../analyze/checks";
import { applyVariant, buildProject, describeModel, exportProject, listVariants, loadAnimations, loadPaint, loadSpec, loadVariant, projectDir, saveAnimations, savePaint, saveSpec, saveVariant } from "../project";
import { faceRects } from "../bbmodel/build";
import { renderAnimation, renderCompare, renderInHand, renderOnHead, renderOnPlayer, renderTexture, renderViews, STANDARD_VIEWS } from "../render/render";

type Content = { type: "text"; text: string } | { type: "image"; data: string; mimeType: string };
const text = (t: string): { content: Content[] } => ({ content: [{ type: "text", text: t }] });
const img = (buf: Buffer): Content => ({ type: "image", data: buf.toString("base64"), mimeType: "image/png" });
const fail = (e: unknown) => ({ content: [{ type: "text" as const, text: `ERRORE: ${(e as Error).message}` }], isError: true });
const readOpt = (p: string) => (fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "");

export function artistTools() {
  return [
    tool("list_styles", "Elenca gli stili disponibili (cartelle con riferimenti).", {}, async () =>
      text(listStyles().map((s) => `- ${s}: ${readIndex(s).length} riferimenti`).join("\n") || "Nessuno stile."),
    ),

    tool(
      "get_style",
      "Legge la guida dello stile: regole dell'autore (notes.md, priorità massima), lezioni apprese (lessons.md) e profilo statistico (STYLE.md). Va letta PRIMA di progettare.",
      { style: z.string() },
      async ({ style }) => {
        const d = styleDir(style);
        if (!fs.existsSync(d)) return fail(new Error(`Stile '${style}' inesistente`));
        return text(
          [
            "## REGOLE DELL'AUTORE (notes.md) — vincolanti",
            readOpt(path.join(d, "notes.md")) || "(vuoto)",
            "## LEZIONI APPRESE (lessons.md)",
            readOpt(path.join(d, "lessons.md")) || "(vuoto)",
            "## PROFILO AUTOMATICO (STYLE.md)",
            readOpt(path.join(d, "STYLE.md")) || "(non ancora generato: chiedere all'utente di eseguire `npm run artist -- style build <stile>`)",
          ].join("\n\n"),
        );
      },
    ),

    tool(
      "list_references",
      "Elenca i modelli di riferimento di uno stile con categoria e metriche chiave. Filtra per categoria o testo.",
      { style: z.string(), category: z.string().optional(), query: z.string().optional() },
      async ({ style, category, query }) => {
        const rows = readIndex(style)
          .filter((e) => !e.error)
          .filter((e) => !category || e.category === category)
          .filter((e) => !query || e.id.toLowerCase().includes(query.toLowerCase()));
        if (!rows.length) return text("Nessun riferimento trovato.");
        return text(
          rows
            .map((e) =>
              e.metrics
                ? `${e.id} [${e.category}] ${e.metrics.format}, ${e.metrics.cubes} cubi, size ${e.metrics.size.join("x")}, tex ${e.metrics.textures.map((t) => `${t.width}x${t.height}`).join("+")}, ${e.metrics.colors.uniqueColors} colori`
                : `${e.id} [${e.category}] immagine ${e.image?.width}x${e.image?.height}`,
            )
            .join("\n"),
        );
      },
    ),

    tool(
      "view_reference",
      "Guarda un riferimento: render 3D, texture e metriche; con structure=true anche la struttura (bone, cubi, misure) per capire COME è costruito. Studia 2-4 riferimenti simili prima di modellare.",
      { style: z.string(), id: z.string(), structure: z.boolean().default(true) },
      async ({ style, id, structure }) => {
        try {
          const { entry, model } = loadReference(style, id);
          const d = styleDir(style);
          const content: Content[] = [];
          if (entry.kind === "image") content.push(img(fs.readFileSync(path.join(d, entry.file))));
          for (const p of [entry.preview, entry.texturePreview]) if (p && fs.existsSync(path.join(d, p))) content.push(img(fs.readFileSync(path.join(d, p))));
          if (model && !entry.preview) content.push(img(await renderViews(model, { views: [STANDARD_VIEWS[4], STANDARD_VIEWS[5]], cols: 2, cell: 384 })));
          const m = entry.metrics;
          let t = `Riferimento ${entry.id} (${entry.category})\n`;
          if (m)
            t += `Densità ${m.texelDensity.median}px/u (consistenza ${Math.round(m.texelDensity.consistency * 100)}%), colori unici ${m.colors.uniqueColors}, saturazione ${m.colors.meanSaturation}, contrasto ${m.colors.contrast}, rumore ${m.colors.noise}, hue shift ${m.colors.hueShift}°, bordi scuriti ${m.colors.edgeDarkening}\nPalette: ${m.colors.palette.slice(0, 12).map((p) => p.hex).join(" ")}\n`;
          if (model && structure !== false) t += "\n" + describeModel(model);
          content.push({ type: "text", text: t });
          return { content };
        } catch (e) {
          return fail(e);
        }
      },
    ),

    tool(
      "set_model",
      "Crea o sostituisce la geometria del progetto. Le UV vengono generate automaticamente (isole a croce, densità uniforme) e la texture viene ridipinta col programma di pittura esistente. Restituisce il layout UV: per ogni cubo/faccia il rettangolo [x,y,w,h] in pixel.",
      { project: z.string(), spec: ModelSpec },
      async ({ project, spec }) => {
        try {
          const parsed = ModelSpec.parse(spec);
          saveSpec(project, parsed);
          const st = buildProject(project);
          const lay = Object.entries(st.layout)
            .map(([c, fs]) => `${c}: ${Object.entries(fs).map(([d, r]) => `${d}[${r!.x},${r!.y},${r!.w}x${r!.h}]${r!.mirrored ? "↔" : ""}`).join(" ")}`)
            .join("\n");
          return text(`OK. Texture ${st.texture.width}x${st.texture.height}.\n${[...st.warnings, ...st.paint.warnings].map((w) => "⚠ " + w).join("\n")}\nLayout UV (coordinate locali delle op di pittura partono da 0,0 in alto a sinistra di ogni faccia):\n${lay}`);
        } catch (e) {
          return fail(e);
        }
      },
    ),

    tool(
      "paint",
      "Dipinge la texture con operazioni pixel-art deterministiche. mode='replace' sostituisce tutto il programma di pittura, 'append' aggiunge op in coda. Definisci palette e rampe (con hue shift) e riferisciti ai colori per nome (es. 'wood0' = più scuro). Ordine consigliato: fill base → shade/gradient → noise leggero → dettagli (pattern/pixels/line) → highlight/bordi.",
      {
        project: z.string(),
        mode: z.enum(["replace", "append"]).default("replace"),
        palette: z.record(z.string(), z.string()).optional(),
        ramps: z.record(z.string(), RampSpec).optional(),
        ops: z.array(PaintOp),
      },
      async ({ project, mode, palette, ramps, ops }) => {
        try {
          if (!loadSpec(project)) throw new Error("Prima crea il modello con set_model");
          const prev = loadPaint(project);
          const next =
            mode === "append"
              ? { palette: { ...prev.palette, ...palette }, ramps: { ...prev.ramps, ...ramps }, ops: [...prev.ops, ...ops] }
              : { palette: palette ?? {}, ramps: ramps ?? {}, ops };
          savePaint(project, next as never);
          const st = buildProject(project);
          return text(
            `OK: ${next.ops.length} operazioni totali, ${st.paint.painted} pixel scritti.\nPalette risolta: ${Object.entries(st.palette).map(([k, v]) => `${k}=${v}`).join(" ")}\n${st.paint.warnings.map((w) => "⚠ " + w).join("\n")}`,
          );
        } catch (e) {
          return fail(e);
        }
      },
    ),

    tool(
      "render",
      "Renderizza il progetto: 8 viste (fronte=nord, lati, retro, 3/4, alto) con shading Minecraft, la texture con le isole UV e, per gli item java_block, una vista approssimata IN MANO a un giocatore 1:1 (alto 2 blocchi) con la scala/traslazione di display.thirdperson_righthand: usala per giudicare proporzioni e se la mano cade sull'impugnatura. GUARDA le immagini con occhio critico dopo ogni modifica importante. Con `focus` (scatola in unità modello) ingrandisce una zona precisa (pugno, punta, gomito dell'ala, viso); con `pose` mostra un fotogramma di un'animazione, anche insieme a focus. Controlla sempre la punta e la presa da vicino.",
      {
        project: z.string(),
        texture: z.boolean().default(true),
        zoomAboveY: z.number().optional().describe("ingrandimento: mostra solo i cubi che arrivano sopra questa quota (es. la punta della lama)"),
        zoomBelowY: z.number().optional().describe("ingrandimento: mostra solo i cubi che scendono sotto questa quota (es. impugnatura e pomolo)"),
        focus: z
          .object({ min: z.tuple([z.number(), z.number(), z.number()]), max: z.tuple([z.number(), z.number(), z.number()]) })
          .optional()
          .describe("ingrandimento su una scatola [x,y,z] (unità modello): inquadra solo quella zona (pugno e impugnatura, gomito dell'ala, viso...) con tutto il resto intorno. Più preciso di zoomAboveY/zoomBelowY"),
        pose: z
          .object({ animation: z.string(), time: z.number().min(0) })
          .optional()
          .describe("mostra il modello nella posa di un'animazione a quel secondo (per guardare da vicino un fotogramma, anche insieme a focus)"),
      },
      async ({ project, texture, zoomAboveY, zoomBelowY, focus, pose }) => {
        try {
          const st = buildProject(project);
          if (focus || pose) {
            let model = st.model;
            if (pose) {
              const a = model.animations?.find((x) => x.name === pose.animation);
              if (!a) return fail(new Error(`Animazione '${pose.animation}' inesistente`));
              model = poseModel(model, a, pose.time);
            }
            const buf = await renderViews(model, {
              views: [
                { label: "fronte", dir: [0, 0.05, -1] },
                { label: "retro", dir: [0, 0.05, 1] },
                { label: "lato", dir: [1, 0.05, 0] },
                { label: "3/4", dir: [-1, 0.4, -1] },
              ],
              cols: 4,
              cell: 380,
              ...(focus ? { bounds: focus } : {}),
              background: "#2b2f38",
            });
            return { content: [img(buf)] };
          }
          if (zoomAboveY !== undefined || zoomBelowY !== undefined) {
            const keep = (c: { from: number[]; to: number[] }) =>
              (zoomAboveY === undefined || Math.max(c.from[1], c.to[1]) > zoomAboveY) && (zoomBelowY === undefined || Math.min(c.from[1], c.to[1]) < zoomBelowY);
            const filter = (ns: OutlineNode[]): OutlineNode[] =>
              ns.flatMap((n): OutlineNode[] => (n.kind === "group" ? [{ ...n, children: filter(n.children) }] : keep(n.cube) ? [n] : []));
            const zoomed = { ...st.model, outline: filter(st.model.outline) };
            const buf = await renderViews(zoomed, {
              views: [
                { label: "zoom fronte", dir: [0, 0, -1] },
                { label: "zoom lato", dir: [1, 0, 0] },
                { label: "zoom 3/4", dir: [-1, 0.4, -1] },
              ],
              cols: 3,
              cell: 420,
            });
            return { content: [img(buf)] };
          }
          const views = await renderViews(st.model);
          const dir = path.join(projectDir(project), "renders");
          fs.mkdirSync(dir, { recursive: true });
          fs.writeFileSync(path.join(dir, "views.png"), views);
          const content: Content[] = [img(views)];
          const output = loadSpec(project)?.output ?? "model";
          if (output === "armor_layer") {
            const worn = await renderOnPlayer(st.model);
            fs.writeFileSync(path.join(dir, "worn.png"), worn);
            content.push(img(worn));
          } else if (st.model.display?.head && !st.model.display?.thirdperson_righthand && !st.model.display?.thirdperson_lefthand) {
            const head = await renderOnHead(st.model);
            fs.writeFileSync(path.join(dir, "onhead.png"), head);
            content.push(img(head));
          } else if (st.model.format === "java_block" && output === "model") {
            const hand = await renderInHand(st.model);
            fs.writeFileSync(path.join(dir, "inhand.png"), hand);
            content.push(img(hand));
          }
          if (texture !== false) {
            const t = await renderTexture(st.model);
            if (t) {
              fs.writeFileSync(path.join(dir, "texture.png"), t);
              content.push(img(t));
            }
          }
          return { content };
        } catch (e) {
          return fail(e);
        }
      },
    ),

    tool(
      "validate",
      "Controlla tecnica (densità texel, mixel, z-fighting, facce nascoste, vincoli Java) e conformità allo stile (palette, rumore, saturazione, contrasto, numero di cubi). Punta a 0 errori e nessun warning ingiustificato.",
      { project: z.string(), style: z.string().optional(), category: z.string().optional() },
      async ({ project, style, category }) => {
        try {
          const st = buildProject(project);
          const r = validate(st.model, style ? readProfile(style) : null, { category, output: loadSpec(project)?.output });
          const m = r.metrics;
          return text(
            `Punteggio ${r.score}/100\n` +
              (r.errors.length ? `ERRORI:\n${r.errors.map((e) => "✗ " + e).join("\n")}\n` : "") +
              (r.warnings.length ? `WARNING:\n${r.warnings.map((e) => "⚠ " + e).join("\n")}\n` : "") +
              `INFO:\n${r.info.map((e) => "· " + e).join("\n")}\n` +
              `Metriche: ${m.cubes} cubi, densità ${m.texelDensity.median}px/u, colori unici ${m.colors.uniqueColors}, sat ${m.colors.meanSaturation}, val ${m.colors.meanValue}, contrasto ${m.colors.contrast}, rumore ${m.colors.noise}, hue shift ${m.colors.hueShift}°, bordi scuriti ${m.colors.edgeDarkening}`,
          );
        } catch (e) {
          return fail(e);
        }
      },
    ),

    tool(
      "compare_with_references",
      "Mette il tuo modello accanto a 1-4 riferimenti dello stile (o a tuoi progetti precedenti con id 'project:<nome>', es. per i tier di uno stesso set) ALLA STESSA SCALA (fronte, lato e 3/4). Usalo dopo il blockout e dopo ogni passata di texture: proporzioni, spessori, sfaccettature, schema dei colori e contrasto tra materiali devono sembrare dello stesso autore. Elenca le differenze che vedi e correggile.",
      { project: z.string(), style: z.string(), ids: z.array(z.string()).min(1).max(4) },
      async ({ project, style, ids }) => {
        try {
          const st = buildProject(project);
          const items = [{ model: st.model, label: `TUO: ${project}` }];
          for (const id of ids) {
            if (id.startsWith("project:")) {
              const other = id.slice("project:".length);
              items.push({ model: buildProject(other).model, label: other });
              continue;
            }
            const { model } = loadReference(style, id);
            if (model) items.push({ model, label: id.replace(/^.*__/, "") });
          }
          const buf = await renderCompare(items);
          fs.mkdirSync(path.join(projectDir(project), "renders"), { recursive: true });
          fs.writeFileSync(path.join(projectDir(project), "renders", "compare.png"), buf);
          return { content: [img(buf)] };
        } catch (e) {
          return fail(e);
        }
      },
    ),

    tool(
      "set_animations",
      "Scrive le animazioni del mob (salvate nel .bbmodel, lette da ModelEngine/BetterModel/GeckoLib tramite Blockbench). mode='upsert' aggiunge o sostituisce per nome, 'replace' sostituisce tutto. Valori come nella timeline di Blockbench in formato Bedrock: rotazioni in gradi relative alla posa di riposo (X positiva = il bone ruota in avanti/verso il basso davanti, verifica sempre con preview_animation), posizioni in pixel, scala 1 = normale. Nei loop il primo e l'ultimo keyframe devono coincidere.",
      { project: z.string(), mode: z.enum(["upsert", "replace"]).default("upsert"), animations: z.array(AnimationSpec).min(1) },
      async ({ project, mode, animations }) => {
        try {
          const st = buildProject(project);
          const parsed = animations.map((a) => AnimationSpec.parse(a)) as Animation[];
          const problems = parsed.flatMap((a) => checkAnimation(st.model, a));
          const prev = mode === "replace" ? [] : loadAnimations(project).filter((a) => !parsed.some((p) => p.name === a.name));
          saveAnimations(project, [...prev, ...parsed]);
          return text(
            `OK: ${[...prev, ...parsed].map((a) => `${a.name} (${a.length}s, ${a.loop})`).join(", ")}\n` + (problems.length ? problems.map((p) => "⚠ " + p).join("\n") : "Nessun problema rilevato."),
          );
        } catch (e) {
          return fail(e);
        }
      },
    ),

    tool(
      "preview_animation",
      "Anteprima di un'animazione: foglio di 8 fotogrammi distribuiti nel tempo (inquadratura fissa) e GIF salvata in renders/anim_<nome>.gif. GUARDA i fotogrammi: il movimento deve essere leggibile, con anticipazione e ritorno, senza compenetrazioni evidenti né scatti.",
      { project: z.string(), name: z.string(), view: z.enum(["3/4", "front", "side", "back"]).default("3/4") },
      async ({ project, name, view }) => {
        try {
          const st = buildProject(project);
          const anim = (st.model.animations ?? []).find((a) => a.name === name);
          if (!anim) throw new Error(`Animazione '${name}' inesistente`);
          const dirs = { "3/4": [-1, 0.35, -1], front: [0, 0.1, -1], side: [1, 0.1, 0], back: [0, 0.1, 1] } as const;
          const r = await renderAnimation(st.model, anim, { view: { label: view, dir: [...dirs[view ?? "3/4"]] as [number, number, number] } });
          const dir = path.join(projectDir(project), "renders");
          fs.mkdirSync(dir, { recursive: true });
          fs.writeFileSync(path.join(dir, `anim_${name}.gif`), r.gif);
          fs.writeFileSync(path.join(dir, `anim_${name}.png`), r.sheet);
          return { content: [img(r.sheet), { type: "text", text: `${r.frames} fotogrammi, GIF salvata in renders/anim_${name}.gif` }] };
        } catch (e) {
          return fail(e);
        }
      },
    ),

    tool(
      "auto_checks",
      "Controlli automatici sugli errori che i clienti hanno già segnalato: vuoti che si aprono al gomito delle ali nelle animazioni, ali troppo aperte, punta della lama più stretta o più fine della lama, arma che non annulla la rotazione del braccio. Eseguilo dopo le animazioni e prima di consegnare.",
      { project: z.string() },
      async ({ project }) => {
        try {
          const st = buildProject(project);
          const r = reviewChecks(st.model, loadSpec(project)?.output ?? "model");
          if (!r.length) return text("Nessuna segnalazione dei controlli automatici (non sostituisce la revisione visiva).");
          return text(r.map((f) => `[${f.severity}/${f.area}] ${f.message}`).join("\n"));
        } catch (e) {
          return fail(e);
        }
      },
    ),

    tool(
      "uv_map",
      "Mappa delle UV del progetto: per ogni cubo e faccia il rettangolo in pixel sulla texture e la dimensione in unità, più le tele condivise (uvGroup: es. un'ala divisa in due pezzi dipinta una volta sola). Serve a chi dipinge per sapere dove cadono le facce, quali sono grandi e quali minuscole.",
      { project: z.string(), cubes: z.string().optional().describe("filtra per nome/prefisso del cubo") },
      async ({ project, cubes }) => {
        try {
          const st = buildProject(project);
          const rows = faceRects(st.model).filter((r) => !cubes || r.cube.startsWith(cubes.replace(/\*$/, "")));
          const tex = st.model.textures[0];
          const head = `Texture ${tex.img.width}x${tex.img.height} px, ${rows.length} facce`;
          const lines = rows.map((r) => `${r.cube}.${r.dir} rect[${+r.rect.x.toFixed(1)},${+r.rect.y.toFixed(1)} ${+r.rect.w.toFixed(1)}x${+r.rect.h.toFixed(1)}] size ${r.size.map((v) => +v.toFixed(2)).join("x")}${r.group ? ` tela:${r.group}` : ""}`);
          return text([head, ...lines].join("\n").slice(0, 24000));
        } catch (e) {
          return fail(e);
        }
      },
    ),

    tool(
      "texture_variants",
      "Varianti della texture (stessa geometria): save = salva la pittura corrente come variante (con una nota sulla direzione scelta), list, apply = rende una variante quella attiva, compare = una colonna per variante (fronte, lato, 3/4) affiancate alla stessa scala per scegliere. Produci SEMPRE almeno 2-3 direzioni davvero diverse (contrasto, palette, densità del dettaglio) e consiglia la migliore.",
      { project: z.string(), action: z.enum(["save", "list", "apply", "compare"]), name: z.string().optional(), note: z.string().optional(), names: z.array(z.string()).optional() },
      async ({ project, action, name, note, names }) => {
        try {
          if (action === "list") return text(listVariants(project).map((v) => `- ${v.name}: ${v.note}`).join("\n") || "Nessuna variante.");
          if (action === "save") {
            if (!name) return fail(new Error("Serve name"));
            saveVariant(project, name, note);
            return text(`Variante '${name}' salvata.`);
          }
          if (action === "apply") {
            if (!name) return fail(new Error("Serve name"));
            applyVariant(project, name);
            return text(`Variante '${name}' ora attiva (paint.json aggiornato).`);
          }
          const list = names?.length ? names : listVariants(project).map((v) => v.name);
          if (list.length < 1) return fail(new Error("Nessuna variante da confrontare"));
          const items = list.map((n) => ({ label: n, model: buildProject(project, { paint: loadVariant(project, n) }).model }));
          return { content: [img(await renderCompare(items, 340)), { type: "text", text: `Varianti confrontate: ${list.join(", ")}` }] };
        } catch (e) {
          return fail(e);
        }
      },
    ),

    tool("show_project", "Mostra spec.json e paint.json correnti del progetto.", { project: z.string() }, async ({ project }) =>
      text(`spec.json:\n${JSON.stringify(loadSpec(project))}\n\npaint.json:\n${JSON.stringify(loadPaint(project))}`),
    ),

    tool(
      "export",
      "Esporta il lavoro finito: .bbmodel (texture incorporata, apribile in Blockbench), .png e, per java_block, il modello JSON per il resource pack.",
      { project: z.string() },
      async ({ project }) => {
        try {
          return text("File esportati:\n" + exportProject(project).join("\n"));
        } catch (e) {
          return fail(e);
        }
      },
    ),

    tool(
      "record_lesson",
      "Salva una lezione generale e riutilizzabile sullo stile (es. feedback dell'utente: 'i metalli qui hanno sempre un highlight di 1px sul bordo superiore'). Non salvare dettagli specifici di un singolo modello.",
      { style: z.string(), lesson: z.string() },
      async ({ style, lesson }) => {
        const p = path.join(styleDir(style), "lessons.md");
        if (!fs.existsSync(styleDir(style))) return fail(new Error("Stile inesistente"));
        fs.appendFileSync(p, `- ${lesson.trim().replace(/\n+/g, " ")} _(${new Date().toISOString().slice(0, 10)})_\n`);
        return text("Lezione salvata.");
      },
    ),
  ];
}

const notesTool = () =>
  tool(
    "save_notes",
    "Salva una nota di passaggio fra i ruoli in projects/<progetto>/: texture_brief (dal modellatore al texturer: materiali, zone, tele condivise, palette suggerita, cosa è piccolo), model_notes (limiti e scelte di costruzione) o timing (dall'animatore: istanti degli impatti e uso delle animazioni).",
    { project: z.string(), file: z.enum(["texture_brief", "model_notes", "timing"]), markdown: z.string() },
    async ({ project, file, markdown }) => {
      const p = path.join(projectDir(project), `${file}.md`);
      fs.mkdirSync(path.dirname(p), { recursive: true });
      fs.writeFileSync(p, markdown);
      return text(`Nota salvata in projects/${project}/${file}.md`);
    },
  );

const reviewOnly = () => [
  tool(
    "save_review",
    "Salva la revisione finale in projects/<progetto>/review.md (Markdown). Chiamalo UNA volta alla fine con il rapporto completo.",
    { project: z.string(), markdown: z.string() },
    async ({ project, markdown }) => {
      const p = path.join(projectDir(project), "review.md");
      fs.mkdirSync(path.dirname(p), { recursive: true });
      fs.writeFileSync(p, markdown);
      return text(`Revisione salvata in ${path.relative(path.join(projectDir(project), ".."), p)}`);
    },
  ),
];

/** Squadra: ogni ruolo ha solo gli strumenti del proprio mestiere (il texturer non può toccare la geometria, ecc.). */
export type Role = "artist" | "modeler" | "texturer" | "animator";
export const ROLE_TOOLS: Record<Role, string[]> = {
  artist: ["list_styles", "get_style", "list_references", "view_reference", "set_model", "paint", "render", "validate", "compare_with_references", "set_animations", "preview_animation", "show_project", "auto_checks", "uv_map", "texture_variants", "export", "record_lesson"],
  modeler: ["list_styles", "get_style", "list_references", "view_reference", "set_model", "paint", "render", "validate", "compare_with_references", "show_project", "auto_checks", "uv_map", "save_notes", "export", "record_lesson"],
  texturer: ["get_style", "list_references", "view_reference", "paint", "render", "validate", "compare_with_references", "show_project", "auto_checks", "uv_map", "texture_variants", "export", "record_lesson"],
  animator: ["get_style", "render", "validate", "show_project", "set_animations", "preview_animation", "auto_checks", "save_notes", "export", "record_lesson"],
};
export const roleTools = (role: Role) => [...artistTools(), notesTool()].filter((t) => ROLE_TOOLS[role].includes(t.name));
export const createRoleServer = (role: Role) => createSdkMcpServer({ name: "artist", version: "1.0.0", tools: roleTools(role) });

export const REVIEW_TOOL_NAMES = ["get_style", "list_references", "view_reference", "render", "validate", "compare_with_references", "preview_animation", "show_project", "auto_checks", "uv_map", "save_review"];
export const reviewTools = () => [...artistTools().filter((t) => REVIEW_TOOL_NAMES.includes(t.name)), ...reviewOnly()];
export const createReviewServer = () => createSdkMcpServer({ name: "artist", version: "1.0.0", tools: reviewTools() });

export const TOOL_NAMES = ROLE_TOOLS.artist;

export const createArtistServer = () => createRoleServer("artist");
