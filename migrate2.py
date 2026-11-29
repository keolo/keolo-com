import os
import re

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

def map_content(content):
    # 1. Complex/Specific replacements first
    content = content.replace("prose-zinc", "prose-invert")
    content = content.replace("graphite-carousel", "mocha-carousel")
    content = content.replace("from-white/[0.05] via-white/[0.015]", "from-mocha-lavender/[0.05] via-mocha-mauve/[0.015]")
    content = content.replace("from-white via-graphite-100 to-graphite-300", "from-mocha-text via-mocha-subtext1 to-mocha-overlay1")
    
    # TextHighlighter specific
    content = content.replace("color: #09090b", "color: #11111b")
    content = content.replace("var(--color-graphite-200)", "var(--color-mocha-surface1)")
    content = content.replace("var(--color-graphite-100)", "var(--color-mocha-surface2)")
    content = content.replace("var(--color-graphite-900)", "var(--color-mocha-text)")
    
    content = replace_ctas(content)
def replace_ctas(content):
    content = content.replace(
        "bg-white px-5 py-3 text-sm font-medium text-graphite-950 shadow-[0_0_20px_-3px_rgba(255,255,255,0.2)] transition duration-200 hover:bg-graphite-200 hover:shadow-[0_0_25px_0px_rgba(255,255,255,0.3)]",
        "bg-mocha-lavender px-5 py-3 text-sm font-medium text-mocha-crust shadow-[0_0_20px_-3px_rgba(203,166,247,0.2)] transition duration-200 hover:bg-mocha-mauve hover:shadow-[0_0_25px_0px_rgba(203,166,247,0.3)]"
    )
    content = content.replace(
        "border border-graphite-800 bg-graphite-900/60 px-5 py-3 text-sm font-medium text-graphite-200 backdrop-blur-sm transition duration-200 hover:border-graphite-700 hover:bg-graphite-800",
        "border border-mocha-surface2 bg-mocha-surface0/60 px-5 py-3 text-sm font-medium text-mocha-text backdrop-blur-sm transition duration-200 hover:border-mocha-surface1 hover:bg-mocha-surface1"
    )
    content = content.replace(
        "bg-graphite-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-graphite-800",
        "bg-mocha-lavender px-5 py-3 text-sm font-medium text-mocha-crust transition hover:bg-mocha-mauve"
    )
    return content
    content = content.replace("bg-graphite-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-graphite-800", "bg-mocha-lavender px-5 py-3 text-sm font-medium text-mocha-crust transition hover:bg-mocha-mauve")
    
    # 2. General color replacements
    # Backgrounds
    content = content.replace("bg-white", "bg-mocha-surface0")
    content = content.replace("bg-graphite-50", "bg-mocha-base")
    content = content.replace("bg-graphite-100", "bg-mocha-mantle")
    content = content.replace("bg-graphite-200", "bg-mocha-surface1")
    content = content.replace("bg-graphite-300", "bg-mocha-surface2")
    content = content.replace("bg-graphite-400", "bg-mocha-overlay0")
    content = content.replace("bg-graphite-500", "bg-mocha-overlay1")
    content = content.replace("bg-graphite-800", "bg-mocha-surface2")
    content = content.replace("bg-graphite-900/60", "bg-mocha-surface1/60")
    content = content.replace("bg-graphite-900", "bg-mocha-surface1")
    content = content.replace("bg-graphite-950/5", "bg-mocha-surface0/50")
    content = content.replace("bg-graphite-950", "bg-mocha-mantle")
    
    # Borders
    content = content.replace("border-graphite-100", "border-mocha-surface0")
    content = content.replace("border-graphite-200", "border-mocha-surface1")
    content = content.replace("border-graphite-300", "border-mocha-surface2")
    content = content.replace("border-graphite-400", "border-mocha-overlay0")
    content = content.replace("border-graphite-700", "border-mocha-overlay2")
    content = content.replace("border-graphite-800", "border-mocha-subtext0")
    
    # Divides
    content = content.replace("divide-graphite-200", "divide-mocha-surface1")
    
    # Rings & Decorations
    content = content.replace("ring-graphite-900", "ring-mocha-lavender")
    content = content.replace("decoration-graphite-300", "decoration-mocha-surface1")
    content = content.replace("decoration-graphite-600", "decoration-mocha-overlay1")
    content = content.replace("decoration-white", "decoration-mocha-text")
    
    # Text (Original Light Mode: 900 is dark, 200 is light. Now Dark Mode: 900 becomes text, 200 becomes dark)
    content = content.replace("text-white", "text-mocha-text")
    content = content.replace("#09090b", "#11111b") # Most text-white on dark backgrounds becomes text-mocha-text
    content = content.replace("text-graphite-200", "text-mocha-overlay2")
    content = content.replace("text-graphite-300", "text-mocha-overlay1")
    content = content.replace("text-graphite-400", "text-mocha-overlay2")
    content = content.replace("text-graphite-500", "text-mocha-overlay1")
    content = content.replace("text-graphite-600", "text-mocha-subtext0")
    content = content.replace("text-graphite-700", "text-mocha-subtext1")
    content = content.replace("text-graphite-800", "text-mocha-text")
    content = content.replace("text-graphite-900", "text-mocha-text")
    content = content.replace("text-graphite-950", "text-mocha-text")
    
    return content

for filepath in files_to_update:
    if os.path.exists(filepath):
        with open(filepath, 'r') as f:
            content = f.read()
        
        content = map_content(content)
            
        with open(filepath, 'w') as f:
            f.write(content)

print("Done migrating tokens.")
