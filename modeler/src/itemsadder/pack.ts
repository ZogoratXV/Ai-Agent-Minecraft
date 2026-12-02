import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { ROOT } from "../analyze/style";
import { PROJECTS_DIR } from "../project";

/**
 * Impacchettatore ItemsAdder: legge tutti i progetti esportati, li raggruppa in categorie
 * (configurabili) e genera la struttura da copiare in un server:
 *
 *   plugins/ItemsAdder/contents/<namespace>/configs/<categoria>.yml   (definizione degli oggetti)
 *   plugins/ItemsAdder/contents/<namespace>/configs/categorie.yml     (menu /iaget per categoria)
 *   plugins/ItemsAdder/contents/<namespace>/resourcepack/<namespace>/models/item/<id>.json
 *   plugins/ItemsAdder/contents/<namespace>/resourcepack/<namespace>/textures/item/<id>.png
 *   plugins/ItemsAdder/contents/<namespace>/resourcepack/<namespace>/textures/models/armor/<set>_layer_{1,2}.png
 *   plugins/ModelEngine/blueprints + plugins/MythicMobs/{mobs,skills}   (mob che hanno già il pacchetto `pack`)
 */

export type Kind = "item" | "armor" | "mob" | "skip";

export interface Category {
  id: string;
  name: string;
}

/** Scelte dell'utente per un progetto (tutto opzionale: i valori mancanti vengono dedotti). */
export interface ItemChoice {
  id?: string;
  display?: string;
  category?: string;
  material?: string;
  include?: boolean;
}

export interface Config {
  namespace: string;
  packName: string;
  categories: Category[];
  items: Record<string, ItemChoice>;
}

export interface Scanned {
  project: string;
  kind: Kind;
  /** per kind=armor: nome del set e numero del layer */
  armorSet?: string;
  armorLayer?: 1 | 2;
  /** slot dell'armatura dedotto dal nome (head/chest/legs/feet) */
  slot?: "head" | "chest" | "legs" | "feet";
  note?: string;
}

export interface Entry extends Scanned {
  id: string;
  display: string;
  category: string;
  material: string;
  include: boolean;
}

export const MATERIALS = [
  "IRON_SWORD", "DIAMOND_SWORD", "NETHERITE_SWORD", "IRON_AXE", "BOW", "CROSSBOW", "SHIELD", "TRIDENT", "STICK", "BLAZE_ROD", "PAPER",
  "LEATHER_HELMET", "LEATHER_CHESTPLATE", "LEATHER_LEGGINGS", "LEATHER_BOOTS", "FEATHER", "NETHER_STAR",
];

export const DEFAULT_CATEGORIES: Category[] = [
  { id: "spade", name: "Spade" },
  { id: "spadoni", name: "Spadoni a due mani" },
  { id: "pugnali", name: "Pugnali" },
  { id: "archi", name: "Archi" },
  { id: "bastoni", name: "Bastoni" },
  { id: "martelli", name: "Martelli" },
  { id: "scudi", name: "Scudi" },
  { id: "armature", name: "Armature" },
  { id: "mob", name: "Mob" },
  { id: "varie", name: "Varie" },
];

const CONFIG_FILE = () => path.join(ROOT, "itemsadder.json");

export const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

const title = (s: string) => s.split(/[^a-z0-9]+/i).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");

const readJson = (p: string) => (fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : null);

/** Categoria dedotta dal nome del progetto. */
export function guessCategory(project: string, kind: Kind): string {
  const n = project.toLowerCase();
  if (kind === "mob") return "mob";
  if (kind === "armor" || /armatur|elmo|corazza|gambier|stivali|toga/.test(n)) return "armature";
  if (/spadon|greatsword/.test(n)) return "spadoni";
  if (/pugnale|dagger/.test(n)) return "pugnali";
  if (/spada|sword/.test(n)) return "spade";
  if (/arco|bow/.test(n)) return "archi";
  if (/bastone|staff|staffa/.test(n)) return "bastoni";
  if (/martello|hammer/.test(n)) return "martelli";
  if (/scudo|shield/.test(n)) return "scudi";
  return "varie";
}

