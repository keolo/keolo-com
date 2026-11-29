---
id: "design:2026-11-28-the-color-theme-of-the-site-feedback-is-that-the"
title: "Technical Design: Catppuccin Mocha Color Theme, Visual Assets & Design System"
status: "draft"
tier: "standard"
created: "2026-11-28"
owner: "keolo"
parent: "none"
related:
  - "proposal:2026-11-28-the-color-theme-of-the-site-feedback-is-that-the"
  - "spec:2026-11-28-the-color-theme-of-the-site-feedback-is-that-the"
---

# Technical Design: Catppuccin Mocha Color Theme, Visual Assets & Design System

## 1. Architecture Overview

The migration replaces the monochrome `--color-graphite-*` light/black split with a cohesive **Catppuccin Mocha** design token layer in Tailwind CSS v4 (`src/styles/global.css`), propagating those tokens consistently across:

1. **CSS Token Layer & Typography** (`src/styles/global.css`, `astro.config.mjs`, `src/components/SEOHead.astro`)
2. **Layouts, Pages & Components** (`BaseLayout`, `PostLayout`, `ProjectLayout`, `Header`, `Footer`, `SeriesNav`, `Carousel`, `TextHighlighter`, `index`, `about`, `posts/index`, `projects/index`, `public/k-mark.svg`)
3. **Hero ASCII Canvas Engine** (`src/components/HeroAsciiBackground.astro`)
4. **Build-Time Mermaid v13 Renderer & Content Diagrams** (`src/lib/mermaid-v13.ts` + 6 Markdown files with custom inline styles)
5. **Cover Imagery** (6 illustrated PNGs in `public/images/covers/`)
6. **Reviewable Design System** (`alv/changes/2026-11-28-the-color-theme-of-the-site-feedback-is-that-the/design-system.html`)

---

## 2. Catppuccin Mocha Token Architecture (`src/styles/global.css`)

### 2.1 Official Palette Tokens (`@theme`)

```css
@theme {
  --font-display: 'Fraunces', Georgia, 'Times New Roman', serif;
  --font-sans: 'Atkinson Hyperlegible Next', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'Spline Sans Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;

  /* Catppuccin Mocha — Surfaces & Backgrounds */
  --color-mocha-crust: #11111b;
  --color-mocha-mantle: #181825;
  --color-mocha-base: #1e1e2e;
  --color-mocha-surface0: #313244;
  --color-mocha-surface1: #45475a;
  --color-mocha-surface2: #585b70;

  /* Catppuccin Mocha — Overlays & Text */
  --color-mocha-overlay0: #6c7086;
  --color-mocha-overlay1: #7f849c;
  --color-mocha-overlay2: #9399b2;
  --color-mocha-subtext0: #a6adc8;
  --color-mocha-subtext1: #bac2de;
  --color-mocha-text: #cdd6f4;

  /* Catppuccin Mocha — Accents */
  --color-mocha-rosewater: #f5e0dc;
  --color-mocha-flamingo: #f2cdcd;
  --color-mocha-pink: #f5c2e7;
  --color-mocha-mauve: #cba6f7;
  --color-mocha-red: #f38ba8;
  --color-mocha-maroon: #eba0ac;
  --color-mocha-peach: #fab387;
  --color-mocha-yellow: #f9e2af;
  --color-mocha-green: #a6e3a1;
  --color-mocha-teal: #94e2d5;
  --color-mocha-sky: #89dceb;
  --color-mocha-sapphire: #74c7ec;
  --color-mocha-blue: #89b4fa;
  --color-mocha-lavender: #b4befe;
}
```

### 2.2 Semantic Mapping & Contrast Verification

