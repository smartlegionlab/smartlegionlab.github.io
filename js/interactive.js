(function () {
    const GRID_ID = 'projectsGrid';
    const SEARCH_ID = 'searchInput';
    const CLEAR_ID = 'clearSearch';
    const FILTER_MENU_ID = 'filterDropdownMenu';
    const FILTER_TEXT_ID = 'selectedFilterText';
    const STATUS_TEXT_ID = 'projectsStatusText';
    const COUNT_BADGE_ID = 'projectsCountBadge';

    const grid = document.getElementById(GRID_ID);
    const dataKey = (grid && grid.dataset.source) || 'INTERACTIVE';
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

    function featureBadge(f) {
        let html = '<span class="smart-tag">' + icon(f.icon + ' uk-margin-small-right');
        if (f.value) {
            html += '<span class="text-warning">' + esc(f.value) + '</span> ';
        }
        html += esc(f.label) + '</span>';
        return html;
    }

    function matchesFilter(p, v) {
        const w = v.replace(/^@/, '');
        const type = (p.type || '').toLowerCase();
        const owner = (p.owner || '').toLowerCase();
        const author = (p.author || '').toLowerCase();
        return type === v || type === w || owner === v || owner === w || author === v || author === w;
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
                    || (p.type || '').toLowerCase().indexOf(q) !== -1;
            });
        }
        return list;
    }

    function buildCard(p, index, animate) {
        const badge = '<span class="smart-badge">' + esc(p.type || 'Demo') + '</span>';

        const title = '<h4 class="uk-h4 uk-margin-small-top text-light">' + esc(p.title) + '</h4>';
        const author = '<div class="uk-margin-small-top uk-margin-small-bottom">' +
            icon('bi-person-circle text-secondary uk-margin-small-right') +
            '<a href="' + p.authorLink + '" class="small author">' + esc(p.author) + '</a></div>';

        const media = '<div class="smart-text-block uk-flex uk-flex-1 uk-flex-center uk-flex-middle uk-padding">' +
            '<p class="uk-margin-remove uk-text-center small">' + p.description + '</p></div>';

        let features = '';
        (p.features || []).forEach(function (f) {
            features += featureBadge(f);
        });
        const featuresBlock = '<div class="uk-margin uk-text-center">' + features + '</div>';

        const buttons = '<a href="' + p.tryLink + '" class="uk-button uk-button-primary uk-button-small">Try it ' + icon('bi-box-arrow-in-up-right uk-margin-small-left') + '</a>' +
            '<a href="' + p.repo + '" target="_blank" rel="noopener" class="uk-button uk-button-default uk-button-small">Repo ' + icon('bi-github uk-margin-small-left') + '</a>';
        const btnBlock = '<div class="uk-margin-top uk-margin-top-auto uk-grid-small uk-child-width-auto uk-flex-center" uk-grid>' + buttons + '</div>';

        const inner = '<div class="card-custom explore-block-style uk-padding uk-position-relative uk-flex uk-flex-column uk-height-1-1">' +
            badge + '<div class="uk-margin-bottom">' + title + author + '</div>' + media + featuresBlock + btnBlock + '</div>';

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
            countBadge.textContent = String(data.length);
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