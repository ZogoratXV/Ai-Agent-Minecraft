import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterAll, describe, expect, it } from "vitest";

const HOME = fs.mkdtempSync(path.join(os.tmpdir(), "artist-review-"));
process.env.ARTIST_HOME = HOME;

const { buildModel } = await import("../src/bbmodel/build");
const { ModelSpec, AnimationSpec } = await import("../src/bbmodel/spec");
const { reviewChecks, jointGaps, bladeTips, weaponGrip } = await import("../src/analyze/checks");
const { impactTime } = await import("../src/server/pack");
const { closeRenderer } = await import("../src/render/render");

afterAll(async () => {
  await closeRenderer();
  fs.rmSync(HOME, { recursive: true, force: true });
});

/** Ala divisa al gomito: due piani sottili sullo stesso piano che si sovrappongono di 8 unità. */
const wing = () =>
  ModelSpec.parse({
    name: "wing_test",
    format: "free",
    bones: [
      { name: "Body", pivot: [0, 10, 0] },
      { name: "Wing", parent: "Body", pivot: [2, 31, 4] },
      { name: "WingTip", parent: "Wing", pivot: [24, 45, 4] },
    ],
    cubes: [
      { name: "body", bone: "Body", from: [-4, 10, -2], to: [4, 30, 2] },
      { name: "wing_in", bone: "Wing", from: [2, 5, 4], to: [28, 49, 4] },
      { name: "wing_out", bone: "WingTip", from: [20, 5, 4.1], to: [64, 49, 4.1] },
    ],
  });

const withAnim = (rotation: [number, number, number]) => {
  const b = buildModel(wing());
  for (const t of b.model.textures) for (let y = 0; y < t.img.height; y++) for (let x = 0; x < t.img.width; x++) t.img.set(x, y, [200, 200, 200, 255]);
  b.model.animations = [
    {
      name: "flap",
      loop: "once",
      length: 1,
      bones: { WingTip: { rotation: [{ time: 0, value: [0, 0, 0] }, { time: 0.5, value: rotation }, { time: 1, value: [0, 0, 0] }] } },
    },
  ];
  return b.model;
};

describe("controlli automatici del revisore", () => {
  it("segnala il vuoto al gomito quando la punta dell'ala si piega troppo", () => {
    const gaps = jointGaps(withAnim([0, 0, 40]));
    expect(gaps.length).toBeGreaterThan(0);
    expect(gaps[0].area).toBe("ali");
  });

  it("non segnala nulla per una piegatura contenuta", () => {
    expect(jointGaps(withAnim([0, 0, 4]))).toEqual([]);
  });

  it("segnala le ali troppo aperte", () => {
    const m = withAnim([0, 0, 40]);
    expect(reviewChecks(m).some((f) => f.message.includes("limite consigliato"))).toBe(true);
  });

  it("segnala una punta più fine e più stretta della lama", () => {
    const b = buildModel(
      ModelSpec.parse({
        name: "blade_test",
        format: "java_block",
        cubes: [
          { name: "blade", from: [5.5, 3, 7.5], to: [10.5, 28.5, 8.5] },
          { name: "blade_tip", from: [6.5, 27, 7.75], to: [9.5, 30, 8.25], rotation: [0, 0, 45] },
        ],
      }),
    );
    const f = bladeTips(b.model);
    expect(f.some((x) => x.message.includes("spessa"))).toBe(true);
    expect(f.some((x) => x.message.includes("larga"))).toBe(true);
  });

  it("segnala il rombo che ha il punto più largo sotto la spalla e sporge dai fianchi", () => {
    const b = buildModel(
      ModelSpec.parse({
        name: "blade_poke",
        format: "java_block",
        cubes: [
          { name: "blade", from: [5.75, 3, 7.5], to: [10.25, 29, 8.5] },
          { name: "blade_tip", from: [6.25, 27.025, 7.5], to: [9.75, 30.525, 8.5], pivot: [8, 28.775, 8], rotation: [0, 0, 45] },
        ],
      }),
    );
    expect(bladeTips(b.model).some((x) => x.message.includes("sporge di"))).toBe(true);
  });

  it("accetta il rombo centrato sulla spalla con lama larga 5", () => {
    const b = buildModel(
      ModelSpec.parse({
        name: "blade_centred",
        format: "java_block",
        cubes: [
          { name: "blade", from: [5.5, 3, 7.5], to: [10.5, 29, 8.5] },
          { name: "blade_tip", from: [6.25, 27.25, 7.5], to: [9.75, 30.75, 8.5], pivot: [8, 29, 8], rotation: [0, 0, 45] },
        ],
      }),
    );
    expect(bladeTips(b.model)).toEqual([]);
  });

  it("accetta una punta coerente con la lama", () => {
    const b = buildModel(
      ModelSpec.parse({
        name: "blade_ok",
        format: "java_block",
        cubes: [
          { name: "blade", from: [5.5, 3, 7.5], to: [10.5, 28.5, 8.5] },
          { name: "blade_tip", from: [6.232, 26.5, 7.5], to: [9.768, 30, 8.5], rotation: [0, 0, 45] },
        ],
      }),
    );
    expect(bladeTips(b.model)).toEqual([]);
  });

  it("segnala un'arma che non annulla la rotazione del braccio", () => {
    const b = buildModel(
      ModelSpec.parse({
        name: "grip_test",
        format: "free",
        bones: [
          { name: "Body", pivot: [0, 18, 0] },
          { name: "RightArm", parent: "Body", pivot: [5, 30, 0], rotation: [25, 0, 12] },
          { name: "Sword", parent: "RightArm", pivot: [5, 20, 0] },
        ],
        cubes: [
          { name: "arm", bone: "RightArm", from: [4, 18, -1], to: [7, 30, 2] },
          { name: "blade", bone: "Sword", from: [5, 20, -1], to: [6, 40, 0] },
        ],
      }),
    );
    expect(weaponGrip(b.model).length).toBe(1);
  });

  it("un modello senza animazioni non produce segnalazioni di giunti", () => {
    expect(jointGaps(buildModel(wing()).model)).toEqual([]);
  });

  it("ricava l'istante d'impatto dal movimento più rapido dell'arma", () => {
    const a = AnimationSpec.parse({
      name: "attack",
      loop: "once",
      length: 1,
      bones: { Sword: { rotation: [{ time: 0, value: [0, 0, 0] }, { time: 0.3, value: [8, 0, 0] }, { time: 0.43, value: [108, 0, 0] }, { time: 1, value: [0, 0, 0] }] } },
    });
    expect(impactTime(a as never)).toBeCloseTo(0.43, 2);
  });
});

