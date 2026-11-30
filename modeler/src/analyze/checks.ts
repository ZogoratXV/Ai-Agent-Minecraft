import { apply, applyDir, euler, identity, multiply, rotateAround, type Mat4, type Vec3 } from "../core/math";
import { allGroups, walkCubes, type Animation, type Cube, type Group, type Model } from "../bbmodel/model";
import { checkAnimation, poseModel } from "../anim/animate";
import { groupMatrix } from "../render/geometry";
import { sample } from "../anim/animate";

/**
 * Controlli automatici per il revisore: errori ricorrenti che i clienti hanno segnalato a mano
 * (vuoti al gomito delle ali, punta più stretta della lama, presa dell'arma, ali troppo aperte).
 * Sono avvisi mirati e verificabili, non un sostituto della revisione visiva.
 */
export interface Finding {
  severity: "error" | "warning" | "info";
  area: "ali" | "giunti" | "lama" | "presa" | "animazioni" | "modello";
  message: string;
}

/* ---------- algebra ---------- */

function invert(m: Mat4): Mat4 {
  const a = m, inv = new Array<number>(16);
  inv[0] = a[5] * a[10] * a[15] - a[5] * a[11] * a[14] - a[9] * a[6] * a[15] + a[9] * a[7] * a[14] + a[13] * a[6] * a[11] - a[13] * a[7] * a[10];
  inv[4] = -a[4] * a[10] * a[15] + a[4] * a[11] * a[14] + a[8] * a[6] * a[15] - a[8] * a[7] * a[14] - a[12] * a[6] * a[11] + a[12] * a[7] * a[10];
  inv[8] = a[4] * a[9] * a[15] - a[4] * a[11] * a[13] - a[8] * a[5] * a[15] + a[8] * a[7] * a[13] + a[12] * a[5] * a[11] - a[12] * a[7] * a[9];
  inv[12] = -a[4] * a[9] * a[14] + a[4] * a[10] * a[13] + a[8] * a[5] * a[14] - a[8] * a[6] * a[13] - a[12] * a[5] * a[10] + a[12] * a[6] * a[9];
  inv[1] = -a[1] * a[10] * a[15] + a[1] * a[11] * a[14] + a[9] * a[2] * a[15] - a[9] * a[3] * a[14] - a[13] * a[2] * a[11] + a[13] * a[3] * a[10];
  inv[5] = a[0] * a[10] * a[15] - a[0] * a[11] * a[14] - a[8] * a[2] * a[15] + a[8] * a[3] * a[14] + a[12] * a[2] * a[11] - a[12] * a[3] * a[10];
  inv[9] = -a[0] * a[9] * a[15] + a[0] * a[11] * a[13] + a[8] * a[1] * a[15] - a[8] * a[3] * a[13] - a[12] * a[1] * a[11] + a[12] * a[3] * a[9];
  inv[13] = a[0] * a[9] * a[14] - a[0] * a[10] * a[13] - a[8] * a[1] * a[14] + a[8] * a[2] * a[13] + a[12] * a[1] * a[10] - a[12] * a[2] * a[9];
  inv[2] = a[1] * a[6] * a[15] - a[1] * a[7] * a[14] - a[5] * a[2] * a[15] + a[5] * a[3] * a[14] + a[13] * a[2] * a[7] - a[13] * a[3] * a[6];
  inv[6] = -a[0] * a[6] * a[15] + a[0] * a[7] * a[14] + a[4] * a[2] * a[15] - a[4] * a[3] * a[14] - a[12] * a[2] * a[7] + a[12] * a[3] * a[6];
  inv[10] = a[0] * a[5] * a[15] - a[0] * a[7] * a[13] - a[4] * a[1] * a[15] + a[4] * a[3] * a[13] + a[12] * a[1] * a[7] - a[12] * a[3] * a[5];
  inv[14] = -a[0] * a[5] * a[14] + a[0] * a[6] * a[13] + a[4] * a[1] * a[14] - a[4] * a[2] * a[13] - a[12] * a[1] * a[6] + a[12] * a[2] * a[5];
  inv[3] = -a[1] * a[6] * a[11] + a[1] * a[7] * a[10] + a[5] * a[2] * a[11] - a[5] * a[3] * a[10] - a[9] * a[2] * a[7] + a[9] * a[3] * a[6];
  inv[7] = a[0] * a[6] * a[11] - a[0] * a[7] * a[10] - a[4] * a[2] * a[11] + a[4] * a[3] * a[10] + a[8] * a[2] * a[7] - a[8] * a[3] * a[6];
  inv[11] = -a[0] * a[5] * a[11] + a[0] * a[7] * a[9] + a[4] * a[1] * a[11] - a[4] * a[3] * a[9] - a[8] * a[1] * a[7] + a[8] * a[3] * a[5];
  inv[15] = a[0] * a[5] * a[10] - a[0] * a[6] * a[9] - a[4] * a[1] * a[10] + a[4] * a[2] * a[9] + a[8] * a[1] * a[6] - a[8] * a[2] * a[5];
  const det = a[0] * inv[0] + a[1] * inv[4] + a[2] * inv[8] + a[3] * inv[12];
  if (Math.abs(det) < 1e-12) return identity();
  return inv.map((v) => v / det);
}

