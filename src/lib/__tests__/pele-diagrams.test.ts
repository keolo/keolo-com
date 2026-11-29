import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';
import rehypeStringify from 'rehype-stringify';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import { VFile } from 'vfile';
import remarkPeleDiagrams, { clearPeleCache, renderPeleSvg } from '../pele-diagrams';

async function renderMarkdown(markdown: string, filePath = 'test.md'): Promise<string> {
  const file = new VFile({ path: filePath, value: markdown });
  const processor = unified()
    .use(remarkParse)
    .use(remarkPeleDiagrams)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeStringify, { allowDangerousHtml: true });

  const result = await processor.process(file);
  return String(result);
}

describe('remarkPeleDiagrams', () => {
  beforeEach(() => {
    clearPeleCache();
  });

  it('renders a flowchart diagram to inline <svg> without client-side scripts', async () => {
    const md = `# Architecture

\`\`\`mermaid
flowchart TD
    A[Intent] --> B[Specification]
    B --> C[Build]
\`\`\`
`;
    const html = await renderMarkdown(md, 'architecture.md');
    expect(html).toContain('<figure class="mermaid-diagram pele"');
    expect(html).toContain('<svg');
    expect(html).toContain('</svg>');
    expect(html).toContain('Intent');
    expect(html).not.toContain('<script');
  });

  it('renders a timeline diagram using Pele CSS variables', async () => {
    const md = `\`\`\`mermaid
timeline
    title Delivery Roadmap
    section Q1
        Discovery : Architecture
    section Q2
        Launch : Production
\`\`\`
`;
    const html = await renderMarkdown(md, 'roadmap.md');
    expect(html).toContain('<figure class="mermaid-diagram pele"');
    expect(html).toContain('<svg');
    expect(html).toContain('--pele-');
    expect(html).toContain('Discovery');
    expect(html).not.toContain('<script');
  });

  it('configures global stylesheet for high contrast on timeline diagrams', () => {
    const cssPath = path.resolve(__dirname, '../../styles/global.css');
    const css = fs.readFileSync(cssPath, 'utf8');
    expect(css).not.toMatch(/--pele-bg:\s*transparent;/);
    expect(css).toMatch(/--pele-bg:\s*var\(--color-mocha-mantle\);/);
    expect(css).toContain('.mermaid-diagram .pele-timeline .pele-period text');
    expect(css).toContain('.mermaid-diagram .pele-timeline .pele-event rect');
    expect(css).toContain('.mermaid-diagram .pele-timeline .pele-edge');
  });

  it('caches rendered SVGs and clears cache cleanly', () => {
    const source = 'flowchart LR\n  A[Start] --> B[End]';
    const first = renderPeleSvg(source, 'cached.md');
    const second = renderPeleSvg(source, 'cached.md');
    expect(first).toBe(second);

    clearPeleCache();
    const third = renderPeleSvg(source, 'cached.md');
    expect(third).toBe(first);
  });

  it('throws a descriptive error with filePath on empty diagram blocks', async () => {
    const md = `\`\`\`mermaid
   
\`\`\`
`;
    await expect(renderMarkdown(md, 'src/content/posts/empty.md')).rejects.toThrow(
      /Failed to render Mermaid diagram in src\/content\/posts\/empty\.md/
    );
  });

  it('throws a descriptive error with filePath on invalid Mermaid syntax', async () => {
    const md = `\`\`\`mermaid
this is not valid mermaid syntax at all
\`\`\`
`;
    await expect(renderMarkdown(md, 'src/content/posts/broken.md')).rejects.toThrow(
      /Failed to render Mermaid diagram in src\/content\/posts\/broken\.md/
    );
  });

  it('throws a descriptive error with filePath on unsupported diagram types (zenuml)', async () => {
    const md = `\`\`\`mermaid
zenuml
    Alice->Bob: Hello Bob
\`\`\`
`;
    await expect(renderMarkdown(md, 'src/content/posts/unsupported.md')).rejects.toThrow(
      /Failed to render Mermaid diagram in src\/content\/posts\/unsupported\.md/
    );
  });
});
