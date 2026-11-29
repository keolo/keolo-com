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