interface Placed {
  cube: Cube;
  bone: string;
  mat: Mat4;
  inv: Mat4;
  lo: Vec3;
  hi: Vec3;
}

function placeCubes(m: Model): Placed[] {
  const out: Placed[] = [];
  walkCubes(m.outline, (c, chain) => {
    if (!chain.length) return;
    let mat: Mat4 = identity();
    for (const g of chain) mat = multiply(mat, groupMatrix(g));
    mat = multiply(mat, rotateAround(c.origin, c.rotation));
    const i = c.inflate;
    const lo = [0, 1, 2].map((k) => Math.min(c.from[k], c.to[k]) - i) as Vec3;
    const hi = [0, 1, 2].map((k) => Math.max(c.from[k], c.to[k]) + i) as Vec3;
    out.push({ cube: c, bone: chain[chain.length - 1].name, mat, inv: invert(mat), lo, hi });
  });
  return out;
}

const worldBox = (p: Placed): [Vec3, Vec3] => {
  const xs = [0, 1, 2].map(() => [Infinity, -Infinity]);
  for (const x of [p.lo[0], p.hi[0]]) for (const y of [p.lo[1], p.hi[1]]) for (const z of [p.lo[2], p.hi[2]]) {
    const w = apply(p.mat, [x, y, z]);
    for (let k = 0; k < 3; k++) { xs[k][0] = Math.min(xs[k][0], w[k]); xs[k][1] = Math.max(xs[k][1], w[k]); }
  }
  return [xs.map((v) => v[0]) as Vec3, xs.map((v) => v[1]) as Vec3];
};

/** Distanza di un punto mondo dal parallelepipedo (nel suo sistema locale). */
function distToBox(p: Placed, w: Vec3): number {
  const l = apply(p.inv, w);
  let d2 = 0;
  for (let k = 0; k < 3; k++) {
    const d = Math.max(p.lo[k] - l[k], 0, l[k] - p.hi[k]);
    d2 += d * d;
  }
  return Math.sqrt(d2);
}

/* ---------- vuoti ai giunti ---------- */

/**
 * Coppie di cubi di bone diversi che a riposo si sovrappongono (es. le due metà di un'ala divise al gomito).
 * Il contorno di ciascuno che a riposo cade dentro l'altro deve restare vicino all'altro in ogni posa: se si
 * allontana, fra i due pezzi si apre un vuoto visibile.
 */
/**
 * Campioni sul piano medio di un cubo sottile (coordinate locali), a passo regolare. Se il piano è sottile in Z e ha
 * una texture, tiene solo i punti con texel opaco: i vuoti fra le piume non contano come superficie visibile.
 */
