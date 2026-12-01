// Copies /public to /dist after checking that nothing is missing.
import { cpSync, rmSync, existsSync, readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "public");
const out = join(root, "dist");

const required = ["index.html", "style.css", "app.js", "robots.txt", "sitemap.xml"];
const missingFiles = required.filter((f) => !existsSync(join(src, f)));
if (missingFiles.length) {
  console.error("Build failed. Missing files in /public: " + missingFiles.join(", "));
  process.exit(1);
}

// Every /images/... file mentioned in the site must exist.
const refs = new Set();
for (const f of ["index.html", "app.js", "style.css"]) {
  const text = readFileSync(join(src, f), "utf8");
  for (const m of text.matchAll(/["'(](\/images\/[A-Za-z0-9_\-./]+\.(?:jpg|jpeg|png|webp|svg|ico))/g)) refs.add(m[1]);
}
const missingImages = [...refs].filter((r) => !existsSync(join(src, r)));
if (missingImages.length) {
  console.error("Build failed. These images are referenced but not found:\n  " + missingImages.join("\n  "));
  process.exit(1);
}

rmSync(out, { recursive: true, force: true });
cpSync(src, out, { recursive: true });
const count = readdirSync(join(out, "images")).length;
console.log(`Build OK: ${refs.size} image references checked, ${count} image files copied to dist/`);
