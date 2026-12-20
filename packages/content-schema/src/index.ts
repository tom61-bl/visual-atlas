import { z } from "zod";

export const SourceRefSchema = z.object({
  label: z.string().min(2, "Source label must be at least 2 characters"),
  href: z.string().url("Source href must be a valid URL"),
  license: z.string().optional(),
  note: z.string().optional(),
});

export const ChapterSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/, "Chapter id must be kebab-case"),
  number: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().optional(),
  summary: z.string().min(8),
  updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD"),
  sources: z.array(SourceRefSchema).min(1, "Every chapter must cite at least one traceable source"),
});

export const AtlasManifestSchema = z.object({
  id: z.enum([
    "manifesto",
    "type-atlas",
    "chromatic-atlas",
    "light-shadow",
    "brand-anatomy",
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
  ]),
  name: z.string().min(1),
  englishName: z.string().min(1),
  tagline: z.string().min(4),
  codeLicense: z.literal("MIT"),
  contentLicense: z.literal("CC-BY-SA-4.0"),
  chapters: z.array(ChapterSchema).min(1),
});

export type SourceRef = z.infer<typeof SourceRefSchema>;
export type Chapter = z.infer<typeof ChapterSchema>;
export type AtlasManifest = z.infer<typeof AtlasManifestSchema>;

export function validateAtlasManifest(data: unknown): AtlasManifest {
  return AtlasManifestSchema.parse(data);
}
