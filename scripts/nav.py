#!/usr/bin/env python3
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

NAV = [
    ("/", "Home", "Home", "bi-house"),
    ("/projects.html", "Projects", "Projects", "bi-code-slash"),
    ("/gallery.html", "Gallery", "Gallery", "bi-images"),
    ("/research.html", "Research", "Research &amp; Publications", "bi-mortarboard"),
    ("/ecosystems.html", "Ecosystems", "Ecosystems", "bi-diagram-3"),
    ("/applications.html", "Applications", "Applications", "bi-grid-3x3-gap-fill"),
    ("/interactive.html", "Interactive", "Interactive", "bi-cpu"),
    ("/libraries.html", "Libraries", "Libraries", "bi-box-seam"),
    ("/articles.html", "Articles", "Articles", "bi-newspaper"),
    ("/about.html", "About", "About", "bi-people"),
]

SECTIONS = {
    "/projects/": "/projects.html",
    "/research/": "/research.html",
    "/ecosystems/": "/ecosystems.html",
    "/applications/": "/applications.html",
    "/interactive/": "/interactive.html",
    "/libraries/": "/libraries.html",
    "/articles/": "/articles.html",
    "/gallery/": "/gallery.html",
    "/profiles/": "/about.html",
}

PATTERN = re.compile(
    r'<nav class="fixed-top-nav">.*?</nav>\s*<div id="offcanvas-menu"[^>]*>.*?</div>',
    re.S,
)


def active_for(url: str) -> str:
    if url in {"/", "/index.html"}:
        return "/"
    for prefix, target in SECTIONS.items():
        if url.startswith(prefix):
            return target
    return url


def render(rel: Path) -> str:
    url = "/" + rel.as_posix()
    if url == "/index.html":
        url = "/"
    active = active_for(url)

    top = []
    side = []
    for href, short, long, icon in NAV:
        is_active = href == active
        top.append(
            '<li><a class="app-top-nav-link{cls}" href="{href}"{aria}>{label}</a></li>'.format(
                cls=" is-active" if is_active else "",
                href=href,
                aria=' aria-current="page"' if is_active else "",
                label=short,
            )
        )
        side.append(
            '<li{class_}><a href="{href}"{aria}><i class="bi {icon} uk-margin-small-right" aria-hidden="true"></i>{label}</a></li>'.format(
                class_=' class="uk-active"' if is_active else "",
                href=href,
                aria=' aria-current="page"' if is_active else "",
                icon=icon,
                label=long,
            )
        )

    return (
        '<nav class="fixed-top-nav" aria-label="Main navigation">\n'
        '    <div class="nav-container">\n'
        '        <div class="nav-left">\n'
        '            <a href="/" class="nav-logo" aria-label="View Home page">\n'
        '                <img alt="logo" src="/android-chrome-192x192.png" style="width: 36px">\n'
        '                <span class="logo-text">Smart Legion Lab</span>\n'
        "            </a>\n"
        "        </div>\n"
        '        <ul class="app-top-nav">\n'
        + "".join("            " + item + "\n" for item in top)
        + "        </ul>\n"
        '        <button type="button" class="app-burger" uk-toggle="target: #offcanvas-menu" aria-label="Toggle navigation menu">\n'
        '            <i class="bi bi-list" aria-hidden="true"></i>\n'
        "        </button>\n"
        "    </div>\n"
        '    <div class="nav-progress">\n'
        '        <div class="nav-progress-bar"></div>\n'
        '        <div class="nav-progress-ball">0%</div>\n'
        "    </div>\n"
        "</nav>\n\n"
        '<div id="offcanvas-menu" uk-offcanvas="overlay: true">\n'
        '    <nav class="uk-offcanvas-bar" aria-label="Section navigation">\n'
        '        <a class="uk-offcanvas-close uk-position-top-right" href="#" uk-close aria-label="Close menu"></a>\n'
        '        <ul class="uk-nav uk-nav-default app-side-nav">\n'
        + "".join("            " + item + "\n" for item in side)
        + "        </ul>\n"
        "    </nav>\n"
        "</div>"
    )


def pages() -> list[Path]:
    result = []
    for page in sorted(ROOT.rglob("*.html")):
        if any(part in {".git", "uikit", "venv", ".venv", "node_modules"} for part in page.parts):
            continue
        result.append(page.relative_to(ROOT))
    return result


def main() -> int:
    if len(sys.argv) > 1 and sys.argv[1] in {"--check", "check"}:
        pending = []
        for rel in pages():
            text = (ROOT / rel).read_text(encoding="utf-8")
            if not PATTERN.search(text):
                continue
            expected = render(rel)
            if PATTERN.search(text).group(0) != expected:
                pending.append(str(rel))
        print(f"pages_pending={len(pending)}")
        for item in pending[:10]:
            print(item)
        return 1 if pending else 0

    changed = 0
    covered = 0
    for rel in pages():
        path = ROOT / rel
        text = path.read_text(encoding="utf-8")
        match = PATTERN.search(text)
        if not match:
            continue
        covered += 1
        block = render(rel)
        if match.group(0) == block:
            continue
        path.write_text(text[: match.start()] + block + text[match.end() :], encoding="utf-8")
        changed += 1
    print(f"nav_pages={covered} changed={changed}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
