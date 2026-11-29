import crypto from 'node:crypto';
import type { Code, Html, Parent, Root } from 'mdast';
import { render } from 'pele';
import { visit } from 'unist-util-visit';
import type { VFile } from 'vfile';

const svgCache = new Map<string, string>();

interface DiagramTarget {
  node: Code;
  index: number;
  parent: Parent;
}

export function clearPeleCache(): void {
  svgCache.clear();
}

export function renderPeleSvg(code: string, filePath = 'unknown file'): string {
  if (!code || !code.trim()) {
    throw new Error(`Failed to render Mermaid diagram in ${filePath}: Diagram source is empty.`);
  }

  const hash = crypto.createHash('sha256').update(code).digest('hex');
  const cached = svgCache.get(hash);
  if (cached) {
    return cached;
  }

  try {
    const result = render(code, { idPrefix: `pele-${hash.slice(0, 12)}` });
    const svg = result?.svg;
    if (!svg || !svg.includes('<svg') || !svg.includes('</svg>')) {
      throw new Error('Pele returned empty or invalid SVG markup.');
    }
    if (svg.includes('pele-error')) {
      throw new Error('Pele returned an error SVG.');
    }
    svgCache.set(hash, svg);
    return svg;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to render Mermaid diagram in ${filePath}: ${message}`);
  }
}

export default function remarkPeleDiagrams() {
  return (tree: Root, file: VFile): void => {
    const targets: DiagramTarget[] = [];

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
      const svg = renderPeleSvg(node.value, filePath);
      const htmlNode: Html = {
        type: 'html',
        value: `<figure class="mermaid-diagram pele" role="img" aria-label="Mermaid diagram">${svg}</figure>`,
      };
      parent.children[index] = htmlNode;
    }
  };
}