/** Materiale vanilla di base dedotto dal nome (decide il comportamento in gioco). */
export function guessMaterial(project: string, kind: Kind): string {
  const n = project.toLowerCase();
  if (/elmo|helmet/.test(n)) return "LEATHER_HELMET";
  if (/corazza|chest/.test(n)) return "LEATHER_CHESTPLATE";
  if (/gambier|legging/.test(n)) return "LEATHER_LEGGINGS";
  if (/stivali|boots/.test(n)) return "LEATHER_BOOTS";
  if (/arco|bow/.test(n)) return "BOW";
  if (/scudo|shield/.test(n)) return "SHIELD";
  if (/bastone|staff|staffa/.test(n)) return "STICK";
  if (/martello|hammer|ascia|axe/.test(n)) return "IRON_AXE";
  if (/spada|spadon|pugnale|sword|dagger/.test(n)) return "IRON_SWORD";
  return kind === "item" ? "PAPER" : "PAPER";
}

function slotOf(project: string): Scanned["slot"] {
  const n = project.toLowerCase();
  if (/elmo|helmet/.test(n)) return "head";
  if (/corazza|chest/.test(n)) return "chest";
  if (/gambier|legging/.test(n)) return "legs";
  if (/stivali|boots/.test(n)) return "feet";
  return undefined;
}

/** Quali progetti ci sono e come si impacchettano. */
export function scanProjects(): Scanned[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];
  const out: Scanned[] = [];
  for (const project of fs.readdirSync(PROJECTS_DIR).sort()) {
    const dir = path.join(PROJECTS_DIR, project);
    const spec = readJson(path.join(dir, "spec.json"));
    if (!spec) continue;
    const exp = path.join(dir, "export");
    const files = fs.existsSync(exp) ? fs.readdirSync(exp) : [];
    if (!files.length) {
      out.push({ project, kind: "skip", note: "non ancora esportato" });
      continue;
    }
    const output: string | undefined = spec.output;
    const hasJson = files.some((f) => f.endsWith(".json"));
    if (output === "armor_layer") {
      const m = project.match(/^(.*)_layer_([12])$/);
      out.push({ project, kind: "armor", armorSet: m ? m[1] : project, armorLayer: m ? (+m[2] as 1 | 2) : 1 });
    } else if (fs.existsSync(path.join(dir, "server_pack"))) {
      out.push({ project, kind: "mob" });
    } else if (spec.format === "bedrock" || (spec.format === "free" && !hasJson)) {
      out.push({ project, kind: "skip", note: "mob senza pacchetto server (usa `pack`) o modello non da oggetto" });
    } else if (hasJson) {
      out.push({ project, kind: "item", slot: slotOf(project) });
    } else {
      out.push({ project, kind: "skip", note: "nessun file .json esportato" });
    }
  }
  return out;
}

export function defaultConfig(): Config {
  return { namespace: "server", packName: "pacchetto_itemsadder", categories: DEFAULT_CATEGORIES.map((c) => ({ ...c })), items: {} };
}

export function loadConfig(): Config {
  const base = defaultConfig();
  const c = readJson(CONFIG_FILE());
  if (!c) return base;
  return {
    namespace: slug(c.namespace || base.namespace) || base.namespace,
    packName: slug(c.packName || base.packName) || base.packName,
    categories: Array.isArray(c.categories) && c.categories.length ? c.categories : base.categories,
    items: c.items && typeof c.items === "object" ? c.items : {},
  };
}

export function saveConfig(c: Config) {
  fs.writeFileSync(CONFIG_FILE(), JSON.stringify(c, null, 2) + "\n");
}

/** Elenco completo: ogni progetto con i valori dedotti e quelli scelti dall'utente. */
export function resolveEntries(config: Config, scanned = scanProjects()): Entry[] {
  const entries: Entry[] = [];
  const catIds = new Set(config.categories.map((c) => c.id));
  for (const s of scanned) {
    const ch = config.items[s.project] ?? {};
    const stripped = s.project;
    let id = slug(ch.id || (s.kind === "armor" ? `${s.armorSet}_layer_${s.armorLayer}` : stripped));
    if (!id) id = slug(s.project);
    const defaultInclude = !/_v\d+$/.test(s.project) && !/^demo_/.test(s.project) && s.kind !== "skip";
    const category = ch.category && catIds.has(ch.category) ? ch.category : guessCategory(s.project, s.kind);
    entries.push({
      ...s,
      id,
      display: ch.display ?? title(stripped.replace(/_layer_\d$/, "")),
      category: catIds.has(category) ? category : "varie",
      material: ch.material ?? guessMaterial(s.project, s.kind),
      include: s.kind === "skip" ? false : ch.include ?? defaultInclude,
    });
  }
  return entries;
}

