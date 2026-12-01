import os
import glob
import re

mocha_to_macchiato = {
    "#11111b": "#181926", # crust
    "#181825": "#1e2030", # mantle
    "#1e1e2e": "#24273a", # base
    "#313244": "#363a4f", # surface0
    "#45475a": "#494d64", # surface1
    "#585b70": "#5b6078", # surface2
    "#6c7086": "#6e738d", # overlay0
    "#7f849c": "#8087a2", # overlay1
    "#9399b2": "#939ab7", # overlay2
    "#a6adc8": "#a5adcb", # subtext0
    "#bac2de": "#b8c0e0", # subtext1
    "#cdd6f4": "#cad3f5", # text
    "#f5e0dc": "#f4dbd6", # rosewater
    "#f2cdcd": "#f0c6c6", # flamingo
    "#f5c2e7": "#f5bde6", # pink
    "#cba6f7": "#c6a0f6", # mauve
    "#f38ba8": "#ed8796", # red
    "#eba0ac": "#ee99a0", # maroon
    "#fab387": "#f5a97f", # peach
    "#f9e2af": "#eed49f", # yellow
    "#a6e3a1": "#a6da95", # green
    "#94e2d5": "#8bd5ca", # teal
    "#89dceb": "#91d7e3", # sky
    "#74c7ec": "#7dc4e4", # sapphire
    "#89b4fa": "#8aadf4", # blue
    "#b4befe": "#b7bdf8", # lavender
}

files_to_check = [
    "src/content/pages/about.mdx",
    "src/content/posts/ai-harness-vs-guardrails.md",
    "src/content/posts/planned-vs-unplanned-work-in-agentic-development.md",
    "src/content/posts/spec-driven-development.md",
    "src/content/projects/evolve.md",
    "src/content/projects/global-peace-yes.md",
    "src/content/projects/joyo.md",
    "src/content/projects/riiu.md"
]

for filepath in files_to_check:
    with open(filepath, "r") as f:
        content = f.read()
    
    # Simple replace is case-insensitive for hex? In CSS they're usually lower. Let's do simple string replace.
    new_content = content
    for old_hex, new_hex in mocha_to_macchiato.items():
        new_content = new_content.replace(old_hex, new_hex)
        # also uppercase just in case
        new_content = new_content.replace(old_hex.upper(), new_hex)
    
    if content != new_content:
        with open(filepath, "w") as f:
            f.write(new_content)
        print(f"Updated {filepath}")
    else:
        print(f"No changes in {filepath}")
