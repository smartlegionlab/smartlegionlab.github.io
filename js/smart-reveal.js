(function () {
    document.documentElement.classList.add('js');

    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    var reduceMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
        for (var i = 0; i < items.length; i++) {
            items[i].classList.add('is-revealed');
        }
        return;
    }

    var observer = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
            var entry = entries[i];
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                observer.unobserve(entry.target);
            }
        }
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -6% 0px'
    });

    var viewportHeight = window.innerHeight || document.documentElement.clientHeight;

    requestAnimationFrame(function () {
        requestAnimationFrame(function () {
            for (var i = 0; i < items.length; i++) {
                var item = items[i];
                if (item.getBoundingClientRect().top < viewportHeight - 40) {
                    item.classList.add('is-revealed');
                } else {
                    observer.observe(item);
                }
            }
        });
    });
})();