const q = (s: string) => `"${s.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;

export interface BuildResult {
  dir: string;
  zip?: string;
  items: number;
  armorSets: number;
  mobs: number;
  report: string[];
}

function copyDir(from: string, to: string) {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, e.name), b = path.join(to, e.name);
    if (e.isDirectory()) copyDir(a, b);
    else fs.copyFileSync(a, b);
  }
}

/** Genera il pacchetto in `outRoot/<packName>/` (+ zip). */
export function buildItemsAdderPack(config: Config, outRoot = path.join(ROOT, "dist", "itemsadder")): BuildResult {
  const ns = config.namespace;
  const entries = resolveEntries(config).filter((e) => e.include);
  const report: string[] = [];
  const dir = path.join(outRoot, config.packName);
  fs.rmSync(dir, { recursive: true, force: true });
  const contents = path.join(dir, "plugins", "ItemsAdder", "contents", ns);
  const rp = path.join(contents, "resourcepack", ns);
  const cfgDir = path.join(contents, "configs");
  fs.mkdirSync(cfgDir, { recursive: true });

  // id unici
  const seen = new Set<string>();
  for (const e of entries) {
    if (e.kind === "mob") continue;
    let id = e.id, n = 2;
    while (seen.has(id)) id = `${e.id}_${n++}`;
    if (id !== e.id) report.push(`⚠ id duplicato '${e.id}' (${e.project}): rinominato '${id}'`);
    e.id = id;
    seen.add(id);
  }

  const items = entries.filter((e) => e.kind === "item");
  const armors = entries.filter((e) => e.kind === "armor");
  const mobs = entries.filter((e) => e.kind === "mob");
  const byCat = new Map<string, Entry[]>();
  const catOf = (id: string) => config.categories.find((c) => c.id === id) ?? { id, name: id };

  // modelli + texture degli oggetti
  let itemCount = 0;
  for (const e of items) {
    const exp = path.join(PROJECTS_DIR, e.project, "export");
    const files = fs.readdirSync(exp);
    const json = files.find((f) => f.endsWith(".json")), png = files.find((f) => f.endsWith(".png"));
    if (!json || !png) {
      report.push(`⚠ ${e.project}: manca .json o .png in export, saltato`);
      continue;
    }
    const model = JSON.parse(fs.readFileSync(path.join(exp, json), "utf8"));
    const ref = `${ns}:item/${e.id}`;
    if (model.textures) for (const k of Object.keys(model.textures)) model.textures[k] = ref;
    fs.mkdirSync(path.join(rp, "models", "item"), { recursive: true });
    fs.mkdirSync(path.join(rp, "textures", "item"), { recursive: true });
    fs.writeFileSync(path.join(rp, "models", "item", `${e.id}.json`), JSON.stringify(model, null, 2));
    fs.copyFileSync(path.join(exp, png), path.join(rp, "textures", "item", `${e.id}.png`));
    const list = byCat.get(e.category) ?? [];
    list.push(e);
    byCat.set(e.category, list);
    itemCount++;
  }

  // armature: layer 1/2 per set
  const sets = new Map<string, Entry[]>();
  for (const a of armors) sets.set(a.armorSet!, [...(sets.get(a.armorSet!) ?? []), a]);
  for (const [set, layers] of sets) {
    const setId = slug(set);
    for (const l of layers) {
      const exp = path.join(PROJECTS_DIR, l.project, "export");
      const png = fs.readdirSync(exp).find((f) => f.endsWith(".png"));
      if (!png) {
        report.push(`⚠ ${l.project}: nessuna texture, saltato`);
        continue;
      }
      fs.mkdirSync(path.join(rp, "textures", "models", "armor"), { recursive: true });
      fs.copyFileSync(path.join(exp, png), path.join(rp, "textures", "models", "armor", `${setId}_layer_${l.armorLayer}.png`));
    }
    if (!layers.some((l) => l.armorLayer === 1) || !layers.some((l) => l.armorLayer === 2)) report.push(`⚠ set armatura '${setId}': manca il layer ${layers.some((l) => l.armorLayer === 1) ? 2 : 1}`);
  }

  // yml per categoria
  for (const [cat, list] of byCat) {
    const c = catOf(cat);
    const lines = [`info:`, `  namespace: ${ns}`, `items:`];
    for (const e of list) {
      lines.push(`  ${e.id}:`, `    display_name: ${q(e.display)}`, `    resource:`, `      material: ${e.material}`, `      generate: false`, `      model_path: item/${e.id}`);
      const set = e.slot ? [...sets.keys()].find((k) => e.project.startsWith(`${k}_`)) : undefined;
      if (e.slot && set) lines.push(`    specific_properties:`, `      armor:`, `        slot: ${e.slot}`, `        custom_armor: ${slug(set)}`);
    }
    fs.writeFileSync(path.join(cfgDir, `${slug(c.id) || "varie"}.yml`), lines.join("\n") + "\n");
  }

  // equipaggiamenti (armature con layer)
  if (sets.size) {
    const lines = [`info:`, `  namespace: ${ns}`, `equipments:`];
    for (const set of sets.keys()) lines.push(`  ${slug(set)}:`, `    id: ${slug(set)}`);
    fs.writeFileSync(path.join(cfgDir, "armature_equipments.yml"), lines.join("\n") + "\n");
  }

  // menu per categoria (/iaget)
  if (byCat.size) {
    const lines = [`info:`, `  namespace: ${ns}`, `categories:`];
    for (const [cat, list] of byCat) {
      const c = catOf(cat);
      lines.push(`  ${slug(c.id)}:`, `    name: ${q(c.name)}`, `    enabled: true`, `    icon: ${ns}:${list[0].id}`, `    items:`);
      for (const e of list) lines.push(`      - ${ns}:${e.id}`);
    }
    fs.writeFileSync(path.join(cfgDir, "categorie.yml"), lines.join("\n") + "\n");
  }

  // mob (ModelEngine + MythicMobs) dai pacchetti server già generati
  let mobCount = 0;
  for (const m of mobs) {
    const sp = path.join(PROJECTS_DIR, m.project, "server_pack", "plugins");
    if (!fs.existsSync(sp)) {
      report.push(`⚠ ${m.project}: nessun server_pack (esegui \`pack ${m.project}\`)`);
      continue;
    }
    copyDir(sp, path.join(dir, "plugins"));
    mobCount++;
  }

  if (!itemCount && !sets.size && !mobCount) report.push("⚠ nessun elemento incluso: spunta almeno un oggetto");

  // LEGGIMI
  const md: string[] = [
    `# Pacchetto ${config.packName}`,
    ``,
    `Namespace ItemsAdder: \`${ns}\` · ${itemCount} oggetti · ${sets.size} set armatura · ${mobCount} mob.`,
    ``,
    `## Installazione`,
    `1. Copia la cartella \`plugins/\` nella cartella principale del server (si fonde con quella esistente).`,
    `2. In gioco: \`/iazip\` per rigenerare il resource pack, poi riavvia o \`/iareload\`.`,
    `3. \`/iaget ${ns}:<id>\` per prendere un oggetto, oppure \`/iaget\` per il menu diviso per categorie.`,
    `4. Mob: \`/mm reload\` e \`/meg reload\` (ModelEngine + MythicMobs).`,
    ``,
    `## Oggetti per categoria`,
  ];
  for (const [cat, list] of byCat) {
    md.push(``, `### ${catOf(cat).name}`);
    for (const e of list) md.push(`- \`${ns}:${e.id}\` — ${e.display} (${e.material}) ← progetto \`${e.project}\``);
  }
  if (sets.size) md.push(``, `## Armature`, ...[...sets.entries()].map(([s, l]) => `- \`${slug(s)}\` (layer ${l.map((x) => x.armorLayer).sort().join(", ")})`));
  if (mobCount) md.push(``, `## Mob`, ...mobs.map((m) => `- ${m.display} ← progetto \`${m.project}\``));
  md.push(
    ``,
    `## Da verificare con la tua versione di ItemsAdder`,
    `- Le sezioni \`categories\` (categorie.yml) e \`equipments\` / \`specific_properties.armor\` seguono la sintassi documentata, ma cambiano fra versioni: se un blocco viene ignorato guarda il log all'avvio.`,
    `- Gli oggetti usano il materiale vanilla indicato: l'arco ha i modelli di tensione di default (nessuna animazione di carica personalizzata) e lo scudo mantiene la posa di parata vanilla.`,
    `- Le statistiche (danno, velocità, durabilità) non sono generate: aggiungile negli yml oppure nel tuo sistema di tier.`,
  );
  fs.writeFileSync(path.join(dir, "LEGGIMI.md"), md.join("\n") + "\n");

  let zip: string | undefined;
  try {
    const zp = path.join(outRoot, `${config.packName}.zip`);
    fs.rmSync(zp, { force: true });
    execFileSync("zip", ["-r", "-q", zp, "plugins", "LEGGIMI.md"], { cwd: dir });
    zip = zp;
  } catch {
    report.push("⚠ zip non disponibile: usa la cartella generata");
  }
  return { dir, zip, items: itemCount, armorSets: sets.size, mobs: mobCount, report };
}
