import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";

function lucideDirectImports(): Plugin {
  let iconMap: Map<string, string> | null = null;
  const loadMap = () => {
    if (iconMap) return iconMap;
    iconMap = new Map();
    const barrelPath = path.resolve(
      import.meta.dirname,
      "node_modules/lucide-react/dist/esm/lucide-react.js",
    );
    if (!fs.existsSync(barrelPath)) return iconMap;
    const content = fs.readFileSync(barrelPath, "utf-8");
    const re = /export\s*\{([^}]+)\}\s*from\s*'\.\/icons\/([^']+)';/g;
    for (const m of content.matchAll(re)) {
      const file = m[2];
      for (const part of m[1].split(",")) {
        const alias = part.trim().split(/\s+as\s+/)[1]?.trim();
        if (alias) iconMap.set(alias, file);
      }
    }
    return iconMap;
  };
  return {
    name: "lucide-direct-imports",
    enforce: "pre",
    transform(code, id) {
      if (!/\.[jt]sx?$/.test(id) || id.includes("node_modules")) return null;
      if (!code.includes("lucide-react")) return null;
      const map = loadMap();
      if (map.size === 0) return null;
      return code.replace(
        /import\s*\{([^}]+)\}\s*from\s*["']lucide-react["'];?/g,
        (full, specifiers: string) => {
          const lines: string[] = [];
          for (const raw of specifiers.split(",")) {
            const cleaned = raw.trim();
            if (!cleaned) continue;
            const [orig, local] = cleaned.split(/\s+as\s+/).map((s) => s.trim());
            const file = map.get(orig);
            if (!file) return full;
            lines.push(`import ${local || orig} from "lucide-react/dist/esm/icons/${file}";`);
          }
          return lines.join("\n");
        },
      );
    },
  };
}

export default defineConfig({
  plugins: [lucideDirectImports(), react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  base: "/chromatic-atlas/",
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
  },
  server: {
    port: 4318,
    strictPort: false,
    host: true,
  },
});
