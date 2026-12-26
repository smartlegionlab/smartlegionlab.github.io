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
        indent = line[: len(line) - len(line.lstrip())]
        if stripped == "<li>":
            close = indent + "</li>"
            j = i + 1
            while j < len(lines) and lines[j].rstrip("\n") != close:
                j += 1
            if j < len(lines):
                block = "".join(lines[i:j + 1])
                if needle in block and "uk-accordion-title" in block and "<img" in block:
                    removed += 1
                    i = j + 1
                    continue
        elif stripped.startswith("<div") and "uk-text-center" not in stripped and (
            "uk-lightbox" in stripped or "app-sheet" in stripped or stripped.startswith('<div class="uk-margin-bottom"')
        ):
            close = indent + "</div>"
            j = i + 1
            while j < len(lines) and lines[j].rstrip("\n") != close:
                j += 1
            if j < len(lines):
                block = "".join(lines[i:j + 1])
                if needle in block and "<h1" not in block and "<h2" not in block:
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
        width = item.get("mediumWidth") or item.get("width")
        height = item.get("mediumHeight") or item.get("height")
        large = esc(item.get("large", ""))
        large_width = item.get("largeWidth") or item.get("width") or width
        srcset = f'{src} {width}w, {large} {large_width}w'
        loading = "eager"
        cls = "project-gallery-lead"
        if (height or 0) > (width or 0):
            cls += " is-portrait"
            sizes = "(min-width: 1024px) 460px, 92vw"
        else:
            sizes = "(min-width: 1024px) 900px, 92vw"
    else:
        src = esc(item.get("thumb", ""))
        width = item.get("thumbWidth") or item.get("width")
        height = item.get("thumbHeight") or item.get("height")
        medium = esc(item.get("medium", ""))
        medium_width = item.get("mediumWidth") or item.get("width") or width
        srcset = f'{src} {width}w, {medium} {medium_width}w'
        sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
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
    total = len(items)
    lead_width = lead.get("mediumWidth") or lead.get("width") or 0
    lead_height = lead.get("mediumHeight") or lead.get("height") or 0
    use_lead = total == 1 or lead_height <= lead_width
    grid_items = items[1:] if use_lead else items
    visible = grid_items[:6]
    hidden = grid_items[6:]
    head = (
        '<div class="project-gallery-head">\n'
        f'            <h2 class="project-gallery-title">Screenshots <span class="project-gallery-count">{total}</span></h2>\n'
        f'            <a class="project-gallery-link" href="/gallery.html?project={esc(repo)}">Open in gallery <i class="bi bi-arrow-right" aria-hidden="true"></i></a>\n'
        "        </div>"
    )
    parts = [START, '<section class="app-sheet app-sheet-pad project-gallery" uk-lightbox="animation: scale; counter: true">', "        " + head]
    if use_lead:
        parts.append("        " + figure(lead, True))
    if visible:
        parts.append(
            "        <div class=\"project-gallery-grid\">\n"
            + "\n".join("            " + figure(item, False) for item in visible)
            + "\n        </div>"
        )
    if hidden:
        parts.append(
            f'        <details class="project-gallery-more">\n'
            f'            <summary>All {total} screenshots <i class="bi bi-chevron-down" aria-hidden="true"></i></summary>\n'
            '            <div class="project-gallery-grid">\n'
            + "\n".join("                " + figure(item, False) for item in hidden)
            + "\n            </div>\n"
            "        </details>"
        )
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
        pattern = re.compile(r"[ \t]*" + re.escape(START) + r".*?" + re.escape(END) + r"[ \t]*\n?", re.S)
        text = pattern.sub("", text)
        text, removed = remove_tagged_blocks(text, repo)
        removed_total += removed
        anchor = text.find('<ul class="uk-accordion"')
        if anchor == -1:
            anchor = text.find("</main>")
        line_start = text.rfind("\n", 0, anchor) + 1
        before = text[:line_start].rstrip() + "\n\n"
        after = text[line_start:]
        block = render(items, repo)
        text = before + block + "\n\n" + after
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
