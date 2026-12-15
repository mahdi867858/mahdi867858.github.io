import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { exec } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, "..", "out");
const startPort = Number(process.env.PORT || 4173);
const shouldOpen = process.argv.includes("--open");

if (!fs.existsSync(outDir)) {
  console.error("Static build folder 'out/' not found. Run: corepack pnpm build");
  process.exit(1);
}

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".glb": "model/gltf-binary",
  ".mp3": "audio/mpeg",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
};

function resolveFile(urlPath) {
  const cleanUrl = decodeURIComponent((urlPath || "/").split("?")[0]);
  const safePath = path.normalize(cleanUrl).replace(/^(\.\.[/\\])+/, "");
  const target = path.join(outDir, safePath);

  if (!target.startsWith(outDir)) return null;
  if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
    const indexHtml = path.join(target, "index.html");
    if (fs.existsSync(indexHtml)) return indexHtml;
  }
  if (fs.existsSync(target) && fs.statSync(target).isFile()) return target;
  if (fs.existsSync(`${target}.html`)) return `${target}.html`;
  return null;
}

function createServer() {
  return http.createServer((req, res) => {
    const filePath = resolveFile(req.url);
    if (!filePath) {
      const notFoundPath = path.join(outDir, "404.html");
      if (fs.existsSync(notFoundPath)) {
        res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
        fs.createReadStream(notFoundPath).pipe(res);
      } else {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not Found");
      }
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      "Cache-Control": "no-cache",
    });
    fs.createReadStream(filePath).pipe(res);
  });
}

function openUrl(url) {
  if (process.platform === "win32") exec(`start "" "${url}"`);
  else if (process.platform === "darwin") exec(`open "${url}"`);
  else exec(`xdg-open "${url}"`);
}

function listenWithFallback(port, attemptsLeft = 10) {
  const server = createServer();
  server.once("error", (err) => {
    if (err.code === "EADDRINUSE" && attemptsLeft > 0) {
      listenWithFallback(port + 1, attemptsLeft - 1);
      return;
    }
    console.error("Failed to start server:", err.message);
    process.exit(1);
  });
  server.listen(port, "127.0.0.1", () => {
    const url = `http://127.0.0.1:${port}/`;
    console.log(`\nMahdi Portfolio running at: ${url}\nPress Ctrl+C to stop.\n`);
    if (shouldOpen) openUrl(url);
  });
}

listenWithFallback(startPort);
