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

    const brandValid = validateAtlasManifest({
      id: "brand-anatomy",
      name: "品牌美学语言解剖",
      englishName: "Brand Anatomy",
      tagline: "拆解顶级品牌的曲率几何、色阶秩序与工业比例。",
      codeLicense: "MIT",
      contentLicense: "CC-BY-SA-4.0",
      chapters: [
        {
          id: "g2-curvature-and-proportions",
          number: "01",
          title: "连续曲率与同心圆角几何",
          summary: "对比 G2 超椭圆连续曲率与传统圆规圆角在切线衔接处的光学差异。",
          updatedAt: "2026-12-11",
          sources: [
            {
              label: "W3C CSS Backgrounds and Borders Module Level 4: corner-shape",
              href: "https://www.w3.org/TR/css-backgrounds-4/",
            },
          ],
        },
      ],
    });
    expect(brandValid.id).toBe("brand-anatomy");

    const manifestoValid = validateAtlasManifest({
      id: "manifesto",
      name: "美的宣言",
      englishName: "Manifesto of Beauty",
      tagline: "古今中西美学坐标谱与无用之大用。",
      codeLicense: "MIT",
      contentLicense: "CC-BY-SA-4.0",
      chapters: [
        {
          id: "uselessness-as-highest-utility",
          number: "00",
          title: "无用而用，为之大用",
          summary: "从庄子与康德出发，论证审美克制为何是拉开十倍产品差距的底层杠杆。",
          updatedAt: "2026-12-12",
          sources: [
            {
              label: "Immanuel Kant: Critique of the Power of Judgment (Stanford Encyclopedia of Philosophy)",
              href: "https://plato.stanford.edu/entries/kant-aesthetics/",
            },
          ],
        },
      ],
    });
    expect(manifestoValid.id).toBe("manifesto");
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
