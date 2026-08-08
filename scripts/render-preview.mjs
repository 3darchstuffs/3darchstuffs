import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const readmePath = join(root, "README.md");
const outDir = join(root, "dist");
const outPath = join(outDir, "preview.html");

const markdown = readFileSync(readmePath, "utf8");
const body = marked.parse(markdown);

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Profile README Preview</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
      line-height: 1.6;
      max-width: 48rem;
      margin: 2rem auto;
      padding: 0 1rem;
      color: #1f2328;
    }
    a { color: #0969da; }
    code { background: #f6f8fa; padding: 0.15em 0.35em; border-radius: 4px; }
    pre code { display: block; padding: 1rem; overflow-x: auto; }
  </style>
</head>
<body>
${body}
</body>
</html>
`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, html, "utf8");
console.log(`Wrote ${outPath}`);
