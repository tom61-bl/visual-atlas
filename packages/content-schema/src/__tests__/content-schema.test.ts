import { describe, expect, it } from "vitest";
import { validateAtlasManifest } from "../index";

describe("@visual-atlas/content-schema", () => {
  it("accepts a valid Atlas manifest with traceable sources", () => {
    const valid = validateAtlasManifest({
      id: "chromatic-atlas",
      name: "好色之徒",
      englishName: "Chromatic Atlas",
      tagline: "一间面向大众的互动色彩观察室",
      codeLicense: "MIT",
      contentLicense: "CC-BY-SA-4.0",
      chapters: [
        {
          id: "color-relations",
          number: "01",
          title: "颜色的关系",
          summary: "同一块颜色在不同背景语境中会产生不同的视觉感受。",
          updatedAt: "2026-11-25",
          sources: [
            {
              label: "Albers Foundation: Interaction of Color",
              href: "https://www.albersfoundation.org/alberses/teaching/interaction-of-color",
            },
          ],
        },
      ],
    });

    expect(valid.id).toBe("chromatic-atlas");
    expect(valid.chapters).toHaveLength(1);
  });

  it("rejects chapters missing traceable sources or invalid dates", () => {
    expect(() =>
      validateAtlasManifest({
        id: "light-shadow",
        name: "光影志",
        englishName: "Light & Shadow",
        tagline: "光影之间",
        codeLicense: "MIT",
        contentLicense: "CC-BY-SA-4.0",
        chapters: [
          {
            id: "what-is-light",
            number: "01",
            title: "光是什么",
            summary: "没有光就没有色与形。",
            updatedAt: "2026/11/25",
            sources: [],
          },
        ],
      })
    ).toThrow();
  });
});
