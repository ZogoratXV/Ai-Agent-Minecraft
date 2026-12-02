import fs from "node:fs";
import path from "node:path";
import { buildStyle, initStyle, listStyles, readProfile, styleDir, ROOT } from "./analyze/style";
import { validate } from "./analyze/validate";
import { addFeedback, buildProject, exportProject, loadSpec, projectDir } from "./project";
import { closeRenderer, renderTexture, renderViews } from "./render/render";

const HELP = `blockbench-artist — agente artista Blockbench

Uso: npm run artist -- <comando> [argomenti]

  style init <stile>              crea styles/<stile>/ (references/, notes.md, lessons.md)
  style build <stile> [--fast]    analizza i riferimenti → profile.json, STYLE.md, previews/ (--fast: senza render)
  style show <stile>              mostra regole e profilo
  styles                          elenca gli stili

  make <stile|-> <progetto> "<brief>" [--model id] [--effort low|medium|high|xhigh|max]
                                  [--budget usd] [--turns n] [--once]
                                  fa lavorare l'artista; alla fine chiede feedback (salvo --once)

  model <stile|-> <progetto> "<brief>"      ┐ ruoli della squadra (stesse opzioni di make):
  texture <progetto> "<brief>" [--style s]  │ modellatore (solo geometria/UV/bone), texturer (solo pittura, con varianti),
  animate <progetto> "<brief>" [--style s]  ┘ animatore (solo animazioni). make = artista unico (tutto)
  review <progetto> [--style s] [--focus "testo"] [--model id] [--budget usd]
                                  revisore QA (sola lettura): controlla il lavoro e scrive projects/<progetto>/review.md
  feedback <progetto> "<testo>"   registra una decisione del cliente (prevale sul brief; la legge il revisore)
  check <progetto>                controlli automatici (vuoti alle ali, punta/lama, presa dell'arma, ampiezza ali)
  pack <progetto> [--id Nome] [--name "Nome visibile"] [--type VINDICATOR] [--health n] [--damage n] [--armor n]
                  [--speed n] [--boss] [--color "&5"]
                                  pacchetto server ModelEngine + MythicMobs (+ zip) da un progetto con animazioni

  app [--port 4173]               app locale per impacchettare i modelli per ItemsAdder (categorie, nomi, materiali, zip)
  itemsadder                      come l'app ma da terminale: genera dist/itemsadder/<pacchetto>.zip con le scelte salvate

  render <progetto>               renderizza projects/<progetto>/renders/*.png
  validate <progetto> [--style s] report tecnico e di stile
  export <progetto>               esporta .bbmodel / .png / .json
  lesson <stile> "<testo>"        aggiunge una lezione a lessons.md
`;

function flag(args: string[], name: string): string | undefined {
  const i = args.indexOf(`--${name}`);
  if (i < 0) return undefined;
  const v = args[i + 1];
  args.splice(i, v && !v.startsWith("--") ? 2 : 1);
  return v && !v.startsWith("--") ? v : "true";
}