function planeSamples(p: Placed, m: Model, step = 1): Vec3[] {
  const ext = [p.hi[0] - p.lo[0], p.hi[1] - p.lo[1], p.hi[2] - p.lo[2]];
  const k = ext.indexOf(Math.min(...ext));
  const [u, v] = [0, 1, 2].filter((i) => i !== k);
  const out: Vec3[] = [];
  const nu = Math.max(1, Math.ceil(ext[u] / step)), nv = Math.max(1, Math.ceil(ext[v] / step));
  const face = k === 2 ? p.cube.faces.north ?? p.cube.faces.south : undefined;
  const tex = face && face.texture !== null ? m.textures[face.texture] : undefined;
  const south = !p.cube.faces.north && !!p.cube.faces.south;
  for (let i = 0; i <= nu; i++)
    for (let j = 0; j <= nv; j++) {
      const q: Vec3 = [0, 0, 0];
      q[k] = (p.lo[k] + p.hi[k]) / 2;
      q[u] = p.lo[u] + (ext[u] * i) / nu;
      q[v] = p.lo[v] + (ext[v] * j) / nv;
      if (face && tex) {
        const fx = (q[0] - p.lo[0]) / Math.max(1e-6, ext[0]), fy = (p.hi[1] - q[1]) / Math.max(1e-6, ext[1]);
        const tu = south ? fx : 1 - fx;
        const px = Math.min(tex.img.width - 1, Math.max(0, Math.floor(((face.uv[0] + (face.uv[2] - face.uv[0]) * tu) * tex.img.width) / tex.uvWidth)));
        const py = Math.min(tex.img.height - 1, Math.max(0, Math.floor(((face.uv[1] + (face.uv[3] - face.uv[1]) * fy) * tex.img.height) / tex.uvHeight)));
        if (tex.img.get(px, py)[3] < 128) continue;
      }
      out.push(q);
    }
  return out;
}

/** Distanza (in pianta frontale XY, cioè come si vede da davanti/dietro) dal punto alla superficie dell'altro piano. */
function gapXY(w: Vec3, samples: Vec3[], mat: Mat4): number {
  let best = Infinity;
  for (const q of samples) {
    const t = apply(mat, q);
    const d = (t[0] - w[0]) ** 2 + (t[1] - w[1]) ** 2;
    if (d < best) best = d;
  }
  return Math.sqrt(best);
}

const thin = (p: Placed) => Math.min(p.hi[0] - p.lo[0], p.hi[1] - p.lo[1], p.hi[2] - p.lo[2]) <= 1.25;

/** Piano medio di un cubo sottile in coordinate mondo: normale e distanza dall'origine. */
function plane(p: Placed): { n: Vec3; d: number } {
  const ext = [p.hi[0] - p.lo[0], p.hi[1] - p.lo[1], p.hi[2] - p.lo[2]];
  const k = ext.indexOf(Math.min(...ext));
  const e: Vec3 = [0, 0, 0];
  e[k] = 1;
  const n = applyDir(p.mat, e);
  const l = Math.hypot(...n) || 1;
  const nn: Vec3 = [n[0] / l, n[1] / l, n[2] / l];
  const c = apply(p.mat, [(p.lo[0] + p.hi[0]) / 2, (p.lo[1] + p.hi[1]) / 2, (p.lo[2] + p.hi[2]) / 2]);
  return { n: nn, d: nn[0] * c[0] + nn[1] * c[1] + nn[2] * c[2] };
}
function coplanar(a: Placed, b: Placed): boolean {
  const pa = plane(a), pb = plane(b);
  const dot = pa.n[0] * pb.n[0] + pa.n[1] * pb.n[1] + pa.n[2] * pb.n[2];
  const sgn = dot < 0 ? -1 : 1;
  return Math.abs(dot) > 0.97 && Math.abs(pa.d - sgn * pb.d) < 0.8;
}