| Semantic Role | Token | Hex | Paired With | Contrast Ratio | WCAG |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Primary Page Canvas | `mocha-base` | `#1e1e2e` | `mocha-text` (`#cdd6f4`) | 11.5 : 1 | AAA |
| Chrome / Hero / Footer | `mocha-mantle` | `#181825` | `mocha-text` (`#cdd6f4`) | 12.6 : 1 | AAA |
| Elevated Card / Panel | `mocha-surface0` | `#313244` | `mocha-text` (`#cdd6f4`) | 9.0 : 1 | AAA |
| Secondary Body Text | `mocha-subtext1` | `#bac2de` | `mocha-base` (`#1e1e2e`) | 9.6 : 1 | AAA |
| Muted Labels / Eyebrows | `mocha-subtext0` | `#a6adc8` | `mocha-base` (`#1e1e2e`) | 7.6 : 1 | AAA |
| Primary CTA Button | `mocha-lavender` | `#b4befe` | `mocha-crust` (`#11111b`) | 10.6 : 1 | AAA |
| Interactive Links | `mocha-blue` | `#89b4fa` | `mocha-base` (`#1e1e2e`) | 8.2 : 1 | AAA |
| Hover / Active Accent | `mocha-mauve` | `#cba6f7` | `mocha-crust` (`#11111b`) | 9.5 : 1 | AAA |
| Draft Badge | `mocha-yellow` (15% bg) | `#f9e2af` text | `mocha-base` (`#1e1e2e`) | 12.7 : 1 | AAA |
| Availability Dot | `mocha-green` | `#a6e3a1` | `mocha-surface0` (`#313244`) | 9.7 : 1 | AAA |

### 2.3 Typography, Prose & Syntax Highlighting

- **Google Fonts Pairing** (loaded via `<link rel="preconnect">` + Google Fonts CSS2 in `src/components/SEOHead.astro`):
  - **Headings / Display (`--font-display`)**: **`Fraunces`** (variable soft-serif, `opsz,SOFT,WONK,wght`, tuned to `font-variation-settings: 'SOFT' 40, 'WONK' 0` for warm editorial gravitas without quirkiness). Applied to `h1`–`h4` and `.prose :is(h1, h2, h3, h4)`.
  - **Body / UI (`--font-sans`)**: **`Atkinson Hyperlegible Next`** (variable sans-serif from the Braille Institute — high character distinction, rare on developer sites, ideal for long-form technical & HealthTech reading on dark Mocha surfaces).
  - **Code / Technical / ASCII (`--font-mono`)**: **`Spline Sans Mono`** (grotesque geometric monospace with clean proportions for code blocks, series indices, metadata, and `HeroAsciiBackground.astro`).
- In `src/styles/global.css`, configure `.prose` (used with `prose-invert` on `PostLayout.astro`, `ProjectLayout.astro`, and `about.astro`) with explicit Mocha `--tw-prose-invert-*` variables:
  - `--tw-prose-invert-body: var(--color-mocha-text);`
  - `--tw-prose-invert-headings: var(--color-mocha-text);`
  - `--tw-prose-invert-lead: var(--color-mocha-subtext1);`
  - `--tw-prose-invert-links: var(--color-mocha-blue);`
  - `--tw-prose-invert-bold: var(--color-mocha-rosewater);`
  - `--tw-prose-invert-counters: var(--color-mocha-subtext0);`
  - `--tw-prose-invert-bullets: var(--color-mocha-overlay2);`
  - `--tw-prose-invert-hr: var(--color-mocha-surface1);`
  - `--tw-prose-invert-quotes: var(--color-mocha-subtext1);`
  - `--tw-prose-invert-quote-borders: var(--color-mocha-lavender);`
  - `--tw-prose-invert-captions: var(--color-mocha-subtext0);`
  - `--tw-prose-invert-code: var(--color-mocha-peach);`
  - `--tw-prose-invert-pre-code: var(--color-mocha-text);`
  - `--tw-prose-invert-pre-bg: var(--color-mocha-mantle);`
  - `--tw-prose-invert-th-borders: var(--color-mocha-surface2);`
  - `--tw-prose-invert-td-borders: var(--color-mocha-surface1);`
- In `astro.config.mjs`, update `markdown.shikiConfig.theme` from `'github-light'` to `'catppuccin-mocha'`.

### 2.4 Text Highlighter Palette (`src/lib/text-highlighter.ts` & `src/styles/global.css`)

Update `DEFAULT_HIGHLIGHT_COLORS` and `::highlight(keolo-hl-*)` rules to Mocha pastels with `color: var(--color-mocha-crust)` (`#11111b`):

| ID | Label | Background | Swatch | Contrast vs `#11111b` |
| :--- | :--- | :--- | :--- | :--- |
| `keolo-hl-amber` | Yellow | `#f9e2af` | `#f9e2af` | 14.5 : 1 |
| `keolo-hl-mint` | Green | `#a6e3a1` | `#a6e3a1` | 12.6 : 1 |
| `keolo-hl-sky` | Sky | `#89dceb` | `#89dceb` | 12.1 : 1 |
| `keolo-hl-rose` | Pink | `#f5c2e7` | `#f5c2e7` | 11.9 : 1 |
| `keolo-hl-violet` | Mauve | `#cba6f7` | `#cba6f7` | 9.5 : 1 |

