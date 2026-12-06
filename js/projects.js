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

    function esc(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function icon(classes) {
        return '<i class="bi ' + classes + '" aria-hidden="true"></i>';
    }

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

    function badgeTextColor(color) {
        const match = /^#?([0-9a-f]{6})$/i.exec(String(color || '').trim());
        if (!match) return '#f8f9fa';
        const value = parseInt(match[1], 16);
        const channels = [(value >> 16) & 255, (value >> 8) & 255, value & 255].map(function (c) {
            const v = c / 255;
            return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
        });
        const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
        const onLight = 1.05 / (luminance + 0.05);
        const onDark = (luminance + 0.05) / 0.05;
        return onLight >= onDark ? '#f8f9fa' : '#0d1117';
    }

    function buildCard(p, index, animate) {
        const langColor = p.langColor || 'rgba(13,110,253,0.3)';
        const badge = '<span class="smart-badge" style="background: ' + langColor + '; color: ' + badgeTextColor(langColor) + ';">' + esc(p.lang) + '</span>';

        const titleTag = p.plainTitle ? 'p' : 'h4';
        const title = '<' + titleTag + ' class="uk-h4 uk-margin-small-top text-light">' + esc(p.title) + '</' + titleTag + '>';

        let authorInner = icon('bi-person-circle text-secondary uk-margin-small-right') +
            '<a href="' + p.authorLink + '" class="small author">' + esc(p.author) + '</a>';
        if (p.version) {
            authorInner += ' <span class="text-warning uk-margin-small-left">' + icon('bi-git') + ' ' + esc(p.version) + '</span>';
        }
        const author = '<div class="uk-margin-small-top uk-margin-small-bottom">' + authorInner + '</div>';

        const desc = '<div class="app-card-text uk-margin-small-top">' +
            '<p>' + esc(p.description) + '</p></div>';

        let tags = '';
        (p.tags || []).forEach(function (t) {
            tags += '<span class="smart-tag">' + esc(t) + '</span> ';
        });
        const tagsBlock = '<div class="app-card-tags">' + tags + '</div>';

        let buttons = '<a href="' + p.viewLink + '" class="uk-button uk-button-default uk-button-small">View</a>';
        if (p.github) {
            buttons += '<a target="_blank" rel="noopener" href="' + p.github + '" class="uk-button uk-button-default uk-button-small">GitHub ' + icon('bi-box-arrow-in-up-right uk-margin-small-left') + '</a>';
        }
        (p.links || []).forEach(function (l) {
            buttons += '<a target="_blank" rel="noopener" href="' + l.href + '" class="uk-button uk-button-default uk-button-small">' + esc(l.label) + ' ' + icon('bi-box-arrow-in-up-right uk-margin-small-left') + '</a>';
        });
        const btnBlock = '<div class="app-btn-row">' + buttons + '</div>';

        const inner = '<div class="card-custom explore-block-style app-card uk-position-relative uk-flex uk-flex-column uk-height-1-1">' +
            '<div class="app-card-main">' + title + author + desc + tagsBlock + '</div>' +
            '<div class="app-card-footer">' + badge + btnBlock + '</div></div>';

        const col = document.createElement('div');
        if (animate) {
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