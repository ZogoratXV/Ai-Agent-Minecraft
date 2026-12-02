import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterAll, describe, expect, it } from "vitest";

const HOME = fs.mkdtempSync(path.join(os.tmpdir(), "artist-ia-"));
process.env.ARTIST_HOME = HOME;

const { buildItemsAdderPack, loadConfig, saveConfig, resolveEntries, scanProjects, guessCategory } = await import("../src/itemsadder/pack");

afterAll(() => fs.rmSync(HOME, { recursive: true, force: true }));

const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==", "base64");

function project(name: string, spec: object, files: Record<string, string | Buffer>, extra: Record<string, string> = {}) {
  const dir = path.join(HOME, "projects", name);
  fs.mkdirSync(path.join(dir, "export"), { recursive: true });
  fs.writeFileSync(path.join(dir, "spec.json"), JSON.stringify(spec));
  for (const [f, c] of Object.entries(files)) fs.writeFileSync(path.join(dir, "export", f), c);
  for (const [f, c] of Object.entries(extra)) {
    fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true });
    fs.writeFileSync(path.join(dir, f), c);
  }
}
const model = (n: string) => JSON.stringify({ textures: { "0": `minecraft:block/${n}`, particle: `minecraft:block/${n}` }, elements: [] });

describe("impacchettatore ItemsAdder", () => {
  project("bronzo_spada", { format: "java_block", output: "model" }, { "bronzo_spada.json": model("bronzo_spada"), "bronzo_spada.png": PNG });
  project("bronzo_spada_team", { format: "java_block", output: "model" }, { "bronzo_spada_team.json": model("bronzo_spada_team"), "bronzo_spada_team.png": PNG });
  project("frassino_arco", { format: "java_block", output: "model" }, { "frassino_arco.json": model("frassino_arco"), "frassino_arco.png": PNG });
  project("armatura_bronzo_layer_1", { format: "free", output: "armor_layer" }, { "armatura_bronzo_layer_1.png": PNG });
  project("armatura_bronzo_layer_2", { format: "free", output: "armor_layer" }, { "armatura_bronzo_layer_2.png": PNG });
  project("armatura_bronzo_corazza", { format: "java_block", output: "sprite" }, { "armatura_bronzo_corazza.json": "{}", "armatura_bronzo_corazza.png": PNG });
  project("angelo", { format: "bedrock", output: "model" }, { "angelo.bbmodel": "{}", "angelo.png": PNG }, {
    "server_pack/plugins/ModelEngine/blueprints/angelo.bbmodel": "{}",
    "server_pack/plugins/MythicMobs/mobs/angelo.yml": "angelo: {}",
  });
  project("spada_vecchia_v1", { format: "java_block" }, { "spada_vecchia.json": model("x"), "spada_vecchia.png": PNG });
  project("senza_export", { format: "java_block" }, {});

  it("riconosce il tipo di ogni progetto", () => {
    const k = Object.fromEntries(scanProjects().map((s) => [s.project, s.kind]));
    expect(k).toMatchObject({ bronzo_spada: "item", armatura_bronzo_layer_1: "armor", armatura_bronzo_corazza: "item", angelo: "mob", senza_export: "skip" });
  });

  it("deduce categorie e include/esclude i progetti vecchi", () => {
    expect(guessCategory("bronzo_spadone", "item")).toBe("spadoni");
    expect(guessCategory("bronzo_pugnale", "item")).toBe("pugnali");
    expect(guessCategory("frassino_bastone", "item")).toBe("bastoni");
    const e = Object.fromEntries(resolveEntries(loadConfig()).map((x) => [x.project, x]));
    expect(e.bronzo_spada.category).toBe("spade");
    expect(e.frassino_arco.material).toBe("BOW");
    expect(e.spada_vecchia_v1.include).toBe(false);
    expect(e.senza_export.include).toBe(false);
    expect(e.bronzo_spada_team.id).toBe("bronzo_spada_team");
  });

  it("genera la struttura ItemsAdder con modelli riscritti, categorie, armature e mob", () => {
    const c = loadConfig();
    c.namespace = "mio";
    c.packName = "test_pack";
    c.items.bronzo_spada_team = { id: "bronzo_spada_2", display: "Spada di bronzo II" };
    saveConfig(c);
    const r = buildItemsAdderPack(loadConfig(), path.join(HOME, "out"));
    const base = path.join(r.dir, "plugins", "ItemsAdder", "contents", "mio");
    expect(r.items).toBe(4); // 2 spade + arco + corazza
    const m = JSON.parse(fs.readFileSync(path.join(base, "resourcepack", "mio", "models", "item", "bronzo_spada.json"), "utf8"));
    expect(m.textures["0"]).toBe("mio:item/bronzo_spada");
    expect(fs.existsSync(path.join(base, "resourcepack", "mio", "textures", "item", "bronzo_spada_2.png"))).toBe(true);
    const spade = fs.readFileSync(path.join(base, "configs", "spade.yml"), "utf8");
    expect(spade).toContain("bronzo_spada_2:");
    expect(spade).toContain('display_name: "Spada di bronzo II"');
    expect(spade).toContain("material: IRON_SWORD");
    expect(spade).toContain("model_path: item/bronzo_spada");
    expect(fs.readFileSync(path.join(base, "configs", "archi.yml"), "utf8")).toContain("material: BOW");
    const arm = fs.readFileSync(path.join(base, "configs", "armature.yml"), "utf8");
    expect(arm).toContain("slot: chest");
    expect(arm).toContain("custom_armor: armatura_bronzo");
    expect(fs.existsSync(path.join(base, "resourcepack", "mio", "textures", "models", "armor", "armatura_bronzo_layer_2.png"))).toBe(true);
    expect(fs.readFileSync(path.join(base, "configs", "categorie.yml"), "utf8")).toContain("mio:bronzo_spada_2");
    expect(fs.existsSync(path.join(r.dir, "plugins", "ModelEngine", "blueprints", "angelo.bbmodel"))).toBe(true);
    expect(fs.existsSync(path.join(r.dir, "plugins", "MythicMobs", "mobs", "angelo.yml"))).toBe(true);
    expect(fs.existsSync(path.join(r.dir, "LEGGIMI.md"))).toBe(true);
    expect(r.zip && fs.existsSync(r.zip)).toBe(true);
  });

  it("segnala gli id duplicati invece di sovrascrivere", () => {
    const c = loadConfig();
    c.items.bronzo_spada_team = { id: "bronzo_spada" };
    saveConfig(c);
    const r = buildItemsAdderPack(loadConfig(), path.join(HOME, "out2"));
    expect(r.report.join("\n")).toContain("duplicato");
    expect(r.items).toBe(4);
  });
});
