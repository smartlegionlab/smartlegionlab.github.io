(function () {
    const SECTIONS = [
        { id: 'collapseEcosystems', key: 'ecosystems' },
        { id: 'collapseApps', key: 'applications' },
        { id: 'collapseProjects', key: 'projects' },
        { id: 'collapseLibraries', key: 'libraries' },
        { id: 'collapsePublications', key: 'publications' },
        { id: 'collapseArticles', key: 'articles' }
    ];

    const accordion = document.getElementById('profileAccordion');
    const profileKey = accordion ? accordion.getAttribute('data-profile') : '';
    let attempts = 0;

    function esc(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function buildItem(item) {
        const col = document.createElement('div');
        col.innerHTML = '<div class="app-acc-item">' +
            '<div><a href="' + item.href + '" class="app-acc-link">' + esc(item.title) + '</a>' +
            '<p class="app-acc-desc">' + esc(item.desc || '') + '</p></div>' +
            '<a class="uk-link-text" href="' + item.href + '" aria-label="Open"><i class="bi bi-chevron-right"></i></a>' +
            '</div>';
        return col;
    }

    function doFill() {
        const data = (typeof CONFIG !== 'undefined' && profileKey && CONFIG.PROFILES_DATA && CONFIG.PROFILES_DATA[profileKey])
            ? CONFIG.PROFILES_DATA[profileKey] : {};
        const ready = !!(data && Object.keys(data).length);
        if (!ready && attempts < 6) {
            attempts++;
            setTimeout(doFill, 160);
            return;
        }
        SECTIONS.forEach(function (section) {
            const items = data[section.key];
            if (!items || !items.length) return;
            const container = document.getElementById(section.id);
            if (!container) return;
            const frag = document.createDocumentFragment();
            items.forEach(function (item) { frag.appendChild(buildItem(item)); });
            container.appendChild(frag);
        });
        setTimeout(function () {
            if (window.ProfileCounts && typeof window.ProfileCounts.updateAll === 'function') {
                window.ProfileCounts.updateAll();
            }
        }, 60);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', doFill);
    } else {
        doFill();
    }
})();