import fs from "node:fs";
import path from "node:path";
import { validateAtlasManifest } from "@visual-atlas/content-schema";

const manifestsDir = path.resolve(import.meta.dirname, "../content/manifests");
const files = fs
  .readdirSync(manifestsDir)
  .filter((f) => f.endsWith(".json"))
  .sort();

if (files.length === 0) {
  console.error("No manifest JSON files found in", manifestsDir);
  process.exit(1);
}

for (const file of files) {
  const fullPath = path.join(manifestsDir, file);
  const raw = JSON.parse(fs.readFileSync(fullPath, "utf-8"));
  const parsed = validateAtlasManifest(raw);
  console.log(`✓ ${file}: ${parsed.name} (${parsed.chapters.length} chapters validated)`);
}
