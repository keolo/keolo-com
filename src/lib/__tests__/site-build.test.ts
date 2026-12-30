import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const contentDir = path.join(rootDir, 'src', 'content');

function walkFiles(dir: string, ext?: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, ext));
    } else if (!ext || full.endsWith(ext)) {
      results.push(full);
    }
  }
  return results;
}

describe('migrated content integrity', () => {
  it('contains zero raw Hugo shortcodes in src/content', () => {
    const mdFiles = walkFiles(contentDir, '.md');
    expect(mdFiles.length).toBeGreaterThan(15);
    for (const file of mdFiles) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content, `Hugo shortcode found in ${file}`).not.toContain('{{<');
    }
  });
});

describe('Evolve case study sanitization', () => {
  it('ensures Evolve case study exists and is free of confidential strings', () => {
    const evolvePath = path.join(contentDir, 'projects', 'evolve.md');
    expect(fs.existsSync(evolvePath)).toBe(true);

    const content = fs.readFileSync(evolvePath, 'utf8');

    // Frontmatter checks
    expect(content).toContain("title: 'Evolve'");

    // Prohibited identities
    const confidentialNames = ['Lyle', 'Jon', 'Lauren', 'Larry', 'Michal'];
    for (const name of confidentialNames) {
      expect(content).not.toContain(name);
    }

    // Prohibited financials
    const confidentialFinancials = ['$50M', '$15M', '$10M'];
    for (const amt of confidentialFinancials) {
      expect(content).not.toContain(amt);
    }

    // Prohibited platforms/docs
    const confidentialDocs = ['Google Docs', 'JIRA', 'Jira'];
    for (const doc of confidentialDocs) {
      expect(content).not.toContain(doc);
    }
  });
});

