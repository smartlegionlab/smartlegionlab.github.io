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
        let html = '<span class="badge bg-primary">' + icon(f.icon + ' me-1');
        if (f.value) {
            html += '<span class="text-warning">' + esc(f.value) + '</span> ';
        }
        html += esc(f.label) + '</span>';
        return html;
    }

    function getFiltered() {
        let list = data.slice();
        if (currentFilter !== 'all') {
            const v = currentFilter.toLowerCase();
            list = list.filter(function (p) {
                return (p.type || '').toLowerCase() === v
                    || (p.owner || '').toLowerCase() === v
                    || (p.author || '').toLowerCase() === v;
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
        const badge = '<span class="badge text-light rounded-pill position-absolute smart-badge">' + esc(p.type || 'Demo') + '</span>';

        const title = '<h4 class="mt-2 text-light">' + esc(p.title) + '</h4>';
        const author = '<div class="mt-1 mb-1">' +
            icon('bi-person-circle text-secondary me-1') +
            '<a href="' + p.authorLink + '" class="text-decoration-none small author">' + esc(p.author) + '</a>' +
            '</div>';

        const media = '<div class="text-center flex-grow-1">' +
            '<div class="mb-2"><div class="smart-small-card"><div class="row g-2 justify-content-center">' +
            '<div class="col-12 col-md-12 text-center">' +
            '<a href="' + p.image + '" target="_blank" class="d-block" referrerpolicy="no-referrer">' +
            '<img src="' + p.image + '" class="img-fluid rounded mx-auto d-block" style="max-height: 140px;" alt="' + esc(p.title) + '" referrerpolicy="no-referrer">' +
            '</a></div></div></div></div>' +
            '<p class="small text-center mb-0">' + p.description + '</p></div>';

        let features = '';
        (p.features || []).forEach(function (f) {
            features += featureBadge(f);
        });
        const featuresBlock = '<div class="d-flex justify-content-center flex-wrap gap-2 mb-3">' + features + '</div>';

        const buttons = '<a href="' + p.tryLink + '" class="btn btn-outline-success">Try it ' + icon('bi-box-arrow-in-up-right') + '</a>' +
            '<a href="' + p.repo + '" target="_blank" class="btn btn-outline-primary">Repo ' + icon('bi-github') + '</a>';
        const btnBlock = '<div class="btn-group btn-group-sm justify-content-center w-100">' + buttons + '</div>';

        const inner = '<div class="p-3 card-custom position-relative explore-block-style w-100 d-flex flex-column h-100 rounded">' +
            badge + '<div class="mb-2">' + title + author + '</div>' + media + featuresBlock + btnBlock + '</div>';

        const col = document.createElement('div');
        col.className = 'col-lg-6 col-md-12 col-sm-12 col-12 mb-4 d-flex';
        if (animate) {
            col.classList.add('fade-in-up');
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
            countBadge.textContent = data.length;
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
            clearBtn.addEventListener('click', function () {
                if (searchInput) {
                    searchInput.value = '';
                    searchQuery = '';
                    applyView();
                }
            });
        }

        if (filterMenu) {
            filterMenu.addEventListener('click', function (event) {
                const item = event.target.closest('.dropdown-item');
                if (!item) return;
                currentFilter = item.getAttribute('data-value') || 'all';
                Array.prototype.forEach.call(filterMenu.querySelectorAll('.dropdown-item'), function (el) {
                    el.classList.toggle('active', el === item);
                });
                if (filterText) {
                    filterText.textContent = item.textContent.trim();
                }
                applyView();
            });
        }
    }
})();