export function jointGaps(m: Model, tolerance = 4): Finding[] {
  const anims = m.animations ?? [];
  if (!anims.length) return [];
  const rest = placeCubes(m);
  const boxes = rest.map(worldBox);
  const pairs: { a: number; b: number; edgesA: Vec3[]; edgesB: Vec3[]; sa: Vec3[]; sb: Vec3[] }[] = [];
  for (let i = 0; i < rest.length; i++)
    for (let j = i + 1; j < rest.length; j++) {
      if (rest[i].bone === rest[j].bone) continue;
      // solo piani sottili (le metà di un'ala, una tela divisa): i volumi di armatura che si toccano non sono giunti
      if (!thin(rest[i]) || !thin(rest[j]) || !coplanar(rest[i], rest[j])) continue;
      const [al, ah] = boxes[i], [bl, bh] = boxes[j];
      // sovrapposizione 3D a riposo (con 0.3 di margine): un contatto di sola faccia non basta, serve un giunto "a cerniera"
      if (!([0, 1, 2] as const).every((k) => al[k] <= bh[k] + 0.3 && bl[k] <= ah[k] + 0.3)) continue;
      const sa = planeSamples(rest[i], m), sb = planeSamples(rest[j], m);
      const inside = (src: Placed, smp: Vec3[], dst: Placed): Vec3[] => smp.filter((q) => distToBox(dst, apply(src.mat, q)) < 0.3);
      // del contorno interessa solo il lato rivolto verso l'altro pezzo (es. il bordo esterno della metà interna dell'ala)
      const centre = (q: Placed) => apply(q.mat, [(q.lo[0] + q.hi[0]) / 2, (q.lo[1] + q.hi[1]) / 2, (q.lo[2] + q.hi[2]) / 2]);
      const ca = centre(rest[i]), cb = centre(rest[j]);
      const facing = (src: Placed, pts: Vec3[], from: Vec3, to: Vec3): Vec3[] => {
        if (!pts.length) return pts;
        const dir: Vec3 = [to[0] - from[0], to[1] - from[1], 0];
        const len = Math.hypot(dir[0], dir[1]) || 1;
        const proj = (q: Vec3) => { const w = apply(src.mat, q); return (w[0] * dir[0] + w[1] * dir[1]) / len; };
        const top = Math.max(...pts.map(proj));
        return pts.filter((q) => proj(q) >= top - 1.5);
      };
      const edgesA = facing(rest[i], inside(rest[i], sa, rest[j]), ca, cb), edgesB = facing(rest[j], inside(rest[j], sb, rest[i]), cb, ca);
      if (edgesA.length >= 3 && edgesB.length >= 3) pairs.push({ a: i, b: j, edgesA, edgesB, sa, sb });
    }
  if (!pairs.length) return [];

  const worst = new Map<string, { gap: number; anim: string; t: number; restGap: number }>();
  for (const anim of anims) {
    const steps = Math.max(12, Math.round(anim.length * 16));
    for (let s = 0; s <= steps; s++) {
      const t = (anim.length * s) / steps;
      const posed = placeCubes(poseModel(m, anim, t));
      for (const pr of pairs) {
        const A = posed[pr.a], B = posed[pr.b];
        const g1 = Math.max(0, ...pr.edgesA.map((p) => gapXY(apply(A.mat, p), pr.sb, B.mat)));
        const g2 = Math.max(0, ...pr.edgesB.map((p) => gapXY(apply(B.mat, p), pr.sa, A.mat)));
        const gap = Math.max(g1, g2);
        const key = `${pr.a}|${pr.b}`;
        const cur = worst.get(key);
        if (!cur || gap > cur.gap) worst.set(key, { gap, anim: anim.name, t, restGap: 0 });
      }
    }
  }
  const out: Finding[] = [];
  for (const [key, w] of worst) {
    if (w.gap <= tolerance) continue;
    const [a, b] = key.split("|").map(Number);
    out.push({
      severity: w.gap > tolerance * 2 ? "error" : "warning",
      area: /wing|ala/i.test(rest[a].bone + rest[b].bone) ? "ali" : "giunti",
      message: `Giunto che si apre: '${rest[a].cube.name}' (${rest[a].bone}) e '${rest[b].cube.name}' (${rest[b].bone}) a riposo si sovrappongono, ma in '${w.anim}' a ${w.t.toFixed(2)}s il contorno dell'uno dista ${w.gap.toFixed(1)} unità dall'altro visto da davanti/dietro: si vede un vuoto. Riduci la rotazione di quel bone o allarga la sovrapposizione.`,
    });
  }
  return out;
}

/* ---------- ampiezza delle ali ---------- */

export function wingAmplitude(m: Model, limits = { wing: 30, tip: 15 }): Finding[] {
  const out: Finding[] = [];
  const names = new Set(allGroups(m.outline).map((g) => g.name));
  for (const a of m.animations ?? [])
    for (const [bone, tr] of Object.entries(a.bones)) {
      if (!names.has(bone) || !/wing/i.test(bone)) continue;
      const tip = /tip|low/i.test(bone);
      const limit = tip ? limits.tip : limits.wing;
      let max = 0, at = 0;
      for (const k of tr.rotation ?? []) if (Math.abs(k.value[2]) > max) { max = Math.abs(k.value[2]); at = k.time; }
      if (max > limit)
        out.push({ severity: "warning", area: "ali", message: `'${a.name}': ${bone} arriva a ${max.toFixed(0)}° su Z a ${at}s (limite consigliato ${limit}°${tip ? " per le punte" : ""}). Aperture ampie lasciano vuoti e il cliente le ha già bocciate.` });
    }
  return out;
}

