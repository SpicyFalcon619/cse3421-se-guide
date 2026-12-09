"""Build the site into dist/index.html.

The page is one self-contained HTML file: styles, pages and scripts from src/
are inlined, so it opens straight from disk or from any static host.
Run:  python build.py
"""
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "src")
DIST = os.path.join(ROOT, "dist")

STYLES = ["style.css", "se.css"]
SCRIPTS = ["git-engine.js", "data-scenarios.js", "data-quiz.js", "data-refactor.js", "data-git-tasks.js", "data-papers.js", "data-ez.js", "data-cmp.js", "data-pc.js", "figs.js",
           "widgets-core.js", "widgets-git.js", "widgets-board.js", "widgets-security.js", "widgets-api.js",
           "widgets-refactor.js", "widgets-exam.js", "widgets-papers.js", "widgets-compare.js", "ui.js", "deck.js"]


def read(name):
    with open(os.path.join(SRC, name), encoding="utf-8") as f:
        return f.read()


FAVICON = (
    "data:image/svg+xml,"
    "%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E"
    "%3Ccircle cx='16' cy='16' r='15' fill='%238EADFF'/%3E"
    "%3Cpath d='M11 10l-4 6 4 6M21 10l4 6-4 6M18 8l-4 16' stroke='%2316223A' stroke-width='2.2' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E"
    "%3C/svg%3E"
)

HEAD = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>CSE 3421 Software Engineering Guide</title>
<meta name="description" content="A step-by-step midterm study guide for CSE 3421 Software Engineering: process models, requirements, Git, API, web security and refactoring explained simply, with comparisons, the real past-paper questions and answers, a Git terminal and a mock midterm.">
<meta name="theme-color" content="#16223A">
<meta property="og:title" content="CSE 3421 Software Engineering Guide">
<meta property="og:description" content="Every idea explained simply, side-by-side comparisons, the real questions from eleven past midterms with answers, and simulators to practise in.">
<meta property="og:type" content="website">
<meta property="og:site_name" content="CSE 3421 Software Engineering Guide">
<meta property="og:url" content="https://spicyfalcon619.github.io/cse3421-se-guide/">
<meta property="og:image" content="https://raw.githubusercontent.com/SpicyFalcon619/cse3421-se-guide/main/docs/screenshots/start.png">
<meta property="og:image:alt" content="The start page of the CSE 3421 Software Engineering midterm guide">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="CSE 3421 Software Engineering Guide">
<meta name="twitter:description" content="Every idea explained simply, side-by-side comparisons, and the real questions from eleven past midterms with answers.">
<meta name="twitter:image" content="https://raw.githubusercontent.com/SpicyFalcon619/cse3421-se-guide/main/docs/screenshots/start.png">
<link rel="canonical" href="https://spicyfalcon619.github.io/cse3421-se-guide/">
<link rel="icon" href="{FAVICON}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Young+Serif&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;500;700&display=swap">
<style>
  [hidden] {{ display: none !important; }}
  img {{ max-width: 100%; }}
"""


def pages():
    folder = os.path.join(SRC, "pages")
    return "\n".join(read(os.path.join("pages", n)) for n in sorted(os.listdir(folder)) if n.endswith(".html"))


def build():
    strip = lambda js: re.sub(r"^if \(typeof module !== 'undefined'\) module\.exports = .*$", "", js, flags=re.M)
    scripts = "\n".join(strip(read(n)) for n in SCRIPTS if os.path.exists(os.path.join(SRC, n)))
    html = (
        HEAD
        + "\n".join(read(n) for n in STYLES if os.path.exists(os.path.join(SRC, n)))
        + "</style>\n</head>\n<body>\n"
        + read("shell.html")
        + pages()
        + "\n</main>\n<script>\n"
        + scripts
        + "\n</script>\n</body>\n</html>\n"
    )
    os.makedirs(DIST, exist_ok=True)
    out = os.path.join(DIST, "index.html")
    with open(out, "w", encoding="utf-8") as f:
        f.write(html)
    ids = re.findall(r'\sid="([^"]+)"', html)
    dupes = sorted({i for i in ids if ids.count(i) > 1})
    if dupes:
        raise SystemExit(f"duplicate element ids: {dupes}")
    print(f"built {out} ({len(html):,} bytes)")


if __name__ == "__main__":
    build()
