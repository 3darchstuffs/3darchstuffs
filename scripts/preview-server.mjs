import { createReadStream, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "node:http";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const previewPath = join(root, "dist", "preview.html");
const port = Number(process.env.PREVIEW_PORT ?? 4173);

if (!existsSync(previewPath)) {
  console.error("Missing preview.html. Run install or start first.");
  process.exit(1);
}

createServer((req, res) => {
  if (req.url === "/" || req.url === "/preview.html") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    createReadStream(previewPath).pipe(res);
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not found");
}).listen(port, "0.0.0.0", () => {
  console.log(`Profile README preview at http://127.0.0.1:${port}/`);
});
