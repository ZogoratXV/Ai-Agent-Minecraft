import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { allGroups, type Animation, type Model } from "../bbmodel/model";
import { buildProject, exportProject, projectDir } from "../project";

/**
 * Pacchetto server (ModelEngine + MythicMobs) generato da un progetto con animazioni.
 * Contiene tutte le correzioni imparate in produzione:
 * - mob normale (niente bossbar salvo --boss), base che non brucia al sole (VINDICATOR + PreventSunburn);
 * - danni ambientali annullati con cancelevent (azzerarli soltanto lascia il modello rosso in ModelEngine);
 * - tag h_head sulla testa, bone hitbox invisibile, formato "free";
 * - skill solo per le animazioni che esistono davvero, con i tempi dell'impatto ricavati dai keyframe.
 */
export interface PackOptions {
  id?: string;
  display?: string;
  type?: string;
  health?: number;
  damage?: number;
  armor?: number;
  speed?: number;
  boss?: boolean;
  /** colore del nome (codici &) */
  color?: string;
}

const WEAPON = /sword|spear|weapon|staff|censer|mace|axe|bow/i;
const pascal = (s: string) => s.split(/[^a-z0-9]+/i).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join("");
const tick = (sec: number) => Math.max(1, Math.round(sec * 20));

/** Istante dell'impatto: fine del tratto in cui l'arma (o il corpo) si muove più veloce. */
export function impactTime(a: Animation | undefined): number | undefined {
  if (!a) return undefined;
  let best = { rate: 0, t: a.length * 0.4 };
  for (const [bone, tr] of Object.entries(a.bones)) {
    if (!WEAPON.test(bone)) continue;
    const k = [...(tr.rotation ?? [])].sort((x, y) => x.time - y.time);
    for (let i = 1; i < k.length; i++) {
      const dt = Math.max(0.01, k[i].time - k[i - 1].time);
      const rate = Math.max(...[0, 1, 2].map((j) => Math.abs(k[i].value[j] - k[i - 1].value[j]))) / dt;
      if (rate > best.rate && k[i].time < a.length * 0.9) best = { rate, t: k[i].time };
    }
  }
  return best.t;
}

