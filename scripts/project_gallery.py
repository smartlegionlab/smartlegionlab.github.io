#!/usr/bin/env python3
from __future__ import annotations

import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "data" / "gallery" / "gallery.json"

START = "<!-- project-gallery:start -->"
END = "<!-- project-gallery:end -->"
DIV_START = re.compile(r"<div\b", re.I)
DIV_END = re.compile(r"</div>", re.I)
LI_START = re.compile(r"<li\b", re.I)
LI_END = re.compile(r"</li>", re.I)


def esc(value: str) -> str:
    return html.escape(value or "", quote=True)


def load_items() -> dict[str, list[dict]]:
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    grouped: dict[str, list[dict]] = {}
    for item in manifest.get("items", []):
        if item.get("include", True) is False:
            continue
        grouped.setdefault(item["page"], []).append(item)
    for items in grouped.values():
        items.sort(key=lambda item: item.get("order", 0))
    return grouped


def matching_end(text: str, start: int, open_re: re.Pattern[str], close_re: re.Pattern[str]) -> int:
    depth = 1
    pos = start
    while depth:
        opener = open_re.search(text, pos)
        closer = close_re.search(text, pos)
        if not closer:
            return -1
        if opener and opener.start() < closer.start():
            depth += 1
            pos = opener.end()
            continue
        depth -= 1
        pos = closer.end()
        if depth == 0:
            return pos
    return -1


def remove_tagged_blocks(text: str, repo: str) -> tuple[str, int]:
    needle = f"/data/gallery/{repo}/"
    lines = text.splitlines(keepends=True)
    removed = 0
    result: list[str] = []
    i = 0
    while i < len(lines):
        line = lines[i]
        stripped = line.strip()
        is_block = stripped.startswith('<div class="uk-margin-bottom"') and 'uk-text-center' not in stripped
        is_shot_li = stripped == "<li>"
        if is_block or is_shot_li:
            close = "        </div>" if is_block else "            </li>"
            j = i + 1
            while j < len(lines) and lines[j].rstrip("\n") != close:
                j += 1
            if j < len(lines):
                block = "".join(lines[i:j + 1])
                if is_block:
                    ok = needle in block and "<h1" not in block and len(block) < 60000
                else:
                    ok = needle in block and "Screenshots" in block[:400]
                if ok:
                    removed += 1
                    i = j + 1
                    continue
        result.append(line)
        i += 1
    return "".join(result), removed


def figure(item: dict, lead: bool) -> str:
    title = esc(item.get("title", ""))
    full = esc(item.get("full", ""))
    if lead:
        src = esc(item.get("medium") or item.get("large") or item.get("thumb", ""))
        srcset = f'{src} 960w, {esc(item.get("large", ""))} 1600w'
        sizes = "(min-width: 1024px) 900px, 92vw"
        width = item.get("mediumWidth") or item.get("width")
        height = item.get("mediumHeight") or item.get("height")
        loading = "eager"
        cls = "project-gallery-lead"
    else:
        src = esc(item.get("thumb", ""))
        srcset = f'{src} 640w, {esc(item.get("medium", ""))} 960w'
        sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
        width = item.get("thumbWidth") or item.get("width")
        height = item.get("thumbHeight") or item.get("height")
        loading = "lazy"
        cls = "project-gallery-item"
    return (
        f'<figure class="{cls}">\n'
        f'                <a href="{full}" data-type="image" data-caption="{title}">\n'
        f'                    <img src="{src}" srcset="{srcset}" sizes="{sizes}" width="{width}" height="{height}" '
        f'loading="{loading}" decoding="async" alt="{title}" referrerpolicy="no-referrer">\n'
        "                </a>\n"
        f'                <figcaption>{title}</figcaption>\n'
        "            </figure>"
    )


def render(items: list[dict], repo: str) -> str:
    lead = items[0]
    rest = items[1:]
    total = len(items)
    head = (
        '<div class="project-gallery-head">\n'
        f'            <h2 class="project-gallery-title">Screenshots <span class="project-gallery-count">{total}</span></h2>\n'
        f'            <a class="project-gallery-link" href="/gallery.html?project={esc(repo)}">Open in gallery <i class="bi bi-arrow-right" aria-hidden="true"></i></a>\n'
        "        </div>"
    )
    parts = [START, '<section class="app-sheet app-sheet-pad project-gallery" uk-lightbox="animation: scale; counter: true; nav: thumbnav">', "        " + head]
    if total > 1:
        parts.append("        " + figure(lead, True))
        visible = rest[:6]
        hidden = rest[6:]
        grid = "        <div class=\"project-gallery-grid\">\n" + "\n".join("            " + figure(item, False) for item in visible) + "\n        </div>"
        parts.append(grid)
        if hidden:
            parts.append(
                f'        <details class="project-gallery-more">\n'
                f'            <summary>All {total} screenshots <i class="bi bi-chevron-down" aria-hidden="true"></i></summary>\n'
                '            <div class="project-gallery-grid">\n'
                + "\n".join("                " + figure(item, False) for item in hidden)
                + "\n            </div>\n"
                "        </details>"
            )
    else:
        parts.append("        " + figure(lead, True))
    parts.append("    </section>")
    parts.append(END)
    return "\n".join(parts)


def main() -> int:
    dry = "--dry-run" in sys.argv
    grouped = load_items()
    changed = []
    removed_total = 0
    for page, items in sorted(grouped.items()):
        path = ROOT / page.lstrip("/")
        if not path.exists() or "projects/" not in page:
            continue
        repo = items[0]["repo"]
        text = path.read_text(encoding="utf-8")
        pattern = re.compile(re.escape(START) + r".*?" + re.escape(END), re.S)
        text = pattern.sub("", text)
        text, removed = remove_tagged_blocks(text, repo)
        removed_total += removed
        anchor = text.find('<ul class="uk-accordion"')
        if anchor == -1:
            anchor = text.find("</main>")
        block = render(items, repo)
        text = text[:anchor] + block + "\n\n        " + text[anchor:]
        changed.append((page, removed, len(items)))
        if not dry:
            path.write_text(text, encoding="utf-8")
    print(f"pages={len(changed)} removed_blocks={removed_total} dry_run={dry}")
    for page, removed, count in changed:
        if removed:
            print(f"  {page}: removed={removed} images={count}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
