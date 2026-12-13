(function () {
    'use strict';

    const HINT_CLASS = 'uk-lightbox-hint';
    const HINT_TEXT = [
        { key: 'Esc', label: 'close' },
        { key: '\u2190 \u2192', label: 'previous / next' },
        { key: 'Click', label: 'background to close' }
    ];

    function buildHint() {
        const hint = document.createElement('div');
        hint.className = HINT_CLASS;
        HINT_TEXT.forEach(item => {
            const cell = document.createElement('span');
            const key = document.createElement('kbd');
            key.textContent = item.key;
            cell.appendChild(key);
            cell.appendChild(document.createTextNode(' ' + item.label));
            hint.appendChild(cell);
        });
        return hint;
    }

    function markSingle(root) {
        if (!root) return;
        const slides = root.querySelectorAll('.uk-lightbox-items > *');
        root.classList.toggle('uk-lightbox-single', slides.length < 2);
    }

    function attach(root) {
        if (!root) return;
        markSingle(root);
        if (root.querySelector('.' + HINT_CLASS)) return;
        root.appendChild(buildHint());
    }

    function attachAll() {
        document.querySelectorAll('.uk-lightbox').forEach(attach);
    }

    function isTouch() {
        return window.matchMedia('(hover: none), (pointer: coarse)').matches;
    }

    function start() {
        if (typeof UIkit === 'undefined' || typeof document === 'undefined') return;
        if (isTouch()) return;
        attachAll();
        const observer = new MutationObserver(records => {
            records.forEach(record => {
                record.addedNodes.forEach(node => {
                    if (!(node instanceof Element)) return;
                    if (node.classList.contains('uk-lightbox')) attach(node);
                    else node.querySelectorAll('.uk-lightbox').forEach(attach);
                });
            });
        });
        observer.observe(document.body, { childList: true, subtree: true });
        document.addEventListener('shown', event => {
            if (event.target && event.target.classList.contains('uk-lightbox')) attach(event.target);
        }, true);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start, { once: true });
    } else {
        start();
    }
})();
