import { useState } from "react";
import {
  AtlasShellHeader,
  ComparisonStage,
  ContrastBadge,
  SourcePanel,
} from "@visual-atlas/design-system";
import {
  computeLightingRatio,
  hexToOklch,
  hslToHex,
  kelvinToHex,
  pickReadableText,
} from "@visual-atlas/visual-engine";

const TRILOGY = [
  {
    id: "type-atlas",
    vol: "VOL.01",
    name: "字研室 · Type Atlas",
    desc: "观察中文与拉丁字形如何改变语气、节奏与阅读感受。",
    href: "http://localhost:4317/type-atlas/",
    accent: "#1e1f1c",
  },
  {
    id: "chromatic-atlas",
    vol: "VOL.02",
    name: "好色之徒 · Chromatic Atlas",
    desc: "先别说它是什么色，看它旁边站着谁。HSL / OKLCH 与 WCAG 2.2 对比度观察室。",
    href: "http://localhost:4318/chromatic-atlas/",
    accent: "#284b9b",
  },
  {
    id: "light-shadow",
    vol: "VOL.03",
    name: "光影志 · Light & Shadow Atlas",
    desc: "没有光，就没有色，也没有形。明暗法、三点布光光比与色温互动实验。",
    href: "http://localhost:4319/light-shadow/",
    accent: "#9a6b25",
  },
];

export default function App() {
  const [hue, setHue] = useState(222);
  const [kelvin, setKelvin] = useState(5200);
  const swatch = hslToHex(hue, 58, 42);
  const oklch = hexToOklch(swatch);
  const lightHex = kelvinToHex(kelvin);
  const ratio = computeLightingRatio(100, 30);

  return (
    <div style={{ minHeight: "100vh", background: "var(--va-paper)", color: "var(--va-ink)", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <AtlasShellHeader current="portal" />
      <main style={{ maxWidth: 1020, margin: "0 auto", padding: "3rem 1.25rem 4rem" }}>
        <p style={{ letterSpacing: "0.14em", fontSize: "0.78rem", opacity: 0.7 }}>
          VISUAL ATLAS · OPEN-SOURCE INTERACTIVE AESTHETICS PLATFORM
        </p>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.25rem)", margin: "0.4rem 0 0.75rem", lineHeight: 1.15 }}>
          字、色、光：三间面向大众的互动视觉观察室
        </h1>
        <p style={{ maxWidth: 680, lineHeight: 1.7, opacity: 0.85 }}>
          以「直接观察、语境优先、来源透明、可访问性」为编辑契约，通过统一的计算引擎（<code>@visual-atlas/visual-engine</code>）、结构化内容 Schema（<code>@visual-atlas/content-schema</code>）与无障碍组件库（<code>@visual-atlas/design-system</code>）构建。
        </p>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1rem", marginTop: "2rem" }}>
          {TRILOGY.map((item) => (
            <a
              key={item.id}
              href={item.href}
              style={{
                display: "block",
                padding: "1.25rem",
                borderRadius: "var(--va-radius)",
                border: "1px solid var(--va-hairline)",
                background: "var(--va-paper-elevated)",
                color: "inherit",
                textDecoration: "none",
                borderTop: `4px solid ${item.accent}`,
              }}
            >
              <span style={{ fontSize: "0.75rem", opacity: 0.65 }}>{item.vol}</span>
              <h2 style={{ margin: "0.35rem 0 0.5rem", fontSize: "1.2rem" }}>{item.name}</h2>
              <p style={{ margin: 0, fontSize: "0.9rem", lineHeight: 1.6, opacity: 0.82 }}>{item.desc}</p>
            </a>
          ))}
        </section>

        <div style={{ marginTop: "2.25rem" }}>
          <ComparisonStage
            title="共享引擎实时演示 · @visual-atlas/visual-engine"
            subtitle="同时驱动色彩空间（OKLCH / WCAG 2.2 / APCA）与光影色温计算"
          >
            <div style={{ padding: "1rem", borderRadius: 6, background: swatch, color: pickReadableText(swatch) }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <strong>{swatch}</strong>
                <ContrastBadge foreground={pickReadableText(swatch)} background={swatch} />
              </div>
              <p style={{ fontSize: "0.82rem", margin: "0.5rem 0" }}>
                OKLCH({oklch.l}, {oklch.c}, {oklch.h}°)
              </p>
              <label style={{ display: "block", fontSize: "0.8rem" }}>
                色相 {hue}°
                <input
                  type="range"
                  min={0}
                  max={359}
                  value={hue}
                  onChange={(e) => setHue(Number(e.target.value))}
                  style={{ width: "100%" }}
                />
              </label>
            </div>

            <div style={{ padding: "1rem", borderRadius: 6, background: lightHex, color: pickReadableText(lightHex) }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong>色温 {kelvin}K</strong>
                <span>{lightHex}</span>
              </div>
              <p style={{ fontSize: "0.82rem", margin: "0.5rem 0" }}>
                示例光比 Key:Fill = {ratio.label}（{ratio.stops} 档 · {ratio.mood}）
              </p>
              <label style={{ display: "block", fontSize: "0.8rem" }}>
                色温（2000K 烛光 → 10000K 晴空阴影）
                <input
                  type="range"
                  min={2000}
                  max={10000}
                  step={100}
                  value={kelvin}
                  onChange={(e) => setKelvin(Number(e.target.value))}
                  style={{ width: "100%" }}
                />
              </label>
            </div>
          </ComparisonStage>
        </div>
      </main>

      <SourcePanel
        chapter="Visual Atlas 平台总览"
        updated="2026-11-25"
        sources={[
          { label: "W3C WCAG 2.2 Contrast Minimum", href: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" },
          { label: "Albers Foundation: Interaction of Color", href: "https://www.albersfoundation.org/alberses/teaching/interaction-of-color" },
        ]}
      />
    </div>
  );
}
