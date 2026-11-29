import re

with open('alv/changes/2026-11-28-the-color-theme-of-the-site-feedback-is-that-the/tasks.md', 'r') as f:
    content = f.read()

# Update T5 status
content = re.sub(r'(## Task T5: Migrate Hardcoded Inline Mermaid Styles Across Content Files.*?)- status: PENDING', r'\1- status: COMPLETED', content, flags=re.DOTALL)
# Check boxes for T5
content = re.sub(r'(\n### Acceptance Criteria\n.*?)- \[ \]', r'\1- [x]', content, count=1, flags=re.DOTALL)
content = re.sub(r'(\n### Acceptance Criteria\n.*?- \[x\].*?)- \[ \]', r'\1- [x]', content, count=1, flags=re.DOTALL)

# Add status block
status_block = "\n```yaml\nstatus: COMPLETED\n```\n"
content = re.sub(r'(All 21 Mermaid diagrams compile cleanly during `astro build` with readable Mocha-themed labels and borders.\n)', r'\1' + status_block, content, flags=re.DOTALL)

with open('alv/changes/2026-11-28-the-color-theme-of-the-site-feedback-is-that-the/tasks.md', 'w') as f:
    f.write(content)