interface Bounds { height: number; halfWidth: number }
function hitboxBounds(m: Model): Bounds {
  let height = 0, half = 0;
  const walk = (nodes: Model["outline"], skip: boolean) => {
    for (const n of nodes) {
      if (n.kind === "group") walk(n.children, skip || /wing|chain|halo|arm|sword|spear|censer|weapon|staff/i.test(n.group.name));
      else if (!skip) {
        height = Math.max(height, n.cube.from[1], n.cube.to[1]);
        half = Math.max(half, Math.abs(n.cube.from[0]), Math.abs(n.cube.to[0]));
      }
    }
  };
  walk(m.outline, false);
  return { height, halfWidth: half };
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function blueprint(project: string, model: Model, b: Bounds): any {
  const file = path.join(projectDir(project), "export", `${model.name.replace(/[^a-z0-9_\-]/gi, "_").toLowerCase()}.bbmodel`);
  const bb = JSON.parse(fs.readFileSync(file, "utf8"));
  bb.meta = { ...bb.meta, model_format: "free" };
  const rename = (n: any) => {
    if (n.name === "Head") n.name = "h_head";
    for (const c of n.children ?? []) if (typeof c === "object") rename(c);
  };
  for (const n of bb.outliner) if (typeof n === "object") rename(n);
  for (const a of bb.animations ?? []) for (const an of Object.values<any>(a.animators ?? {})) if (an.name === "Head") an.name = "h_head";
  // bone hitbox: invisibile, definisce la hitbox del mob in ModelEngine
  const w = Math.min(24, Math.max(12, Math.round(b.halfWidth * 2 + 6))), half = w / 2;
  const cu = crypto.randomUUID(), gu = crypto.randomUUID();
  const face = { uv: [0, 0, 1, 1], texture: 0 };
  bb.elements.push({
    name: "hitbox", type: "cube", uuid: cu, from: [-half, 0, -half], to: [half, Math.round(b.height), half], origin: [0, 0, 0], rotation: [0, 0, 0], inflate: 0, box_uv: false,
    rescale: false, locked: false, export: true, visibility: true, faces: Object.fromEntries(["north", "east", "south", "west", "up", "down"].map((d) => [d, { ...face }])),
  });
  bb.outliner.push({ name: "hitbox", uuid: gu, origin: [0, 0, 0], rotation: [0, 0, 0], export: true, isOpen: false, visibility: true, autouv: 0, children: [cu] });
  return bb;
}

const ENV_CAUSES = ["FIRE", "FIRE_TICK", "LAVA", "HOT_FLOOR", "FALL", "SUFFOCATION", "DROWNING", "CONTACT", "FREEZE", "CRAMMING"];

export interface PackResult {
  dir: string;
  zip?: string;
  files: string[];
  notes: string[];
}

export function buildPack(project: string, o: PackOptions = {}): PackResult {
  exportProject(project);
  const model = buildProject(project).model;
  const notes: string[] = [];
  const anims = new Map((model.animations ?? []).map((a) => [a.name, a]));
  if (!anims.size) throw new Error(`Il progetto '${project}' non ha animazioni: crea prima le animazioni (idle, walk, attack, death...).`);
  for (const need of ["idle", "walk", "death"]) if (!anims.has(need)) notes.push(`Manca l'animazione '${need}': ModelEngine la usa in automatico, il mob ne resterà senza.`);

  const mid = model.name.replace(/[^a-z0-9_]/gi, "_").toLowerCase();
  const mob = o.id ?? pascal(mid);
  const sk = pascal(mid);
  const type = o.type ?? "VINDICATOR";
  if (/ZOMBIE|SKELETON|STRAY|DROWNED|PHANTOM|HUSK/i.test(type) && !/VINDICATOR/i.test(type)) notes.push(`La base ${type} può prendere fuoco al sole (PreventSunburn aiuta ma non sempre basta): consigliato VINDICATOR.`);
  const display = o.display ?? pascal(mid).replace(/([a-z])([A-Z])/g, "$1 $2");
  const names = allGroups(model.outline).map((g) => g.name);
  if (!names.includes("Head")) notes.push("Nessun bone 'Head': il mob non girerà la testa (serve un bone chiamato Head, esportato come h_head).");
  const b = hitboxBounds(model);

  const dir = path.join(projectDir(project), "server_pack");
  fs.rmSync(dir, { recursive: true, force: true });
  const bp = path.join(dir, "plugins", "ModelEngine", "blueprints"), mobs = path.join(dir, "plugins", "MythicMobs", "mobs"), skills = path.join(dir, "plugins", "MythicMobs", "skills");
  for (const d of [bp, mobs, skills]) fs.mkdirSync(d, { recursive: true });

  fs.writeFileSync(path.join(bp, `${mid}.bbmodel`), JSON.stringify(blueprint(project, model, b)));

  const L = (a: Animation | undefined) => (a ? tick(a.length) : 0);
  const hit = (name: string) => tick(impactTime(anims.get(name)) ?? 0.4 * (anims.get(name)?.length ?? 1));

  /* ---- skill ---- */
  const S: string[] = [`# Skill di ${display}. I delay (tick, 20 al secondo) seguono i keyframe delle animazioni: verifica l'impatto in gioco.`, ""];
  const mobSkills: string[] = [`  - model{mid=${mid}} @self ~onSpawn`];
  const dmg = o.damage ?? 8;
  if (anims.has("spawn")) {
    S.push(`${sk}_Spawn:`, "  Skills:", `  - state{mid=${mid};s=spawn;li=0;lo=5} @self`, `  - potion{type=SLOWNESS;duration=${L(anims.get("spawn"))};level=10;hasParticles=false} @self`, "  - sound{s=block.beacon.activate;v=1.5;p=0.8} @self", "");
    mobSkills.push(`  - skill{s=${sk}_Spawn} @self ~onSpawn`);
  }
  if (anims.has("attack")) {
    const t = hit("attack");
    S.push(
      `# attacco base (animazione "attack", ${anims.get("attack")!.length}s): impatto a ${t} tick`,
      `${sk}_Slash:`, "  Cooldown: 1", "  Skills:", `  - state{mid=${mid};s=attack;li=2;lo=4} @self`, "  - sound{s=entity.player.attack.sweep;v=1;p=0.7} @self", `  - delay ${t}`, `  - skill{s=${sk}_SlashHit} @target`, "",
      `${sk}_SlashHit:`, "  TargetConditions:", "  - distance{d=<4.5} true", "  Skills:", `  - damage{a=${dmg}}`, "  - throw{velocity=3;velocityY=1.5}", "  - particle{p=crit;a=15;y=1}", "",
    );
    mobSkills.push("  # il danno vanilla viene annullato e applicato a tempo con l'animazione", "  - cancelevent ~onAttack", `  - skill{s=${sk}_Slash} @target ~onAttack`);
  } else notes.push("Manca 'attack': il mob usa il colpo vanilla senza animazione.");
  if (anims.has("attack2")) {
    const t = hit("attack2");
    S.push(
      `# attacco 2 (animazione "attack2", ${anims.get("attack2")!.length}s): impatto a ${t} tick`,
      `${sk}_Slam:`, "  Cooldown: 10", "  Conditions:", "  - targetwithin{d=7} true", "  Skills:", `  - state{mid=${mid};s=attack2;li=2;lo=5} @self`, `  - potion{type=SLOWNESS;duration=${Math.min(L(anims.get("attack2")), t + 10)};level=10;hasParticles=false} @self`, `  - delay ${t}`, "  - sound{s=entity.generic.explode;v=1.2;p=1.2} @self", "  - particle{p=explosion;a=3;hs=1;vs=0.2} @self", `  - skill{s=${sk}_SlamHit} @PlayersInRadius{r=4.5}`, "",
      `${sk}_SlamHit:`, "  Skills:", `  - damage{a=${Math.round(dmg * 1.3)}}`, "  - throw{velocity=7;velocityY=3.5}", "",
    );
    mobSkills.push(`  - skill{s=${sk}_Slam} @target ~onTimer:40`);
  }
  if (anims.has("fly")) {
    S.push(
      `# volo (animazione "fly") quando il bersaglio è lontano`, `${sk}_Flight:`, "  Cooldown: 18", "  Conditions:", "  - targetnotwithin{d=8} true", "  Skills:", `  - state{mid=${mid};s=fly;li=4;lo=6} @self`, "  - sound{s=entity.phantom.flap;v=2;p=0.8} @self", "  - leap{velocity=150} @target", "  - potion{type=SLOW_FALLING;duration=24;level=1;hasParticles=false} @self", "  - delay 24", `  - state{mid=${mid};s=fly;r=true} @self`, "",
    );
    mobSkills.push(`  - skill{s=${sk}_Flight} @target ~onTimer:60`);
  }
  S.push(`${sk}_Death:`, "  Skills:", "  - sound{s=entity.wither.death;v=1.2;p=1.4} @self", "  - particle{p=smoke;a=80;hs=1.2;vs=1.5;s=0.06;y=1.2} @self", "");
  mobSkills.push(...ENV_CAUSES.map((c) => `  - cancelevent{sync=true} @self ~onDamaged ?damagecause{cause=${c}}`), `  - skill{s=${sk}_Death} @self ~onDeath`);
  fs.writeFileSync(path.join(skills, `${mid}_skills.yml`), S.join("\n"));

  /* ---- mob ---- */
  const M = [
    `# ${display} — ${o.boss ? "boss" : "mob normale"} (MythicMobs + ModelEngine)`,
    `# Base ${type}${/VINDICATOR/i.test(type) ? ": nessuna logica di bruciatura al sole" : ""}. Spawn: /mm mobs spawn ${mob}`,
    `${mob}:`,
    `  Type: ${type}`,
    `  Display: '${o.color ?? "&f"}&l${display}'`,
    `  Health: ${o.health ?? 100}`,
    `  Damage: ${dmg}`,
    `  Armor: ${o.armor ?? 6}`,
    ...(o.boss ? ["  BossBar:", "    Enabled: true", `    Title: '${o.color ?? "&f"}&l${display}'`, "    Range: 48", "    Color: WHITE", "    Style: SEGMENTED_10"] : []),
    "  Options:",
    `    MovementSpeed: ${o.speed ?? 0.25}`,
    "    FollowRange: 40",
    "    KnockbackResistance: 1",
    "    PreventSunburn: true",
    "    PreventRandomEquipment: true",
    "    PreventItemPickup: true",
    "    PreventOtherDrops: true",
    "    Silent: true",
    ...(o.boss ? ["    Despawn: false"] : []),
    "  # immune ai danni ambientali (la caduta del salto/volo, fuoco, lava...): sotto vengono anche annullati",
    "  DamageModifiers:",
    ...["FALL", "FIRE", "FIRE_TICK", "LAVA", "HOT_FLOOR", "SUFFOCATION", "DROWNING", "CONTACT"].map((c) => `  - ${c} 0`),
    "  AIGoalSelectors:", "  - clear", "  - meleeattack", "  - randomstroll", "  - lookatplayers",
    "  AITargetSelectors:", "  - clear", "  - attacker", "  - players",
    "  Skills:",
    ...mobSkills,
    "",
  ];
  fs.writeFileSync(path.join(mobs, `${mid}.yml`), M.join("\n"));

  /* ---- guida ---- */
  fs.writeFileSync(
    path.join(dir, "LEGGIMI.md"),
    [
      `# ${display} — pacchetto per il server (ModelEngine + MythicMobs)`,
      "",
      "## Installazione",
      "1. Copia il contenuto di `plugins/` nella cartella `plugins/` del server.",
      "2. `meg reload` (genera il resource pack: mandalo ai giocatori), poi `mm reload`.",
      `3. Se ne esistono di vecchi nel mondo: \`/mm mobs kill ${mob}\`. Evoca con \`/mm mobs spawn ${mob}\`.`,
      "",
      "## Il mob",
      `- ${o.boss ? "Boss con bossbar." : "Mob normale: niente bossbar, despawn standard."} Base ${type}, PreventSunburn attivo.`,
      "- Danni ambientali annullati (caduta, fuoco, lava, soffocamento, annegamento, cactus, gelo): lo feriscono solo giocatori e mob.",
      `- Bone \`h_head\` per lo sguardo, bone \`hitbox\` invisibile (${Math.min(24, Math.max(12, Math.round(b.halfWidth * 2 + 6)))}×${Math.round(b.height)} unità, modificabile in Blockbench).`,
      `- Animazioni: ${[...anims.keys()].join(", ")}. idle/walk/death partono da sole; le altre sono lanciate dalle skill.`,
      `- Vita ${o.health ?? 100}, armatura ${o.armor ?? 6}, danno ${dmg}, velocità ${o.speed ?? 0.25}: modificabili in \`mobs/${mid}.yml\`.`,
      "- I tempi degli impatti sono ricavati dai keyframe: se in gioco il colpo arriva presto o tardi, cambia il `delay` (tick) nel file skill.",
      "- Se la tua versione di ModelEngine non accetta `state{...}`, usa il comando animazione della sua wiki (es. `animation{...}`).",
      ...(notes.length ? ["", "## Note", ...notes.map((n) => `- ${n}`)] : []),
      "",
    ].join("\n"),
  );

  const files = ["plugins/ModelEngine/blueprints/" + `${mid}.bbmodel`, `plugins/MythicMobs/mobs/${mid}.yml`, `plugins/MythicMobs/skills/${mid}_skills.yml`, "LEGGIMI.md"];
  let zip: string | undefined;
  try {
    zip = path.join(projectDir(project), `${mid}_server_pack.zip`);
    fs.rmSync(zip, { force: true });
    execFileSync("zip", ["-qr", zip, "plugins", "LEGGIMI.md"], { cwd: dir });
  } catch {
    zip = undefined;
    notes.push("Comando `zip` non disponibile: archivia a mano la cartella server_pack/.");
  }
  return { dir, zip, files, notes };
}
