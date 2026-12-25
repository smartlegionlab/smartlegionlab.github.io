#!/usr/bin/env python3
from __future__ import annotations

import argparse
import hashlib
import html
import json
import re
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.request
import xml.etree.ElementTree as ET
from xml.sax.saxutils import escape as xml_escape
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
GALLERY = ROOT / "data" / "gallery"
MANIFEST = GALLERY / "gallery.json"
PROJECTS = ROOT / "projects"
GALLERY_PAGE = ROOT / "gallery.html"
IMAGE_SITEMAP = ROOT / "sitemap-images.xml"
ROBOTS = ROOT / "robots.txt"
BASE_URL = "https://smartlegionlab.com"
IMAGE_EXT = (".png", ".jpg", ".jpeg", ".webp", ".gif")
EXCLUDED_NAMES = {
    "logo",
    "icon",
    "favicon",
    "cov",
    "coverage",
    "coverage_report",
    "badge",
    "diagram",
    "scheme",
    "streak",
    "snake",
}
SIZES = {
    "thumb": (640, 78),
    "large": (1600, 85),
    "full": (None, 88),
}


def slugify(value: str) -> str:
    value = value.lower()
    value = re.sub(r"[^a-z0-9]+", "-", value)
    return value.strip("-") or "image"


def clean_text(value: str) -> str:
    value = re.sub(r"<[^>]+>", " ", value)
    value = html.unescape(value)
    return re.sub(r"\s+", " ", value).strip()


def page_meta(page: Path) -> dict[str, str]:
    text = page.read_text(encoding="utf-8")
    h1 = re.search(r"<h1[^>]*>(.*?)</h1>", text, re.S)
    meta = re.search(r'<meta name="description" content="([^"]*)"', text)
    title = re.search(r"<title>(.*?)</title>", text, re.S)
    name = clean_text(h1.group(1)) if h1 else ""
    if not name and title:
        name = clean_text(title.group(1)).split(" · ")[0]
    description = clean_text(meta.group(1)) if meta else ""
    description = re.sub(r"^[A-Za-z0-9_.-]+ - ", "", description)
    return {
        "title": name or page.stem.replace("-", " ").title(),
        "description": description,
        "page": "/" + page.relative_to(ROOT).as_posix(),
    }


def repo_from_source(source: str) -> str:
    raw = re.match(r"https://raw\.githubusercontent\.com/[^/]+/([^/]+)/", source)
    if raw:
        return raw.group(1)
    gh = re.match(r"https://github\.com/[^/]+/([^/]+)/raw/", source)
    if gh:
        return gh.group(1)
    local = re.match(r"/data/images/(?:projects|sources)/([^/]+)/", source)
    if local:
        return local.group(1)
    return ""


def basename(source: str) -> str:
    return source.split("?")[0].rstrip("/").split("/")[-1]


def source_alternates(source: str) -> list[str]:
    raw = re.match(r"https://raw\.githubusercontent\.com/([^/]+)/([^/]+)/([^/]+)/(.*)$", source)
    if raw:
        owner, repo, ref, path = raw.groups()
        return [f"https://github.com/{owner}/{repo}/raw/{ref}/{path}"]
    gh = re.match(r"https://github\.com/([^/]+)/([^/]+)/raw/([^/]+)/(.*)$", source)
    if gh:
        owner, repo, ref, path = gh.groups()
        return [f"https://raw.githubusercontent.com/{owner}/{repo}/{ref}/{path}"]
    return []


def excluded(source: str, repo: str, name: str) -> bool:
    lower = name.lower()
    if repo == "qr-codes-generator" and lower == "smartlegionlab.png":
        return True
    for token in EXCLUDED_NAMES:
        if token == "cov":
            if lower == "cov.png" or lower.startswith("cov."):
                return True
            continue
        if token in lower:
            return True
    if lower.endswith(".svg"):
        return True
    if source.startswith("/data/gallery/"):
        return True
    return False


