import os
import glob

# Files to update
files_to_update = [
    "src/layouts/BaseLayout.astro",
    "src/layouts/PostLayout.astro",
    "src/layouts/ProjectLayout.astro",
    "src/components/Header.astro",
    "src/components/Footer.astro",
    "src/components/SeriesNav.astro",
    "src/components/Carousel.astro",
    "src/components/TextHighlighter.astro",
    "src/components/DecipherText.astro",
    "src/lib/text-highlighter.ts",
    "src/pages/index.astro",
    "src/pages/about.astro",
    "src/pages/posts/index.astro",
    "src/pages/projects/index.astro"
]

# Mapping rules
replacements = {
    "prose-zinc": "prose-invert",
    "bg-graphite-50": "bg-mocha-base",
    "bg-graphite-100": "bg-mocha-mantle",
    "bg-graphite-200": "bg-mocha-surface0",
    "bg-graphite-300": "bg-mocha-surface1",
    "bg-graphite-400": "bg-mocha-surface2",
    "bg-graphite-500": "bg-mocha-overlay0",
    "bg-graphite-600": "bg-mocha-overlay1",
    "bg-graphite-700": "bg-mocha-overlay2",
    "bg-graphite-800": "bg-mocha-surface2",
    "bg-graphite-900": "bg-mocha-surface1",
    "bg-graphite-950/5": "bg-mocha-surface0/50",
    "bg-graphite-950": "bg-mocha-mantle",
    "bg-white": "bg-mocha-surface0",
    "text-white": "text-mocha-crust",
    "border-graphite-100": "border-mocha-surface0",
    "border-graphite-200": "border-mocha-surface1",
    "border-graphite-300": "border-mocha-surface2",
    "border-graphite-400": "border-mocha-overlay0",
    "border-graphite-500": "border-mocha-overlay1",
    "border-graphite-600": "border-mocha-overlay2",
    "border-graphite-700": "border-mocha-subtext0",
    "border-graphite-800": "border-mocha-subtext1",
    "border-graphite-900": "text-mocha-text",
    "border-graphite-950": "border-mocha-text",
    "text-graphite-100": "text-mocha-crust",
    "text-graphite-200": "text-mocha-mantle",
    "text-graphite-300": "text-mocha-surface0",
    "text-graphite-400": "text-mocha-surface2",
    "text-graphite-500": "text-mocha-overlay1",
    "text-graphite-600": "text-mocha-subtext0",
    "text-graphite-700": "text-mocha-subtext1",
    "text-graphite-800": "text-mocha-text",
    "text-graphite-900": "text-mocha-text",
    "text-graphite-950": "text-mocha-text",
    "divide-graphite-100": "divide-mocha-surface0",
    "divide-graphite-200": "divide-mocha-surface1",
    "divide-graphite-300": "divide-mocha-surface2",
    "decoration-graphite-300": "decoration-mocha-surface2",
    "decoration-graphite-600": "decoration-mocha-overlay1",
    "decoration-white": "decoration-mocha-text",
    "ring-graphite-900": "ring-mocha-lavender",
    "#09090b": "#11111b",
    "bg-mocha-mantle px-5 py-3": "bg-mocha-lavender px-5 py-3", # hack for primary CTA
    "hover:bg-graphite-800": "hover:bg-mocha-mauve",
    "hover:bg-graphite-50": "hover:bg-mocha-surface1",
    "hover:bg-graphite-100": "hover:bg-mocha-surface2",
    "hover:border-graphite-300": "hover:border-mocha-overlay0",
    "hover:border-graphite-400": "hover:border-mocha-overlay1",
    "hover:text-graphite-900": "hover:text-mocha-text",
    "hover:text-graphite-950": "hover:text-mocha-text",
    "group-hover:text-graphite-300": "group-hover:text-mocha-surface1",
    "group-hover:text-graphite-950": "group-hover:text-mocha-text",
    "group-hover:underline": "group-hover:underline decoration-mocha-lavender underline-offset-4",
    "bg-mocha-lavender text-mocha-crust": "bg-mocha-lavender text-mocha-crust font-medium",
}

for filepath in files_to_update:
    if os.path.exists(filepath):
        with open(filepath, 'r') as f:
            content = f.read()
        
        for old, new in replacements.items():
            content = content.replace(old, new)
            
        with open(filepath, 'w') as f:
            f.write(content)
            
print("Done migrating colors.")