*(Keeping the existing `keolo-hl-*` CSS highlight IDs preserves backward compatibility with existing tests and custom highlight consumers while updating colors and labels to Mocha.)*

---

## 3. Hero ASCII Background (`src/components/HeroAsciiBackground.astro`)

Replace the legacy `#09090b` + neon RGB constants with Catppuccin Mocha values:

```ts
const CONFIG = {
  cellW: 9,
  cellH: 10,
  fontSize: 10,
  bgColor: '#181825', // Mocha Mantle (matches hero section bg-mocha-mantle)
  bgShimmerCount: 20,
};

const PALETTE = [
  [243, 139, 168], // Red (#f38ba8)
  [250, 179, 135], // Peach (#fab387)
  [249, 226, 175], // Yellow (#f9e2af)
  [166, 227, 161], // Green (#a6e3a1)
  [148, 226, 213], // Teal (#94e2d5)
  [137, 220, 235], // Sky (#89dceb)
  [116, 199, 236], // Sapphire (#74c7ec)
  [137, 180, 250], // Blue (#89b4fa)
  [180, 190, 254], // Lavender (#b4befe)
  [203, 166, 247], // Mauve (#cba6f7)
  [245, 194, 231], // Pink (#f5c2e7)
];

const WHITE_HIGHLIGHT = [245, 224, 220]; // Mocha Rosewater (#f5e0dc)
const BG_TEXT_BASE = [49, 50, 68];       // Mocha Surface 0 (#313244)
```

In `src/pages/index.astro`, the hero section changes from `bg-graphite-950 text-white` to `bg-mocha-mantle text-mocha-text`, with a soft Lavender/Mauve ambient radial glow (`from-mocha-lavender/[0.08] via-mocha-mauve/[0.03] to-transparent`) and a subtle glassmorphic card (`bg-mocha-base/35 backdrop-blur-xs`).

---

## 4. Mermaid v13 Build-Time Theming (`src/lib/mermaid-v13.ts` & Content Files)

### 4.1 Global Mocha Initialization

In `src/lib/mermaid-v13.ts`, initialize Mermaid once with `theme: 'base'` and Catppuccin Mocha `themeVariables` before rendering, and include the theme version in the SVG cache key so cached renders never serve stale styles:

```ts
export const MOCHA_MERMAID_THEME = {
  darkMode: true,
  background: '#181825',
  fontFamily: 'Atkinson Hyperlegible Next, ui-sans-serif, system-ui, -apple-system, sans-serif',
  fontSize: '14px',
  primaryColor: '#313244',
  primaryTextColor: '#cdd6f4',
  primaryBorderColor: '#89b4fa',
  secondaryColor: '#45475a',
  secondaryTextColor: '#cdd6f4',
  secondaryBorderColor: '#cba6f7',
  tertiaryColor: '#1e1e2e',
  tertiaryTextColor: '#bac2de',
  tertiaryBorderColor: '#94e2d5',
  lineColor: '#9399b2',
  textColor: '#cdd6f4',
  mainBkg: '#313244',
  nodeBorder: '#89b4fa',
  clusterBkg: '#1e1e2e',
  clusterBorder: '#585b70',
  titleColor: '#cdd6f4',
  edgeLabelBackground: '#181825',
  actorBkg: '#313244',
  actorBorder: '#89b4fa',
  actorTextColor: '#cdd6f4',
  signalColor: '#bac2de',
  signalTextColor: '#cdd6f4',
  labelBoxBkgColor: '#313244',
  labelBoxBorderColor: '#585b70',
  labelTextColor: '#cdd6f4',
  noteBkgColor: '#45475a',
  noteTextColor: '#cdd6f4',
  noteBorderColor: '#f9e2af',
  cScale0: '#313244',
  cScale1: '#45475a',
  cScale2: '#585b70',
  cScaleLabel0: '#cdd6f4',
  cScaleLabel1: '#cdd6f4',
  cScaleLabel2: '#cdd6f4',
} as const;
```

### 4.2 Semantic Inline Style Migration (6 Content Files)

