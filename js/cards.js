(function () {
    'use strict';

    const gallery = { promise: null, map: {} };

    function esc(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function icon(classes) {
        return '<i class="bi ' + classes + '" aria-hidden="true"></i>';
    }

    function imageBlock(image, href) {
        if (!image || !image.medium) {
            return '';
        }
        const portrait = (image.mediumHeight || 0) > (image.mediumWidth || 0);
        return '<a class="list-card-media' + (portrait ? ' is-portrait' : '') + '" href="' + esc(href) + '" tabindex="-1" aria-hidden="true">' +
            '<img src="' + esc(image.medium) + '" width="' + (image.mediumWidth || image.width || '') + '" height="' + (image.mediumHeight || image.height || '') + '" loading="lazy" decoding="async" alt="">' +
            '</a>';
    }

    function actionBlock(actions) {
        if (!actions || !actions.length) {
            return '';
        }
        return '<div class="list-card-footer"><div class="list-card-actions">' +
            actions.map(function (action) {
                const external = action.external ? ' target="_blank" rel="noopener"' : '';
                const primary = action.primary ? ' is-primary' : '';
                const iconHtml = action.icon ? ' ' + icon(action.icon) : '';
                return '<a class="list-card-action' + primary + '" href="' + esc(action.href) + '"' + external + '>' + esc(action.label) + iconHtml + '</a>';
            }).join('') +
            '</div></div>';
    }

    function toneForLang(value) {
        const lang = String(value || '').toLowerCase();
        if (lang.indexOf('python') !== -1) return 'python';
        if (lang.indexOf('rust') !== -1) return 'rust';
        if (lang === 'go' || lang.indexOf('golang') !== -1) return 'go';
        if (lang.indexOf('c#') !== -1 || lang.indexOf('csharp') !== -1 || lang.indexOf('.net') !== -1) return 'csharp';
        if (lang.indexOf('kotlin') !== -1) return 'kotlin';
        if (lang.indexOf('javascript') !== -1 || lang === 'js' || lang.indexOf('typescript') !== -1) return 'javascript';
        if (lang.indexOf('web') !== -1 || lang.indexOf('html') !== -1 || lang.indexOf('css') !== -1) return 'web';
        if (lang.indexOf('desktop') !== -1) return 'desktop';
        if (lang.indexOf('mobile') !== -1 || lang.indexOf('android') !== -1) return 'mobile';
        if (lang.indexOf('cli') !== -1 || lang.indexOf('shell') !== -1 || lang.indexOf('bash') !== -1) return 'cli';
        if (lang.indexOf('bot') !== -1) return 'bot';
        return 'default';
    }

    function toneForType(value) {
        const type = String(value || '').toLowerCase();
        if (type.indexOf('research') !== -1 || type.indexOf('paradigm') !== -1 || type.indexOf('report') !== -1) return 'research';
        if (type.indexOf('ecosystem') !== -1) return 'research';
        if (type.indexOf('neural') !== -1) return 'research';
        if (type.indexOf('game') !== -1) return 'game';
        if (type.indexOf('application') !== -1 || type.indexOf('demo') !== -1 || type.indexOf('interactive') !== -1) return 'mobile';
        return 'article';
    }

    function build(options) {
        const title = options.plainTitle
            ? '<span class="app-tile-title list-card-title">' + esc(options.title) + '</span>'
            : '<a class="app-tile-title list-card-title" href="' + esc(options.href) + '">' + esc(options.title) + '</a>';
        const description = options.descriptionHtml
            ? '<div class="app-tile-text list-card-text">' + options.descriptionHtml + '</div>'
            : '<p class="app-tile-text list-card-text">' + esc(options.description) + '</p>';
        const badge = options.badge ? '<span class="smart-badge">' + esc(options.badge) + '</span>' : '';
        const version = options.version
            ? '<span class="list-card-version">' + icon('bi-git') + ' ' + esc(options.version) + '</span>'
            : '';
        const author = options.author
            ? '<div class="list-card-meta">' + icon('bi-person-circle') + '<a href="' + esc(options.authorLink || '#') + '">' + esc(options.author) + '</a>' + version + '</div>'
            : '';
        const tags = options.tagsHtml
            ? '<div class="list-card-tags">' + options.tagsHtml + '</div>'
            : (options.tags && options.tags.length
                ? '<div class="list-card-tags">' + options.tags.map(function (tag) { return '<span class="smart-tag">' + esc(tag) + '</span>'; }).join('') + '</div>'
                : '');
        const tone = options.tone || 'default';
        return '<div class="card-custom explore-block-style app-tile list-card list-card--' + esc(tone) + ' uk-position-relative uk-flex uk-flex-column uk-height-1-1">' +
            imageBlock(options.image, options.href) +
            '<div class="list-card-body">' +
            '<div class="app-tile-head">' +
            '<span class="app-tile-icon">' + icon(options.icon || 'bi-box') + '</span>' +
            badge +
            '</div>' +
            title + description + author + tags +
            '</div>' +
            actionBlock(options.actions) +
            '</div>';
    }

    function loadGallery() {
        if (!gallery.promise) {
            gallery.promise = fetch('/data/gallery/gallery.json', { credentials: 'same-origin', cache: 'no-cache' })
                .then(function (response) { return response.ok ? response.json() : null; })
                .then(function (data) {
                    (data && data.items ? data.items : []).forEach(function (item) {
                        if (item && item.page && !gallery.map[item.page]) {
                            gallery.map[item.page] = item;
                        }
                    });
                    return gallery.map;
                })
                .catch(function () { return gallery.map; });
        }
        return gallery.promise;
    }

    function image(page) {
        return gallery.map[page] || null;
    }

    window.SmartCards = {
        build: build,
        loadGallery: loadGallery,
        image: image,
        toneForLang: toneForLang,
        toneForType: toneForType,
        esc: esc,
        icon: icon
    };
})();
