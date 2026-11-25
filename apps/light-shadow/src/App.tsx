import { useEffect, useRef, useState } from "react";
import { AtlasShellHeader, ComparisonStage, SourcePanel } from "@visual-atlas/design-system";
import {
  computeLightingRatio,
  computeSphereShading,
  hexToRgb,
  kelvinToHex,
  pickReadableText,
} from "@visual-atlas/visual-engine";

export default function App() {
  const [azimuth, setAzimuth] = useState(38);
  const [elevation, setElevation] = useState(32);
  const [keyPower, setKeyPower] = useState(100);
  const [fillPower, setFillPower] = useState(25);
  const [kelvin, setKelvin] = useState(3400);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const lightingRatio = computeLightingRatio(keyPower, fillPower);
  const lightColorHex = kelvinToHex(kelvin);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = canvas.width;
    const cx = size / 2;
    const cy = size / 2;
    const radius = size * 0.36;

    const az = (azimuth * Math.PI) / 180;
    const el = (elevation * Math.PI) / 180;
    const lightDir = {
      x: Math.cos(el) * Math.sin(az),
      y: -Math.sin(el),
      z: Math.cos(el) * Math.cos(az),
    };

    const lightRgb = hexToRgb(lightColorHex);
    const fillFactor = Math.min(0.65, fillPower / Math.max(1, keyPower + fillPower));

    ctx.fillStyle = "#0e0d0b";
    ctx.fillRect(0, 0, size, size);

    const img = ctx.getImageData(0, 0, size, size);
    const data = img.data;

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dx = (x - cx) / radius;
        const dy = (y - cy) / radius;
        const r2 = dx * dx + dy * dy;
        if (r2 <= 1) {
          const dz = Math.sqrt(1 - r2);
          const { diffuse, specular } = computeSphereShading({ x: dx, y: dy, z: dz }, lightDir, { x: 0, y: 0, z: 1 }, 42);
          const bounce = Math.max(0, dy * 0.25) * fillFactor;
          const intensity = Math.min(1, fillFactor * 0.35 + diffuse * 0.85 + bounce);
          const idx = (y * size + x) * 4;
          data[idx] = Math.min(255, Math.round(lightRgb.r * intensity + specular * 210));
          data[idx + 1] = Math.min(255, Math.round(lightRgb.g * intensity + specular * 210));
          data[idx + 2] = Math.min(255, Math.round(lightRgb.b * intensity + specular * 210));
          data[idx + 3] = 255;
        }
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [azimuth, elevation, keyPower, fillPower, lightColorHex]);

  return (
    <div style={{ minHeight: "100vh", background: "#0e0d0b", color: "#f3ede0", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <AtlasShellHeader current="light-shadow" theme="dark" />
      <main style={{ maxWidth: 980, margin: "0 auto", padding: "2.5rem 1.25rem 4rem" }}>
        <p style={{ letterSpacing: "0.16em", fontSize: "0.75rem", color: "#d8be84" }}>
          LIGHT &amp; SHADOW ATLAS · VOL.03
        </p>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", margin: "0.3rem 0 0.75rem" }}>
          光影志 · 光影之间
        </h1>
        <p style={{ maxWidth: 640, lineHeight: 1.7, color: "#cfc6b4" }}>
          没有光，就没有色，也没有形。通过调节光源方位、主辅光比与色温，实时观察明暗交界线、高光与空间氛围如何形成。
        </p>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "1.5rem", marginTop: "2rem", alignItems: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", padding: "1rem", border: "1px solid rgba(243,237,224,0.14)", borderRadius: 8 }}>
            <canvas
              ref={canvasRef}
              width={280}
              height={280}
              aria-label="明暗法球体实时光影渲染画布"
              style={{ borderRadius: 6, maxWidth: "100%" }}
            />
          </div>

          <div style={{ display: "grid", gap: "1rem" }}>
            <label>
              光源水平角（Azimuth）：<strong>{azimuth}°</strong>
              <input type="range" min={-85} max={85} value={azimuth} onChange={(e) => setAzimuth(Number(e.target.value))} style={{ width: "100%" }} />
            </label>
            <label>
              光源仰角（Elevation）：<strong>{elevation}°</strong>
              <input type="range" min={-60} max={75} value={elevation} onChange={(e) => setElevation(Number(e.target.value))} style={{ width: "100%" }} />
            </label>
            <label>
              主光强度（Key）：<strong>{keyPower}</strong>
              <input type="range" min={20} max={150} value={keyPower} onChange={(e) => setKeyPower(Number(e.target.value))} style={{ width: "100%" }} />
            </label>
            <label>
              辅光强度（Fill）：<strong>{fillPower}</strong>
              <input type="range" min={5} max={100} value={fillPower} onChange={(e) => setFillPower(Number(e.target.value))} style={{ width: "100%" }} />
            </label>
            <label>
              色温（Kelvin）：<strong>{kelvin}K</strong> ({lightColorHex})
              <input type="range" min={2000} max={10000} step={100} value={kelvin} onChange={(e) => setKelvin(Number(e.target.value))} style={{ width: "100%" }} />
            </label>
          </div>
        </section>

        <div style={{ marginTop: "2rem", color: "#1e1f1c" }}>
          <ComparisonStage
            title="实时布光读数（Powered by @visual-atlas/visual-engine）"
            subtitle="主光与辅光比例决定画面的戏剧张力，色温决定时间与心理温度"
          >
            <div style={{ padding: "0.9rem", borderRadius: 6, background: "#1b1916", color: "#f3ede0" }}>
              <div style={{ fontSize: "0.75rem", opacity: 0.7 }}>KEY : FILL RATIO</div>
              <div style={{ fontSize: "1.6rem", fontWeight: 700, marginTop: 4 }}>{lightingRatio.label}</div>
              <div style={{ fontSize: "0.85rem", opacity: 0.85, marginTop: 4 }}>
                光比差 {lightingRatio.stops} 档 · 影调倾向：<strong>{lightingRatio.mood}</strong>
              </div>
            </div>
            <div style={{ padding: "0.9rem", borderRadius: 6, background: lightColorHex, color: pickReadableText(lightColorHex) }}>
              <div style={{ fontSize: "0.75rem", opacity: 0.75 }}>COLOR TEMPERATURE</div>
              <div style={{ fontSize: "1.6rem", fontWeight: 700, marginTop: 4 }}>{kelvin}K</div>
              <div style={{ fontSize: "0.85rem", marginTop: 4 }}>
                {kelvin < 3200 ? "烛光 / 日落暖调" : kelvin < 5600 ? "室内钨丝 / 黄金时刻" : kelvin < 7000 ? "正午日光中性白" : "阴天 / 蓝调阴影冷光"}
              </div>
            </div>
          </ComparisonStage>
        </div>
      </main>

      <SourcePanel
        chapter="光影志 · 明暗法与三点布光"
        updated="2026-11-25"
        sources={[
          { label: "The Metropolitan Museum of Art: Chiaroscuro", href: "https://www.metmuseum.org/toah/hd/chsc/hd_chsc.htm" },
          { label: "CIE Correlated Color Temperature", href: "https://cie.co.at/eilvterm/17-23-068" },
        ]}
      />
    </div>
  );
}