Every hardcoded light-mode `style <node> fill:#...` across:
- `src/content/posts/planned-vs-unplanned-work-in-agentic-development.md`
- `src/content/posts/ai-harness-vs-guardrails.md`
- `src/content/projects/riiu.md`
- `src/content/projects/joyo.md`
- `src/content/projects/global-peace-yes.md`
- `src/content/pages/about.md`

will be mapped consistently to semantic Mocha node styles:

| Semantic Intent | Fill | Stroke | Text Color |
| :--- | :--- | :--- | :--- |
| Neutral / Default / Container | `#1e1e2e` or `#313244` | `#585b70` or `#6c7086` | `#cdd6f4` |
| Primary / Engine / Core | `#89b4fa` (or `#313244` w/ thick `#89b4fa` stroke) | `#b4befe` | `#11111b` (on solid) / `#cdd6f4` (on dark) |
| Success / Production / Green | `#263932` (Mocha-tinted dark green) | `#a6e3a1` | `#cdd6f4` |
| Warning / Guardrails / Amber | `#3d3528` (Mocha-tinted dark amber) | `#f9e2af` / `#fab387` | `#cdd6f4` |
| Danger / Breaker / Bottleneck | `#3c2532` (Mocha-tinted dark rose) | `#f38ba8` | `#cdd6f4` |
| Info / Architecture / Sky | `#223644` (Mocha-tinted dark blue) | `#74c7ec` / `#89dceb` | `#cdd6f4` |
| Strategy / Mauve / Purple | `#332944` (Mocha-tinted dark mauve) | `#cba6f7` | `#cdd6f4` |
| Warm / Peach / Ops | `#3d2d29` (Mocha-tinted dark peach) | `#fab387` | `#cdd6f4` |

*(Using dark Mocha-tinted fills paired with vivid Mocha pastel borders and `#cdd6f4` text ensures every node blends smoothly into the `#181825` diagram canvas while maintaining > 8:1 contrast.)*

---

## 5. Cover Images Refresh (`public/images/covers/`)

The 6 illustrated cover PNGs will be regenerated in a cohesive Catppuccin Mocha editorial illustration style (warm `#1e1e2e` / `#181825` backgrounds, soft geometric/technical motifs using Lavender `#b4befe`, Mauve `#cba6f7`, Blue `#89b4fa`, Teal `#94e2d5`, Peach `#fab387`, and Rosewater `#f5e0dc`, zero harsh black `#000000`), preserving exact file paths and aspect ratios:

1. `public/images/covers/ehr.png` (1536×1024 — HealthTech / EHR architecture motif)
2. `public/images/covers/composition.png` (1536×1024 — Modular composition vs. inheritance blocks motif)
3. `public/images/covers/evolve.png` (1264×848 — Spatial computing & biosensing calm wave motif)
4. `public/images/covers/riiu.png` (1376×768 — Fashion/commerce mobile ecosystem motif)
5. `public/images/covers/joyo.png` (1376×768 — Wellness/community warm editorial motif)
6. `public/images/covers/global-peace-yes.png` (1264×848 — Global civic voting & unity motif)

`public/images/covers/profile.jpg` (Keolo's portrait) is intentionally preserved unmodified.

---

## 6. Brand Mark (`public/k-mark.svg`)

Update `public/k-mark.svg` path fill from `fill="#000000"` to `fill="#cdd6f4"` (Catppuccin Mocha `Text`), giving the Keolo monogram crisp legibility and warmth on `Mantle` (`#181825`) header and footer surfaces.

---

## 7. Verification Strategy

- **Unit Tests**:
  - `src/lib/__tests__/mermaid-v13.test.ts`: Assert rendered SVG incorporates Catppuccin Mocha colors (`#313244` / `#cdd6f4` / `#89b4fa`).
  - `src/lib/__tests__/text-highlighter.test.ts`: Verify updated `DEFAULT_HIGHLIGHT_COLORS` Mocha hex values and cycling behavior.
- **Build Integration Tests** (`src/lib/__tests__/site-build.test.ts`):
  - Update homepage hero check from `bg-graphite-950` to `bg-mocha-mantle`.
  - Assert zero `bg-graphite-950` or `#09090b` in built `index.html`.
  - Assert `<meta name="theme-color" content="#1e1e2e">` on built HTML pages.
  - Assert Mermaid diagrams render inline SVGs with Mocha styling and zero client scripts.
- **CLI Gates**: `npm test && npm run check && npm run lint && npm run format:check && npm run build`.
