(function () {
    'use strict';

    const MANIFEST = '/data/gallery/gallery.json';
    const CATEGORY_LABELS = {
        web: 'Web',
        desktop: 'Desktop',
        mobile: 'Mobile',
        cli: 'CLI',
        neural: 'Neural networks',
        website: 'Website',
        game: 'Games',
        visualization: 'Visualization'
    };
    const CATEGORY_ORDER = ['web', 'desktop', 'mobile', 'cli', 'neural', 'website', 'game', 'visualization'];
    const SORT_LABELS = { project: 'Project', title: 'Title', newest: 'Newest' };

    const state = {
        items: [],
        filtered: [],
        projects: {},
        q: '',
        project: 'all',
        category: 'all',
        sort: 'project'
    };

    const viewer = {
        items: [],
        index: 0,
        scale: 1,
        x: 0,
        y: 0,
        slideshow: null,
        previousFocus: null,
        touchStartX: 0,
        touchStartY: 0,
        touchDistance: 0,
        panStartX: 0,
        panStartY: 0,
        moved: false,
        lastTap: 0,
        thumbsKey: ''
    };

    const el = function (id) {
        return document.getElementById(id);
    };

    function escapeHtml(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function categoryLabel(value) {
        return CATEGORY_LABELS[value] || (value ? value.charAt(0).toUpperCase() + value.slice(1) : 'Other');
    }

    function itemById(id) {
        return state.items.find(function (item) {
            return item.id === id;
        });
    }

    function itemMatches(item, query) {
        if (!query) return true;
        const haystack = [
            item.title,
            item.description,
            item.projectTitle,
            item.category,
            (item.tags || []).join(' ')
        ].join(' ').toLowerCase();
        return haystack.indexOf(query) !== -1;
    }

    function getFiltered() {
        const query = state.q.trim().toLowerCase();
        const list = state.items.filter(function (item) {
            if (state.project !== 'all' && item.repo !== state.project) return false;
            if (state.category !== 'all' && item.category !== state.category) return false;
            return itemMatches(item, query);
        });
        list.sort(function (a, b) {
            if (state.sort === 'title') {
                return String(a.title).localeCompare(String(b.title));
            }
            if (state.sort === 'newest') {
                return String(b.updatedAt || '').localeCompare(String(a.updatedAt || ''));
            }
            const project = String(a.projectTitle).localeCompare(String(b.projectTitle));
            if (project !== 0) return project;
            return (a.order || 0) - (b.order || 0);
        });
        return list;
    }

    function setStatus() {
        const projects = new Set(state.filtered.map(function (item) { return item.repo; }));
        const totalProjects = Object.keys(state.projects || {}).length;
        el('galleryCount').textContent = String(state.items.length);
        el('galleryProjectCount').textContent = String(totalProjects);
        el('galleryStatus').textContent = `${state.filtered.length} screenshots · ${projects.size} projects · sorted by ${SORT_LABELS[state.sort] || 'Project'}`;
        el('galleryEmpty').hidden = state.filtered.length !== 0;
        el('galleryGrid').hidden = state.filtered.length === 0;
    }

    function updateUrl() {
        const params = new URLSearchParams();
        if (state.q) params.set('q', state.q);
        if (state.project !== 'all') params.set('project', state.project);
        if (state.category !== 'all') params.set('category', state.category);
        if (state.sort !== 'project') params.set('sort', state.sort);
        const hash = el('galleryViewer').hidden ? '' : location.hash;
        const query = params.toString();
        history.replaceState(null, '', location.pathname + (query ? '?' + query : '') + hash);
    }

    function readUrl() {
        const params = new URLSearchParams(location.search);
        state.q = params.get('q') || '';
        state.project = params.get('project') || 'all';
        state.category = params.get('category') || 'all';
        state.sort = SORT_LABELS[params.get('sort') || ''] ? (params.get('sort') || 'project') : 'project';
    }

    function renderProjectMenu() {
        const projects = Object.entries(state.projects || {}).sort(function (a, b) {
            return String(a[1].title).localeCompare(String(b[1].title));
        });
        if (state.project !== 'all' && !state.projects[state.project]) {
            state.project = 'all';
        }
        const allActive = state.project === 'all';
        const items = [{
            repo: 'all',
            title: 'All projects',
            count: state.items.length,
            active: allActive
        }].concat(projects.map(function (entry) {
            return {
                repo: entry[0],
                title: entry[1].title,
                count: entry[1].count,
                active: state.project === entry[0]
            };
        }));
        el('galleryProjectOptions').innerHTML = items.map(function (item) {
            return `<li><a href="#" data-gallery-project="${escapeHtml(item.repo)}" class="${item.active ? 'uk-active' : ''}" role="option" aria-selected="${item.active}"><span>${escapeHtml(item.title)}</span><span class="gallery-option-count">${item.count}</span></a></li>`;
        }).join('');
        const current = state.project === 'all' ? 'All projects' : state.projects[state.project].title;
        el('galleryProjectText').textContent = current;
    }

    function renderSortMenu() {
        const options = Object.entries(SORT_LABELS);
        el('gallerySortOptions').innerHTML = options.map(function (entry) {
            const active = state.sort === entry[0];
            return `<li><a href="#" data-gallery-sort="${escapeHtml(entry[0])}" class="${active ? 'uk-active' : ''}" role="option" aria-selected="${active}">${escapeHtml(entry[1])}</a></li>`;
        }).join('');
        el('gallerySortText').textContent = SORT_LABELS[state.sort] || 'Project';
    }

    function hideDropdown(id) {
        if (typeof UIkit === 'undefined') return;
        const menu = el(id);
        if (menu) UIkit.dropdown(menu).hide();
    }

    function renderFilters() {
        renderProjectMenu();
        renderSortMenu();

        const categories = Array.from(new Set(state.items.map(function (item) { return item.category; })));
        categories.sort(function (a, b) {
            const left = CATEGORY_ORDER.indexOf(a);
            const right = CATEGORY_ORDER.indexOf(b);
            if (left === -1 && right === -1) return a.localeCompare(b);
            if (left === -1) return 1;
            if (right === -1) return -1;
            return left - right;
        });
        const container = el('galleryCategories');
        const values = ['all'].concat(categories);
        container.innerHTML = values.map(function (value) {
            const active = state.category === value;
            const label = value === 'all' ? 'All platforms' : categoryLabel(value);
            const count = value === 'all' ? state.items.length : state.items.filter(function (item) { return item.category === value; }).length;
            return `<button type="button" class="gallery-chip${active ? ' uk-active' : ''}" data-category="${escapeHtml(value)}" aria-pressed="${active}">${escapeHtml(label)} <span class="text-muted">${count}</span></button>`;
        }).join('');

        el('gallerySearch').value = state.q;
        el('galleryStatus').textContent = 'ready';
    }

    function renderGrid() {
        const grid = el('galleryGrid');
        const fragment = document.createDocumentFragment();
        state.filtered.forEach(function (item, index) {
            const card = document.createElement('a');
            card.className = 'gallery-card';
            card.href = item.full;
            card.dataset.id = item.id;
            card.setAttribute('aria-label', `${item.projectTitle}: ${item.title}`);
            card.innerHTML = `
                <div class="gallery-card-thumb">
                    <img src="${escapeHtml(item.thumb)}" alt="${escapeHtml(item.title)}" width="${item.thumbWidth || item.width}" height="${item.thumbHeight || item.height}" loading="${index < 8 ? 'eager' : 'lazy'}" decoding="async">
                    <span class="gallery-card-badge">${escapeHtml(categoryLabel(item.category))}</span>
                    <span class="gallery-card-open"><i class="bi bi-arrows-fullscreen" aria-hidden="true"></i></span>
                </div>
                <div class="gallery-card-body">
                    <span class="gallery-card-project">${escapeHtml(item.projectTitle)}</span>
                    <h3 class="gallery-card-title">${escapeHtml(item.title)}</h3>
                    <p class="gallery-card-desc">${escapeHtml(item.description || '')}</p>
                </div>`;
            fragment.appendChild(card);
        });
        grid.replaceChildren(fragment);
    }

    function applyFilters() {
        state.filtered = getFiltered();
        renderGrid();
        setStatus();
        updateUrl();
    }

    function resetFilters() {
        state.q = '';
        state.project = 'all';
        state.category = 'all';
        state.sort = 'project';
        el('gallerySearch').value = '';
        renderFilters();
        applyFilters();
    }

    function closeSlideshow() {
        if (viewer.slideshow) {
            clearInterval(viewer.slideshow);
            viewer.slideshow = null;
        }
        const button = document.querySelector('[data-gallery-action="slideshow"]');
        if (button) {
            button.classList.remove('is-active');
            button.setAttribute('aria-label', 'Start slideshow');
            button.innerHTML = '<i class="bi bi-play-fill" aria-hidden="true"></i>';
        }
    }

    function toggleSlideshow() {
        if (viewer.items.length < 2) return;
        if (viewer.slideshow) {
            closeSlideshow();
            return;
        }
        const button = document.querySelector('[data-gallery-action="slideshow"]');
        if (button) {
            button.classList.add('is-active');
            button.setAttribute('aria-label', 'Stop slideshow');
            button.innerHTML = '<i class="bi bi-pause-fill" aria-hidden="true"></i>';
        }
        viewer.slideshow = setInterval(function () {
            navigateViewer(1, true);
        }, 5000);
    }

    function resetTransform() {
        viewer.scale = 1;
        viewer.x = 0;
        viewer.y = 0;
        applyTransform();
    }

    function applyTransform() {
        const image = el('galleryViewerImage');
        const canvas = el('galleryViewerCanvas');
        image.style.transform = `translate(${viewer.x}px, ${viewer.y}px) scale(${viewer.scale})`;
        canvas.classList.toggle('is-zoomed', viewer.scale > 1);
        canvas.classList.toggle('is-dragging', false);
    }

    function setZoom(scale, originX, originY) {
        const next = Math.max(1, Math.min(4, scale));
        if (next === 1) {
            viewer.x = 0;
            viewer.y = 0;
        }
        viewer.scale = next;
        applyTransform();
    }

    function renderThumbs() {
        const item = viewer.items[viewer.index];
        const key = viewer.items.map(function (entry) { return entry.id; }).join('|');
        const box = el('galleryViewerThumbs');
        if (viewer.thumbsKey !== key) {
            viewer.thumbsKey = key;
            const fragment = document.createDocumentFragment();
            viewer.items.forEach(function (entry, index) {
                const button = document.createElement('button');
                button.type = 'button';
                button.className = 'gallery-viewer-thumb';
                button.dataset.index = String(index);
                button.setAttribute('aria-label', entry.title);
                button.innerHTML = `<img src="${escapeHtml(entry.thumb)}" alt="" loading="lazy" decoding="async">`;
                fragment.appendChild(button);
            });
            box.replaceChildren(fragment);
        }
        Array.from(box.children).forEach(function (button, index) {
            button.classList.toggle('is-active', index === viewer.index);
        });
        const active = box.children[viewer.index];
        if (active) {
            active.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
        }
        if (item) {
            const next = viewer.items[(viewer.index + 1) % viewer.items.length];
            const prev = viewer.items[(viewer.index - 1 + viewer.items.length) % viewer.items.length];
            [next, prev].forEach(function (entry) {
                if (!entry) return;
                const image = new Image();
                image.src = entry.large;
            });
        }
    }

    function renderViewer() {
        const item = viewer.items[viewer.index];
        if (!item) return;
        const image = el('galleryViewerImage');
        image.src = item.full;
        image.alt = item.title;
        resetTransform();
        el('galleryViewerTitle').textContent = item.title;
        el('galleryViewerDescription').textContent = item.description || '';
        el('galleryViewerCounter').textContent = `${viewer.index + 1} / ${viewer.items.length}`;
        const project = el('galleryViewerProject');
        project.href = item.page || '/projects.html';
        project.querySelector('span').textContent = item.projectTitle;
        const original = el('galleryViewerOriginal');
        original.href = /^https?:/i.test(item.source || '') ? item.source : (item.page || '#');
        const single = viewer.items.length < 2;
        document.querySelectorAll('.gallery-viewer-nav').forEach(function (button) {
            button.hidden = single;
        });
        document.querySelector('[data-gallery-action="slideshow"]').hidden = single;
        renderThumbs();
    }

    function openViewer(id) {
        const pool = state.filtered.length ? state.filtered : state.items;
        let index = pool.findIndex(function (item) { return item.id === id; });
        viewer.items = pool;
        if (index === -1) {
            viewer.items = state.items;
            index = viewer.items.findIndex(function (item) { return item.id === id; });
        }
        if (index === -1) return;
        viewer.index = index;
        viewer.previousFocus = document.activeElement;
        viewer.thumbsKey = '';
        const root = el('galleryViewer');
        root.hidden = false;
        root.setAttribute('aria-hidden', 'false');
        document.body.classList.add('gallery-viewer-open');
        renderViewer();
        history.replaceState(null, '', location.pathname + location.search + '#' + encodeURIComponent(id));
        const close = root.querySelector('[data-gallery-close]');
        if (close) close.focus();
    }

    function closeViewer() {
        const root = el('galleryViewer');
        if (root.hidden) return;
        closeSlideshow();
        root.hidden = true;
        root.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('gallery-viewer-open');
        history.replaceState(null, '', location.pathname + location.search);
        if (viewer.previousFocus && viewer.previousFocus.focus) {
            viewer.previousFocus.focus();
        }
    }

    function navigateViewer(delta, auto) {
        if (viewer.items.length < 2) return;
        viewer.index = (viewer.index + delta + viewer.items.length) % viewer.items.length;
        renderViewer();
        const id = viewer.items[viewer.index].id;
        history.replaceState(null, '', location.pathname + location.search + '#' + encodeURIComponent(id));
        if (!auto) closeSlideshow();
    }

    function handleKeydown(event) {
        const root = el('galleryViewer');
        if (root.hidden) return;
        if (event.key === 'Escape') {
            event.preventDefault();
            closeViewer();
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            navigateViewer(-1, false);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            navigateViewer(1, false);
        } else if (event.key === ' ' || event.key === 'Spacebar') {
            event.preventDefault();
            toggleSlideshow();
        } else if (event.key === '+' || event.key === '=') {
            event.preventDefault();
            setZoom(viewer.scale + 0.5);
        } else if (event.key === '-' || event.key === '_') {
            event.preventDefault();
            setZoom(viewer.scale - 0.5);
        } else if (event.key === '0') {
            event.preventDefault();
            resetTransform();
        } else if (event.key.toLowerCase() === 'f') {
            event.preventDefault();
            toggleFullscreen();
        } else if (event.key === 'Tab') {
            const focusables = root.querySelectorAll('a[href], button:not([hidden]), [tabindex]:not([tabindex="-1"])');
            if (!focusables.length) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    }

    function toggleFullscreen() {
        const root = el('galleryViewer');
        if (!document.fullscreenElement) {
            if (root.requestFullscreen) root.requestFullscreen().catch(function () {});
        } else if (document.exitFullscreen) {
            document.exitFullscreen().catch(function () {});
        }
    }

    function setupViewer() {
        const root = el('galleryViewer');
        const canvas = el('galleryViewerCanvas');
        root.addEventListener('click', function (event) {
            if (event.target.closest('[data-gallery-close]')) {
                event.preventDefault();
                closeViewer();
                return;
            }
            const action = event.target.closest('[data-gallery-action]');
            if (action) {
                const name = action.dataset.galleryAction;
                if (name === 'prev') navigateViewer(-1, false);
                if (name === 'next') navigateViewer(1, false);
                if (name === 'zoom-in') setZoom(viewer.scale + 0.5);
                if (name === 'zoom-out') setZoom(viewer.scale - 0.5);
                if (name === 'slideshow') toggleSlideshow();
                if (name === 'fullscreen') toggleFullscreen();
                return;
            }
            const thumb = event.target.closest('.gallery-viewer-thumb');
            if (thumb) {
                viewer.index = Number(thumb.dataset.index);
                renderViewer();
                closeSlideshow();
            }
        });

        canvas.addEventListener('wheel', function (event) {
            if (root.hidden) return;
            event.preventDefault();
            const delta = event.deltaY > 0 ? -0.25 : 0.25;
            setZoom(viewer.scale + delta);
        }, { passive: false });

        let dragging = false;
        let lastX = 0;
        let lastY = 0;
        canvas.addEventListener('pointerdown', function (event) {
            if (viewer.scale <= 1 || event.pointerType === 'touch') return;
            dragging = true;
            lastX = event.clientX;
            lastY = event.clientY;
            canvas.classList.add('is-dragging');
            canvas.setPointerCapture(event.pointerId);
        });
        canvas.addEventListener('pointermove', function (event) {
            if (!dragging) return;
            viewer.x += event.clientX - lastX;
            viewer.y += event.clientY - lastY;
            lastX = event.clientX;
            lastY = event.clientY;
            applyTransform();
            canvas.classList.add('is-dragging');
        });
        canvas.addEventListener('pointerup', function (event) {
            dragging = false;
            canvas.classList.remove('is-dragging');
            if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
        });

        canvas.addEventListener('touchstart', function (event) {
            if (event.touches.length === 2) {
                const a = event.touches[0];
                const b = event.touches[1];
                viewer.touchDistance = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
                viewer.scale = Math.max(viewer.scale, 1);
                return;
            }
            const touch = event.touches[0];
            viewer.touchStartX = touch.clientX;
            viewer.touchStartY = touch.clientY;
            viewer.panStartX = viewer.x;
            viewer.panStartY = viewer.y;
            viewer.moved = false;
            if (viewer.scale > 1) {
                event.preventDefault();
            }
        }, { passive: false });

        canvas.addEventListener('touchmove', function (event) {
            if (event.touches.length === 2) {
                event.preventDefault();
                const a = event.touches[0];
                const b = event.touches[1];
                const distance = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
                if (viewer.touchDistance) {
                    setZoom(viewer.scale * (distance / viewer.touchDistance));
                }
                viewer.touchDistance = distance;
                return;
            }
            const touch = event.touches[0];
            if (viewer.scale > 1) {
                event.preventDefault();
                viewer.x = viewer.panStartX + touch.clientX - viewer.touchStartX;
                viewer.y = viewer.panStartY + touch.clientY - viewer.touchStartY;
                applyTransform();
                viewer.moved = true;
            }
        }, { passive: false });

        canvas.addEventListener('touchend', function (event) {
            if (viewer.touchDistance) {
                viewer.touchDistance = 0;
                if (viewer.scale < 1.05) resetTransform();
                return;
            }
            const touch = event.changedTouches[0];
            const dx = touch.clientX - viewer.touchStartX;
            const dy = touch.clientY - viewer.touchStartY;
            if (viewer.scale > 1 && viewer.moved) return;
            if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) {
                navigateViewer(dx > 0 ? -1 : 1, false);
                return;
            }
            if (Math.abs(dx) < 20 && Math.abs(dy) < 20) {
                const now = Date.now();
                if (now - viewer.lastTap < 320 && viewer.scale === 1) {
                    setZoom(2);
                    viewer.lastTap = 0;
                } else {
                    viewer.lastTap = now;
                }
            }
        }, { passive: true });

        document.addEventListener('keydown', handleKeydown);
        document.addEventListener('fullscreenchange', function () {
            if (!document.fullscreenElement) {
                el('galleryViewer').classList.remove('is-fullscreen');
            }
        });
    }

    function setupControls() {
        const search = el('gallerySearch');
        let timer = null;
        search.addEventListener('input', function () {
            clearTimeout(timer);
            timer = setTimeout(function () {
                state.q = search.value;
                applyFilters();
            }, 140);
        });
        el('galleryClearSearch').addEventListener('click', function () {
            search.value = '';
            state.q = '';
            applyFilters();
            search.focus();
        });
        el('galleryProjectOptions').addEventListener('click', function (event) {
            const option = event.target.closest('[data-gallery-project]');
            if (!option) return;
            event.preventDefault();
            state.project = option.dataset.galleryProject;
            renderProjectMenu();
            applyFilters();
            hideDropdown('galleryProjectMenu');
        });
        el('gallerySortOptions').addEventListener('click', function (event) {
            const option = event.target.closest('[data-gallery-sort]');
            if (!option) return;
            event.preventDefault();
            state.sort = option.dataset.gallerySort;
            renderSortMenu();
            applyFilters();
            hideDropdown('gallerySortMenu');
        });
        el('galleryCategories').addEventListener('click', function (event) {
            const chip = event.target.closest('[data-category]');
            if (!chip) return;
            state.category = chip.dataset.category;
            renderFilters();
            applyFilters();
        });
        ['galleryProject', 'gallerySort'].forEach(function (prefix) {
            const menu = el(prefix + 'Menu');
            const button = el(prefix + 'Button');
            if (!menu || !button) return;
            menu.addEventListener('show', function () { button.setAttribute('aria-expanded', 'true'); });
            menu.addEventListener('hide', function () { button.setAttribute('aria-expanded', 'false'); });
        });
        el('galleryReset').addEventListener('click', resetFilters);
        el('galleryGrid').addEventListener('click', function (event) {
            const card = event.target.closest('.gallery-card');
            if (!card) return;
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            openViewer(card.dataset.id);
        });
    }

    async function load() {
        try {
            const response = await fetch(MANIFEST, { cache: 'no-cache' });
            if (!response.ok) throw new Error(String(response.status));
            const data = await response.json();
            state.items = (data.items || []).filter(function (item) {
                return item.include !== false && item.thumb && item.large && item.full;
            });
            state.projects = data.projects || {};
            state.items.forEach(function (item) {
                if (!state.projects[item.repo]) {
                    state.projects[item.repo] = {
                        title: item.projectTitle,
                        page: item.page,
                        count: 1
                    };
                }
            });
            readUrl();
            renderFilters();
            state.filtered = getFiltered();
            renderGrid();
            setStatus();
            el('galleryLoading').hidden = true;
            setupViewer();
            setupControls();
            const hash = decodeURIComponent(location.hash.slice(1));
            if (hash) openViewer(hash);
        } catch (error) {
            el('galleryLoading').hidden = true;
            el('galleryEmpty').hidden = false;
            el('galleryStatus').textContent = 'Gallery data is unavailable. Run python scripts/gallery.py sync.';
            el('galleryEmpty').querySelector('h3').textContent = 'Gallery is not available';
            el('galleryEmpty').querySelector('p').textContent = 'The gallery manifest could not be loaded.';
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', load, { once: true });
    } else {
        load();
    }
})();
