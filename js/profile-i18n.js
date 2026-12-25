(function () {
    'use strict';

    var DEFAULT_LANG = 'en';

    var DICT = {
        'doc.title': {
            en: 'Alexander Suvorov Sr. · Chief Systems Architect & Full-Stack Developer · Paradigm Creator · Smart Legion Lab',
            ru: 'Александр Суворов ст. · Chief Systems Architect & Full-Stack Developer · Paradigm Creator · Smart Legion Lab'
        },
        'doc.description': {
            en: 'Profile of Alexander Suvorov Sr.: Chief Systems Architect and Full-Stack Developer, Computer Science Researcher, Paradigm Creator and founder of Smart Legion Lab. 95 public repositories, 8 ecosystems, 58 applications, 35 libraries, 3 paradigms with DOI.',
            ru: 'Профиль Александра Суворова ст.: Chief Systems Architect и Full-Stack Developer, исследователь в области computer science, создатель парадигм и основатель Smart Legion Lab. 95 публичных репозиториев, 8 экосистем, 58 приложений, 35 библиотек, 3 парадигмы с DOI.'
        },
        'doc.ogTitle': {
            en: 'Alexander Suvorov Sr. · Chief Systems Architect & Full-Stack Developer · Paradigm Creator',
            ru: 'Александр Суворов ст. · Chief Systems Architect & Full-Stack Developer · Paradigm Creator'
        },
        'doc.ogDescription': {
            en: 'Founder of Smart Legion Lab. 95 public repositories, 8 ecosystems, 58 applications, 35 libraries, 3 paradigms with DOI.',
            ru: 'Основатель Smart Legion Lab. 95 публичных репозиториев, 8 экосистем, 58 приложений, 35 библиотек, 3 парадигмы с DOI.'
        },
        'doc.twitterDescription': {
            en: 'Founder of Smart Legion Lab. 95 repositories, 8 ecosystems, 58 applications, 35 libraries, 3 paradigms with DOI.',
            ru: 'Основатель Smart Legion Lab. 95 репозиториев, 8 экосистем, 58 приложений, 35 библиотек, 3 парадигмы с DOI.'
        },

        'hero.role': {
            en: 'Chief Systems Architect &amp; Full-Stack Developer · Computer Science Researcher · Paradigm Creator · Founder, <strong>Smart Legion Lab</strong>. 15+ years building software ecosystems: architecture, cross-language cores, libraries on PyPI and crates.io, and applications for desktop, web, Android, CLI and automation.',
            ru: 'Chief Systems Architect &amp; Full-Stack Developer · Computer Science Researcher · Paradigm Creator · Founder, <strong>Smart Legion Lab</strong>. 15+ лет строю программные экосистемы: архитектура, кросс-языковые ядра, библиотеки на PyPI и crates.io, приложения для desktop, web, Android, CLI и автоматизации.'
        },
        'hero.badge.role1': { en: 'Chief Systems Architect', ru: 'Главный системный архитектор' },
        'hero.badge.role2': { en: 'Full-Stack Developer', ru: 'Full-stack разработчик' },
        'hero.badge.role3': { en: 'Computer Science Researcher', ru: 'Исследователь в области computer science' },
        'hero.badge.role4': { en: 'Paradigm Creator', ru: 'Создатель парадигм' },
        'hero.badge.remote': { en: 'Remote / worldwide', ru: 'Удалённо, по всему миру' },
        'hero.resume': { en: 'Resume / CV', ru: 'Резюме / CV' },
        'hero.email': { en: 'Email', ru: 'Почта' },

        'stat.projects': { en: 'Repositories', ru: 'Проекты' },
        'stat.applications': { en: 'Applications', ru: 'Приложения' },
        'stat.libraries': { en: 'Libraries', ru: 'Библиотеки' },
        'stat.ecosystems': { en: 'Ecosystems', ru: 'Экосистемы' },
        'stat.interactive': { en: 'Interactive demos', ru: 'Интерактивные демо' },
        'stat.paradigms': { en: 'DOI publications', ru: 'Публикации с DOI' },

        'card.profile': { en: 'Who I Am', ru: 'Кто я' },
        'about.1': {
            en: 'Founder of <strong>Smart Legion Lab</strong>. Independent software engineer and researcher in computer security and information theory. 15+ years in software. Author of three paradigms with DOI on Zenodo. ORCID and the Smart Legion Lab community on Zenodo.',
            ru: 'Основатель <strong>Smart Legion Lab</strong>. Независимый разработчик и исследователь в области компьютерной безопасности и теории информации. 15+ лет в разработке. Автор трёх парадигм с DOI на Zenodo. ORCID и сообщество Smart Legion Lab на Zenodo.'
        },
        'about.2': {
            en: '<strong>Portfolio:</strong> 95 public repositories, 8 ecosystems, 58 applications, 35 libraries.',
            ru: '<strong>Портфель:</strong> 95 публичных репозиториев, 8 экосистем, 58 приложений, 35 библиотек.'
        },
        'about.3': {
            en: 'Research: computer security and information theory. Three paradigms with DOI on Zenodo: Pointer-Based Security, Local Data Regeneration, Position-Candidate-Hypothesis. A technical report on a deterministic game engine provides practical validation. Publications and implementations are available through ORCID and the Smart Legion Lab community on Zenodo. More than 1,500 views and downloads in the first year.',
            ru: 'Исследования: компьютерная безопасность и теория информации. Три парадигмы с DOI на Zenodo: Pointer-Based Security, Local Data Regeneration, Position-Candidate-Hypothesis. Технический отчёт по детерминированному игровому движку даёт практическую проверку. Публикации и реализации доступны через ORCID и сообщество Smart Legion Lab на Zenodo. Более 1500 просмотров и скачиваний за первый год.'
        },
        'about.4': {
            en: '<strong>Full cycle:</strong> requirements, architecture, implementation, testing, documentation, packaging, CI/CD, releases and maintenance.',
            ru: '<strong>Полный цикл:</strong> постановка задачи, архитектура, реализация, тестирование, документация, упаковка, CI/CD, релизы и поддержка.'
        },

        'card.what': { en: 'What I Do', ru: 'Что я делаю' },
        'what.1': { en: 'Design the architecture of software ecosystems: core, libraries, applications and tooling.', ru: 'Проектирую архитектуру программных экосистем: ядро, библиотеки, приложения, инструменты.' },
        'what.2': { en: 'Build cross-language cores and libraries in Python, Rust, Go, C#, Kotlin and JavaScript.', ru: 'Реализую кросс-языковые ядра и библиотеки на Python, Rust, Go, C#, Kotlin, JavaScript.' },
        'what.3': { en: 'Publish libraries to PyPI and crates.io.', ru: 'Публикую библиотеки в PyPI и crates.io.' },
        'what.4': { en: 'Build backend services and web applications.', ru: 'Разрабатываю backend-сервисы и веб-приложения.' },
        'what.5': { en: 'Build desktop applications for Linux and Windows.', ru: 'Разрабатываю десктопные приложения для Linux и Windows.' },
        'what.6': { en: 'Build Android clients.', ru: 'Разрабатываю Android-клиенты.' },
        'what.7': { en: 'Build CLI, TUI, bots and automation.', ru: 'Разрабатываю CLI, TUI, ботов и автоматизацию.' },
        'what.8': { en: 'Conduct research in computer security and information theory, publish paradigms with DOI.', ru: 'Провожу исследования по компьютерной безопасности и теории информации, публикую парадигмы с DOI.' },
        'what.9': { en: 'Turn research models into working products.', ru: 'Реализую исследованные модели в рабочих продуктах.' },
        'what.10': { en: 'Build ecosystems where the core, libraries and applications evolve as one product.', ru: 'Формирую экосистемы, в которых ядро, библиотеки и приложения развиваются как один продукт.' },
        'what.11': { en: 'Own the full cycle: requirements, architecture, implementation, testing, documentation, packaging, CI/CD, releases and maintenance.', ru: 'Отвечаю за полный цикл: постановка задачи, архитектура, реализация, тестирование, документация, упаковка, CI/CD, релизы и поддержка.' },

        'card.research': { en: 'Research &amp; Publications', ru: 'Исследования и публикации' },
        'research.intro': {
            en: 'Open access on Zenodo with registered DOIs. Three author paradigms and a technical report, each with a working implementation. More than 1,500 views and downloads in the first year.',
            ru: 'Открытый доступ на Zenodo с зарегистрированными DOI. Три авторские парадигмы и технический отчёт, у каждого есть рабочая реализация. Более 1500 просмотров и скачиваний за первый год.'
        },
        'research.1.title': { en: 'Local Data Regeneration Paradigm', ru: 'Парадигма локальной регенерации данных' },
        'research.1': { en: '- data transmission replaced by synchronous state discovery.', ru: '- передача данных заменена синхронным обнаружением состояния.' },
        'research.2.title': { en: 'Pointer-Based Security Paradigm', ru: 'Парадигма безопасности на указателях' },
        'research.2': { en: '- from protecting data to not storing it.', ru: '- от защиты данных к отказу от их хранения.' },
        'research.3.title': { en: 'Position-Candidate-Hypothesis Paradigm', ru: 'Парадигма позиций, кандидатов и гипотез (PCH)' },
        'research.3': { en: '- structural-statistical method for NP-complete problems.', ru: '- структурно-статистический метод для NP-полных задач.' },
        'research.4.title': { en: 'Deterministic Game Engine', ru: 'Детерминированный игровой движок' },
        'research.4': { en: '- technical report: 2.8M elements per second, O(1) state access.', ru: '- технический отчёт: 2.8 млн элементов в секунду, доступ к состоянию за O(1).' },
        'research.links': {
            en: 'Full texts: <a href="/research.html">Research</a> · <a href="/articles.html">Articles</a> · <a href="https://zenodo.org/communities/smartlegionlab" target="_blank" rel="noopener">Zenodo community</a> · <a href="https://orcid.org/0009-0006-3427-9611" target="_blank" rel="noopener">ORCID</a>',
            ru: 'Полные тексты: <a href="/research.html">исследования</a> · <a href="/articles.html">статьи</a> · <a href="https://zenodo.org/communities/smartlegionlab" target="_blank" rel="noopener">сообщество на Zenodo</a> · <a href="https://orcid.org/0009-0006-3427-9611" target="_blank" rel="noopener">ORCID</a>'
        },

        'card.eco': { en: 'Ecosystems', ru: 'Экосистемы' },
        'eco.intro': {
            en: 'Eight ecosystems in production: password systems, two-factor authentication, repository automation, project and task management, deterministic generators, NP-hard optimization, machine learning and the research line itself.',
            ru: 'Восемь экосистем в продакшене: парольные системы, двухфакторная аутентификация, автоматизация репозиториев, управление проектами и задачами, детерминированные генераторы, NP-сложная оптимизация, машинное обучение и сама исследовательская линия.'
        },
        'eco.links': {
            en: '<a href="/ecosystems.html">All ecosystems</a> · <a href="/projects.html">All 95 projects</a> · <a href="/libraries.html">All libraries</a>',
            ru: '<a href="/ecosystems.html">Все экосистемы</a> · <a href="/projects.html">Все 95 проектов</a> · <a href="/libraries.html">Все библиотеки</a>'
        },

        'card.stack': { en: 'Competencies', ru: 'Компетенции' },
        'stack.languages': { en: '<strong>Languages:</strong> Python, Rust, Go, C#, Kotlin, JavaScript, Bash, LaTeX', ru: '<strong>Языки:</strong> Python, Rust, Go, C#, Kotlin, JavaScript, Bash, LaTeX' },
        'stack.backend': { en: 'Systems architecture and ecosystem design', ru: 'Системная архитектура и проектирование экосистем' },
        'stack.frontend': { en: 'Cross-language development and porting', ru: 'Кросс-языковая разработка и портирование' },
        'stack.desktop': { en: 'Backend and frontend development', ru: 'Backend- и frontend-разработка' },
        'stack.db': { en: 'Desktop and mobile development', ru: 'Десктопная и мобильная разработка' },
        'stack.security': { en: 'CLI, TUI and automation development', ru: 'Разработка CLI, TUI и автоматизации' },
        'stack.algorithms': { en: 'Data design, DevOps and CI/CD', ru: 'Проектирование данных, DevOps и CI/CD' },
        'stack.ml': { en: 'Computer security, cryptography and information theory', ru: 'Компьютерная безопасность, криптография и теория информации' },
        'stack.release': { en: 'Algorithms, optimization and machine learning', ru: 'Алгоритмы, оптимизация и машинное обучение' },
        'stack.qa': { en: 'Deterministic generators and generative systems', ru: 'Детерминированные генераторы и генеративные системы' },
        'stack.publishing': { en: 'Game engine and browser game development', ru: 'Разработка игровых движков и браузерных игр' },
        'stack.research': { en: 'Research, academic publishing and package distribution', ru: 'Научные исследования, публикации и распространение пакетов' },

        'acc.ecosystems': { en: 'Ecosystems', ru: 'Экосистемы' },
        'acc.apps': { en: 'Applications', ru: 'Приложения' },
        'acc.projects': { en: 'Every Project', ru: 'Все проекты' },
        'acc.libraries': { en: 'Libraries', ru: 'Библиотеки' },
        'acc.research': { en: 'Research &amp; Publications', ru: 'Исследования и публикации' },
        'acc.articles': { en: 'Articles', ru: 'Статьи' },
        'acc.full.ecosystems': {
            en: 'Full list on <a href="/ecosystems.html" class="text-primary">Ecosystems page</a>',
            ru: 'Полный список на странице <a href="/ecosystems.html" class="text-primary">экосистем</a>'
        },
        'acc.full.apps': {
            en: 'Full list on <a href="/applications.html" class="text-primary">Applications page</a>',
            ru: 'Полный список на странице <a href="/applications.html" class="text-primary">приложений</a>'
        },
        'acc.full.projects': {
            en: 'Full list on <a href="/projects.html" class="text-primary">Projects page</a>',
            ru: 'Полный список на странице <a href="/projects.html" class="text-primary">проектов</a>'
        },
        'acc.full.libraries': {
            en: 'Full list on <a href="/libraries.html" class="text-primary">Libraries page</a>',
            ru: 'Полный список на странице <a href="/libraries.html" class="text-primary">библиотек</a>'
        },
        'acc.full.research': {
            en: 'Full list on <a href="/research.html" class="text-primary">Research page</a>',
            ru: 'Полный список на странице <a href="/research.html" class="text-primary">исследований</a>'
        },
        'acc.full.articles': {
            en: 'Full list on <a href="/articles.html" class="text-primary">Articles page</a>',
            ru: 'Полный список на странице <a href="/articles.html" class="text-primary">статей</a>'
        },

        'aside.sections': { en: 'Sections', ru: 'Разделы' },
        'side.ecosystems': { en: 'Ecosystems', ru: 'Экосистемы' },
        'side.applications': { en: 'Applications', ru: 'Приложения' },
        'side.interactive': { en: 'Interactive / AI', ru: 'Интерактив / AI' },
        'side.projects': { en: 'Projects', ru: 'Проекты' },
        'side.libraries': { en: 'Libraries', ru: 'Библиотеки' },
        'side.research': { en: 'Research &amp; Publications', ru: 'Исследования и публикации' },
        'side.articles': { en: 'Articles', ru: 'Статьи' },

        'aside.focus': { en: 'Areas', ru: 'Направления' },
        'focus.research': { en: 'Research', ru: 'Исследования' },
        'focus.security': { en: 'Security', ru: 'Безопасность' },
        'focus.aiml': { en: 'AI &amp; ML', ru: 'AI и ML' },
        'focus.architecture': { en: 'Architecture', ru: 'Архитектура' },
        'focus.platforms': { en: 'Platforms', ru: 'Платформы' },
        'focus.operations': { en: 'Operations', ru: 'Эксплуатация' },
        'focus.r1': { en: 'Deterministic storage', ru: 'Детерминированное хранение' },
        'focus.r2': { en: 'Data regeneration', ru: 'Регенерация данных' },
        'focus.r3': { en: 'NP-complete problems', ru: 'NP-полные задачи' },
        'focus.r4': { en: 'Algorithm design', ru: 'Проектирование алгоритмов' },
        'focus.r6': { en: 'DOI publications', ru: 'Публикации с DOI' },
        'focus.s1': { en: 'Cryptography', ru: 'Криптография' },
        'focus.s2': { en: 'Zero-storage design', ru: 'Архитектура без хранения' },
        'focus.s3': { en: 'Password and 2FA systems', ru: 'Пароли и 2FA' },
        'focus.s4': { en: 'SSH and access automation', ru: 'SSH и автоматизация доступа' },
        'focus.a1': { en: 'Multilayer perceptrons', ru: 'Многослойные перцептроны' },
        'focus.a2': { en: 'In-browser training', ru: 'Обучение в браузере' },
        'focus.a3': { en: 'Policy networks', ru: 'Policy-сети' },
        'focus.ar1': { en: 'Systems architecture', ru: 'Системная архитектура' },
        'focus.ar2': { en: 'Ecosystem design', ru: 'Проектирование экосистем' },
        'focus.ar3': { en: 'Library and CLI design', ru: 'Проектирование библиотек и CLI' },
        'focus.ar4': { en: 'Cross-language parity', ru: 'Паритет между языками' },
        'focus.ar6': { en: 'Packaging and releases', ru: 'Пакетирование и релизы' },
        'focus.ar7': { en: 'Repository automation', ru: 'Автоматизация репозиториев' },
        'focus.p1': { en: 'Full-stack', ru: 'Full-stack' },
        'focus.p2': { en: 'CLI and TUI', ru: 'CLI и TUI' },
        'focus.p3': { en: 'Desktop', ru: 'Десктоп' },
        'focus.p4': { en: 'Web', ru: 'Веб' },
        'focus.p5': { en: 'Android', ru: 'Android' },
        'focus.p6': { en: 'Bots and automation', ru: 'Боты и автоматизация' },
        'focus.o1': { en: 'CI / CD pipelines', ru: 'CI / CD пайплайны' },
        'focus.o2': { en: 'Linux and servers', ru: 'Linux и серверы' },
        'focus.o3': { en: 'Testing and QA', ru: 'Тестирование и QA' },
        'focus.o4': { en: 'Release engineering', ru: 'Релизная инженерия' },

        'aside.open': { en: 'What I am looking for', ru: 'Что я ищу' },
        'open.1': { en: 'Architecture projects and technical audits', ru: 'Архитектурные проекты и технический аудит' },
        'open.2': { en: 'Research collaborations', ru: 'Исследовательские коллаборации' },
        'open.3': { en: 'Full-cycle development', ru: 'Разработка полного цикла' },
        'open.4': { en: 'Cross-language cores and libraries', ru: 'Кросс-языковые ядра и библиотеки' },
        'open.5': { en: 'Security tooling', ru: 'Security-инструменты' },
        'open.6': { en: 'Release engineering and CI', ru: 'Релиз-инжиниринг и CI' },
        'open.location': { en: 'Remote / worldwide', ru: 'Удалённо, по всему миру' },

        'aside.back': { en: 'Back to About', ru: 'Вернуться на страницу About' }
    };

    var META = {
        'og:title': 'doc.ogTitle',
        'og:description': 'doc.ogDescription',
        'twitter:title': 'doc.ogTitle',
        'twitter:description': 'doc.twitterDescription'
    };

    function readLang() {
        var param = '';
        try {
            param = new URLSearchParams(window.location.search).get('lang') || '';
        } catch (e) {}
        if (param === 'ru' || param === 'en') return param;
        return DEFAULT_LANG;
    }

    function pick(entry, lang) {
        return entry[lang] || entry.en;
    }

    function applyMeta(lang) {
        document.title = pick(DICT['doc.title'], lang).replace(/&amp;/g, '&');
        document.querySelectorAll('meta[property], meta[name]').forEach(function (el) {
            var key = el.getAttribute('property') || el.getAttribute('name');
            var dictKey = META[key];
            if (dictKey) {
                el.setAttribute('content', pick(DICT[dictKey], lang).replace(/&amp;/g, '&'));
                return;
            }
            if (key === 'description') {
                el.setAttribute('content', pick(DICT['doc.description'], lang).replace(/&amp;/g, '&'));
            }
        });
    }

    function apply(lang) {
        var live = {};
        document.querySelectorAll('[data-smart-key]').forEach(function (el) {
            live[el.getAttribute('data-smart-key')] = el.textContent;
        });

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var entry = DICT[el.getAttribute('data-i18n')];
            if (!entry) return;
            var text = pick(entry, lang);
            if (text.indexOf('<') === -1) {
                el.textContent = text.replace(/&amp;/g, '&');
            } else {
                el.innerHTML = text;
            }
        });

        document.querySelectorAll('[data-smart-key]').forEach(function (el) {
            var key = el.getAttribute('data-smart-key');
            if (live[key]) el.textContent = live[key];
        });

        document.documentElement.lang = lang;
        applyMeta(lang);

        document.querySelectorAll('.app-lang-btn').forEach(function (btn) {
            var active = btn.getAttribute('data-lang') === lang;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
    }

    function init() {
        var buttons = document.querySelectorAll('.app-lang-btn');
        if (!buttons.length) return;

        buttons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var lang = btn.getAttribute('data-lang') || DEFAULT_LANG;
                apply(lang);
            });
        });

        apply(readLang());
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