def category_for(repo: str, page: str, name: str) -> str:
    neural = (
        "neural-network",
        "from-scratch",
        "chiptune",
        "digit-recognition",
        "logic-gates",
        "melody-generator",
        "morse-decoder",
        "name-gender",
        "rgb-color",
        "tic-tac-toe",
        "x-o-recognition",
    )
    if any(token in repo for token in neural):
        return "neural"
    if repo in {"tanks", "tetris", "linux-quest"}:
        return "game"
    if repo in {"smart-2fa-manager-android", "smart-password-manager-android"}:
        return "mobile"
    if repo in {"smart-social-network", "smart-password-manager-web", "smart-todo-app-local", "smartauth", "smartauthen"}:
        return "web"
    if repo == "smartlegionlab.github.io" or page == "/interactive.html":
        return "website"
    if "tsp" in repo or "benchmark" in repo:
        return "visualization"
    if repo in {
        "clipassgen",
        "clipassman",
        "clitodo",
        "commandex",
        "commandman",
        "commandpack",
        "github-ssh-key",
        "smart-password-generator-csharp-cli",
        "smart-password-manager-cli-rs",
        "smart-password-manager-csharp-cli",
        "smart-password-manager-tui-rs",
        "smart-2fa-manager-tui-rs",
        "smart-repository-manager-cli",
        "smartprinter",
        "smarttextdecorator",
        "todo-app-cli",
        "smart-todo-app-tui-rs",
        "SmartPasswordGenerator",
    }:
        return "cli"
    return "desktop"


def humanize(name: str) -> str:
    value = Path(name).stem
    value = re.sub(r"([a-z0-9])([A-Z])", r"\1 \2", value)
    value = re.sub(r"[_-]+", " ", value)
    value = re.sub(r"\s+", " ", value).strip()
    return value.title()


def discover() -> dict[str, dict[str, Any]]:
    found: dict[str, dict[str, Any]] = {}
    for page in sorted(PROJECTS.glob("*.html")):
        text = page.read_text(encoding="utf-8")
        meta = page_meta(page)
        for match in re.finditer(r'(?:src|href)="([^"]+\.(?:png|jpe?g|webp|gif))"', text, re.I):
            source = html.unescape(match.group(1))
            if "android-chrome" in source or "favicon" in source:
                continue
            if source.startswith("/data/gallery/"):
                continue
            name = basename(source)
            repo = repo_from_source(source)
            if not repo or excluded(source, repo, name):
                continue
            key = image_id(repo, name)
            if key in found:
                continue
            found[key] = {
                "source": source,
                "repo": repo,
                "name": name,
                "page": meta["page"],
                "projectTitle": meta["title"],
                "projectDescription": meta["description"],
                "category": category_for(repo, meta["page"], name),
            }
    extras = [
        {
            "source": "/data/images/screenshots/interactive.png",
            "repo": "smartlegionlab.github.io",
            "name": "interactive.png",
            "page": "/interactive.html",
            "projectTitle": "Interactive Demos",
            "projectDescription": "Browser demos of neural networks, games and utilities that run without installation.",
            "category": "website",
        },
        {
            "source": "/data/images/sources/tanks/tanks.png",
            "repo": "tanks",
            "name": "tanks.png",
            "page": "/interactive/tanks.html",
            "projectTitle": "Tanks",
            "projectDescription": "Battle City-style browser game with 35 levels, enemy waves, power-ups and keyboard controls.",
            "category": "game",
        },
        {
            "source": "/data/images/sources/tetris/tetris.png",
            "repo": "tetris",
            "name": "tetris.png",
            "page": "/interactive/tetris.html",
            "projectTitle": "Tetris",
            "projectDescription": "Browser Tetris with a 7-bag randomizer, hold slot, ghost piece and scoring.",
            "category": "game",
        },
        {
            "source": "/data/images/sources/linux-quest/linux-quest.png",
            "repo": "linux-quest",
            "name": "linux-quest.png",
            "page": "/interactive/linux-quest.html",
            "projectTitle": "Linux Quest",
            "projectDescription": "Terminal adventure that teaches Linux commands across 18 missions, XP and ranks.",
            "category": "game",
        },
    ]
    for extra in extras:
        key = image_id(extra["repo"], extra["name"])
        found.setdefault(key, extra)
    page_map = {}
    for page in PROJECTS.glob("*.html"):
        normalized = re.sub(r"[^a-z0-9]+", "", page.stem.lower())
        page_map[normalized] = page
    meta_cache = {}
    for record in found.values():
        normalized = re.sub(r"[^a-z0-9]+", "", record["repo"].lower())
        page = page_map.get(normalized)
        if not page:
            continue
        page_path = "/" + page.relative_to(ROOT).as_posix()
        if page_path == record.get("page"):
            continue
        if page not in meta_cache:
            meta_cache[page] = page_meta(page)
        meta = meta_cache[page]
        record["page"] = page_path
        record["projectTitle"] = meta["title"]
        record["projectDescription"] = meta["description"]
    return found


