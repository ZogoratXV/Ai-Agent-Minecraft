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