/* ---------- punta vs lama ---------- */

export function bladeTips(m: Model): Finding[] {
  const out: Finding[] = [];
  const cubes: Cube[] = [];
  walkCubes(m.outline, (c) => cubes.push(c));
  const size = (c: Cube): Vec3 => [Math.abs(c.to[0] - c.from[0]), Math.abs(c.to[1] - c.from[1]), Math.abs(c.to[2] - c.from[2])];
  for (const tip of cubes.filter((c) => /tip/i.test(c.name) && /blade|lama|spear|spada/i.test(c.name) && Math.abs(c.rotation[2]) % 90 === 45)) {
    // la lama di cui è la punta: stesso nome senza "_tip"; in mancanza, l'unica lama dritta del modello. Con più strati
    // (filo/listello/anima) non si indovina: si salta, meglio nessun avviso che un falso allarme.
    const straight = cubes.filter((c) => c !== tip && /blade|lama|edge/i.test(c.name) && !/tip/i.test(c.name) && Math.abs(c.rotation[2]) < 1);
    const exact = cubes.find((c) => c.name === tip.name.replace(/_?tip.*$/i, "") && Math.abs(c.rotation[2]) < 1);
    const blade = exact ?? (straight.length === 1 ? straight[0] : undefined);
    if (!blade) continue;
    const bs = size(blade), ts = size(tip);
    if (ts[2] < bs[2] * 0.95) out.push({ severity: "warning", area: "lama", message: `La punta '${tip.name}' è spessa ${ts[2]} contro ${bs[2]} della lama '${blade.name}': a lato sembra più fine.` });
    // larghezza del rombo all'altezza della spalla della lama: deve coincidere con la larghezza della lama (né sporgere né restringere)
    const half = (ts[0] * Math.SQRT2) / 2;
    const cy = (tip.origin?.[1] ?? (tip.from[1] + tip.to[1]) / 2);
    const top = Math.max(blade.from[1], blade.to[1]);
    // il punto più largo del rombo (2·half) sta al centro: se cade SOTTO la spalla, dentro l'altezza della lama, e supera la larghezza della lama
    // sporge dai fianchi (lo nasconde solo il ritaglio della texture, ma la geometria spunta di profilo e dal retro)
    // (solo per la lama più larga: negli strati interni di una lama a più strati il rombo è coperto dallo strato più largo)
    const innerLayer = straight.some((c) => size(c)[0] > bs[0] + 0.01);
    if (!innerLayer && cy < top - 0.01 && half * 2 > bs[0] + 0.1)
      out.push({ severity: "warning", area: "lama", message: `Il punto più largo della punta '${tip.name}' (${(half * 2).toFixed(2)}) cade sotto la spalla, dentro la lama '${blade.name}' larga ${bs[0]}: sporge di ${((half * 2 - bs[0]) / 2).toFixed(2)} per lato. Centra il rombo sulla spalla e scegli larghezza della lama ≥ diagonale (es. lama 5 con lato 3.5 → 4.95).` });
    const w = 2 * Math.max(0, half - Math.abs(top - cy));
    if (w > bs[0] + 0.35) out.push({ severity: "warning", area: "lama", message: `La punta '${tip.name}' alla spalla della lama '${blade.name}' è larga ${w.toFixed(2)} contro ${bs[0]}: sporge dai fianchi. Riduci il lato del rombo o abbassalo.` });
    else if (w < bs[0] - 0.5) out.push({ severity: "warning", area: "lama", message: `La punta '${tip.name}' alla spalla della lama '${blade.name}' è larga ${w.toFixed(2)} contro ${bs[0]}: è più stretta della lama, la lama sporge ai lati della punta. Alza il rombo o aumenta il lato.` });
  }
  return out;
}

/* ---------- presa delle armi dei mob ---------- */