def load_json(path: Path, default: Any) -> Any:
    if not path.exists():
        return default
    return json.loads(path.read_text(encoding="utf-8"))


def fetch(source: str, target: Path) -> None:
    if source.startswith("http"):
        last_error = None
        for attempt in range(3):
            try:
                curl = shutil.which("curl")
                if curl:
                    result = subprocess.run(
                        [curl, "-sfL", "--max-time", "60", "-A", "Mozilla/5.0", "-o", str(target), source],
                        capture_output=True,
                    )
                    if result.returncode != 0:
                        raise RuntimeError(f"download failed: {source}")
                    return
                request = urllib.request.Request(source, headers={"User-Agent": "Mozilla/5.0"})
                with urllib.request.urlopen(request, timeout=60) as response:
                    target.write_bytes(response.read())
                return
            except Exception as error:
                last_error = error
                if attempt < 2:
                    time.sleep(1.5 * (attempt + 1))
        raise RuntimeError(str(last_error))
    local = ROOT / source.lstrip("/")
    if not local.exists():
        raise FileNotFoundError(source)
    shutil.copyfile(local, target)


def write_webp(image: Image.Image, path: Path, quality: int) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, "WEBP", quality=quality, method=6)


def process(source_file: Path, repo: str, name: str) -> dict[str, Any]:
    with Image.open(source_file) as raw:
        image = ImageOps.exif_transpose(raw)
        if image.mode not in ("RGB", "RGBA"):
            image = image.convert("RGBA" if "A" in image.getbands() else "RGB")
        width, height = image.size
        stem = slugify(Path(name).stem)
        base = GALLERY / repo / stem
        outputs: dict[str, Path] = {}
        sizes: dict[str, tuple[int, int]] = {}
        for size, (limit, quality) in SIZES.items():
            variant = image.copy()
            if limit:
                variant.thumbnail((limit, limit), Image.LANCZOS)
            path = base.with_name(f"{stem}-{size}.webp")
            write_webp(variant, path, quality)
            outputs[size] = path
            sizes[size] = variant.size
    return {
        "width": width,
        "height": height,
        "thumbWidth": sizes["thumb"][0],
        "thumbHeight": sizes["thumb"][1],
        "largeWidth": sizes["large"][0],
        "largeHeight": sizes["large"][1],
        "thumb": "/" + outputs["thumb"].relative_to(ROOT).as_posix(),
        "large": "/" + outputs["large"].relative_to(ROOT).as_posix(),
        "full": "/" + outputs["full"].relative_to(ROOT).as_posix(),
        "bytesFull": outputs["full"].stat().st_size,
        "bytesThumb": outputs["thumb"].stat().st_size,
    }


def image_id(repo: str, name: str) -> str:
    return repo + "/" + slugify(Path(name).stem)


