(function () {
    'use strict';

    var SECTIONS = [
        { collapseId: 'collapseEcosystems',   key: 'ecosystems'   },
        { collapseId: 'collapseApps',         key: 'applications' },
        { collapseId: 'collapseProjects',     key: 'projects'     },
        { collapseId: 'collapseLibraries',    key: 'libraries'    },
        { collapseId: 'collapsePublications', key: 'publications' },
        { collapseId: 'collapseArticles',     key: 'articles'     }
    ];

    var LABELS = {
        ecosystems:   'Ecosystems',
        applications: 'Applications',
        projects:     'Projects',
        libraries:    'Libraries',
        publications: 'Research & Publications',
        articles:     'Articles'
    };

    function countItems(collapseId) {
        var el = document.getElementById(collapseId);
        if (!el) return 0;
        var count = 0;
        var children = el.children;
        for (var i = 0; i < children.length; i++) {
            var link = children[i].querySelector ? children[i].querySelector('a[href]') : null;
            if (!link) continue;
            var href = link.getAttribute('href') || '';
            if (href.indexOf('page') !== -1) continue;
            count++;
        }
        return count;
    }

    function updateAccordionButton(collapseId, count) {
        var title = document.querySelector('a.uk-accordion-title[data-target="' + collapseId + '"]');
        if (!title) return;
        var old = title.querySelector('.badge-count-auto');
        if (old) old.remove();
        if (count === 0) return;
        var badge = document.createElement('span');
        badge.className = 'uk-badge uk-margin-small-left badge-count-auto';
        badge.textContent = count;
        title.appendChild(badge);
    }

    function updateSideCard(key, count) {
        var targetLabel = LABELS[key];
        if (!targetLabel) return;
        var items = document.querySelectorAll('.app-side-list > li');
        if (!items.length) return;
        for (var i = 0; i < items.length; i++) {
            var span = items[i].querySelector('.app-side-label');
            if (!span) continue;
            var labelKey = span.getAttribute('data-key');
            if (labelKey ? labelKey !== key : span.textContent.trim() !== targetLabel) continue;
            var old = items[i].querySelector('.count-auto');
            if (old) old.remove();
            if (count === 0) return;
            var counter = document.createElement('span');
            counter.className = 'uk-text-muted uk-margin-small-left count-auto';
            counter.textContent = count;
            span.after(counter);
            return;
        }
    }

    function updateAll() {
        SECTIONS.forEach(function (s) {
            var count = countItems(s.collapseId);
            updateAccordionButton(s.collapseId, count);
            updateSideCard(s.key, count);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', updateAll);
    } else {
        updateAll();
    }

    window.ProfileCounts = { updateAll: updateAll };
})();