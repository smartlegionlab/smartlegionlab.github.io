(function () {
    const GRID_ID = 'projectsGrid';
    const SEARCH_ID = 'searchInput';
    const CLEAR_ID = 'clearSearch';
    const STATUS_TEXT_ID = 'projectsStatusText';
    const COUNT_BADGE_ID = 'projectsCountBadge';

    const grid = document.getElementById(GRID_ID);
    const dataKey = (grid && grid.dataset.source) || 'ECOSYSTEMS';
    const data = (typeof CONFIG !== 'undefined' && CONFIG[dataKey]) ? CONFIG[dataKey] : [];

    const searchInput = document.getElementById(SEARCH_ID);
    const clearBtn = document.getElementById(CLEAR_ID);
    const statusText = document.getElementById(STATUS_TEXT_ID);
    const countBadge = document.getElementById(COUNT_BADGE_ID);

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

    function statBadge(type, iconCls, value) {
        if (!value) {
            return '';
        }
        return '<span class="smart-tag">' + icon(iconCls + ' uk-margin-small-right') + '<span class="text-warning">' + esc(value) + '</span> ' + esc(type) + '</span>';
    }

    function getFiltered() {
        let list = data.slice();
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            list = list.filter(function (p) {
                return (p.title || '').toLowerCase().indexOf(q) !== -1
                    || (p.description || '').toLowerCase().indexOf(q) !== -1
                    || (p.author || '').toLowerCase().indexOf(q) !== -1;
            });
        }
        return list;
    }

    function buildCard(p, index, animate) {
        const badge = '<span class="smart-badge">Ecosystem</span>';

        const title = '<h4 class="uk-h4 uk-margin-small-top text-light">' + esc(p.title) + '</h4>';
        const author = '<div class="uk-margin-small-top uk-margin-small-bottom">' +
            icon('bi-person-circle text-secondary uk-margin-small-right') +
            '<a href="' + p.authorLink + '" class="small author">' + esc(p.author) + '</a></div>';

        const desc = '<div class="smart-text-block uk-flex uk-flex-1 uk-flex-center uk-flex-middle uk-padding">' +
            '<p class="uk-margin-remove uk-text-center small">' + esc(p.description) + '</p></div>';

        let counts = '';
        counts += statBadge('apps', 'bi-grid-3x3-gap-fill', p.apps);
        counts += statBadge('libs', 'bi-box-seam', p.libs);
        counts += statBadge('research', 'bi-mortarboard-fill', p.research);
        counts += statBadge('eco', 'bi-diagram-3', p.eco);
        const countsBlock = '<div class="uk-margin uk-text-center">' + counts + '</div>';

        const buttons = '<a href="' + p.viewLink + '" class="uk-button uk-button-default uk-button-small">View ' + icon('bi-arrow-right uk-margin-small-left') + '</a>';
        const btnBlock = '<div class="uk-margin-top uk-margin-top-auto uk-text-center">' + buttons + '</div>';

        const inner = '<div class="card-custom explore-block-style uk-padding uk-position-relative uk-flex uk-flex-column uk-height-1-1">' +
            badge + '<div class="uk-margin-bottom">' + title + author + '</div>' + desc + countsBlock + btnBlock + '</div>';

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
        if (searchQuery === '') {
            return 'found ' + total + ' ' + (total === 1 ? 'item' : 'items');
        }
        const noun = count === 1 ? 'item' : 'items';
        return 'found ' + count + ' of ' + total + ' ' + noun + ' --grep="' + searchQuery + '"';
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
    }
})();