def build_items(
    found: dict[str, dict[str, Any]],
    curation: dict[str, Any],
    existing: dict[str, dict[str, Any]],
) -> list[dict[str, Any]]:
    projects = curation.get("projects", {})
    screens = curation.get("screens", {})
    items: list[dict[str, Any]] = []
    order = 0
    for key, record in found.items():
        repo = record["repo"]
        name = record["name"]
        ident = image_id(repo, name)
        project = projects.get(repo, {})
        screen_key = repo + "/" + name.lower()
        screen = screens.get(screen_key, {}) or screens.get(screen_key.lower(), {}) or screens.get(ident, {})
        previous = existing.get(ident, {})
        project_title = project.get("title") or record.get("projectTitle") or repo
        project_page = project.get("page") or record.get("page") or ""
        title = screen.get("title") or previous.get("title")
        description = screen.get("description") or previous.get("description")
        category = screen.get("category") or project.get("category") or record.get("category") or "desktop"
        if not title:
            same_repo = [item for item in found.values() if item["repo"] == repo]
            title = project_title if len(same_repo) == 1 else humanize(name)
        if not description:
            description = project.get("description") or record.get("projectDescription") or ""
        tags = screen.get("tags") or previous.get("tags") or []
        item = {
            "id": ident,
            "repo": repo,
            "project": repo,
            "projectTitle": project_title,
            "page": project_page,
            "repoUrl": f"https://github.com/smartlegionlab/{repo}" if repo not in {"tanks", "tetris", "linux-quest"} else "/interactive.html",
            "title": title,
            "description": description,
            "category": category,
            "tags": tags,
            "source": record["source"],
            "order": previous.get("order", order),
            "include": previous.get("include", screen.get("include", True)),
            "needsReview": previous.get("needsReview", screen.get("needsReview", False)),
        }
        if previous:
            for field in (
                "source", "sourceSha", "updatedAt", "thumb", "large", "full",
                "width", "height", "thumbWidth", "thumbHeight", "largeWidth", "largeHeight",
                "bytesFull", "bytesThumb", "title", "description", "category", "tags",
                "order", "include", "needsReview",
            ):
                if field in previous:
                    item[field] = previous[field]
        items.append(item)
        order += 1
    items.sort(key=lambda item: (item["order"], item["projectTitle"].lower(), item["title"].lower()))
    return items


def load_manifest() -> dict[str, Any]:
    return load_json(MANIFEST, {"version": 1, "projects": {}, "items": []})


def save_manifest(items: list[dict[str, Any]], generated: str | None = None) -> None:
    projects: dict[str, Any] = {}
    for item in items:
        if not item.get("include", True):
            continue
        projects.setdefault(
            item["repo"],
            {
                "title": item["projectTitle"],
                "page": item["page"],
                "repoUrl": item["repoUrl"],
                "category": item["category"],
                "count": 0,
            },
        )
        projects[item["repo"]]["count"] += 1
    data = {
        "version": 1,
        "generated": generated or datetime.now(timezone.utc).replace(microsecond=0).isoformat(),
        "projects": projects,
        "items": items,
    }
    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def sync(curation_path: Path | None, force: bool) -> int:
    curation = load_json(curation_path, {"projects": {}, "screens": {}}) if curation_path else {"projects": {}, "screens": {}}
    manifest = load_manifest()
    existing = {item["id"]: item for item in manifest.get("items", [])}
    found = discover()
    for ident, item in existing.items():
        if ident in found:
            continue
        source = item.get("source", "")
        if not source:
            continue
        repo = item.get("repo") or repo_from_source(source)
        name = basename(source)
        found[ident] = {
            "source": source,
            "repo": repo,
            "name": name,
            "page": item.get("page", ""),
            "projectTitle": item.get("projectTitle", repo),
            "projectDescription": item.get("description", ""),
            "category": item.get("category", "desktop"),
        }
    items = build_items(found, curation, existing)
    changed = 0
    failed: list[str] = []
    with tempfile.TemporaryDirectory(prefix="sll-gallery-") as temp:
        temp_dir = Path(temp)
        for index, item in enumerate(items, 1):
            if not item.get("include", True):
                continue
            source = item["source"]
            name = basename(source)
            target = temp_dir / f"{index}-{slugify(name)}.{name.rsplit('.', 1)[-1].lower()}"
            try:
                fetch(source, target)
                digest = hashlib.sha256(target.read_bytes()).hexdigest()
                if not force and item.get("sourceSha") == digest and all((ROOT / item.get(field, "").lstrip("/")).exists() for field in ("thumb", "large", "full")):
                    print(f"unchanged {item['id']}")
                    continue
                info = process(target, item["repo"], name)
                item.update(info)
                item["sourceSha"] = digest
                item["updatedAt"] = datetime.now(timezone.utc).replace(microsecond=0).isoformat()
                changed += 1
                print(f"updated   {item['id']}")
            except Exception as error:
                failed.append(f"{item['id']}: {error}")
                print(f"failed    {item['id']}: {error}", file=sys.stderr)
    items = [item for item in items if item.get("include", True)]
    save_manifest(items, manifest.get("generated") if changed == 0 else None)
    print(f"items={len(items)} changed={changed} failed={len(failed)}")
    return 1 if failed else 0


