// Mockup review server (Mr. Lee's request, 2026-12-04).
//
// Serves the review mockups in src/pages/math-levels/_planning/reviews and lets a
// mockup page save its answers straight into an answers.json file next to it,
// so Claude can read the answers from disk.
//
//   node scripts/mockup-kit/server.mjs          (from pel-sr-ims)
//   open http://localhost:5178/<Lab review folder>/<mockup folder>/
//
// Only listens on 127.0.0.1. The only file it ever writes is "answers.json",
// and only inside the reviews folder.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, "../../src/pages/math-levels/_planning/reviews");
const KIT = here;
const PORT = Number(process.env.MOCKUP_PORT || 5178);
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".md": "text/plain; charset=utf-8" };

const inside = (base, p) => { const r = path.relative(base, p); return r && !r.startsWith("..") && !path.isAbsolute(r); };

function send(res, code, body, type = "text/plain; charset=utf-8") {
  res.writeHead(code, { "Content-Type": type, "Cache-Control": "no-store" });
  res.end(body);
}

http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const rel = decodeURIComponent(url.pathname);

  // Save answers: POST /<folder>/answers.json with a JSON body.
  if (req.method === "POST") {
    const file = path.resolve(ROOT, "." + rel);
    if (path.basename(file) !== "answers.json" || !inside(ROOT, path.dirname(file)) || !fs.existsSync(path.dirname(file)))
      return send(res, 403, "Only answers.json inside a review folder can be saved.");
    let body = "";
    req.on("data", (c) => { body += c; if (body.length > 1e6) req.destroy(); });
    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        data.savedAt = new Date().toISOString();
        fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n", "utf8");
        console.log(`saved ${path.relative(ROOT, file)}`);
        send(res, 200, JSON.stringify({ ok: true, savedAt: data.savedAt }), TYPES[".json"]);
      } catch (e) {
        send(res, 400, "Bad JSON: " + e.message);
      }
    });
    return;
  }

  // Files: /_kit/* from this folder, everything else from the reviews folder.
  let file = rel.startsWith("/_kit/") ? path.resolve(KIT, "." + rel.slice(5)) : path.resolve(ROOT, "." + rel);
  const base = rel.startsWith("/_kit/") ? KIT : ROOT;
  if (file !== base && !inside(base, file)) return send(res, 403, "Forbidden");
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    if (!rel.endsWith("/")) { res.writeHead(302, { Location: rel + "/" }); return res.end(); }
    const idx = path.join(file, "index.html");
    if (fs.existsSync(idx)) file = idx;
    else {
      const items = fs.readdirSync(file, { withFileTypes: true }).map((d) => `<li><a href="${encodeURIComponent(d.name)}${d.isDirectory() ? "/" : ""}">${d.name}${d.isDirectory() ? "/" : ""}</a></li>`).join("");
      return send(res, 200, `<!DOCTYPE html><meta charset="utf-8"><title>${rel}</title><h3>${rel}</h3><ul>${items}</ul>`, TYPES[".html"]);
    }
  }
  if (!fs.existsSync(file)) return send(res, 404, "Not found");
  send(res, 200, fs.readFileSync(file), TYPES[path.extname(file).toLowerCase()] || "application/octet-stream");
}).listen(PORT, "127.0.0.1", () => console.log(`Mockups: http://localhost:${PORT}/`));