describe("prompt degli agenti", () => {
  it("si caricano e non contengono errori di template", async () => {
    const { systemPrompt } = await import("../src/agent/prompt");
    const { REVIEW_PROMPT } = await import("../src/agent/review");
    expect(systemPrompt()).toContain("auto_checks");
    expect(REVIEW_PROMPT).toContain("feedback.md");
  });
});

describe("squadra: ruoli, varianti, ritmo delle animazioni", () => {
  it("ogni ruolo ha solo gli strumenti del suo mestiere", async () => {
    const { ROLE_TOOLS, roleTools } = await import("../src/agent/tools");
    expect(ROLE_TOOLS.texturer).not.toContain("set_model");
    expect(ROLE_TOOLS.texturer).not.toContain("set_animations");
    expect(ROLE_TOOLS.texturer).toContain("texture_variants");
    expect(ROLE_TOOLS.modeler).not.toContain("set_animations");
    expect(ROLE_TOOLS.modeler).not.toContain("texture_variants");
    expect(ROLE_TOOLS.animator).not.toContain("set_model");
    expect(ROLE_TOOLS.animator).not.toContain("paint");
    for (const r of ["artist", "modeler", "texturer", "animator"] as const) expect(roleTools(r).map((t) => t.name).sort()).toEqual([...ROLE_TOOLS[r]].sort());
  });

  it("salva, elenca e applica le varianti di texture senza toccare la geometria", async () => {
    const { saveSpec, savePaint, loadPaint, saveVariant, listVariants, applyVariant, loadVariant, buildProject } = await import("../src/project");
    const { PaintProgram } = await import("../src/bbmodel/spec");
    saveSpec("var_test", ModelSpec.parse({ name: "var_test", format: "java_block", cubes: [{ name: "a", from: [4, 0, 4], to: [12, 8, 12] }] }));
    savePaint("var_test", PaintProgram.parse({ palette: { c: "#ff0000" }, ops: [{ op: "fill", target: { cubes: "*" }, color: "c" }] }));
    saveVariant("var_test", "rosso", "base rossa");
    savePaint("var_test", PaintProgram.parse({ palette: { c: "#0000ff" }, ops: [{ op: "fill", target: { cubes: "*" }, color: "c" }] }));
    saveVariant("var_test", "blu");
    expect(listVariants("var_test").map((v) => v.name)).toEqual(["blu", "rosso"]);
    const red = buildProject("var_test", { paint: loadVariant("var_test", "rosso") }).model.textures[0].img;
    const blue = buildProject("var_test").model.textures[0].img;
    const firstOpaque = (img: typeof red) => {
      for (let y = 0; y < img.height; y++) for (let x = 0; x < img.width; x++) if (img.get(x, y)[3] > 0) return img.get(x, y);
      throw new Error("texture vuota");
    };
    expect(firstOpaque(red)[0]).toBe(255);
    expect(firstOpaque(blue)[2]).toBe(255);
    applyVariant("var_test", "rosso");
    expect(loadPaint("var_test").palette.c).toBe("#ff0000");
    expect(() => loadVariant("var_test", "../x")).toThrow();
  });

  it("segnala scatti e animazioni 'once' che non tornano alla posa di riposo", async () => {
    const { animationFlow, groundContact } = await import("../src/analyze/checks");
    const m = buildModel(wing()).model;
    m.animations = [
      { name: "hit", loop: "once", length: 1, bones: { WingTip: { rotation: [{ time: 0, value: [0, 0, 0] }, { time: 0.05, value: [0, 0, 120] }, { time: 1, value: [0, 0, 40] }] } } },
    ];
    const f = animationFlow(m);
    expect(f.some((x) => x.message.includes("scatto"))).toBe(true);
    expect(f.some((x) => x.message.includes("posa di riposo"))).toBe(true);
    const sunk = buildModel(ModelSpec.parse({ name: "s", format: "free", cubes: [{ name: "a", from: [-2, -4, -2], to: [2, 10, 2] }] })).model;
    expect(groundContact(sunk)[0].severity).toBe("warning");
  });
});