describe('Alveron case study sanitization', () => {
  it('ensures Alveron case study exists, verifies positioning, and is free of legacy names and internal IDs', () => {
    const alveronPath = path.join(contentDir, 'projects', 'alveron.md');
    expect(fs.existsSync(alveronPath)).toBe(true);

    const content = fs.readFileSync(alveronPath, 'utf8');

    // Frontmatter checks
    expect(content).toContain("title: 'Alveron'");

    // Positive assertions for positioning
    expect(content).toContain('https://www.alveron.ai');
    expect(content).toContain('Apache 2.0');
    expect(content).toContain('Product Engineering Control Plane');
    expect(content).toContain(
      '**deterministic state, governance, sandboxing, and [multi-repo](/posts/choosing-a-meta-repo-architecture/) lifecycle coordination**'
    );
    expect(content.match(/\/posts\/choosing-a-meta-repo-architecture\//g)?.length).toBe(1);

    // Prohibited strings
    const prohibitedStrings = ['Aliveness Dev', 'aliveness-dev', '~/repos/', '/Users/', 'PES-'];
    for (const prohibited of prohibitedStrings) {
      expect(content).not.toContain(prohibited);
    }

    // Tech-stack-free guardrails via word boundaries
    const prohibitedRegexes = [
      /##\s+Tech Stack/i,
      /\bGo\b/,
      /\bTypeScript\b/i,
      /\bRestate\b/i,
      /\bGoogle CEL\b|\bCEL\b/,
      /\bBubbletea\b/i,
      /\bmicroVMs?\b/i,
      /\bworktrees?\b/i,
      /\bProtobuf\b|\bgRPC\b/i,
    ];
    for (const regex of prohibitedRegexes) {
      expect(content).not.toMatch(regex);
    }
  });
});

describe('WhisperGuide case study sanitization', () => {
  it('ensures WhisperGuide case study exists and is free of confidential strings', () => {
    const wgPath = path.join(contentDir, 'projects', 'whisperguide.md');
    expect(fs.existsSync(wgPath)).toBe(true);

    const content = fs.readFileSync(wgPath, 'utf8');

    // Frontmatter checks
    expect(content).toContain("title: 'WhisperGuide'");
    expect(content).toContain('role:');
    expect(content).toContain('stage:');
    expect(content).toContain('timeline:');
    expect(content).toContain('outcome:');

    // Prohibited identities
    const confidentialNames = ['Dima'];
    for (const name of confidentialNames) {
      expect(content).not.toContain(name);
    }

    // Prohibited financials and billing
    const confidentialFinancials = ['SOW-001', 'Net-15', '$'];
    for (const amt of confidentialFinancials) {
      expect(content).not.toContain(amt);
    }

    // Prohibited paths
    const confidentialPaths = ['~/repos/whisperguide/workspace', '/Users/'];
    for (const p of confidentialPaths) {
      expect(content).not.toContain(p);
    }
  });
});

describe('Circles case study sanitization', () => {
  it('ensures Circles case study exists and is free of confidential strings', () => {
    const circlesPath = path.join(contentDir, 'projects', 'circles.md');
    expect(fs.existsSync(circlesPath)).toBe(true);

    const content = fs.readFileSync(circlesPath, 'utf8');

    // Frontmatter checks
    expect(content).toContain("title: 'Circles'");
    expect(content).toContain('role:');
    expect(content).toContain('stage:');
    expect(content).toContain('timeline:');
    expect(content).toContain('outcome:');

    // Prohibited internal strings and paths
    const prohibitedStrings = ['circles-love', '~/repos/', '/Users/', '$'];
    for (const prohibited of prohibitedStrings) {
      expect(content).not.toContain(prohibited);
    }
  });
});

describe('production dist output (when built)', () => {
  const hasDist = fs.existsSync(path.join(distDir, 'index.html'));

  it.skipIf(!hasDist)('emits required SEO, CNAME, RSS, sitemap, and LLM artifacts', () => {
    const requiredFiles = [
      'index.html',
      'about/index.html',
      'posts/index.html',
      'projects/index.html',
      'sitemap-index.xml',
      'rss.xml',
      'robots.txt',
      'CNAME',
      'llms.txt',
      'llms-full.txt',
    ];
    for (const rel of requiredFiles) {
      const full = path.join(distDir, rel);
      expect(fs.existsSync(full), `Missing dist/${rel}`).toBe(true);
      expect(fs.readFileSync(full, 'utf8').trim().length).toBeGreaterThan(0);
    }

    expect(fs.readFileSync(path.join(distDir, 'CNAME'), 'utf8').trim()).toBe('keolo.com');
    expect(fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8')).toContain(
      'https://keolo.com/sitemap-index.xml'
    );
  });

  it.skipIf(!hasDist)(
    'excludes draft posts from HTML routes, sitemap, RSS, and LLM indexes',
    () => {
      const draftSlugs = [
        'ui-ux-design',
        'backend-implementation',
        'devsecops-implementation',
        'frontend-implementation',
        'launch-and-support',
        'how-to-hire-and-nurture-a-high-performing-team',
      ];

      for (const slug of draftSlugs) {
        expect(fs.existsSync(path.join(distDir, 'posts', slug, 'index.html'))).toBe(false);
        expect(
          fs.existsSync(path.join(distDir, 'posts', 'how-to-build-an-ehr', slug, 'index.html'))
        ).toBe(false);
      }

      const indexFiles = ['rss.xml', 'llms.txt', 'llms-full.txt', 'sitemap-0.xml'].filter((f) =>
        fs.existsSync(path.join(distDir, f))
      );
      for (const rel of indexFiles) {
        const body = fs.readFileSync(path.join(distDir, rel), 'utf8');
        for (const slug of draftSlugs) {
          expect(body, `Draft slug ${slug} leaked into dist/${rel}`).not.toContain(slug);
        }
      }
    }
  );

  it.skipIf(!hasDist)(
    'renders inline Pele SVGs with zero client-side Mermaid or Pele scripts',
    () => {
      const routesToCheck = [
        path.join(distDir, 'about', 'index.html'),
        path.join(distDir, 'projects', 'alveron', 'index.html'),
      ];

      for (const route of routesToCheck) {
        const html = fs.readFileSync(route, 'utf8');
        expect(html).toContain('<figure class="mermaid-diagram pele"');
        expect(html).toContain('<svg');
        expect(html.toLowerCase()).not.toMatch(/<script[^>]*mermaid/);
        expect(html.toLowerCase()).not.toMatch(/<script[^>]*pele/);

        const figureMatches =
          html.match(/<figure class="mermaid-diagram pele"[\s\S]*?<\/figure>/g) || [];
        expect(figureMatches.length).toBeGreaterThan(0);
        for (const figure of figureMatches) {
          expect(figure).not.toContain('&lt;');
          expect(figure).not.toContain('&gt;');
        }
      }
    }
  );

  it.skipIf(!hasDist)('verifies Evolve case study in LLM indexes and metadata', () => {
    const llmsTxt = fs.readFileSync(path.join(distDir, 'llms.txt'), 'utf8');
    expect(llmsTxt).toContain('Evolve');
    expect(llmsTxt).toContain('projects/evolve/');

    const llmsFullTxt = fs.readFileSync(path.join(distDir, 'llms-full.txt'), 'utf8');
    expect(llmsFullTxt).toContain('Evolve');
    expect(llmsFullTxt).toContain('projects/evolve/');
    expect(llmsFullTxt).toContain('Multimodal closed-loop biosensing and spatial computing');

    const evolveHtml = fs.readFileSync(
      path.join(distDir, 'projects', 'evolve', 'index.html'),
      'utf8'
    );
    expect(evolveHtml).toContain('rel="canonical"');
    expect(evolveHtml).toContain('property="og:title"');
    expect(evolveHtml).toContain('name="twitter:card"');
    expect(evolveHtml).toContain('application/ld+json');
    expect(evolveHtml).toContain('Evolve');
  });

  it.skipIf(!hasDist)('includes canonical, OG, Twitter, and JSON-LD metadata on HTML pages', () => {
    const htmlFiles = walkFiles(distDir, '.html');
    expect(htmlFiles.length).toBeGreaterThan(10);
    for (const file of htmlFiles) {
      const html = fs.readFileSync(file, 'utf8');
      const is404 = path.basename(file) === '404.html';
      if (is404) {
        expect(html, '404.html must have noindex robots meta').toContain(
          '<meta name="robots" content="noindex, follow"'
        );
        expect(html, '404.html should not emit a canonical link').not.toContain('rel="canonical"');
      } else {
        expect(html, `Missing canonical in ${file}`).toContain('rel="canonical"');
      }
      expect(html, `Missing og:title in ${file}`).toContain('property="og:title"');
      expect(html, `Missing twitter:card in ${file}`).toContain('name="twitter:card"');
      expect(html, `Missing JSON-LD in ${file}`).toContain('application/ld+json');
    }
  });

  it.skipIf(!hasDist)(
    'enforces indexing hygiene across sitemap, robots.txt, meta descriptions, and internal links',
    () => {
      // Custom 404 exists with noindex
      const notFoundPath = path.join(distDir, '404.html');
      expect(fs.existsSync(notFoundPath), 'Missing dist/404.html').toBe(true);

      // Sitemap includes lastmod and excludes 404
      const sitemapXml = fs.readFileSync(path.join(distDir, 'sitemap-0.xml'), 'utf8');
      expect(sitemapXml).toContain('<lastmod>');
      expect(sitemapXml).not.toContain('/404');

      // robots.txt has no inline comments on directive lines
      const robotsTxt = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8');
      for (const line of robotsTxt.split(/\r?\n/)) {
        if (/^(Disallow|Allow|User-agent|Sitemap):/i.test(line.trim())) {
          expect(line, `Inline comment found in robots.txt directive: ${line}`).not.toContain('#');
        }
      }

      // Every indexable HTML page has a real description, trailing-slash canonical, and valid trailing-slash internal links
      const htmlFiles = walkFiles(distDir, '.html').filter((f) => path.basename(f) !== '404.html');
      for (const file of htmlFiles) {
        const html = fs.readFileSync(file, 'utf8');
        const descMatch = html.match(/<meta name="description" content="([^"]*)"/);
        expect(descMatch, `Missing description in ${file}`).not.toBeNull();
        const desc = descMatch?.[1] ?? '';
        expect(desc.length, `Description too short in ${file}: "${desc}"`).toBeGreaterThanOrEqual(
          50
        );
        expect(desc, `Boilerplate fallback description in ${file}`).not.toContain('— by Keolo');

        const canonMatch = html.match(/<link rel="canonical" href="([^"]*)"/);
        expect(canonMatch, `Missing canonical in ${file}`).not.toBeNull();
        expect(canonMatch?.[1], `Canonical missing trailing slash in ${file}`).toMatch(/\/$/);

        for (const match of html.matchAll(/href="(\/[^"]*)"/g)) {
          const href = match[1];
          if (
            href.startsWith('/_astro') ||
            href.startsWith('/assets') ||
            href.startsWith('/images') ||
            href.startsWith('/favicon') ||
            href.endsWith('.xml') ||
            href.endsWith('.txt') ||
            href.endsWith('.svg') ||
            href.endsWith('.ico')
          ) {
            continue;
          }
          const clean = href.split('#')[0].split('?')[0];
          expect(clean, `Non-trailing-slash internal link "${href}" in ${file}`).toMatch(/\/$/);
          const targetFile = path.join(distDir, clean, 'index.html');
          expect(fs.existsSync(targetFile), `Broken internal link "${href}" in ${file}`).toBe(true);
        }
      }

      // Series chapter titles include series context
      const introHtml = fs.readFileSync(
        path.join(distDir, 'posts', 'how-to-build-an-ehr', 'introduction', 'index.html'),
        'utf8'
      );
      expect(introHtml).toContain('<title>Introduction — How to build an EHR | Keolo</title>');
    }
  );

  it.skipIf(!hasDist)('verifies homepage hero social icon links', () => {
    const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

    const ctaIdx = indexHtml.indexOf('id="hero-cta-container"');
    expect(ctaIdx).toBeGreaterThan(-1);

    const socialLinksIdx = indexHtml.indexOf('data-hero-social-links', ctaIdx);
    expect(socialLinksIdx).toBeGreaterThan(-1);

    const ctaEndIdx = indexHtml.indexOf('</div>', socialLinksIdx);
    const socialLinksStr = indexHtml.substring(socialLinksIdx, ctaEndIdx);

    expect(socialLinksStr).toContain('href="https://www.linkedin.com/in/keolo"');
    expect(socialLinksStr).toContain('aria-label="LinkedIn profile"');

    expect(socialLinksStr).toContain('href="https://github.com/keolo"');
    expect(socialLinksStr).toContain('aria-label="GitHub profile"');

    expect(socialLinksStr).toContain('target="_blank"');
    expect(socialLinksStr).toContain('rel="noopener noreferrer"');

    expect(socialLinksStr).toContain('<svg');
    expect(socialLinksStr).toContain('aria-hidden="true"');
    expect(socialLinksStr).toContain('focusable="false"');
  });

  it.skipIf(!hasDist)('verifies homepage hero tokens and header placement', () => {
    const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

    // Verifying hero tokens
    expect(indexHtml).toContain('min-h-[100dvh]');
    expect(indexHtml).toContain('bg-ctp-mantle');
    expect(indexHtml).not.toContain('bg-graphite-950');
    expect(indexHtml).not.toContain('#09090b');
    expect(indexHtml).toContain('<meta name="theme-color" content="#303446"');

    // Verifying header is below hero
    const heroIndex = indexHtml.indexOf('min-h-[100dvh]');
    const headerIndex = indexHtml.indexOf('<header');
    expect(heroIndex).toBeGreaterThan(-1);
    expect(headerIndex).toBeGreaterThan(heroIndex);
  });

  it.skipIf(!hasDist)('verifies header placement at the top on subpages', () => {
    const subpages = ['about/index.html', 'projects/index.html', 'posts/index.html'];

    for (const subpage of subpages) {
      const html = fs.readFileSync(path.join(distDir, subpage), 'utf8');

      const bodyIndex = html.indexOf('<body');
      const headerIndex = html.indexOf('<header');
      const mainIndex = html.indexOf('<main');

      expect(bodyIndex).toBeGreaterThan(-1);
      expect(headerIndex).toBeGreaterThan(bodyIndex);
      expect(mainIndex).toBeGreaterThan(headerIndex);
    }
  });

  it.skipIf(!hasDist)(
    'verifies HeroAsciiBackground canvas component is mounted in index.html',
    () => {
      const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

      expect(indexHtml).toContain('<canvas');
      expect(indexHtml).toContain('id="hero-ascii-bg"');
      expect(indexHtml).toContain('aria-hidden="true"');
    }
  );

  it.skipIf(!hasDist)(
    'verifies data-highlight-root and text-highlighter-toolbar on relevant pages',
    () => {
      const pages = [
        'about/index.html',
        'posts/building-an-engineering-culture/index.html',
        'projects/evolve/index.html',
      ];

      for (const page of pages) {
        const fullPath = path.join(distDir, page);
        if (fs.existsSync(fullPath)) {
          const html = fs.readFileSync(fullPath, 'utf8');
          expect(html, `Missing data-highlight-root in ${page}`).toContain('data-highlight-root');
          expect(html, `Missing text-highlighter-toolbar in ${page}`).toContain(
            'id="text-highlighter-toolbar"'
          );
        }
      }
    }
  );

  it.skipIf(!hasDist)('verifies header and footer borders are removed', () => {
    const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
    expect(indexHtml).not.toMatch(/<header[^>]*border-b/);
    expect(indexHtml).not.toMatch(/<footer[^>]*border-t/);
  });

  it.skipIf(!hasDist)(
    'renders BrandLogo in hero h1, fades nav logo only on homepage, and loads Outfit for headings',
    () => {
      const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

      const h1Match = indexHtml.match(
        /<h1[^>]*class="[^"]*hero-title-enter[^"]*"[^>]*>[\s\S]*?<\/h1>/
      );
      expect(h1Match).not.toBeNull();
      expect(h1Match?.[0]).toContain('viewBox="0 0 88 32"');
      expect(h1Match?.[0]).toContain('sr-only');
      expect(h1Match?.[0]).toContain('Keolo');

      const sentinelIndex = indexHtml.indexOf('id="header-scroll-sentinel"');
      const headerIndex = indexHtml.indexOf('<header');
      expect(sentinelIndex).toBeGreaterThan(-1);
      expect(sentinelIndex).toBeLessThan(headerIndex);

      const navLogoMatch = indexHtml.match(/<a[^>]*id="header-brand-logo"[^>]*>/);
      expect(navLogoMatch).not.toBeNull();
      expect(navLogoMatch?.[0]).toContain('data-visible="false"');
      expect(navLogoMatch?.[0]).toContain('opacity-0');
      expect(navLogoMatch?.[0]).toContain('data-[visible=true]:opacity-100');

      // Subpages keep the nav logo visible without scroll fade
      for (const subpage of ['about/index.html', 'projects/index.html', 'posts/index.html']) {
        const html = fs.readFileSync(path.join(distDir, subpage), 'utf8');
        expect(html).not.toContain('id="header-scroll-sentinel"');
        const subpageLogoMatch = html.match(/<a[^>]*id="header-brand-logo"[^>]*>/);
        expect(subpageLogoMatch).not.toBeNull();
        expect(subpageLogoMatch?.[0]).not.toContain('data-visible="false"');
        expect(subpageLogoMatch?.[0]).not.toContain('opacity-0');
      }

      // Outfit Google Font loaded for headings
      expect(indexHtml).toContain('family=Outfit');
    }
  );

  it.skipIf(!hasDist)(
    'animates the vertical bar in the "K" of the Keolo logo with cursor blinking and subtle glow',
    () => {
      const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

      // The vertical bar rect in the K has the cursor bar class
      expect(indexHtml).toMatch(/<rect[^>]*class="[^"]*brand-cursor-bar[^"]*"[^>]*>/);

      // Keyframes define blinking and subtle glow with drop-shadow
      expect(indexHtml).toContain('keolo-cursor-blink');
      expect(indexHtml).toContain('drop-shadow');

      // Reduced motion fallback is present
      expect(indexHtml).toContain('prefers-reduced-motion:reduce');
    }
  );

  it.skipIf(!hasDist)(
    'validates the simplified two-beat hero reveal and static semantic copy',
    () => {
      const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

      // DecipherText is completely removed
      expect(indexHtml).not.toContain('data-decipher-text');
      expect(indexHtml).not.toContain('decipher-char');
      expect(indexHtml).not.toContain('decipher-word');

      // Static semantic hero copy is present
      expect(indexHtml).toContain('Aliveness Ventures');
      expect(indexHtml).toContain('reliable releases');
      expect(indexHtml).toContain('https://aliveness.ventures');
      expect(indexHtml).toContain('Los Angeles');

      // Hero badge and CTA buttons start hidden and reveal
      expect(indexHtml).toContain('id="hero-cta-container"');
      expect(indexHtml).toMatch(
        /\.hero-reveal(?:\[[^\]]+\])?\s*\{[^}]*animation:[^}]*heroFadeInUp/
      );

      // No heroScrollFloat infinite animation
      expect(indexHtml).not.toContain('heroScrollFloat');

      // Fallbacks
      expect(indexHtml).toContain('<noscript>');
      expect(indexHtml).toMatch(/<noscript>[\s\S]*?\.hero-reveal\s*\{[^}]*opacity:\s*1/);
    }
  );

  it.skipIf(!hasDist)('validates static hero and footer logos with no animation classes', () => {
    const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

    const heroLogoIdx = indexHtml.indexOf('id="hero-brand-logo"');
    const nextSvgEnd = indexHtml.indexOf('</svg>', heroLogoIdx);
    const heroLogoStr = indexHtml.substring(heroLogoIdx, nextSvgEnd);

    expect(heroLogoStr).not.toContain('brand-cursor-bar');
    expect(heroLogoStr).not.toContain('hero-cursor-bar');
    expect(indexHtml).not.toContain('startHeroLogoLoop');

    const footerMatch = indexHtml.match(/<footer[\s\S]*?<\/footer>/);
    if (footerMatch) {
      expect(footerMatch[0]).not.toContain('brand-cursor-bar');
    }
  });

  it.skipIf(!hasDist)('validates main-nav-only scroll-triggered cursor animation', () => {
    const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

    const headerLogoIdx = indexHtml.indexOf('id="header-brand-logo"');
    const headerSvgEnd = indexHtml.indexOf('</svg>', headerLogoIdx);
    const headerLogoStr = indexHtml.substring(headerLogoIdx, headerSvgEnd);

    expect(headerLogoStr).toContain('brand-cursor-bar');

    expect(indexHtml).toMatch(/\.brand-cursor-bar(?:\[[^\]]+\])?\s*\{[^}]*animation:[^;}]*none/);
    expect(indexHtml).toMatch(
      /\.brand-cursor-bar(?:\[[^\]]+\])?\.is-animating\s*\{[^}]*animation:[^;}]*keolo-cursor-blink/
    );
    expect(indexHtml).toContain('triggerNavLogoAnimation');

    const aboutHtml = fs.readFileSync(path.join(distDir, 'about', 'index.html'), 'utf8');
    expect(aboutHtml).not.toContain('id="header-scroll-sentinel"');
    expect(aboutHtml).toContain('triggerNavLogoAnimation');
  });

  it.skipIf(!hasDist)('verifies homepage sections order with highlights at the bottom', () => {
    const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
    const projectsIndex = indexHtml.indexOf('Projects');
    const triggersIndex = indexHtml.indexOf('When teams bring me in');
    const postsIndex = indexHtml.indexOf('Latest posts');
    const highlightsHeadingIndex = indexHtml.indexOf('Highlights');
    const highlightsIndex = indexHtml.indexOf('Delivery velocity');

    expect(projectsIndex).toBeGreaterThan(-1);
    expect(triggersIndex).toBeGreaterThan(projectsIndex);
    expect(postsIndex).toBeGreaterThan(triggersIndex);
    expect(highlightsHeadingIndex).toBeGreaterThan(postsIndex);
    expect(highlightsIndex).toBeGreaterThan(highlightsHeadingIndex);
    expect(indexHtml).toContain('text-ctp-blue');
    expect(indexHtml).toContain('text-ctp-teal');
    expect(indexHtml).toContain('text-ctp-mauve');
    expect(indexHtml).toContain('text-ctp-peach');
  });

  it.skipIf(!hasDist)('verifies horizontal rule lines are darkened to surface0', () => {
    const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
    expect(indexHtml).toContain('border-ctp-surface0');

    const cssFiles = walkFiles(path.join(distDir, '_astro'), '.css');
    const combinedCss = [...cssFiles.map((f) => fs.readFileSync(f, 'utf8')), indexHtml].join('\n');
    expect(combinedCss).toContain('--tw-prose-invert-hr:var(--color-ctp-surface0)');
    expect(combinedCss).toContain('hr{border-color:var(--color-ctp-surface0)}');
  });

  it.skipIf(!hasDist)('verifies backticks are removed from inline code in CSS', () => {
    const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
    const cssFiles = walkFiles(path.join(distDir, '_astro'), '.css');
    const combinedCss = [...cssFiles.map((f) => fs.readFileSync(f, 'utf8')), indexHtml].join('\n');
    expect(combinedCss).toContain('content:none!important');
  });

  it.skipIf(!hasDist)('verifies modernized project gallery and testimonial carousels', () => {
    const joyoHtml = fs.readFileSync(path.join(distDir, 'projects', 'joyo', 'index.html'), 'utf8');
    expect(joyoHtml).toContain('data-carousel=');
    expect(joyoHtml).toContain('data-carousel-stage');
    expect(joyoHtml).toContain('data-carousel-lightbox');
    expect(joyoHtml).toContain('data-carousel-thumb');

    const aboutHtml = fs.readFileSync(path.join(distDir, 'about', 'index.html'), 'utf8');
    expect(aboutHtml).toContain('data-testimonial-carousel');
    expect(aboutHtml).toContain('data-testimonial-stage');
    expect(aboutHtml).toContain('Stephanie K.');
    expect(aboutHtml).toContain('Bhavish B.');
    expect(aboutHtml).not.toContain('#f9f9f9');
    expect(aboutHtml).not.toContain('changeTestimonialSlide');
  });

  it.skipIf(!hasDist)('verifies sticky reveal footer structure across pages', () => {
    const pages = ['index.html', 'about/index.html', 'posts/index.html'];
    for (const page of pages) {
      const html = fs.readFileSync(path.join(distDir, page), 'utf8');
      expect(html, `Missing data-footer-reveal-root in ${page}`).toContain(
        'data-footer-reveal-root'
      );
      expect(html, `Missing data-footer-reveal-content in ${page}`).toContain(
        'data-footer-reveal-content'
      );
      expect(html, `Missing data-footer-reveal-footer in ${page}`).toContain(
        'data-footer-reveal-footer'
      );
      expect(html, `Missing data-footer-reveal-opacity in ${page}`).toContain(
        'data-footer-reveal-opacity'
      );
      expect(html, `Missing data-footer-reveal-inner in ${page}`).toContain(
        'data-footer-reveal-inner'
      );
      expect(html).toContain('sticky');
      expect(html).toContain('bottom-0');
      expect(html).toContain('z-[-1]');
    }
  });

  it.skipIf(!hasDist)('verifies RSS and llms.txt links in footer have dimmed styling', () => {
    const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
    expect(indexHtml).toMatch(/<a[^>]*href="\/rss\.xml"[^>]*class="[^"]*text-ctp-overlay1[^"]*"/);
    expect(indexHtml).toMatch(/<a[^>]*href="\/llms\.txt"[^>]*class="[^"]*text-ctp-overlay1[^"]*"/);
  });

  it.skipIf(!hasDist)(
    'enforces canonical executive title and removes legacy conflicting titles across dist',
    () => {
      const filesToCheck = [
        ...walkFiles(distDir, '.html'),
        path.join(distDir, 'llms.txt'),
        path.join(distDir, 'llms-full.txt'),
        path.join(distDir, 'rss.xml'),
      ].filter((f) => fs.existsSync(f));

      const legacyTitles = [
        'Partner & CTO',
        'Partner &amp; CTO',
        'Managing Partner & Fractional CTO',
        'Managing Partner &amp; Fractional CTO',
        'Partner & Fractional CTO',
        'Partner &amp; Fractional CTO',
      ];

      for (const file of filesToCheck) {
        const content = fs.readFileSync(file, 'utf8');
        for (const legacy of legacyTitles) {
          expect(content, `Legacy title "${legacy}" found in ${file}`).not.toContain(legacy);
        }
      }

      const canonicalSurfaces = [
        'index.html',
        'about/index.html',
        'llms.txt',
        'llms-full.txt',
        'rss.xml',
      ];
      for (const rel of canonicalSurfaces) {
        const content = fs.readFileSync(path.join(distDir, rel), 'utf8');
        expect(
          content.includes('Fractional CTO & Partner') ||
            content.includes('Fractional CTO &amp; Partner'),
          `Canonical title missing in dist/${rel}`
        ).toBe(true);
      }
    }
  );

  it.skipIf(!hasDist)('verifies homepage grounded proof points and subtle ICP bridge', () => {
    const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
    expect(indexHtml).toContain('Turn your ');
    expect(indexHtml).toContain('reliable releases');
    expect(indexHtml).toContain('When teams bring me in');
    expect(indexHtml).toContain('href="#engagement-models"');
    expect(indexHtml).toContain('id="engagement-models"');
    expect(indexHtml).toMatch(/Platform (&|&amp;) delivery diagnostic/);
    expect(indexHtml).toContain('Fractional CTO retainer');
    expect(indexHtml).toContain('Interim CTO');
    expect(indexHtml).toContain('Executive technical advisor');
    expect(indexHtml).toContain('Talk Through Your Priorities');
    for (const proof of ['SMBX', 'Cylinder Health', 'mixpanel_client', 'I.AM+', 'JOYO']) {
      expect(indexHtml, `Missing attributed proof "${proof}" on homepage`).toContain(proof);
    }
  });

  it.skipIf(!hasDist)(
    'verifies structured engagement models on /about/ without public dollar pricing',
    () => {
      const aboutHtml = fs.readFileSync(path.join(distDir, 'about', 'index.html'), 'utf8');
      expect(aboutHtml).toContain('Impact');
      expect(aboutHtml).toContain('id="engagement-models"');
      expect(aboutHtml).toMatch(/Platform (&|&amp;) delivery diagnostic/);
      expect(aboutHtml).toContain('Fractional CTO retainer');
      expect(aboutHtml).toContain('Interim CTO');
      expect(aboutHtml).toContain('Executive technical advisor');

      const engagementMatch = aboutHtml.match(
        /id="engagement-models"[\s\S]*?(?=<h2\b|<section\b|$)/
      );
      expect(engagementMatch).not.toBeNull();
      expect(engagementMatch?.[0]).not.toContain('$');
    }
  );

  it.skipIf(!hasDist)('verifies executive metadata and contextual CTA on project pages', () => {
    const projectsIndexHtml = fs.readFileSync(path.join(distDir, 'projects', 'index.html'), 'utf8');
    expect(projectsIndexHtml).toContain('Outcome:');
    expect(projectsIndexHtml).toContain('Fractional CTO');
    expect(projectsIndexHtml).toContain('Executive Technical Advisor');

    for (const slug of [
      'evolve',
      'alveron',
      'whisperguide',
      'circles',
      'joyo',
      'global-peace-yes',
      'riiu',
    ]) {
      const html = fs.readFileSync(path.join(distDir, 'projects', slug, 'index.html'), 'utf8');
      expect(html, `Missing executive summary on /projects/${slug}/`).toContain(
        'Executive project summary'
      );
      expect(html, `Missing Role metadata on /projects/${slug}/`).toContain('Role');
      expect(html, `Missing Timeline metadata on /projects/${slug}/`).toContain('Timeline');
      expect(html, `Missing Key Outcome metadata on /projects/${slug}/`).toContain('Key Outcome');
      expect(html, `Missing updated CTA heading on /projects/${slug}/`).toContain(
        'Navigating a similar technical inflection point?'
      );
      expect(html, `Missing updated CTA button on /projects/${slug}/`).toContain(
        'Talk Through Your Priorities'
      );
    }
  });

  it.skipIf(!hasDist)('enforces strict confidentiality boundary across entire dist output', () => {
    const builtFiles = [
      ...walkFiles(distDir, '.html'),
      ...walkFiles(distDir, '.txt'),
      ...walkFiles(distDir, '.xml'),
    ];
    const forbiddenPatterns = [
      /manifest\s+movies/i,
      /circles-love/i,
      /\bwillow\b/i,
      /\bDima\b/i,
      /\bSOW-001\b/i,
      /\bNet-15\b/i,
    ];

    for (const file of builtFiles) {
      const content = fs.readFileSync(file, 'utf8');
      for (const pattern of forbiddenPatterns) {
        expect(content, `Confidential identifier ${pattern} leaked in ${file}`).not.toMatch(
          pattern
        );
      }
    }
  });

  it.skipIf(!hasDist)('verifies post carousel rendering and accessibility semantics', () => {
    const postSlugs = [
      'mcp-vs-a2a',
      'planned-vs-unplanned-work-in-agentic-development',
      'spec-driven-development',
      'vector-math-cant-practice-medicine',
      'ai-harness-vs-guardrails',
      'choosing-a-meta-repo-architecture',
      'startup-engineering-metrics-simplified',
      'how-to-build-an-ehr',
    ];

    for (const slug of postSlugs) {
      const htmlPath = path.join(distDir, 'posts', slug, 'index.html');
      if (!fs.existsSync(htmlPath)) continue;
      const html = fs.readFileSync(htmlPath, 'utf8');

      // Verify carousel presence and accessibility landmarks
      expect(html, `Missing post carousel on /posts/${slug}/`).toContain('post-carousel');
      expect(html).toContain('role="region"');
      expect(html).toContain('aria-roledescription="carousel"');
      expect(html).toContain('aria-label="Recommended posts"');
      expect(html).toContain('data-post-carousel');
      expect(html).toContain('Recommended for you');

      // Verify no broken self-links inside carousel
      const carouselMatch = html.match(/class="post-carousel[\s\S]*?<\/div>\s*<\/article>/);
      if (carouselMatch) {
        expect(carouselMatch[0]).not.toContain(`href="/posts/${slug}/"`);
        // Verify stage and slide navigation properties
        expect(carouselMatch[0]).toContain('data-post-stage');
        expect(carouselMatch[0]).toContain('data-post-slide');
        expect(carouselMatch[0]).toContain('data-post-prev');
        expect(carouselMatch[0]).toContain('data-post-next');
      }
    }
  });

  it.skipIf(!hasDist)('verifies subtle LinkedIn and GitHub icon links in homepage hero', () => {
    const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

    expect(indexHtml).toContain('id="hero-cta-container"');

    // Extract everything within hero-cta-container
    const ctaMatch = indexHtml.match(/id="hero-cta-container"[^>]*>([\s\S]*?)<\/div>/);
    const ctaHtml = ctaMatch ? ctaMatch[0] : '';

    expect(ctaHtml).toContain('https://www.linkedin.com/in/keolo');
    expect(ctaHtml).toContain('https://github.com/keolo');
    expect(ctaHtml).toContain('target="_blank"');
    expect(ctaHtml).toContain('rel="noopener noreferrer"');
    expect(ctaHtml).toContain('aria-label');
    expect(ctaHtml).toContain('aria-hidden="true"');
    expect(ctaHtml).toContain('<svg');
  });

  it.skipIf(!hasDist)(
    'verifies exact 2 inline Pele diagrams on Alveron case study without tech-stack leakage',
    () => {
      const alveronHtmlPath = path.join(distDir, 'projects', 'alveron', 'index.html');
      expect(fs.existsSync(alveronHtmlPath)).toBe(true);
      const html = fs.readFileSync(alveronHtmlPath, 'utf8');

      const figureMatches =
        html.match(/<figure class="mermaid-diagram pele"[\s\S]*?<\/figure>/g) || [];
      expect(figureMatches.length).toBe(2);

      const prohibitedDiagramRegexes = [
        /\bGo\b/,
        /\bTypeScript\b/i,
        /\bRestate\b/i,
        /\bGoogle CEL\b|\bCEL\b/,
        /\bBubbletea\b/i,
        /\bmicroVMs?\b/i,
        /\bworktrees?\b/i,
        /\bProtobuf\b|\bgRPC\b/i,
      ];

      for (const figure of figureMatches) {
        expect(figure).toContain('<svg');
        expect(figure).not.toContain('&lt;');
        expect(figure).not.toContain('&gt;');
        for (const regex of prohibitedDiagramRegexes) {
          expect(figure).not.toMatch(regex);
        }
      }

      // Verify no client-side diagram scripts
      expect(html.toLowerCase()).not.toMatch(/<script[^>]*mermaid/);
      expect(html.toLowerCase()).not.toMatch(/<script[^>]*pele/);
    }
  );

  it.skipIf(!hasDist)(
    'verifies Alveron case study links "multi-repo" to the meta-repo blog post',
    () => {
      const alveronHtmlPath = path.join(distDir, 'projects', 'alveron', 'index.html');
      expect(fs.existsSync(alveronHtmlPath)).toBe(true);
      const html = fs.readFileSync(alveronHtmlPath, 'utf8');

      expect(html).toMatch(
        /<strong\b[^>]*>[^<]*<a\b[^>]*href="\/posts\/choosing-a-meta-repo-architecture\/"[^>]*>multi-repo<\/a>[^<]*<\/strong>/
      );

      const metaRepoPath = path.join(
        distDir,
        'posts',
        'choosing-a-meta-repo-architecture',
        'index.html'
      );
      expect(fs.existsSync(metaRepoPath)).toBe(true);
    }
  );
});

