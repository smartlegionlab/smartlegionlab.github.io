(function () {
    'use strict';

    var STORAGE_KEY = 'sll-profile-lang';
    var DEFAULT_LANG = 'en';

    var DICT = {
        'hero.role': {
            en: 'Systems architect, full-stack developer and independent researcher. Founder of Smart Legion Lab, where research, system architecture and production software are built by the same hand.',
            ru: 'Системный архитектор, разработчик полного стека и независимый исследователь. Основатель Smart Legion Lab — лаборатории, где исследования, архитектура систем и рабочий код делаются одними руками.'
        },
        'hero.badge.years': { en: '15+ years in software', ru: '15+ лет в разработке' },
        'hero.badge.doi': { en: '4 paradigms with DOI', ru: '4 парадигмы с DOI' },
        'hero.badge.remote': { en: 'Remote / worldwide', ru: 'Удалённо, по всему миру' },
        'hero.resume': { en: 'Resume / CV', ru: 'Резюме / CV' },
        'hero.email': { en: 'Email', ru: 'Почта' },

        'stat.projects': { en: 'Projects', ru: 'Проекты' },
        'stat.applications': { en: 'Applications', ru: 'Приложения' },
        'stat.libraries': { en: 'Libraries', ru: 'Библиотеки' },
        'stat.ecosystems': { en: 'Ecosystems', ru: 'Экосистемы' },
        'stat.paradigms': { en: 'Paradigms with DOI', ru: 'Парадигмы с DOI' },

        'card.profile': { en: 'Profile', ru: 'О себе' },
        'about.1': {
            en: 'Systems architect and independent researcher. I design and build multi-layer cross-platform software ecosystems, run my own research programme and ship the results as working software - not as slides.',
            ru: 'Системный архитектор и независимый исследователь. Проектирую и строю многослойные кросс-платформенные экосистемы, веду собственную исследовательскую программу и довожу результаты до работающего кода, а не до презентаций.'
        },
        'about.2': {
            en: 'As founder of <strong>Smart Legion Lab</strong> I own the full cycle: research, systems architecture, ecosystem design, development and publication.',
            ru: 'Как основатель <strong>Smart Legion Lab</strong> отвечаю за полный цикл: исследование, архитектуру систем, проектирование экосистем, разработку и публикацию результатов.'
        },
        'about.3': {
            en: '<strong>Python</strong> is my primary language. I also design and write in <strong>Go</strong>, <strong>C#</strong>, <strong>Kotlin</strong>, <strong>JavaScript</strong> and <strong>Rust</strong>, keeping one system logic consistent across the whole stack - six languages with matching behaviour and the same test vectors.',
            ru: 'Основной язык — <strong>Python</strong>. Также проектирую и пишу на <strong>Go</strong>, <strong>C#</strong>, <strong>Kotlin</strong>, <strong>JavaScript</strong> и <strong>Rust</strong>, сохраняя единую логику на всём стеке: шесть языков с одинаковым поведением и общими тест-векторами.'
        },
        'about.4': {
            en: 'The work covers public and internal projects, open-source and closed-source products, tools for individual users and systems for business. Libraries are published on PyPI and crates.io under BSD-3-Clause; papers are published in open access on Zenodo with registered DOIs.',
            ru: 'Работа охватывает публичные и внутренние проекты, open-source и закрытый код, инструменты для частных пользователей и системы для бизнеса. Библиотеки публикуются в PyPI и crates.io под BSD-3-Clause, статьи — в открытом доступе на Zenodo с зарегистрированными DOI.'
        },
        'about.5': {
            en: 'Alongside that I build <strong>machine learning from scratch</strong>: neural networks in pure JavaScript that train live in the browser, with cross-language ports in Python and Rust.',
            ru: 'Отдельное направление — <strong>машинное обучение с нуля</strong>: нейросети на чистом JavaScript, которые обучаются прямо в браузере, с портами на Python и Rust.'
        },

        'card.what': { en: 'What I Do', ru: 'Что я делаю' },
        'what.1': {
            en: '<strong>Original paradigms (R&amp;D)</strong> - conceptual models in computer security, information theory and computational complexity. Each one has a registered DOI, a Zenodo publication and a working reference implementation.',
            ru: '<strong>Авторские парадигмы (R&amp;D)</strong> — концептуальные модели в области безопасности, теории информации и вычислительной сложности. У каждой — зарегистрированный DOI, публикация на Zenodo и рабочая референсная реализация.'
        },
        'what.2': {
            en: '<strong>Machine learning</strong> - from-scratch neural networks with live in-browser training, plain JavaScript plus Python and Rust ports.',
            ru: '<strong>Машинное обучение</strong> — нейросети с нуля и обучением прямо в браузере: чистый JavaScript плюс порты на Python и Rust.'
        },
        'what.3': {
            en: '<strong>Cross-platform ecosystems</strong> - vertical stacks for cryptography, passwords and 2FA, heuristic optimisation, deterministic generators and repository automation.',
            ru: '<strong>Кросс-платформенные экосистемы</strong> — вертикальные стеки для криптографии, паролей и 2FA, эвристической оптимизации, детерминированных генераторов и автоматизации репозиториев.'
        },
        'what.4': {
            en: '<strong>Cores and libraries</strong> - platform-agnostic cores and cross-language libraries that hold the system logic.',
            ru: '<strong>Ядра и библиотеки</strong> — платформенно-независимые ядра и кросс-языковые библиотеки, в которых живёт логика системы.'
        },
        'what.5': {
            en: '<strong>Applications</strong> - desktop GUIs, mobile clients, web services, CLI tools and bots for end users and for internal teams.',
            ru: '<strong>Приложения</strong> — десктопные GUI, мобильные клиенты, веб-сервисы, CLI-утилиты и боты для пользователей и внутренних команд.'
        },
        'what.6': {
            en: '<strong>Information systems</strong> - CRM, internal platforms and business-process automation.',
            ru: '<strong>Информационные системы</strong> — CRM, внутренние платформы и автоматизация бизнес-процессов.'
        },
        'what.7': {
            en: '<strong>DevOps and infrastructure</strong> - containerised deployment, CI/CD, servers and automation.',
            ru: '<strong>DevOps и инфраструктура</strong> — контейнерная поставка, CI/CD, серверы и автоматизация.'
        },
        'what.8': {
            en: '<strong>Open source</strong> - BSD-3-Clause packages on PyPI and crates.io, with documentation and tests.',
            ru: '<strong>Open source</strong> — пакеты под BSD-3-Clause в PyPI и crates.io, с документацией и тестами.'
        },

        'card.research': { en: "Research &amp; Author's Paradigms", ru: 'Исследования и авторские парадигмы' },
        'research.intro': {
            en: 'I develop conceptual models that replace the known weak points of data transmission and storage with deterministic logic, structural-statistical analysis and algorithmic construction.',
            ru: 'Разрабатываю концептуальные модели, которые заменяют известные слабые места передачи и хранения данных детерминированной логикой, структурно-статистическим анализом и алгоритмическим конструированием.'
        },
        'research.1': { en: '- data transmission to synchronous state discovery.', ru: '— от передачи данных к синхронному обнаружению состояния.' },
        'research.2': { en: '- from data protection to data non-existence.', ru: '— от защиты данных к их несуществованию.' },
        'research.3': { en: '- structural-statistical approach to NP-complete problems.', ru: '— структурно-статистический подход к NP-полным задачам.' },
        'research.4': { en: '- technical report with practical validation of the paradigms.', ru: '— технический отчёт с практической проверкой парадигм.' },

        'card.ml': { en: 'Machine Learning', ru: 'Машинное обучение' },
        'ml.1': {
            en: 'Nine self-contained neural networks, all written from scratch without ML frameworks: logic gates, handwritten digits, X/O shapes, name gender, melody, chiptune, RGB colour names, Morse decoding and a minimax-trained tic-tac-toe policy network.',
            ru: 'Девять самодостаточных нейросетей, написанных с нуля без ML-фреймворков: логические вентили, рукописные цифры, фигуры X/O, пол по имени, мелодия, chiptune, названия RGB-цветов, декодирование азбуки Морзе и policy-сеть для крестиков-ноликов, обученная на minimax.'
        },
        'ml.2': {
            en: 'Every demo is one self-contained page: nothing to install, no server, no build step. It trains live on screen, visualises what it learns, exports its weights as JSON and stops when it reaches the target. The same models are ported to Python and Rust.',
            ru: 'Каждое демо — одна самодостаточная страница: ничего не нужно ставить, нет сервера и сборки. Оно обучается прямо на экране, показывает процесс обучения, экспортирует веса в JSON и останавливается при достижении цели. Те же модели портированы на Python и Rust.'
        },
        'ml.links': {
            en: '<a href="/interactive.html">Interactive demos</a> · <a href="https://github.com/smartlegionlab/from-scratch-neural-networks" target="_blank" rel="noopener">from-scratch-neural-networks</a>',
            ru: '<a href="/interactive.html">Интерактивные демо</a> · <a href="https://github.com/smartlegionlab/from-scratch-neural-networks" target="_blank" rel="noopener">from-scratch-neural-networks</a>'
        },

        'card.eco': { en: 'Ecosystems &amp; Delivery', ru: 'Экосистемы и поставка' },
        'eco.1': {
            en: 'An ecosystem here is one idea built as a complete vertical stack: a paper with a DOI, a platform-agnostic core, libraries for several languages and clients for every platform the idea needs - CLI, TUI, desktop, web, Android, bots.',
            ru: 'Экосистема здесь — одна идея, собранная в полный вертикальный стек: статья с DOI, платформенно-независимое ядро, библиотеки для нескольких языков и клиенты под все нужные платформы — CLI, TUI, десктоп, веб, Android, боты.'
        },
        'eco.2': {
            en: 'The same algorithm, the same behaviour and the same test vectors on every platform and in every language. That is what makes a family of separate repositories one ecosystem rather than a pile of ports.',
            ru: 'Один и тот же алгоритм, одинаковое поведение и общие тест-векторы на каждой платформе и в каждом языке. Именно это превращает набор отдельных репозиториев в экосистему, а не в стопку портов.'
        },
        'eco.item.1': {
            en: '<strong>Theory</strong> - models and publications with registered DOIs.',
            ru: '<strong>Теория</strong> — модели и публикации с зарегистрированными DOI.'
        },
        'eco.item.2': {
            en: '<strong>Cores and libraries</strong> - platform-agnostic backends and cross-language packages with identical behaviour.',
            ru: '<strong>Ядра и библиотеки</strong> — платформенно-независимые бэкенды и кросс-языковые пакеты с идентичным поведением.'
        },
        'eco.item.3': {
            en: '<strong>Clients</strong> - CLI, TUI, desktop GUI, web, Android and bots on one shared core.',
            ru: '<strong>Клиенты</strong> — CLI, TUI, десктопный GUI, веб, Android и боты на одном общем ядре.'
        },
        'eco.scale': {
            en: 'Live counters: 93+ repositories · 35+ packages · 50+ applications · 8+ ecosystems · 4 publications with DOI.',
            ru: 'Живые счётчики: 93+ репозитория · 35+ пакетов · 50+ приложений · 8+ экосистем · 4 публикации с DOI.'
        },

        'card.devops': { en: 'DevOps, Infrastructure &amp; QA', ru: 'DevOps, инфраструктура и QA' },
        'devops.1': {
            en: '<strong>Deployment</strong> - Docker, Kubernetes, orchestration of multi-service stacks in production.',
            ru: '<strong>Развёртывание</strong> — Docker, Kubernetes, оркестрация многосервисных стеков в продакшене.'
        },
        'devops.2': {
            en: '<strong>Servers</strong> - Linux (Arch), Nginx, Gunicorn, Uvicorn, systemd; from installation to monitoring.',
            ru: '<strong>Серверы</strong> — Linux (Arch), Nginx, Gunicorn, Uvicorn, systemd; от установки до мониторинга.'
        },
        'devops.3': {
            en: '<strong>CI/CD</strong> - GitHub Actions, Terraform, Ansible; reproducible builds and automated releases.',
            ru: '<strong>CI/CD</strong> — GitHub Actions, Terraform, Ansible; воспроизводимые сборки и автоматические релизы.'
        },
        'devops.4': {
            en: '<strong>Delivery</strong> - end-to-end publication of research, libraries, applications and ecosystems into production.',
            ru: '<strong>Поставка</strong> — сквозная публикация исследований, библиотек, приложений и экосистем в продакшен.'
        },
        'devops.5': {
            en: '<strong>QA</strong> - pytest suites, mypy, flake8, black, ruff, pre-commit and coverage gates, plus cross-platform validation of core logic and neural network training across six languages.',
            ru: '<strong>QA</strong> — наборы pytest, mypy, flake8, black, ruff, pre-commit и пороги покрытия, плюс кросс-платформенная проверка логики ядра и обучения нейросетей на шести языках.'
        },

        'card.stack': { en: 'Technical Stack', ru: 'Технологический стек' },
        'stack.languages': { en: 'Languages:', ru: 'Языки:' },
        'stack.backend': { en: 'Backend &amp; API:', ru: 'Бэкенд и API:' },
        'stack.frontend': { en: 'Frontend:', ru: 'Фронтенд:' },
        'stack.desktop': { en: 'Desktop:', ru: 'Десктоп:' },
        'stack.mobile': { en: 'Mobile:', ru: 'Мобильные:' },
        'stack.db': { en: 'Databases &amp; caching:', ru: 'Базы данных и кеш:' },
        'stack.data': { en: 'Data &amp; imaging:', ru: 'Данные и изображения:' },
        'stack.ml': { en: 'Machine learning:', ru: 'Машинное обучение:' },
        'stack.devops': { en: 'DevOps:', ru: 'DevOps:' },
        'stack.qa': { en: 'QA &amp; tooling:', ru: 'QA и инструменты:' },
        'stack.packaging': { en: 'Packaging:', ru: 'Упаковка пакетов:' },
        'stack.security': { en: 'Security &amp; cryptography:', ru: 'Безопасность и криптография:' },
        'stack.algorithms': { en: 'Algorithms:', ru: 'Алгоритмы:' },
        'stack.cli': { en: 'CLI frameworks:', ru: 'CLI-фреймворки:' },
        'stack.bots': { en: 'Bots &amp; async:', ru: 'Боты и асинхронность:' },
        'stack.repos': { en: 'Repositories:', ru: 'Репозитории:' },
        'stack.publishing': { en: 'Publishing:', ru: 'Публикации:' },
        'stack.env': { en: 'Native development environment: Arch Linux.', ru: 'Основная среда разработки — Arch Linux.' },

        'aside.sections': { en: 'Sections', ru: 'Разделы' },
        'side.ecosystems': { en: 'Ecosystems', ru: 'Экосистемы' },
        'side.applications': { en: 'Applications', ru: 'Приложения' },
        'side.interactive': { en: 'Interactive / AI', ru: 'Интерактив / AI' },
        'side.projects': { en: 'Projects', ru: 'Проекты' },
        'side.libraries': { en: 'Libraries', ru: 'Библиотеки' },
        'side.research': { en: 'Research &amp; Publications', ru: 'Исследования и публикации' },
        'side.articles': { en: 'Articles', ru: 'Статьи' },

        'aside.focus': { en: 'Core Focus', ru: 'Ключевые компетенции' },
        'focus.research': { en: 'Research', ru: 'Исследования' },
        'focus.security': { en: 'Security', ru: 'Безопасность' },
        'focus.aiml': { en: 'AI &amp; ML', ru: 'AI и ML' },
        'focus.architecture': { en: 'Architecture', ru: 'Архитектура' },
        'focus.platforms': { en: 'Platforms', ru: 'Платформы' },
        'focus.operations': { en: 'Operations', ru: 'Эксплуатация' },
        'focus.r1': { en: 'Paradigm Creation', ru: 'Создание парадигм' },
        'focus.r2': { en: 'Computer Science Research', ru: 'Исследования в CS' },
        'focus.r3': { en: 'NP-Hard Optimization', ru: 'NP-сложная оптимизация' },
        'focus.r4': { en: 'Algorithm Design', ru: 'Проектирование алгоритмов' },
        'focus.r5': { en: 'Deterministic Systems', ru: 'Детерминированные системы' },
        'focus.r6': { en: 'Academic Publishing', ru: 'Научные публикации' },
        'focus.s1': { en: 'Cryptography', ru: 'Криптография' },
        'focus.s2': { en: 'Zero-Storage Architecture', ru: 'Архитектура без хранения' },
        'focus.s3': { en: 'Password &amp; 2FA Systems', ru: 'Пароли и 2FA' },
        'focus.s4': { en: 'Decentralized Architectures', ru: 'Децентрализованные архитектуры' },
        'focus.a1': { en: 'Neural Networks', ru: 'Нейросети' },
        'focus.a2': { en: 'Machine Learning from Scratch', ru: 'ML с нуля' },
        'focus.ar1': { en: 'Systems Architecture', ru: 'Архитектура систем' },
        'focus.ar2': { en: 'Ecosystem Engineering', ru: 'Инженерия экосистем' },
        'focus.ar3': { en: 'Modular Framework Design', ru: 'Модульные фреймворки' },
        'focus.ar4': { en: 'Cross-Platform Porting', ru: 'Кросс-платформенный перенос' },
        'focus.ar5': { en: 'High-Load &amp; Performance', ru: 'Нагрузка и производительность' },
        'focus.ar6': { en: 'Open-Source Libraries', ru: 'Open-source библиотеки' },
        'focus.ar7': { en: 'Repository Management', ru: 'Управление репозиториями' },
        'focus.p1': { en: 'Full-Stack', ru: 'Полный стек' },
        'focus.p2': { en: 'CLI &amp; Console Tooling', ru: 'CLI и консольные утилиты' },
        'focus.p3': { en: 'Desktop Applications', ru: 'Десктопные приложения' },
        'focus.p4': { en: 'Web Platforms', ru: 'Веб-платформы' },
        'focus.p5': { en: 'Mobile &amp; Android', ru: 'Мобильные и Android' },
        'focus.p6': { en: 'Bots &amp; Automation', ru: 'Боты и автоматизация' },
        'focus.o1': { en: 'DevOps &amp; Infrastructure', ru: 'DevOps и инфраструктура' },
        'focus.o2': { en: 'Linux &amp; Server Administration', ru: 'Linux и администрирование' },
        'focus.o3': { en: 'Testing &amp; QA', ru: 'Тестирование и QA' },
        'focus.o4': { en: 'R&amp;D Leadership', ru: 'Руководство R&amp;D' },

        'aside.open': { en: 'Open For', ru: 'Открыт для' },
        'open.1': { en: 'Architecture consulting', ru: 'Архитектурный консалтинг' },
        'open.2': { en: 'Research collaborations', ru: 'Совместные исследования' },
        'open.3': { en: 'Full-cycle software development', ru: 'Разработка под ключ' },
        'open.4': { en: 'Multi-language cores and ecosystems', ru: 'Кросс-языковые ядра и экосистемы' },
        'open.5': { en: 'AI and machine learning projects', ru: 'Проекты AI и машинного обучения' },
        'open.6': { en: 'DevOps and infrastructure', ru: 'DevOps и инфраструктура' },
        'open.location': { en: 'Remote / worldwide', ru: 'Удалённо, по всему миру' },
        'aside.back': { en: 'Back to About', ru: 'Назад в раздел About' },

        'acc.ecosystems': { en: 'Ecosystems', ru: 'Экосистемы' },
        'acc.apps': { en: 'Applications', ru: 'Приложения' },
        'acc.projects': { en: 'Projects', ru: 'Проекты' },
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
        }
    };

    function readLang() {
        try {
            var saved = window.localStorage.getItem(STORAGE_KEY);
            if (saved === 'ru' || saved === 'en') return saved;
        } catch (e) {}
        return DEFAULT_LANG;
    }

    function saveLang(lang) {
        try {
            window.localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) {}
    }

    function apply(lang) {
        var live = {};
        document.querySelectorAll('[data-smart-key]').forEach(function (el) {
            live[el.getAttribute('data-smart-key')] = el.textContent;
        });

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var entry = DICT[el.getAttribute('data-i18n')];
            if (!entry) return;
            var text = entry[lang] || entry.en;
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
                saveLang(lang);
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
