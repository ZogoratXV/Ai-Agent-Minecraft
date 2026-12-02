import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { CODE_ROOT, ROOT } from "../analyze/style";
import { buildProject, PROJECTS_DIR } from "../project";
import { closeRenderer, renderViews } from "../render/render";
import { buildItemsAdderPack, loadConfig, MATERIALS, resolveEntries, saveConfig, scanProjects, slug, type Config } from "../itemsadder/pack";

const UI = path.join(CODE_ROOT, "src", "app", "ui.html");
const THUMBS = path.join(ROOT, ".cache", "thumbs");

/** Le anteprime si generano una alla volta (un solo browser headless) e si tengono in cache finché l'export non cambia. */
let queue: Promise<unknown> = Promise.resolve();
function thumb(project: string): Promise<Buffer | null> {
  const run = async (): Promise<Buffer | null> => {
    const exp = path.join(PROJECTS_DIR, project, "export");
    if (!fs.existsSync(exp)) return null;
    const newest = Math.max(...fs.readdirSync(exp).map((f) => fs.statSync(path.join(exp, f)).mtimeMs), 0);
    const cache = path.join(THUMBS, `${project}.png`);
    if (fs.existsSync(cache) && fs.statSync(cache).mtimeMs >= newest) return fs.readFileSync(cache);
    try {
      const st = buildProject(project);
      const draw = () => renderViews(st.model, { views: [{ label: "", dir: [-0.6, 0.35, -1] }], cols: 1, cell: 220 });
      let png: Buffer;
      try {
        png = await draw();
      } catch {
        // il browser headless può chiudersi: lo riavvio e riprovo una volta
        await closeRenderer();
        png = await draw();
      }
      fs.mkdirSync(THUMBS, { recursive: true });
      fs.writeFileSync(cache, png);
      return png;
    } catch (e) {
      console.error(`anteprima ${project}: ${(e as Error).message}`);
      // armor_layer (formato free senza anteprima 3D): mostra la texture
      const png = fs.readdirSync(exp).find((f) => f.endsWith(".png"));
      return png ? fs.readFileSync(path.join(exp, png)) : null;
    }
  };
  const p = queue.then(run, run);
  queue = p.catch(() => null);
  return p;
}

const json = (res: http.ServerResponse, code: number, body: unknown) => {
  res.writeHead(code, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
};

const readBody = (req: http.IncomingMessage) =>
  new Promise<string>((resolve, reject) => {
    let b = "";
    req.on("data", (c) => {
      b += c;
      if (b.length > 2_000_000) reject(new Error("richiesta troppo grande"));
    });
    req.on("end", () => resolve(b));
    req.on("error", reject);
  });

/** Pulisce la configurazione ricevuta dal browser. */
function sanitize(c: Config): Config {
  const base = loadConfig();
  const categories = (Array.isArray(c.categories) ? c.categories : base.categories)
    .map((x) => ({ id: slug(String(x.id ?? x.name ?? "")), name: String(x.name ?? x.id ?? "").slice(0, 60) }))
    .filter((x) => x.id && x.name);
  const ids = new Set<string>();
  const uniq = categories.filter((x) => (ids.has(x.id) ? false : (ids.add(x.id), true)));
  if (!ids.has("varie")) uniq.push({ id: "varie", name: "Varie" });
  const items: Config["items"] = {};
  for (const [project, ch] of Object.entries(c.items ?? {})) {
    if (!/^[a-z0-9_\-]+$/i.test(project)) continue;
    items[project] = {
      ...(ch.id ? { id: slug(String(ch.id)) } : {}),
      ...(ch.display !== undefined ? { display: String(ch.display).slice(0, 80) } : {}),
      ...(ch.category && ids.has(String(ch.category)) ? { category: String(ch.category) } : {}),
      ...(ch.material && MATERIALS.includes(String(ch.material)) ? { material: String(ch.material) } : {}),
      ...(typeof ch.include === "boolean" ? { include: ch.include } : {}),
    };
  }
  return { namespace: slug(String(c.namespace || base.namespace)) || base.namespace, packName: slug(String(c.packName || base.packName)) || base.packName, categories: uniq, items };
}

export function startApp(port = 4173): http.Server {
  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", "http://localhost");
      // app solo locale: le richieste che modificano qualcosa devono arrivare dalla nostra pagina
      if (req.method !== "GET" && req.headers["x-requested-with"] !== "itemsadder-app") return json(res, 403, { error: "richiesta non valida" });
      if (req.method === "GET" && url.pathname === "/") {
        res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
        return void res.end(fs.readFileSync(UI));
      }
      if (req.method === "GET" && url.pathname === "/api/state") {
        const config = loadConfig();
        return json(res, 200, { config, entries: resolveEntries(config), materials: MATERIALS });
      }
      if (req.method === "PUT" && url.pathname === "/api/state") {
        const config = sanitize(JSON.parse(await readBody(req)));
        saveConfig(config);
        return json(res, 200, { config, entries: resolveEntries(config), materials: MATERIALS });
      }
      if (req.method === "POST" && url.pathname === "/api/build") {
        const config = loadConfig();
        const r = buildItemsAdderPack(config);
        return json(res, 200, { items: r.items, armorSets: r.armorSets, mobs: r.mobs, report: r.report, zip: r.zip ? path.basename(r.zip) : null, dir: path.relative(ROOT, r.dir) });
      }
      if (req.method === "GET" && url.pathname === "/download") {
        const config = loadConfig();
        const zp = path.join(ROOT, "dist", "itemsadder", `${config.packName}.zip`);
        if (!fs.existsSync(zp)) return json(res, 404, { error: "genera prima il pacchetto" });
        res.writeHead(200, { "content-type": "application/zip", "content-disposition": `attachment; filename="${config.packName}.zip"` });
        return void fs.createReadStream(zp).pipe(res);
      }
      const m = url.pathname.match(/^\/thumb\/([a-z0-9_\-]+)\.png$/i);
      if (req.method === "GET" && m) {
        if (!scanProjects().some((s) => s.project === m[1])) return json(res, 404, { error: "progetto sconosciuto" });
        const png = await thumb(m[1]);
        if (!png) return json(res, 404, { error: "nessuna anteprima" });
        res.writeHead(200, { "content-type": "image/png", "cache-control": "max-age=60" });
        return void res.end(png);
      }
      json(res, 404, { error: "non trovato" });
    } catch (e) {
      json(res, 500, { error: (e as Error).message });
    }
  });
  server.on("error", (e: NodeJS.ErrnoException) => {
    console.error(e.code === "EADDRINUSE" ? `Porta ${port} già in uso (l'app è già aperta?). Usa --port <altra porta>.` : e.message);
    process.exit(1);
  });
  server.listen(port, "127.0.0.1");
  server.on("close", () => void closeRenderer());
  return server;
}