describe('blog post cross-linking integrity', () => {
  const postsDir = path.join(contentDir, 'posts');
  const hasDist = fs.existsSync(path.join(distDir, 'index.html'));

  interface CuratedCrossLink {
    source: string;
    target: string;
    anchor: string;
  }

  const curatedCrossLinks: CuratedCrossLink[] = [
    // Agentic Engineering System (T1)
    {
      source: 'planned-vs-unplanned-work-in-agentic-development',
      target: 'spec-driven-development',
      anchor: 'behavioral contracts',
    },
    {
      source: 'planned-vs-unplanned-work-in-agentic-development',
      target: 'choosing-a-meta-repo-architecture',
      anchor: 'Cross-repo contracts',
    },
    {
      source: 'planned-vs-unplanned-work-in-agentic-development',
      target: 'ai-harness-vs-guardrails',
      anchor: 'guardrail',
    },
    {
      source: 'spec-driven-development',
      target: 'ai-harness-vs-guardrails',
      anchor: 'product-engineering-qa harness',
    },
    {
      source: 'spec-driven-development',
      target: 'planned-vs-unplanned-work-in-agentic-development',
      anchor: 'progressive rigor',
    },
    {
      source: 'spec-driven-development',
      target: 'choosing-a-meta-repo-architecture',
      anchor: 'multi-system changes',
    },
    {
      source: 'spec-driven-development',
      target: 'startup-engineering-metrics-simplified',
      anchor: 'metrics',
    },
    {
      source: 'ai-harness-vs-guardrails',
      target: 'vector-math-cant-practice-medicine',
      anchor: 'patient health data',
    },
    {
      source: 'ai-harness-vs-guardrails',
      target: 'spec-driven-development',
      anchor: 'evaluation test suites',
    },
    {
      source: 'choosing-a-meta-repo-architecture',
      target: 'ai-harness-vs-guardrails',
      anchor: 'AI agent workflows',
    },
    {
      source: 'choosing-a-meta-repo-architecture',
      target: 'spec-driven-development',
      anchor: 'behavioral specification',
    },
    {
      source: 'mcp-vs-a2a',
      target: 'ai-harness-vs-guardrails',
      anchor: 'product-engineering-qa harness',
    },
    {
      source: 'mcp-vs-a2a',
      target: 'spec-driven-development',
      anchor: 'spec-driven development',
    },
    {
      source: 'mcp-vs-a2a',
      target: 'choosing-a-meta-repo-architecture',
      anchor: 'choosing a meta-repo architecture',
    },
    // Healthcare, EHR Series, and Metrics (T2)
    {
      source: 'vector-math-cant-practice-medicine',
      target: 'how-to-build-an-ehr',
      anchor: 'syncs with an EHR',
    },
    {
      source: 'vector-math-cant-practice-medicine',
      target: 'ai-harness-vs-guardrails',
      anchor: 'State-Machine Agents',
    },
    {
      source: 'startup-engineering-metrics-simplified',
      target: 'ai-harness-vs-guardrails',
      anchor: 'AI agents',
    },
    {
      source: 'startup-engineering-metrics-simplified',
      target: 'spec-driven-development',
      anchor: 'AI coding assistants',
    },
    {
      source: 'how-to-build-an-ehr/introduction',
      target: 'startup-engineering-metrics-simplified',
      anchor: 'DORA Metrics',
    },
    {
      source: 'how-to-build-an-ehr/discovery-and-planning',
      target: 'spec-driven-development',
      anchor: 'acceptance testing',
    },
  ];

  function toPostSlug(filePath: string): string {
    const rel = path.relative(postsDir, filePath).split(path.sep).join('/');
    return rel.replace(/(?:\/index)?\.md$/, '');
  }

  function isDraftPost(markdown: string): boolean {
    const fmMatch = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!fmMatch) return false;
    return /^\s*draft:\s*true\s*$/m.test(fmMatch[1]);
  }

  function stripFencedCodeBlocks(markdown: string): string {
    return markdown.replace(/```[\s\S]*?```/g, '');
  }

  function escapeRegex(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function extractHighlightRootHtml(html: string): string | null {
    const openMatch = html.match(/<div\b[^>]*\bdata-highlight-root\b[^>]*>/);
    if (!openMatch || openMatch.index === undefined) return null;

    const startIdx = openMatch.index + openMatch[0].length;
    const tagRegex = /<\/?div\b[^>]*>/g;
    tagRegex.lastIndex = startIdx;

    let depth = 1;
    let match: RegExpExecArray | null;
    while ((match = tagRegex.exec(html)) !== null) {
      if (match[0].startsWith('</')) {
        depth -= 1;
        if (depth === 0) {
          return html.slice(startIdx, match.index);
        }
      } else {
        depth += 1;
      }
    }
    return null;
  }

  it('validates every /posts/... Markdown link in published posts uses trailing slashes, never self-links, and targets a published post', () => {
    const postFiles = walkFiles(postsDir, '.md');
    expect(postFiles.length).toBeGreaterThan(0);

    const publishedPosts = new Map<string, { file: string; body: string }>();
    for (const file of postFiles) {
      const content = fs.readFileSync(file, 'utf8');
      if (!isDraftPost(content)) {
        publishedPosts.set(toPostSlug(file), { file, body: content });
      }
    }

    expect(publishedPosts.size).toBeGreaterThanOrEqual(10);

    const postLinkRegex = /\[[^\]]+\]\((\/posts\/[^)\s#?]+)(?:[#?][^)\s]*)?\)/g;

    for (const [sourceSlug, { file, body }] of publishedPosts) {
      const prose = stripFencedCodeBlocks(body);
      for (const match of prose.matchAll(postLinkRegex)) {
        const href = match[1];
        expect(href, `Non-canonical /posts/ link "${href}" in ${file}`).toMatch(
          /^\/posts\/[a-z0-9-/]+\/$/
        );
        const targetSlug = href.replace(/^\/posts\//, '').replace(/\/$/, '');
        expect(targetSlug, `Self-link "${href}" in ${file}`).not.toBe(sourceSlug);
        expect(
          publishedPosts.has(targetSlug),
          `Broken or draft post link "${href}" in ${file}`
        ).toBe(true);
      }
    }
  });

  it('verifies all 20 curated cross-links exist in source Markdown with exact-once target URL counts', () => {
    expect(curatedCrossLinks).toHaveLength(20);

    for (const { source, target, anchor } of curatedCrossLinks) {
      const directPath = path.join(postsDir, `${source}.md`);
      const indexPath = path.join(postsDir, source, 'index.md');
      const sourcePath = fs.existsSync(directPath) ? directPath : indexPath;
      expect(fs.existsSync(sourcePath), `Missing source post for ${source}`).toBe(true);

      const content = fs.readFileSync(sourcePath, 'utf8');
      const targetUrl = `/posts/${target}/`;
      const expectedMarkdownLink = `[${anchor}](${targetUrl})`;

      expect(content, `Missing curated link ${expectedMarkdownLink} in ${sourcePath}`).toContain(
        expectedMarkdownLink
      );

      const occurrences = content.match(new RegExp(escapeRegex(targetUrl), 'g')) ?? [];
      expect(
        occurrences.length,
        `Expected exactly 1 occurrence of ${targetUrl} in ${sourcePath}, found ${occurrences.length}`
      ).toBe(1);
    }
  });

  it.skipIf(!hasDist)(
    'verifies all 20 curated cross-links render inside data-highlight-root prose and target HTML files exist',
    () => {
      for (const { source, target, anchor } of curatedCrossLinks) {
        const sourceHtmlPath = path.join(distDir, 'posts', source, 'index.html');
        const targetHtmlPath = path.join(distDir, 'posts', target, 'index.html');

        expect(fs.existsSync(sourceHtmlPath), `Missing built source HTML: ${sourceHtmlPath}`).toBe(
          true
        );
        expect(fs.existsSync(targetHtmlPath), `Missing built target HTML: ${targetHtmlPath}`).toBe(
          true
        );

        const html = fs.readFileSync(sourceHtmlPath, 'utf8');
        const proseHtml = extractHighlightRootHtml(html);
        expect(
          proseHtml,
          `Missing data-highlight-root prose container in ${sourceHtmlPath}`
        ).not.toBeNull();

        const anchorRegex = new RegExp(
          `<a\\b[^>]*href="/posts/${escapeRegex(target)}/"[^>]*>${escapeRegex(anchor)}</a>`
        );
        expect(
          proseHtml ?? '',
          `Expected prose anchor for "${anchor}" -> /posts/${target}/ in ${sourceHtmlPath}`
        ).toMatch(anchorRegex);
      }
    }
  );
});

describe('MCP vs. A2A Blog Post', () => {
  const slug = 'mcp-vs-a2a';
  const distDir = path.resolve(__dirname, '../../../dist');
  const postDistDir = path.join(distDir, 'posts', slug);
  const indexHtmlPath = path.join(postDistDir, 'index.html');

  it.skipIf(!fs.existsSync(distDir))(
    'verifies mcp-vs-a2a metadata, canonical, OG, Twitter, JSON-LD',
    () => {
      const html = fs.readFileSync(indexHtmlPath, 'utf8');
      expect(html).toContain('<link rel="canonical" href="https://keolo.com/posts/mcp-vs-a2a/"');
      expect(html).toContain('property="og:url" content="https://keolo.com/posts/mcp-vs-a2a/"');
      expect(html).toContain('name="twitter:card"');
      expect(html).toContain('application/ld+json');
      expect(html).toContain('images/covers/mcp-vs-a2a.webp');
    }
  );

  it.skipIf(!fs.existsSync(distDir))(
    'verifies mcp-vs-a2a top ordering on homepage and posts page',
    () => {
      const homeHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
      const postsHtml = fs.readFileSync(path.join(distDir, 'posts/index.html'), 'utf8');
      const homeMcpIdx = homeHtml.indexOf('/posts/mcp-vs-a2a/');
      const homeNextIdx = homeHtml.indexOf(
        '/posts/planned-vs-unplanned-work-in-agentic-development/'
      );
      const postsMcpIdx = postsHtml.indexOf('/posts/mcp-vs-a2a/');
      const postsNextIdx = postsHtml.indexOf(
        '/posts/planned-vs-unplanned-work-in-agentic-development/'
      );
      expect(homeMcpIdx).toBeGreaterThan(-1);
      expect(homeNextIdx).toBeGreaterThan(-1);
      expect(homeMcpIdx).toBeLessThan(homeNextIdx);
      expect(postsMcpIdx).toBeGreaterThan(-1);
      expect(postsNextIdx).toBeGreaterThan(-1);
      expect(postsMcpIdx).toBeLessThan(postsNextIdx);
    }
  );

  it.skipIf(!fs.existsSync(distDir))('verifies mcp-vs-a2a is indexed in rss, sitemap, llms', () => {
    const rss = fs.readFileSync(path.join(distDir, 'rss.xml'), 'utf8');
    const sitemap = fs.readFileSync(path.join(distDir, 'sitemap-0.xml'), 'utf8');
    const llms = fs.readFileSync(path.join(distDir, 'llms.txt'), 'utf8');
    const llmsFull = fs.readFileSync(path.join(distDir, 'llms-full.txt'), 'utf8');

    expect(rss).toContain('/posts/mcp-vs-a2a/');
    expect(sitemap).toContain('/posts/mcp-vs-a2a/');
    expect(llms).toContain('/posts/mcp-vs-a2a/');
    expect(llmsFull).toContain('/posts/mcp-vs-a2a/');
  });

  it.skipIf(!fs.existsSync(distDir))('verifies mcp-vs-a2a cover image emission', () => {
    expect(fs.existsSync(path.join(distDir, 'images/covers/mcp-vs-a2a.webp'))).toBe(true);
  });

  it.skipIf(!fs.existsSync(distDir))(
    'verifies >=2 inline Pele SVG figures with zero client scripts or escaped angle brackets',
    () => {
      const html = fs.readFileSync(indexHtmlPath, 'utf8');
      const peleFigures = html.match(/<figure class="mermaid-diagram pele"[^>]*>/g);
      expect(peleFigures?.length).toBeGreaterThanOrEqual(2);
      expect(html.toLowerCase()).not.toMatch(/<script[^>]*mermaid/);
      expect(html.toLowerCase()).not.toMatch(/<script[^>]*pele/);
      const figureContents =
        html.match(/<figure class="mermaid-diagram pele"[^>]*>[\s\S]*?<\/figure>/g) || [];
      expect(figureContents.length).toBeGreaterThanOrEqual(2);
      for (const fig of figureContents) {
        expect(fig).toContain('<svg');
        expect(fig).not.toContain('&lt;');
        expect(fig).not.toContain('&gt;');
      }
    }
  );

  it.skipIf(!fs.existsSync(distDir))(
    'verifies prose-scoped contextual inline cross-links inside data-highlight-root',
    () => {
      const html = fs.readFileSync(indexHtmlPath, 'utf8');
      const highlightMatch = html.match(/<div[^>]*data-highlight-root[^>]*>([\s\S]*?)<\/div>/);
      expect(highlightMatch).not.toBeNull();
      const highlightContent = highlightMatch![1];

      expect(highlightContent).toContain('href="/posts/ai-harness-vs-guardrails/"');
      expect(highlightContent).toContain('href="/posts/spec-driven-development/"');
      expect(highlightContent).toContain('href="/posts/choosing-a-meta-repo-architecture/"');
    }
  );
});