async function main() {
  const args = process.argv.slice(2);
  const cmd = args.shift();
  switch (cmd) {
    case "style": {
      const sub = args.shift(), style = args.shift();
      if (!style) throw new Error("Specifica il nome dello stile");
      if (sub === "init") {
        initStyle(style);
        console.log(`Creato ${path.relative(ROOT, styleDir(style))}/. Metti i modelli in references/ (sottocartelle = categorie) e scrivi le regole in notes.md.`);
      } else if (sub === "build") {
        const fast = flag(args, "fast");
        const p = await buildStyle(style, { previews: !fast, log: console.log });
        console.log(`\nProfilo: ${p.references} modelli, ${p.images} immagini → ${path.relative(ROOT, styleDir(style))}/STYLE.md`);
      } else if (sub === "show") {
        for (const f of ["notes.md", "lessons.md", "STYLE.md"]) {
          const p = path.join(styleDir(style), f);
          if (fs.existsSync(p)) console.log(fs.readFileSync(p, "utf8"));
        }
      } else throw new Error("Sottocomando style sconosciuto");
      break;
    }
    case "styles":
      console.log(listStyles().join("\n") || "Nessuno stile.");
      break;
    case "make": {
      const model = flag(args, "model"), effort = flag(args, "effort"), budget = flag(args, "budget"), turns = flag(args, "turns"), once = flag(args, "once");
      const [style, project, ...brief] = args;
      if (!style || !project || !brief.length) throw new Error('Uso: make <stile|-> <progetto> "<brief>"');
      const { runArtist } = await import("./agent/run");
      await runArtist({
        style: style === "-" ? undefined : style,
        project,
        brief: brief.join(" "),
        model,
        effort: effort as never,
        maxBudgetUsd: budget ? +budget : undefined,
        maxTurns: turns ? +turns : undefined,
        interactive: !once && process.stdin.isTTY,
      });
      break;
    }
    case "model":
    case "texture":
    case "animate": {
      const model = flag(args, "model"), effort = flag(args, "effort"), budget = flag(args, "budget"), turns = flag(args, "turns"), once = flag(args, "once"), styleFlag = flag(args, "style");
      const role = cmd === "model" ? "modeler" : cmd === "texture" ? "texturer" : "animator";
      const [first, ...rest] = args;
      const style = cmd === "model" ? (first === "-" ? undefined : first) : styleFlag;
      const [project, ...brief] = cmd === "model" ? rest : args;
      if (!project || !brief.length) throw new Error(cmd === "model" ? 'Uso: model <stile|-> <progetto> "<brief>"' : `Uso: ${cmd} <progetto> "<brief>" [--style s]`);
      const { runArtist } = await import("./agent/run");
      await runArtist({ role, style, project, brief: brief.join(" "), model, effort: effort as never, maxBudgetUsd: budget ? +budget : undefined, maxTurns: turns ? +turns : undefined, interactive: !once && process.stdin.isTTY });
      break;
    }
    case "review": {
      const style = flag(args, "style"), focus = flag(args, "focus"), model = flag(args, "model"), budget = flag(args, "budget");
      if (!args[0]) throw new Error("Uso: review <progetto>");
      const { runReview } = await import("./agent/review");
      await runReview({ project: args[0], style, focus, model, maxBudgetUsd: budget ? +budget : undefined });
      break;
    }
    case "feedback": {
      const [project, ...t] = args;
      if (!project || !t.length) throw new Error('Uso: feedback <progetto> "<testo>"');
      console.log(`Registrato in ${path.relative(ROOT, addFeedback(project, t.join(" ")))}`);
      break;
    }
    case "check": {
      const { reviewChecks } = await import("./analyze/checks");
      const r = reviewChecks(buildProject(args[0]).model, loadSpec(args[0])?.output ?? "model");
      console.log(r.length ? r.map((f) => `[${f.severity}/${f.area}] ${f.message}`).join("\n") : "Nessuna segnalazione.");
      if (r.some((f) => f.severity === "error")) process.exitCode = 1;
      break;
    }
    case "pack": {
      const o = { id: flag(args, "id"), display: flag(args, "name"), type: flag(args, "type"), health: flag(args, "health"), damage: flag(args, "damage"), armor: flag(args, "armor"), speed: flag(args, "speed"), boss: flag(args, "boss"), color: flag(args, "color") };
      if (!args[0]) throw new Error("Uso: pack <progetto>");
      const { buildPack } = await import("./server/pack");
      const r = buildPack(args[0], { id: o.id, display: o.display, type: o.type, health: o.health ? +o.health : undefined, damage: o.damage ? +o.damage : undefined, armor: o.armor ? +o.armor : undefined, speed: o.speed ? +o.speed : undefined, boss: !!o.boss, color: o.color });
      console.log(`Pacchetto in ${path.relative(ROOT, r.dir)}/${r.zip ? `\nZip: ${path.relative(ROOT, r.zip)}` : ""}\n${r.files.map((f) => `  ${f}`).join("\n")}`);
      for (const n of r.notes) console.log(`⚠ ${n}`);
      break;
    }
    case "app": {
      const { startApp } = await import("./app/server");
      const port = +(flag(args, "port") ?? 4173);
      startApp(port);
      console.log(`App ItemsAdder: http://localhost:${port}  (Ctrl+C per chiudere)`);
      return;
    }
    case "itemsadder": {
      const { buildItemsAdderPack, loadConfig } = await import("./itemsadder/pack");
      const r = buildItemsAdderPack(loadConfig());
      console.log(`Pacchetto in ${path.relative(ROOT, r.dir)}/ — ${r.items} oggetti, ${r.armorSets} set armatura, ${r.mobs} mob${r.zip ? `\nZip: ${path.relative(ROOT, r.zip)}` : ""}`);
      for (const n of r.report) console.log(n);
      break;
    }
    case "render": {
      const project = args[0];
      const st = buildProject(project);
      const dir = path.join(projectDir(project), "renders");
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "views.png"), await renderViews(st.model));
      const t = await renderTexture(st.model);
      if (t) fs.writeFileSync(path.join(dir, "texture.png"), t);
      console.log(`Render in ${path.relative(ROOT, dir)}/`);
      break;
    }
    case "validate": {
      const style = flag(args, "style");
      const st = buildProject(args[0]);
      const r = validate(st.model, style ? readProfile(style) : null, { output: loadSpec(args[0])?.output });
      console.log(JSON.stringify({ score: r.score, errors: r.errors, warnings: r.warnings, info: r.info }, null, 2));
      break;
    }
    case "export":
      console.log(exportProject(args[0]).join("\n"));
      break;
    case "lesson": {
      const [style, ...t] = args;
      fs.appendFileSync(path.join(styleDir(style), "lessons.md"), `- ${t.join(" ")} _(${new Date().toISOString().slice(0, 10)})_\n`);
      console.log("Lezione salvata.");
      break;
    }
    default:
      console.log(HELP);
  }
}

main()
  .catch((e) => {
    console.error("Errore:", e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => closeRenderer());
