import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { AtlasManifestSchema, validateAtlasManifest } from "../index";

const REPO_ROOT = path.resolve(import.meta.dirname, "../../../..");
const MANIFESTS_DIR = path.join(REPO_ROOT, "content/manifests");

const STATIC_EDITION_DIRS = [
  "manifesto",
  "order-rupture",
  "east-west",
  "signs-metaphors",
  "motion-physics",
  "material-tactility",
  "space-architecture",
  "frame-cinema",
  "charts-lies",
  "objects-ergonomics",
  "print-book-craft",
  "patterns-nature",
  "ugly-anti-design",
  "synesthesia-rhythm",
] as const;

describe("repository guardrails & manifest integrity", () => {
  it("validates all 18 issue manifests against the strict sourcing schema", () => {
    const expectedIds = new Set(AtlasManifestSchema.shape.id.options);
    const files = fs
      .readdirSync(MANIFESTS_DIR)
      .filter((f) => f.endsWith(".json"))
      .sort();

    expect(files).toHaveLength(expectedIds.size);

    const seenIds = new Set<string>();
    for (const file of files) {
      const raw = JSON.parse(fs.readFileSync(path.join(MANIFESTS_DIR, file), "utf-8"));
      const parsed = validateAtlasManifest(raw);
      seenIds.add(parsed.id);
      expect(parsed.codeLicense).toBe("MIT");
      expect(parsed.contentLicense).toBe("CC-BY-SA-4.0");
      for (const chapter of parsed.chapters) {
        expect(chapter.sources.length).toBeGreaterThanOrEqual(1);
        for (const source of chapter.sources) {
          expect(source.href.startsWith("https://")).toBe(true);
        }
      }
    }

    expect(seenIds).toEqual(expectedIds);
  });

  it("ensures every static edition bundled by Pages has an index.html entrypoint", () => {
    for (const dir of STATIC_EDITION_DIRS) {
      const indexPath = path.join(REPO_ROOT, "apps", dir, "index.html");
      expect(fs.existsSync(indexPath), `missing ${indexPath}`).toBe(true);
    }
  });

  it("enforces dual-license files (MIT code + CC BY-SA 4.0 content) at repo root", () => {
    const codeLicense = fs.readFileSync(path.join(REPO_ROOT, "LICENSE-CODE"), "utf-8");
    const contentLicense = fs.readFileSync(path.join(REPO_ROOT, "LICENSE-CONTENT"), "utf-8");
    expect(codeLicense).toContain("MIT License");
    expect(contentLicense).toContain("CC BY-SA 4.0");
  });
});
