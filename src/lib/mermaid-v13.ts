import crypto from 'node:crypto';
import type { Code, Html, Parent, Root } from 'mdast';
import mermaid from 'mermaid';
import { visit } from 'unist-util-visit';
import type { VFile } from 'vfile';

const MOCHA_TIMELINE_SCALE = [
  { fill: '#34486b', accent: '#89b4fa' }, // Blue
  { fill: '#2d5254', accent: '#94e2d5' }, // Teal
  { fill: '#4b3b68', accent: '#cba6f7' }, // Mauve
  { fill: '#5e3f35', accent: '#fab387' }, // Peach
  { fill: '#335241', accent: '#a6e3a1' }, // Green
  { fill: '#5c3e58', accent: '#f5c2e7' }, // Pink
  { fill: '#2b4b63', accent: '#74c7ec' }, // Sapphire
  { fill: '#574f34', accent: '#f9e2af' }, // Yellow
  { fill: '#5c3445', accent: '#f38ba8' }, // Red
  { fill: '#41456b', accent: '#b4befe' }, // Lavender
  { fill: '#2e5061', accent: '#89dceb' }, // Sky
  { fill: '#5a3b45', accent: '#eba0ac' }, // Maroon
] as const;

const mochaScaleVariables = Object.fromEntries(
  MOCHA_TIMELINE_SCALE.flatMap(({ fill, accent }, index) => [
    [`cScale${index}`, fill],
    [`cScaleInv${index}`, accent],
    [`cScaleLabel${index}`, '#cdd6f4'],
  ])
);

export const MOCHA_MERMAID_THEME = {
  theme: 'base' as const,
  themeVariables: {
    darkMode: true,
    primaryColor: '#313244',
    primaryTextColor: '#cdd6f4',
    primaryBorderColor: '#89b4fa',
    lineColor: '#9399b2',
    clusterBkg: '#1e1e2e',
    ...mochaScaleVariables,
  },
};

mermaid.initialize(MOCHA_MERMAID_THEME);

const svgCache = new Map<string, string>();

interface MermaidTarget {
  node: Code;
  index: number;
  parent: Parent;
}

export function clearMermaidCache(): void {
  svgCache.clear();
}

export async function renderMermaidSvg(code: string, filePath = 'unknown file'): Promise<string> {
  const hash = crypto
    .createHash('sha256')
    .update(code + JSON.stringify(MOCHA_MERMAID_THEME))
    .digest('hex');
  const cached = svgCache.get(hash);
  if (cached) {
    return cached;
  }

  try {
    const id = `mermaid-${hash.slice(0, 12)}`;
    const result = await mermaid.render(id, code);
    const svg = result?.svg;
    if (!svg || !svg.includes('<svg')) {
      throw new Error('Mermaid returned empty or invalid SVG markup.');
    }
    svgCache.set(hash, svg);
    return svg;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to render Mermaid diagram in ${filePath}: ${message}`);
  }
}

export default function remarkMermaidV13() {
  return async (tree: Root, file: VFile): Promise<void> => {
    const targets: MermaidTarget[] = [];

    visit(tree, 'code', (node: Code, index: number | undefined, parent: Parent | undefined) => {
      if (node.lang === 'mermaid' && typeof index === 'number' && parent) {
        targets.push({ node, index, parent });
      }
    });

    if (targets.length === 0) {
      return;
    }

    const filePath = file.path || 'unknown file';

    for (const { node, index, parent } of targets) {
      const svg = await renderMermaidSvg(node.value, filePath);
      const htmlNode: Html = {
        type: 'html',
        value: `<figure class="mermaid-diagram" role="img" aria-label="Mermaid diagram">${svg}</figure>`,
      };
      parent.children[index] = htmlNode;
    }
  };
}
