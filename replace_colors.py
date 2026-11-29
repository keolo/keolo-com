import re

files = [
    'src/content/posts/planned-vs-unplanned-work-in-agentic-development.md',
    'src/content/posts/ai-harness-vs-guardrails.md',
    'src/content/projects/riiu.md',
    'src/content/projects/joyo.md',
    'src/content/projects/global-peace-yes.md',
    'src/content/pages/about.md'
]

# Simple mapping logic:
# We just need to replace the style lines with new valid Mocha styles.
# Rather than hardcoding 1-to-1 exact matches for everything, we can parse out the node name and apply a new style string.
# Or better, just regex replace the known bad fills with good ones across the board, adjusting stroke and color.

# Let's read and replace using regex
for filepath in files:
    with open(filepath, 'r') as f:
        content = f.read()
    
    # We want to replace `style NodeName fill:#old,stroke:#old,...`
    # Let's do some general substitutions.
    # Red-ish: #ffebee, #ffcdd2, #dc2626 -> Red: #f38ba8
    # Orange-ish/Yellow: #fff3e0, #fff9c4, #fffbeb, #ff9800, #ffccbc, #fffde7 -> Yellow: #f9e2af / Peach: #fab387
    # Green-ish: #e8f5e9, #c5e1a5, #f0fdf4 -> Green: #a6e3a1
    # Blue-ish: #bbdefb, #e1f5fe, #b3e5fc, #2196f3, #2563eb -> Blue: #89b4fa / Sky: #89dceb
    # Purple-ish: #d1c4e9, #c5cae9, #ede7f6, #9c27b0, #f3e5f5 -> Mauve: #cba6f7
    # Brown/Gray/White: #ffffff, #f8fafc, #d7ccc8 -> Surface0: #313244
    
    # Let's replace the whole style line with a consistent Mocha styling based on the original fill color to keep semantics.
    def replace_style(match):
        node = match.group(1)
        rest = match.group(2).lower()
        
        # Determine base color from rest
        if any(c in rest for c in ['#ffebee', '#ffcdd2', '#fef2f2', 'dc2626']):
            bg, stroke, text = '#313244', '#f38ba8', '#cdd6f4' # Dark fill, red stroke
        elif any(c in rest for c in ['#fff3e0', '#fff9c4', '#fffbeb', '#ffccbc', '#fffde7', 'd97706', 'ff9800', 'ff5722', 'f57c00']):
            bg, stroke, text = '#313244', '#fab387', '#cdd6f4' # Dark fill, peach/yellow stroke
        elif any(c in rest for c in ['#e8f5e9', '#c5e1a5', '#f0fdf4', '16a34a', '4caf50', '388e3c', '2e7d32']):
            bg, stroke, text = '#313244', '#a6e3a1', '#cdd6f4' # Dark fill, green stroke
        elif any(c in rest for c in ['#bbdefb', '#e1f5fe', '#b3e5fc', '2196f3', '1976d2', '2563eb', '1d4ed8']):
            bg, stroke, text = '#313244', '#89b4fa', '#cdd6f4' # Dark fill, blue stroke
        elif any(c in rest for c in ['#d1c4e9', '#c5cae9', '#ede7f6', '#f3e5f5', '9c27b0', '7b1fa2', '673ab7']):
            bg, stroke, text = '#313244', '#cba6f7', '#cdd6f4' # Dark fill, mauve stroke
        elif any(c in rest for c in ['#ffffff', '#f8fafc']):
            bg, stroke, text = '#181825', '#585b70', '#cdd6f4' # Mantle fill, surface2 stroke
        else:
            bg, stroke, text = '#313244', '#9399b2', '#cdd6f4' # default dark fill, overlay2 stroke
            
        return f"style {node} fill:{bg},stroke:{stroke},stroke-width:2px,color:{text}"

    # Match `style NodeName fill:...` or `style NodeName stroke:...`
    new_content = re.sub(r'style\s+([A-Za-z0-9_]+)\s+(.+)', replace_style, content)
    
    with open(filepath, 'w') as f:
        f.write(new_content)
        
print("Replacement complete.")