def write_seo() -> int:
    manifest = load_manifest()
    items = [item for item in manifest.get("items", []) if item.get("include", True)]
    if not items:
        print("gallery manifest is empty", file=sys.stderr)
        return 1
    generated = manifest.get("generated", "")
    lastmod = generated[:10]
    images = []
    for item in items:
        images.append({
            "@type": "ImageObject",
            "contentUrl": BASE_URL + item["full"],
            "thumbnailUrl": BASE_URL + item["thumb"],
            "name": item["title"],
            "description": item.get("description", ""),
            "width": item.get("width"),
            "height": item.get("height"),
            "creditText": "Smart Legion Lab",
            "creator": {"@type": "Organization", "name": "Smart Legion Lab"},
        })
    schema = {
        "@context": "https://schema.org",
        "@type": "ImageGallery",
        "name": "Smart Legion Lab Visual Gallery",
        "url": BASE_URL + "/gallery.html",
        "description": "Application screenshots, website pages, neural network demos and browser games from Smart Legion Lab.",
        "isPartOf": {"@type": "WebSite", "name": "Smart Legion Lab", "url": BASE_URL + "/"},
        "image": images,
    }
    payload = json.dumps(schema, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    page = GALLERY_PAGE.read_text(encoding="utf-8")
    pattern = re.compile(r'(<script type="application/ld\+json" id="gallery-schema">).*?(</script>)', re.S)
    if not pattern.search(page):
        print("gallery schema block not found", file=sys.stderr)
        return 1
    page = pattern.sub(lambda match: match.group(1) + payload + match.group(2), page, count=1)
    GALLERY_PAGE.write_text(page, encoding="utf-8")

    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
        "  <url>",
        f"    <loc>{BASE_URL}/gallery.html</loc>",
    ]
    if lastmod:
        lines.append(f"    <lastmod>{xml_escape(lastmod)}</lastmod>")
    for item in items:
        lines.extend([
            "    <image:image>",
            f"      <image:loc>{xml_escape(BASE_URL + item['full'])}</image:loc>",
            f"      <image:title>{xml_escape(item['title'])}</image:title>",
            f"      <image:caption>{xml_escape(item.get('description', ''))}</image:caption>",
            "    </image:image>",
        ])
    lines.extend(["  </url>"])
    for page_path in ("/about.html", "/profiles/smartlegionlab.html", "/profiles/alexander-suvorov-sr-resume.html"):
        lines.extend([
            "  <url>",
            f"    <loc>{BASE_URL}{page_path}</loc>",
        ])
        if lastmod:
            lines.append(f"    <lastmod>{xml_escape(lastmod)}</lastmod>")
        lines.extend([
            "    <image:image>",
            f"      <image:loc>{BASE_URL}/data/images/avatars/smartlegionlab.jpeg</image:loc>",
            "      <image:title>Alexander Suvorov Sr.</image:title>",
            "      <image:caption>Portrait of Alexander Suvorov Sr., founder of Smart Legion Lab.</image:caption>",
            "    </image:image>",
            "  </url>",
        ])
    lines.extend(["</urlset>", ""])
    IMAGE_SITEMAP.write_text("\n".join(lines), encoding="utf-8")

    robots = "\n".join([
        "User-agent: *",
        "Allow: /",
        "",
        f"Sitemap: {BASE_URL}/sitemap.xml",
        f"Sitemap: {BASE_URL}/sitemap-images.xml",
        "",
    ])
    ROBOTS.write_text(robots, encoding="utf-8")
    print(f"seo images={len(items)}")
    return 0


