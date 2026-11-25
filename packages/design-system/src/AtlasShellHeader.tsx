export type AtlasId = "portal" | "type-atlas" | "chromatic-atlas" | "light-shadow";

export interface AtlasShellHeaderProps {
  current: AtlasId;
  theme?: "light" | "dark";
  links?: Partial<Record<AtlasId, string>>;
}

const DEFAULT_LINKS: Record<AtlasId, { label: string; href: string }> = {
  portal: { label: "Visual Atlas", href: "/" },
  "type-atlas": { label: "01 字研室 · Type", href: "/type-atlas/" },
  "chromatic-atlas": { label: "02 好色之徒 · Chromatic", href: "/chromatic-atlas/" },
  "light-shadow": { label: "03 光影志 · Light & Shadow", href: "/light-shadow/" },
};

export function AtlasShellHeader({
  current,
  theme = "light",
  links,
}: AtlasShellHeaderProps) {
  const entries = (Object.keys(DEFAULT_LINKS) as AtlasId[]).map((id) => ({
    id,
    label: DEFAULT_LINKS[id].label,
    href: links?.[id] ?? DEFAULT_LINKS[id].href,
  }));

  return (
    <aside className="va-shell-header" data-theme={theme} aria-label="Visual Atlas 系列切换">
      <span style={{ fontWeight: 600, letterSpacing: "0.04em" }}>VISUAL ATLAS TRILOGY</span>
      <nav className="va-shell-nav" aria-label="三部曲导航">
        {entries.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className="va-shell-link"
            aria-current={item.id === current ? "page" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
