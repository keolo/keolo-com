import re

with open('alv/changes/2026-12-02-simplify-hero-animations/tasks.md', 'r') as f:
    content = f.read()

content = content.replace('- [ ] `src/components/DecipherText.astro` is deleted', '- [x] `src/components/DecipherText.astro` is deleted')
content = content.replace('- [ ] Hero tagline and subline render directly in `src/pages/index.astro`', '- [x] Hero tagline and subline render directly in `src/pages/index.astro`')
content = content.replace('- [ ] `#hero-brand-logo` renders statically', '- [x] `#hero-brand-logo` renders statically')
content = content.replace('- [ ] Hero badge and CTA buttons start hidden', '- [x] Hero badge and CTA buttons start hidden')
content = content.replace('- [ ] `heroScrollFloat` infinite animation is removed', '- [x] `heroScrollFloat` infinite animation is removed')
content = content.replace('- [ ] `<noscript>` and `prefers-reduced-motion: reduce` render all hero elements immediately visible', '- [x] `<noscript>` and `prefers-reduced-motion: reduce` render all hero elements immediately visible')
content = re.sub(r'## Task T3(.*?)status: PENDING', r'## Task T3\1status: COMPLETED', content, flags=re.DOTALL)

with open('alv/changes/2026-12-02-simplify-hero-animations/tasks.md', 'w') as f:
    f.write(content)