def check() -> int:
    manifest = load_manifest()
    items = manifest.get("items", [])
    problems: list[str] = []
    for item in items:
        if not item.get("include", True):
            continue
        for field in ("thumb", "large", "full"):
            path = ROOT / item.get(field, "").lstrip("/")
            if not path.exists() or path.stat().st_size == 0:
                problems.append(f"{item['id']}: missing {field} {item.get(field)}")
        if item.get("needsReview"):
            problems.append(f"{item['id']}: needs review")
    sources = set()
    for item in items:
        if not item.get("include", True):
            continue
        sources.add(item["source"])
        sources.update(source_alternates(item["source"]))
    raw_refs = 0
    for page in PROJECTS.glob("*.html"):
        text = page.read_text(encoding="utf-8")
        raw_refs += sum(1 for source in sources if source in text)
    if not IMAGE_SITEMAP.exists():
        problems.append("missing sitemap-images.xml")
    else:
        try:
            root = ET.parse(IMAGE_SITEMAP).getroot()
            locations = [node.text for node in root.iter("{http://www.google.com/schemas/sitemap-image/1.1}loc")]
            expected = [BASE_URL + item["full"] for item in items if item.get("include", True)]
            if not set(expected).issubset(locations):
                problems.append(f"image sitemap mismatch: {len(locations)} entries for {len(expected)} gallery images")
        except Exception as error:
            problems.append(f"image sitemap parse error: {error}")
    if not ROBOTS.exists() or "sitemap-images.xml" not in ROBOTS.read_text(encoding="utf-8"):
        problems.append("robots.txt does not reference image sitemap")
    if GALLERY_PAGE.exists():
        page = GALLERY_PAGE.read_text(encoding="utf-8")
        match = re.search(r'<script type="application/ld\+json" id="gallery-schema">(.*?)</script>', page, re.S)
        try:
            schema = json.loads(match.group(1)) if match else {}
            if len(schema.get("image", [])) != len([item for item in items if item.get("include", True)]):
                problems.append("gallery schema image count mismatch")
        except Exception as error:
            problems.append(f"gallery schema parse error: {error}")
    print(f"items={len(items)} problems={len(problems)} stale_project_refs={raw_refs}")
    for problem in problems:
        print(problem)
    return 1 if problems or raw_refs else 0


def replace_attr(text: str, attr: str, source: str, value: str) -> str:
    pattern = re.compile(r'(\b' + re.escape(attr) + r'=")' + re.escape(source) + r'(")')
    return pattern.sub(lambda match: match.group(1) + value + match.group(2), text)


def set_tag_attribute(tag: str, name: str, value: str) -> str:
    pattern = re.compile(r'\s' + re.escape(name) + r'="[^"]*"')
    if pattern.search(tag):
        tag = pattern.sub("", tag)
    return tag[:-1] + f' {name}="{value}">'


