# Smart Legion Lab Website <sup>v7.8.5</sup>

Static website of Smart Legion Lab: projects, libraries, ecosystems, applications, research and interactive browser demos.

[![Live site](https://img.shields.io/website?down_message=offline&up_message=online&url=https%3A%2F%2Fsmartlegionlab.com)](https://smartlegionlab.com)
[![License](https://img.shields.io/github/license/smartlegionlab/smartlegionlab.github.io)](LICENSE)
[![Release](https://img.shields.io/github/v/release/smartlegionlab/smartlegionlab.github.io)](https://github.com/smartlegionlab/smartlegionlab.github.io/releases)
[![Deployment](https://img.shields.io/github/deployments/smartlegionlab/smartlegionlab.github.io/github-pages)](https://github.com/smartlegionlab/smartlegionlab.github.io/deployments)

## Overview

Plain HTML, CSS and JavaScript. No backend, no database, no build step. Pages are served as-is from GitHub Pages.

Content comes from JSON files in `data/`, updated by a scheduled GitHub Actions workflow. Sections with large data sets (`projects.html`, `libraries.html`, `applications.html`, `interactive.html`, `articles.html`) render their cards on the client from those files.

## Stack

| Component | Location |
|---|---|
| UIkit 3 | `uikit/css/uikit.min.css`, `uikit/js/uikit.min.js`, `uikit/js/uikit-icons.min.js` |
| Bootstrap Icons | `css/bootstrap/bootstrap_icons/` |
| Site styles | `css/styles.css` |
| Page-specific styles | `css/<page>.css` |
| Site scripts | `js/` |

All assets are vendored locally. No CDN requests.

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
js/                         Site scripts
data/                       JSON data sources
scripts/                    Data fetch scripts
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

| File | Source | Script |
|---|---|---|
| `data/user.json` | GitHub API user endpoint | `scripts/fetch_github.py` |
| `data/repos.json` | GitHub API repositories endpoint | `scripts/fetch_github.py` |
| `data/pypi.json` | PyPI JSON API | `scripts/fetch_pypi.py` |
| `data/zenodo.json` | Zenodo records API | `scripts/fetch_zenodo.py` |

Requirements: `scripts/requirements.txt` (`requests>=2.32.0`).

```
pip install -r scripts/requirements.txt
python scripts/fetch_github.py
python scripts/fetch_pypi.py
python scripts/fetch_zenodo.py
```

`fetch_github.py` and `fetch_zenodo.py` run daily at 03:00 UTC via `.github/workflows/update_data.yml` and commit the refreshed JSON. Fetch failures leave the existing files untouched.

## Client scripts

| File | Role |
|---|---|
| `js/config.js` | Shared configuration and constants |
| `js/stats-manager.js` | Counters and aggregate statistics |
| `js/projects.js` | Card rendering, search and filtering |
| `js/articles.js` | Article card rendering |
| `js/ecosystems.js` | Ecosystem card rendering |
| `js/interactive.js` | Demo card rendering |
| `js/research.js` | Publication cards and Zenodo counters |
| `js/scroll-manager.js` | Scroll progress bar and back-to-top button |
| `js/background-dispatcher.js` | Selects one background engine per page |
| `js/console.js` | Developer console |
| `js/universe.js` | 3D site map |

### Background engines

`js/background-dispatcher.js` inspects device type, viewport and pathname, then loads a single engine. Rules are evaluated in order, first match wins.

| Context | Engine | File |
|---|---|---|
| Mobile device (user agent, touch, narrow viewport) | Traveling salesman animation | `js/tsp-background.js` |
| Path matching `/projects/i` | Self-typing console session | `js/console-background.js` |
| All other pages | Floating tech words on canvas | `js/particle-background.js` |

An engine runs only when the page contains `<div id="background-trigger" hidden></div>`. All engines respect `prefers-reduced-motion` and pause on `visibilitychange`.

To add an engine, create `js/<name>.js` and append a rule to `RULES` in `js/background-dispatcher.js`:

```javascript
{
    test: function (ctx) { return ctx.matchesPath(/^\/research\//i); },
    engine: 'your-background.js'
}
```

### Developer console

Available through the "Console" button in the bottom-left corner of every page.

| Command | Action |
|---|---|
| `smartpass` | Deterministic password from a secret phrase |
| `randpass` | Random password from a cryptographic source |
| `calc` | Expression evaluator |
| `demo` | Visual demo output |
| `map` | Opens the 3D site map |
| `dino` | Chrome Dino-style game |
| `clear` | Clears the output |
| `history` | Command history |
| `help` | Command list |

`↑` and `↓` navigate the command history.

### 3D site map

`smartlegionlab-map.html` renders the site as a solar system: the home page is the sun, main sections are planets, individual pages are moons. Drag rotates the camera, scroll zooms, click moves the ship to an object, double-click opens the details modal. Nodes come from the `UNIVERSE_DATA` manifest in `js/universe.js`; `sitemap.xml` is not fetched.

## Deployment

Push to `master`. GitHub Pages serves the repository root. There is no build step and no generated output.

`sitemap.xml` and `site.webmanifest` must be updated by hand when pages are added or removed.

## License

BSD 3-Clause. See [LICENSE](LICENSE). Use of the software is subject to [DISCLAIMER.md](DISCLAIMER.md).

## Links

- Website: [smartlegionlab.com](https://smartlegionlab.com)
- GitHub: [github.com/smartlegionlab](https://github.com/smartlegionlab)
- PyPI: [pypi.org/user/smartlegionlab](https://pypi.org/user/smartlegionlab/)
- Zenodo: [zenodo.org/communities/smartlegionlab](https://zenodo.org/communities/smartlegionlab)
- ORCID: [0009-0006-3427-9611](https://orcid.org/0009-0006-3427-9611)
- Dev.to: [dev.to/smartlegionlab](https://dev.to/smartlegionlab)
- Email: [smartlegionlab@gmail.com](mailto:smartlegionlab@gmail.com)