export function weaponGrip(m: Model): Finding[] {
  const out: Finding[] = [];
  const walk = (nodes: Model["outline"], chain: Group[]) => {
    for (const n of nodes) {
      if (n.kind !== "group") continue;
      const c = [...chain, n.group];
      if (/sword|spear|weapon|staff|censer|mace|axe|bow/i.test(n.group.name) && chain.length) {
        let mat: Mat4 = identity();
        for (const g of c) mat = multiply(mat, euler(g.rotation));
        // matrice di rotazione composta ≈ identità se il bone annulla la rotazione del braccio
        const tilt = Math.acos(Math.min(1, Math.max(-1, (mat[0] + mat[5] + mat[10] - 1) / 2))) * (180 / Math.PI);
        if (tilt > 2 && chain.some((g) => g.rotation.some((v) => Math.abs(v) > 1)))
          out.push({ severity: "warning", area: "presa", message: `Il bone '${n.group.name}' non annulla la rotazione di riposo del braccio (inclinazione residua ${tilt.toFixed(0)}°): l'arma può uscire storta dal pugno. Imposta la sua rotazione come inversa esatta di quella del braccio e metti l'inclinazione voluta sui cubi.` });
      }
      walk(n.children, c);
    }
  };
  walk(m.outline, []);
  return out;
}

/* ---------- animazioni ---------- */

export function animationSanity(m: Model): Finding[] {
  const out: Finding[] = [];
  const anims: Animation[] = m.animations ?? [];
  for (const a of anims) for (const msg of checkAnimation(m, a)) out.push({ severity: "error", area: "animazioni", message: msg });
  return out;
}

/* ---------- ritmo e chiusura delle animazioni ---------- */

export function animationFlow(m: Model): Finding[] {
  const out: Finding[] = [];
  for (const a of m.animations ?? []) {
    for (const [bone, tr] of Object.entries(a.bones)) {
      // scatti: rotazioni enormi in pochissimo tempo (a meno di un keyframe "step" voluto)
      const k = [...(tr.rotation ?? [])].sort((x, y) => x.time - y.time);
      for (let i = 1; i < k.length; i++) {
        if (k[i].interp === "step") continue;
        const dt = Math.max(0.001, k[i].time - k[i - 1].time);
        const rate = Math.max(...[0, 1, 2].map((j) => Math.abs(k[i].value[j] - k[i - 1].value[j]))) / dt;
        if (rate > 1800) out.push({ severity: "warning", area: "animazioni", message: `'${a.name}': ${bone} ruota di ${(rate * dt).toFixed(0)}° in ${dt.toFixed(2)}s (${rate.toFixed(0)}°/s): scatto troppo brusco, aggiungi un keyframe intermedio o allunga il tratto.` });
      }
      // le animazioni "once" devono finire sulla posa di riposo, altrimenti il mob "salta" quando torna all'idle (death escluso)
      if (a.loop === "once") {
        const end = (["rotation", "position"] as const).flatMap((ch) => sample(tr[ch], a.length, [0, 0, 0]).map((v) => (ch === "rotation" ? Math.abs(v) / 3 : Math.abs(v))));
        if (Math.max(0, ...end) > 1.5) out.push({ severity: "warning", area: "animazioni", message: `'${a.name}' (once) finisce con ${bone} fuori dalla posa di riposo: al passaggio a idle il mob scatta. Riporta il bone a 0 prima della fine.` });
      }
    }
  }
  return out;
}

/* ---------- altezza dal suolo ---------- */

export function groundContact(m: Model): Finding[] {
  let minY = Infinity;
  walkCubes(m.outline, (c, chain) => {
    if (chain.some((g) => /wing|chain|halo|hitbox/i.test(g.name))) return;
    for (const v of [c.from[1], c.to[1]]) minY = Math.min(minY, v);
  });
  if (!Number.isFinite(minY)) return [];
  if (minY < -0.5) return [{ severity: minY < -1.5 ? "warning" : "info", area: "modello", message: `Il modello scende a y=${minY.toFixed(1)}, sotto il suolo: i piedi affondano nel terreno. Alzalo a y=0.` }];
  if (minY > 1.5) return [{ severity: "info", area: "modello", message: `Il punto più basso (escluse ali e catene) è a y=${minY.toFixed(1)}: il mob galleggia. Va bene solo se è volutamente in volo; altrimenti abbassalo a y=0.` }];
  return [];
}

/** Tutti i controlli automatici. */
export function reviewChecks(m: Model, output: "model" | "sprite" | "armor_layer" = "model"): Finding[] {
  if (output !== "model") return [];
  return [...bladeTips(m), ...weaponGrip(m), ...animationSanity(m), ...animationFlow(m), ...wingAmplitude(m), ...jointGaps(m), ...(m.format === "java_block" ? [] : groundContact(m))];
}