def rewrite_pages() -> int:
    manifest = load_manifest()
    items = [item for item in manifest.get("items", []) if item.get("include", True)]
    mapping = {}
    for item in items:
        mapping[item["source"]] = item
        for alternate in source_alternates(item["source"]):
            mapping[alternate] = item
    changed_files = 0
    for page in sorted(PROJECTS.glob("*.html")):
        text = page.read_text(encoding="utf-8")
        original = text
        for source, item in mapping.items():
            title = item["title"].replace('"', "&quot;")
            text = replace_attr(text, "src", source, item["large"])
            text = replace_attr(text, "href", source, item["full"])
            text = text.replace(f'content="{source}"', f'content="https://smartlegionlab.com{item["full"]}"')
            text = text.replace(f'content="https://smartlegionlab.com{source}"', f'content="https://smartlegionlab.com{item["full"]}"')
            anchor = re.compile(r'<a\b[^>]*href="' + re.escape(item["full"]) + r'"[^>]*>', re.S)
            text = anchor.sub(lambda match: set_tag_attribute(match.group(0), "data-caption", title), text)
            image = re.compile(r'<img\b[^>]*src="' + re.escape(item["large"]) + r'"[^>]*>', re.S)
            text = image.sub(lambda match: set_tag_attribute(match.group(0), "alt", title), text)
        if 'content="https://smartlegionlab.com/data/gallery/' in text:
            text = text.replace('property="og:image:type" content="image/png"', 'property="og:image:type" content="image/webp"')
        if text != original:
            page.write_text(text, encoding="utf-8")
            changed_files += 1
    print(f"pages_changed={changed_files}")
    return 0


def inject_nav() -> int:
    nav_old = '<li><a href="/projects.html"><i class="bi bi-code-slash uk-margin-small-right"></i>Projects</a></li>'
    nav_new = nav_old + '\n            <li><a href="/gallery.html"><i class="bi bi-images uk-margin-small-right"></i>Gallery</a></li>'
    nav_active_old = '<li class="uk-active"><a href="/projects.html"><i class="bi bi-code-slash uk-margin-small-right"></i>Projects</a></li>'
    nav_active_new = nav_active_old + '\n            <li><a href="/gallery.html"><i class="bi bi-images uk-margin-small-right"></i>Gallery</a></li>'
    footer_old = '<li><a href="/projects.html"><i class="bi bi-code-slash" aria-hidden="true"></i>Projects</a></li>'
    footer_new = footer_old + '\n                    <li><a href="/gallery.html"><i class="bi bi-images" aria-hidden="true"></i>Gallery</a></li>'
    changed = 0
    for page in sorted(ROOT.rglob("*.html")):
        if any(part in {".git", "uikit", "venv", ".venv", "node_modules"} for part in page.parts):
            continue
        text = page.read_text(encoding="utf-8")
        original = text
        if 'href="/gallery.html"><i class="bi bi-images uk-margin-small-right"></i>Gallery' not in text:
            if nav_new not in text:
                text = text.replace(nav_old, nav_new)
            if nav_active_new not in text:
                text = text.replace(nav_active_old, nav_active_new)
        if footer_new not in text:
            text = text.replace(footer_old, footer_new)
        if text != original:
            page.write_text(text, encoding="utf-8")
            changed += 1
    print(f"nav_pages_changed={changed}")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Build and maintain the local screenshot gallery")
    parser.add_argument("command", choices=["sync", "check", "rewrite", "nav", "seo", "all"], nargs="?", default="sync")
    parser.add_argument("--curation", type=Path)
    parser.add_argument("--force", action="store_true")
    args = parser.parse_args()
    if args.command in {"sync", "all"}:
        code = sync(args.curation, args.force)
        if code:
            return code
    if args.command in {"rewrite", "all"}:
        code = rewrite_pages()
        if code:
            return code
    if args.command in {"nav", "all"}:
        code = inject_nav()
        if code:
            return code
    if args.command in {"seo", "all"}:
        code = write_seo()
        if code:
            return code
    if args.command == "check":
        return check()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
