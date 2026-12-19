export type AtlasId =
  | "portal"
  | "manifesto"
  | "type-atlas"
  | "chromatic-atlas"
  | "light-shadow"
  | "brand-anatomy"
  | "order-rupture"
  | "east-west"
  | "signs-metaphors";

export interface AtlasShellHeaderProps {
  current: AtlasId;
  theme?: "light" | "dark";
  links?: Partial<Record<AtlasId, string>>;
}

const DEFAULT_LINKS: Record<AtlasId, { label: string; shortLabel: string; href: string }> = {
  portal: {
    label: "Visual Atlas",
    shortLabel: "Visual Atlas",
    href: "https://tom61-bl.github.io/visual-atlas/",
  },
  manifesto: {
    label: "00 宣言",
    shortLabel: "00 宣言",
    href: "https://tom61-bl.github.io/visual-atlas/manifesto/",
  },
  "type-atlas": {
    label: "01 字",
    shortLabel: "01 字",
    href: "https://tom61-bl.github.io/font-magazine-v1/",
  },
  "chromatic-atlas": {
    label: "02 色",
    shortLabel: "02 色",
    href: "https://tom61-bl.github.io/color-atlas/",
  },
  "light-shadow": {
    label: "03 光",
    shortLabel: "03 光",
    href: "https://tom61-bl.github.io/light-shadow/",
  },
  "brand-anatomy": {
    label: "04 品牌",
    shortLabel: "04 品牌",
    href: "https://tom61-bl.github.io/brand-aesthetics-deconstruction/",
  },
  "order-rupture": {
    label: "05 秩序",
    shortLabel: "05 秩序",
    href: "https://tom61-bl.github.io/visual-atlas/order-rupture/",
  },
  "east-west": {
    label: "06 风土",
    shortLabel: "06 风土",
    href: "https://tom61-bl.github.io/visual-atlas/east-west/",
  },
  "signs-metaphors": {
    label: "07 符号",
    shortLabel: "07 符号",
    href: "https://tom61-bl.github.io/visual-atlas/signs-metaphors/",
  },
};

const ISSUE_ORDER: AtlasId[] = [
  "manifesto",
  "type-atlas",
  "chromatic-atlas",
  "light-shadow",
  "brand-anatomy",
  "order-rupture",
  "east-west",
  "signs-metaphors",
];

export function AtlasShellHeader({
  current,
  theme = "light",
  links,
}: AtlasShellHeaderProps) {
  const portalHref = links?.portal ?? DEFAULT_LINKS.portal.href;
  const entries = ISSUE_ORDER.map((id) => ({
    id,
    label: DEFAULT_LINKS[id].label,
    href: links?.[id] ?? DEFAULT_LINKS[id].href,
  }));

  return (
    <header className="va-shell-header" data-theme={theme} aria-label="Visual Atlas 系列导航">
      <a
        href={portalHref}
        className="va-shell-brand"
        aria-current={current === "portal" ? "page" : undefined}
      >
        Visual Atlas
      </a>
      <nav className="va-shell-nav" aria-label="全刊特辑切换">
        {entries.map((item, idx) => (
          <span key={item.id} className="va-shell-item">
            {idx > 0 && (
              <span className="va-shell-sep" aria-hidden="true">
                ·
              </span>
            )}
            <a
              href={item.href}
              className="va-shell-link"
              aria-current={item.id === current ? "page" : undefined}
            >
              {item.label}
            </a>
          </span>
        ))}
      </nav>
    </header>
  );
}
