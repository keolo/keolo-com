import re

with open('alv/changes/2026-11-28-the-color-theme-of-the-site-feedback-is-that-the/tasks.md', 'r') as f:
    content = f.read()

# Replace PENDING with COMPLETED for T2
t2_pattern = re.compile(r'(## Task T2: Migrate Layouts.*?)- status: PENDING(.*?)### Acceptance Criteria\n  - \[ \] Zero `graphite-\*`(.*?)\n  - \[ \] All primary CTAs(.*?)\n  - \[ \] Homepage hero uses(.*?)\n', re.DOTALL)
content = t2_pattern.sub(r'\1- status: COMPLETED\2### Acceptance Criteria\n  - [x] Zero `graphite-*`\3\n  - [x] All primary CTAs\4\n  - [x] Homepage hero uses\5\n\n```yaml\nstatus: COMPLETED\n```\n', content)

with open('alv/changes/2026-11-28-the-color-theme-of-the-site-feedback-is-that-the/tasks.md', 'w') as f:
    f.write(content)
