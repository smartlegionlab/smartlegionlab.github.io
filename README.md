# Smart Legion Lab Website <sup>v7.21.6</sup>

The official website of Smart Legion Lab, a software research and development laboratory founded by Alexander Suvorov. It collects the lab's work in software architecture, open-source projects, cross-platform ecosystems and theoretical computer science research.

[![Live Site](https://img.shields.io/badge/Official%20Site-smartlegionlab.com-blue)](https://smartlegionlab.com)
[![GitHub license](https://img.shields.io/github/license/smartlegionlab/smartlegionlab.github.io)](LICENSE)
[![GitHub release (latest by date)](https://img.shields.io/github/v/release/smartlegionlab/smartlegionlab.github.io)](https://github.com/smartlegionlab/smartlegionlab.github.io/)
[![GitHub stars](https://img.shields.io/github/stars/smartlegionlab/smartlegionlab.github.io)](https://github.com/smartlegionlab/smartlegionlab.github.io/stargazers)
[![Website status](https://img.shields.io/website?down_message=offline&up_message=online&url=https%3A%2F%2Fsmartlegionlab.com)](https://smartlegionlab.com)
[![GitHub Pages deployment](https://img.shields.io/github/deployments/smartlegionlab/smartlegionlab.github.io/github-pages)](https://github.com/smartlegionlab/smartlegionlab.github.io/deployments)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://github.com/smartlegionlab/smartlegionlab.github.io)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://github.com/smartlegionlab/smartlegionlab.github.io)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://github.com/smartlegionlab/smartlegionlab.github.io)
[![UIkit](https://img.shields.io/badge/UIkit-3-1e87f0)](https://getuikit.com)
[![Static site](https://img.shields.io/badge/static%20site-no%20backend-0d6efd)](https://smartlegionlab.com)

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](https://github.com/smartlegionlab/smartlegionlab.github.io/pulls)

## What this is

Plain HTML, CSS and JavaScript served straight from GitHub Pages. No backend, no database, no build step, no CDN requests: every asset is vendored in the repository, so the site runs from any static host and needs no maintenance beyond content updates.

What it presents:

- 90+ open-source projects across Python, Rust, Go, C#, Kotlin and JavaScript
- 35+ libraries published on PyPI
- 50+ applications: desktop, web, mobile, CLI and Telegram bots
- 8+ cross-platform ecosystems built on shared deterministic logic
- 4 research paradigms with DOI publications on Zenodo
- 13 browser demos that run live, with no install and no build: neural networks, games and utilities

Content comes from JSON files in `data/`, refreshed by a scheduled GitHub Actions workflow. Index pages (`projects.html`, `libraries.html`, `applications.html`, `interactive.html`, `articles.html`) render their cards on the client and support search and filtering by type, language and author.

## Sections

### Home

The entry point: what the lab does, live counters, quick navigation to every section, links to GitHub, Zenodo and contacts.

![Homepage](https://github.com/smartlegionlab/smartlegionlab.github.io/blob/master/data/images/screenshots/main-page.png)

### Research and publications

Independent research in fundamental computer science: paradigm papers with DOI links, view and download statistics from Zenodo, ORCID and Zenodo profiles, and a dedicated [Zenodo community](https://zenodo.org/communities/smartlegionlab) where every paper is published in open access.

![Research page](https://github.com/smartlegionlab/smartlegionlab.github.io/blob/master/data/images/screenshots/research.png)

### Ecosystems

Cross-platform ecosystems: one algorithm, many platforms. Each ecosystem has its own page with the full list of related projects, libraries and publications.

![Ecosystems page](https://github.com/smartlegionlab/smartlegionlab.github.io/blob/master/data/images/screenshots/ecosystems.png)

### Applications

Every application built by the lab, filterable by type (`web`, `desktop`, `mobile`, `cli`, `bot`) or by author, with a dedicated page per application.

![Applications page](https://github.com/smartlegionlab/smartlegionlab.github.io/blob/master/data/images/screenshots/applications.png)

### Interactive

Demos that open in the browser with no install, no server and no build. Every neural network here is written from scratch in pure JavaScript, trained live, visualised while it learns, can export and import its weights as JSON and stops automatically when it reaches the learning target.

![Interactive page](https://github.com/smartlegionlab/smartlegionlab.github.io/blob/master/data/images/screenshots/interactive.png)

Neural networks:

| Demo               | Architecture       | What it does                                                                                 |
|--------------------|--------------------|----------------------------------------------------------------------------------------------|
| Boolean logic      | `2 → 3 → 1`        | Learns XOR, AND, OR, NAND, XNOR with a live decision map                                     |
| Handwritten digits | `144 → 24 → 10`    | Recognises digits 0-9 on a 12x12 grid with generated hand-style samples                      |
| Melody generator   | `13 → 24 → 13`     | GRU that learns a motif on a 16x13 piano roll and composes variations                        |
| X / O shapes       | `64 → 12 → 2`      | Minimal dense net that separates X and O on an 8x8 grid                                      |
| Name gender        | `2,746 → 48 → 1`   | Guesses gender from Russian, English or transliterated names, about 750 names in the dataset |
| Chiptune composer  | `53 → 48 → 12`     | Composes 8-bit chiptune with melody, bass and drums on a native Web Audio engine             |
| RGB colour names   | `3 → 24 → 12`      | Names any RGB colour across 12 classes, trains to about 100% and stops                       |
| Morse decoder      | `10 → 16 → 36`     | Learns the International Morse table (A-Z, 0-9) and decodes key presses live                 |
| Tic-tac-toe brain  | `27 → 48 → 32 → 9` | Policy network trained on minimax labels; once trained it blocks every fork and never loses  |

Tools and games: SmartPassLib, a deterministic zero-storage password generator (same secret and length give the same password on any platform), Tanks (Battle City-style, 35 levels), Tetris (7-bag randomizer, hold, ghost piece) and Linux Quest (18 missions, XP, ranks, 3 difficulty levels).

### Projects

All public repositories with description, topics and GitHub links, plus a dedicated page per project with full metadata.

![Projects page](https://github.com/smartlegionlab/smartlegionlab.github.io/blob/master/data/images/screenshots/projects.png)

### Libraries

PyPI packages with live version badges and direct links to GitHub and PyPI.

![Libraries page](https://github.com/smartlegionlab/smartlegionlab.github.io/blob/master/data/images/screenshots/libraries.png)

### Articles

Articles and blog posts published on Dev.to and elsewhere, with preview, tags and links to the full text.

![Articles page](https://github.com/smartlegionlab/smartlegionlab.github.io/blob/master/data/images/screenshots/articles.png)

### About

The lab, the people and the way the work is organised.

![About page](https://github.com/smartlegionlab/smartlegionlab.github.io/blob/master/data/images/screenshots/about.png)

## Extra features

### Developer console

A working terminal in the site, opened by the "Console" button in the bottom-left corner of every page.

![Developer console](https://github.com/smartlegionlab/smartlegionlab.github.io/blob/master/data/images/screenshots/console.png)

| Command             | Action                                                    |
|---------------------|-----------------------------------------------------------|
| `smartpass`         | Deterministic password from a secret phrase               |
| `randpass`          | Random password from a cryptographic source               |
| `calc`              | Expression evaluator                                      |
| `demo`              | Visual demo of the lab's work                             |
| `map`               | Opens the 3D site map                                     |
| `dino`              | Chrome Dino-style mini-game                               |
| `clear` / `history` | Terminal management, `↑` and `↓` walk the command history |
| `help`              | Command list                                              |

### 3D site map

The whole site as a solar system: the home page is the sun, sections are planets, individual pages are moons.

![3D site map](https://github.com/smartlegionlab/smartlegionlab.github.io/blob/master/data/images/screenshots/universe.png)

Drag rotates the camera, scroll zooms, click sends the ship to an object, double-click opens details with a direct link. A history panel tracks the journeys of three visitors. Sections and pages are generated from `CONFIG` in `js/config.js`: every entry of `PROJECTS`, `LIBRARIES`, `ECOSYSTEMS`, `APPLICATIONS`, `INTERACTIVE`, `ARTICLES` and `RESEARCH` becomes a moon, and `PROFILES` yields the profile and resume pages. `sitemap.xml` is not fetched. Section links and labels live in `SECTION_DEFS` in the same file; adding an entry to `CONFIG` adds it to the map without further edits.

### Image galleries

Every project page with screenshots uses UIkit Lightbox: a click opens the image in an overlay with arrow navigation, a counter, thumbnails for three or more images, captions taken from the `alt` attribute and a permanent control hint. A single image opens without arrows.

| File                  | Role                                                                    |
|-----------------------|-------------------------------------------------------------------------|
| `css/gallery.css`     | Overlay layout, round close and navigation buttons, counter, hint       |
| `js/lightbox.js`      | Adds the control hint to each created overlay, marks single-image views |

Markup pattern:

```html
<div uk-lightbox="animation: scale; counter: true; nav: thumbnav">
    <a href="/data/gallery/smart-password-manager-desktop/smartpassman1-full.webp" data-type="image" data-caption="Password manager">
        <img src="/data/gallery/smart-password-manager-desktop/smartpassman1-large.webp" alt="Password manager">
    </a>
</div>
```

Keyboard: `Esc` closes, `←` and `→` change the image, a click on the background closes the overlay.

### Visual gallery

`gallery.html` is the site-wide visual archive: 99 screenshots from 53 projects, including desktop, mobile, web, CLI, neural network, website and game screens. The viewer supports search, project and platform filters, deep links, keyboard and swipe navigation, zoom, fullscreen and a slideshow.

All gallery images are local. The single source of truth is `data/gallery/gallery.json`; assets live next to it in `data/gallery/<repo>/`:

| File | Role |
|------|------|
| `<name>-thumb.webp` | up to 640 px, gallery grid and thumbnail strip |
| `<name>-medium.webp` | up to 960 px, lead image on project pages |
| `<name>-large.webp` | up to 1600 px, gallery viewer |
| `<name>-full.webp` | original resolution without upscaling, gallery viewer |

`gallery.json` stores technical fields managed by the script and manual fields managed by hand. Manual fields are never overwritten by `sync`: `title`, `description`, `category`, `tags`, `order`, `include`, `needsReview`.

| Command | Action |
|---------|--------|
| `python scripts/gallery.py sync` | discover sources, download changed files, rebuild WebP variants, update the manifest |
| `python scripts/gallery.py rewrite` | replace remote image URLs in project pages with local gallery paths and curated captions |
| `python3 scripts/project_gallery.py` | regenerate the screenshots block on every project page from `gallery.json` |
| `python scripts/gallery.py seo` | regenerate `sitemap-images.xml`, `robots.txt` and the `ImageGallery` JSON-LD block |
| `python scripts/gallery.py check` | verify files, missing derivatives, unreviewed entries, stale references, image sitemap and schema |
| `python scripts/gallery.py all` | run `sync`, `rewrite` and `seo` in one pass |

| `scripts/nav.py`      | Single-source generation of the header navigation and mobile offcanvas menu |
| `css/gallery-page.css` | Visual gallery grid, filters, fullscreen viewer and mobile layout |
| `js/gallery.js`       | Gallery rendering, filters, deep links, viewer, zoom and slideshow      |
| `data/gallery/gallery.json` | Single source of truth for gallery items and project metadata |
| `scripts/gallery.py`  | Manual sync, page rewrite and integrity check |

The gallery is maintained manually. There is no scheduled workflow: run `all` after adding a project, adding a screenshot or changing an image in a repository. Logos, icons, badges, coverage reports and diagrams are deliberately excluded from the manifest. The script requires Python 3 and Pillow; `scripts/requirements.txt` lists the dependency.

Google Images support is generated from the manifest: `sitemap-images.xml` lists every full image with title and caption plus the profile avatar for `/about.html` and both profile URLs, `robots.txt` points to both sitemaps, and `gallery.html` contains a static `ImageGallery` JSON-LD block with one `ImageObject` per screenshot. After deployment, submit `https://smartlegionlab.com/sitemap-images.xml` in Google Search Console.

### Project screenshots

Project pages use one generated block instead of hand-written image markup. `scripts/project_gallery.py` reads `gallery.json`, groups items by project and writes a marked `<!-- project-gallery:start -->` block before the first accordion. The block contains a lead image (`medium`), a responsive screenshot grid (`thumb` with `srcset` to `medium`), captions from the manifest, a counter and an `Open in gallery` deep link (`/gallery.html?project=<repo>`). More than seven images collapse into a native `<details>` element.

Every image carries `width`, `height`, `loading` (`eager` for the lead, `lazy` for the rest) and `decoding="async"`. Old blocks that referenced the same repository are removed by the script, so the block is idempotent. Images excluded from the gallery, such as logos and coverage reports, are cached under `data/images/technical/<repo>/` and are not part of the manifest.

### Navigation

The header and the mobile menu are generated from one definition in `scripts/nav.py`. The script rewrites the `<nav class="fixed-top-nav">` block and the `#offcanvas-menu` block on every page that already contains them, so the same ten sections are declared once: desktop label, full label and Bootstrap icon.

On viewports of 1024 px and wider the header shows a single horizontal row with all sections and hides the burger. Below 1024 px the burger opens the UIkit offcanvas with the same list; the active section is marked with `aria-current="page"` and `uk-active`. Subpages inherit the active state of their section: `/projects/...` highlights Projects, `/research/...` highlights Research, `/profiles/...` highlights About.

| Command | Action |
|---------|--------|
| `python3 scripts/nav.py` | regenerate the header and offcanvas on all pages |
| `python3 scripts/nav.py check` | report pages whose navigation differs from the definition |

Run the script after adding, removing or renaming a section, then bump the site version. Pages without `fixed-top-nav` (the resume and the 3D site map) are left untouched.

### Adaptive backgrounds

`js/background-dispatcher.js` is the single entry point: it inspects device type, viewport and pathname, then loads exactly one engine. The others are never downloaded on that device.

| Context                                            | Engine                        | File                        |
|----------------------------------------------------|-------------------------------|-----------------------------|
| Mobile device (user agent, touch, narrow viewport) | Traveling salesman animation  | `js/tsp-background.js`      |
| Path matching `/projects/i`                        | Self-typing console session   | `js/console-background.js`  |
| Everything else (desktop)                          | Floating tech words on canvas | `js/particle-background.js` |

- TSP: dots drift slowly, a greedy route is rebuilt periodically and animated with a glowing traveler and a fading trail. Cheaper than the particle engine: no `fillText`, no per-frame O(n²).
- Console: a coherent self-typing session log with five scenarios (research, smartpasslib, TSP, 2FA, infrastructure), picked at random. DOM and CSS only.
- Particle: floating tech words on canvas, colour-coded by domain, with edge fade, breathing opacity and soft repulsion.

All engines start only when the page contains `<div id="background-trigger" hidden></div>`, respect `prefers-reduced-motion`, pause on `visibilitychange` and handle `orientationchange` after the browser settles the viewport.

To add an engine, create `js/your-background.js` and append a rule to `RULES` in `js/background-dispatcher.js`:

```javascript
{
    test: function (ctx) { return ctx.matchesPath(/^\/research\//i); },
    engine: 'your-background.js'
}
```

Nothing else changes.

## Stack

| Component            | Location                                                                          |
|----------------------|-----------------------------------------------------------------------------------|
| UIkit 3              | `uikit/css/uikit.min.css`, `uikit/js/uikit.min.js`, `uikit/js/uikit-icons.min.js` |
| Bootstrap Icons      | `css/bootstrap/bootstrap_icons/`                                                  |
| Site styles          | `css/styles.css`                                                                  |
| Gallery styles       | `css/gallery.css`                                                                 |
| Page-specific styles | `css/<page>.css`                                                                  |
| Site scripts         | `js/`                                                                             |

## Structure

```
index.html                  Home page
projects.html               Project index (client-side search and filter)
research.html               Research and publications
ecosystems.html             Ecosystem index
applications.html           Application index
interactive.html            Interactive demo index
libraries.html              PyPI library index
articles.html               Article index
about.html                  About the lab
smartlegionlab-map.html     3D site map

projects/                   One page per project
ecosystems/                 One page per ecosystem
research/                   One page per publication
articles/                   One page per article
interactive/                Browser demos (neural networks, games, tools)
profiles/                   Profile and resume pages

css/                        Global and per-page styles
css/gallery.css             Image gallery overlay styles
js/                         Site scripts
js/lightbox.js              Image gallery control hint
data/                       Gallery manifest, images, avatars and research PDFs
data/gallery/               Catalogue WebP variants and gallery.json
data/images/avatars/        Profile avatar
data/images/screenshots/    Page screenshots used by this README
data/images/sources/        Local originals for gallery entries without a remote repository
data/research/              Downloadable publication PDFs
scripts/                    Data fetch and gallery scripts
uikit/                      UIkit distribution
sitemap.xml                 Search engine sitemap
```

## Local preview

Any static server works. From the repository root:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Data

| File               | Source             | Script                    | Read by the site                |
|--------------------|--------------------|---------------------------|---------------------------------|
| `data/zenodo.json` | Zenodo records API | `scripts/fetch_zenodo.py` | `js/stats-manager.js`           |

The catalogue itself lives in `js/config.js` and is maintained by hand. Publication view and download counters are fetched from the Zenodo API and stored in `data/zenodo.json`; `stats-manager.js` loads that file at runtime and falls back to `CONFIG.DEFAULTS.RESEARCH_STATS` when the request fails.

Requirements: `scripts/requirements.txt` (`requests>=2.32.0`).

```
pip install -r scripts/requirements.txt
python scripts/fetch_zenodo.py
```

`fetch_zenodo.py` runs daily at 03:00 UTC via `.github/workflows/update_data.yml` and commits the refreshed JSON. A failed request leaves the existing file untouched.

## Deployment

Push to `master`. GitHub Pages serves the repository root, no build step and no generated output. `sitemap.xml` and `site.webmanifest` are maintained by hand when pages are added or removed.

## License

BSD 3-Clause. See [LICENSE](LICENSE).

Use of the software is subject to [DISCLAIMER.md](DISCLAIMER.md): the software is provided "AS IS" without warranty, and you assume all risks.

## Connect

[![Website](https://img.shields.io/badge/Website-smartlegionlab.com-blue)](https://smartlegionlab.com)
[![GitHub](https://img.shields.io/badge/GitHub-@smartlegionlab-black)](https://github.com/smartlegionlab)
[![PyPI](https://img.shields.io/badge/PyPI-@smartlegionlab-orange)](https://pypi.org/user/smartlegionlab/)
[![Zenodo](https://img.shields.io/badge/Zenodo-Research_Profile-orange)](https://zenodo.org/communities/smartlegionlab)
[![ORCID](https://img.shields.io/badge/ORCID-0009--0006--3427--9611-brightgreen)](https://orcid.org/0009-0006-3427-9611)
[![Dev.to](https://img.shields.io/badge/Dev.to-@smartlegionlab-purple)](https://dev.to/smartlegionlab)
[![Email](https://img.shields.io/badge/Email-smartlegionlab@gmail.com-red)](mailto:smartlegionlab@gmail.com)
