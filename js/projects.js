(function () {
    const GRID_ID = 'projectsGrid';
    const SEARCH_ID = 'searchInput';
    const CLEAR_ID = 'clearSearch';
    const FILTER_MENU_ID = 'filterDropdownMenu';
    const FILTER_TEXT_ID = 'selectedFilterText';
    const STATUS_TEXT_ID = 'projectsStatusText';
    const COUNT_BADGE_ID = 'projectsCountBadge';

    const grid = document.getElementById(GRID_ID);
    const dataKey = (grid && grid.dataset.source) || 'PROJECTS';
    const data = (typeof CONFIG !== 'undefined' && CONFIG[dataKey]) ? CONFIG[dataKey] : [];

    const searchInput = document.getElementById(SEARCH_ID);
    const clearBtn = document.getElementById(CLEAR_ID);
    const filterMenu = document.getElementById(FILTER_MENU_ID);
    const filterText = document.getElementById(FILTER_TEXT_ID);
    const statusText = document.getElementById(STATUS_TEXT_ID);
    const countBadge = document.getElementById(COUNT_BADGE_ID);

    let currentFilter = 'all';
    let searchQuery = '';

    function matchesFilter(p, v) {
        const w = v.replace(/^@/, '');
        const owner = (p.owner || '').toLowerCase();
        const author = (p.author || '').toLowerCase();
        const lang = (p.lang || '').toLowerCase();
        const github = (p.github || '').toLowerCase();
        return owner === v || owner === w || author === v || author === w || lang === v || lang === w || github === v || github === w;
    }

    function getFiltered() {
        let list = data.slice();
        if (currentFilter !== 'all') {
            const v = currentFilter.toLowerCase();
            list = list.filter(function (p) {
                return matchesFilter(p, v);
            });
        }
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            list = list.filter(function (p) {
                return (p.title || '').toLowerCase().indexOf(q) !== -1
                    || (p.description || '').toLowerCase().indexOf(q) !== -1
                    || (p.author || '').toLowerCase().indexOf(q) !== -1
                    || (p.tags || []).some(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
            });
        }
        return list;
    }

    function buildCard(p, index, animate) {
        const actions = [{ label: 'Open', href: p.viewLink, icon: 'bi-arrow-right', primary: true }];
        if (p.github) {
            actions.push({ label: 'GitHub', href: p.github, icon: 'bi-box-arrow-up-right', external: true });
        }
        (p.links || []).forEach(function (link) {
            actions.push({ label: link.label, href: link.href, icon: 'bi-box-arrow-up-right', external: true });
        });
        const cardIcon = dataKey === 'LIBRARIES' ? 'bi-box-seam'
            : (dataKey === 'APPLICATIONS' ? 'bi-grid-3x3-gap-fill' : 'bi-code-slash');
        const image = (dataKey === 'PROJECTS' || dataKey === 'APPLICATIONS') ? SmartCards.image(p.viewLink) : null;
        const inner = SmartCards.build({
            title: p.title,
            description: p.description,
            plainTitle: !!p.plainTitle,
            badge: p.lang,
            icon: cardIcon,
            href: p.viewLink,
            author: p.author,
            authorLink: p.authorLink,
            version: p.version,
            tags: p.tags,
            actions: actions,
            image: image,
            tone: SmartCards.toneForLang(p.lang)
        });

        const col = document.createElement('div');
        if (animate && window.innerWidth > 767) {
            col.className = 'fade-in-up';
            col.style.transitionDelay = Math.min(index, 40) * 0.03 + 's';
        }
        col.innerHTML = inner;
        return col;
    }

    function buildStats(count) {
        const total = data.length;
        if (searchQuery === '' && currentFilter === 'all') {
            return 'found ' + total + ' ' + (total === 1 ? 'item' : 'items');
        }
        const noun = count === 1 ? 'item' : 'items';
        let text = 'found ' + count + ' of ' + total + ' ' + noun;
        if (searchQuery !== '') {
            text += ' --grep="' + searchQuery + '"';
        }
        if (currentFilter !== 'all') {
            const label = filterText ? filterText.textContent.trim().toLowerCase() : currentFilter;
            text += ' --type=' + label;
        }
        return text;
    }

    function renderAll(animate) {
        const list = getFiltered();
        grid.innerHTML = '';
        const frag = document.createDocumentFragment();
        list.forEach(function (p, i) {
            frag.appendChild(buildCard(p, i, animate));
        });
        grid.appendChild(frag);
        if (animate) {
            requestAnimationFrame(function () {
                const cards = grid.querySelectorAll('.fade-in-up');
                Array.prototype.forEach.call(cards, function (c) {
                    c.classList.add('visible');
                });
            });
        }
        if (statusText) {
            statusText.textContent = buildStats(list.length);
        }
    }

    function updateCount() {
        if (countBadge) {
            countBadge.textContent = data.length + '';
        }
    }

    function applyView() {
        renderAll(false);
    }

    if (grid && data.length) {
        updateCount();
        renderAll(true);
        if (dataKey === 'PROJECTS' || dataKey === 'APPLICATIONS') {
            SmartCards.loadGallery().then(function () {
                applyView();
            });
        }

        if (searchInput) {
            searchInput.addEventListener('input', function () {
                searchQuery = searchInput.value.trim();
                applyView();
            });
        }

        if (clearBtn) {
            clearBtn.addEventListener('click', function (e) {
                e.preventDefault();
                if (searchInput) {
                    searchInput.value = '';
                    searchQuery = '';
                    searchInput.focus();
                    applyView();
                }
            });
        }

        if (filterMenu) {
            filterMenu.addEventListener('click', function (event) {
                const item = event.target.closest('a[data-value]');
                if (!item) return;
                event.preventDefault();
                currentFilter = item.getAttribute('data-value') || 'all';
                Array.prototype.forEach.call(filterMenu.querySelectorAll('a[data-value]'), function (el) {
                    el.classList.toggle('uk-active', el === item);
                });
                if (filterText) {
                    filterText.textContent = item.textContent.trim();
                }
                applyView();
                const dd = UIkit.dropdown(filterMenu);
                if (dd) {
                    dd.hide(false);
                } else {
                    filterMenu.classList.remove('uk-open');
                }
            });
        }
    }
})();