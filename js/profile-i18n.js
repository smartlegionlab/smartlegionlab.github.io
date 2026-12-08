(function () {
    'use strict';

    var STORAGE_KEY = 'sll-profile-lang';
    var DEFAULT_LANG = 'en';

    var DICT = {
        'doc.title': {
            en: 'Alexander Suvorov Sr. · Systems Architect, Full-Stack Developer, Researcher · Smart Legion Lab',
            ru: 'Александр Суворов ст. · Системный архитектор, full-stack разработчик, исследователь · Smart Legion Lab'
        },
        'doc.description': {
            en: 'Profile of Alexander Suvorov Sr.: independent systems architect and full-stack developer. 94 public repositories in 7 languages, 27 PyPI packages, 8 ecosystems, 4 research publications with DOI. Remote, worldwide.',
            ru: 'Профиль Александра Суворова ст.: независимый системный архитектор и full-stack разработчик. 94 публичных репозитория на 7 языках, 27 пакетов на PyPI, 8 экосистем, 4 научные публикации с DOI. Работает удалённо.'
        },
        'doc.ogTitle': {
            en: 'Alexander Suvorov Sr. · Systems Architect, Full-Stack Developer, Researcher',
            ru: 'Александр Суворов ст. · Системный архитектор, full-stack разработчик, исследователь'
        },
        'doc.ogDescription': {
            en: '94 public repositories in 7 languages, 27 PyPI packages, 8 ecosystems, 4 publications with DOI. Independent researcher and founder of Smart Legion Lab.',
            ru: '94 публичных репозитория на 7 языках, 27 пакетов на PyPI, 8 экосистем, 4 публикации с DOI. Независимый исследователь, основатель Smart Legion Lab.'
        },
        'doc.twitterDescription': {
            en: '94 public repositories in 7 languages, 27 PyPI packages, 8 ecosystems, 4 publications with DOI.',
            ru: '94 публичных репозитория на 7 языках, 27 пакетов на PyPI, 8 экосистем, 4 публикации с DOI.'
        },

        'hero.role': {
            en: 'Independent systems architect and full-stack developer. I design, build and publish complete software stacks - the research model, the cross-language core, the libraries and the clients - and I maintain them alone, from first commit to release.',
            ru: 'Независимый системный архитектор и full-stack разработчик. Проектирую, собираю и публикую законченные программные стеки: исследовательская модель, кросс-языковое ядро, библиотеки и клиенты. Веду их один, от первого коммита до релиза.'
        },
        'hero.badge.repos': { en: '94 public repositories', ru: '94 публичных репозитория' },
        'hero.badge.langs': { en: '7 languages', ru: '7 языков' },
        'hero.badge.pypi': { en: '27 PyPI packages', ru: '27 пакетов на PyPI' },
        'hero.badge.doi': { en: '4 publications with DOI', ru: '4 публикации с DOI' },
        'hero.badge.remote': { en: 'Remote / worldwide', ru: 'Удалённо, по всему миру' },
        'hero.resume': { en: 'Resume / CV', ru: 'Резюме / CV' },
        'hero.email': { en: 'Email', ru: 'Почта' },

        'stat.projects': { en: 'Repositories', ru: 'Проекты' },
        'stat.applications': { en: 'Applications', ru: 'Приложения' },
        'stat.libraries': { en: 'Libraries', ru: 'Библиотеки' },
        'stat.ecosystems': { en: 'Ecosystems', ru: 'Экосистемы' },
        'stat.interactive': { en: 'Interactive demos', ru: 'Интерактивные демо' },
        'stat.paradigms': { en: 'Publications with DOI', ru: 'Парадигмы с DOI' },

        'card.profile': { en: 'Profile', ru: 'Обо мне' },
        'about.1': {
            en: 'I work alone and own the whole chain: a written idea, a model that holds up, a core with one implementation per language, libraries published to package registries, and client applications for desktop, web, Android, CLI and terminals. Nothing on this site is a mockup.',
            ru: 'Работаю один и отвечаю за всю цепочку: сформулированная идея, работающая модель, ядро с отдельной реализацией на каждом языке, библиотеки в реестрах пакетов и клиентские приложения для десктопа, веба, Android, CLI и терминала. На этом сайте нет макетов.'
        },
        'about.2': {
            en: 'Around <strong>94 public repositories</strong> are published from this work, plus <strong>27 packages on PyPI</strong> and crates.io mirrors. Projects use <a href="https://github.com/smartlegionlab?tab=repositories&amp;language=Python">Python</a>, <a href="https://github.com/smartlegionlab?tab=repositories&amp;language=Rust">Rust</a>, <a href="https://github.com/smartlegionlab?tab=repositories&amp;language=JavaScript">JavaScript</a>, <a href="https://github.com/smartlegionlab?tab=repositories&amp;language=C%23">C#</a>, <a href="https://github.com/smartlegionlab?tab=repositories&amp;language=Kotlin">Kotlin</a>, <a href="https://github.com/smartlegionlab?tab=repositories&amp;language=Go">Go</a>, Bash and LaTeX.',
            ru: 'Из этой работы опубликовано около <strong>94 публичных репозиториев</strong>, а также <strong>27 пакетов на PyPI</strong> и их зеркала на crates.io. Проекты написаны на <a href="https://github.com/smartlegionlab?tab=repositories&amp;language=Python">Python</a>, <a href="https://github.com/smartlegionlab?tab=repositories&amp;language=Rust">Rust</a>, <a href="https://github.com/smartlegionlab?tab=repositories&amp;language=JavaScript">JavaScript</a>, <a href="https://github.com/smartlegionlab?tab=repositories&amp;language=C%23">C#</a>, <a href="https://github.com/smartlegionlab?tab=repositories&amp;language=Kotlin">Kotlin</a>, <a href="https://github.com/smartlegionlab?tab=repositories&amp;language=Go">Go</a>, Bash и LaTeX.'
        },
        'about.3': {
            en: 'Four original paradigms are published in open access on Zenodo with registered DOIs, each with a reference implementation shipping as working software. The site and the ecosystem pages are generated from the same repository data and API endpoints as the code itself.',
            ru: 'Четыре авторские парадигмы опубликованы в открытом доступе на Zenodo с зарегистрированными DOI, и у каждой есть референсная реализация в виде работающего ПО. Сайт и страницы экосистем собираются из тех же данных репозиториев и API, что и сам код.'
        },
        'about.4': {
            en: 'Available for architecture work, research collaborations and full-cycle development. Remote, worldwide.',
            ru: 'Открыт для работы над архитектурой, исследовательских коллабораций и разработки полного цикла. Удалённо, по всему миру.'
        },

        'card.what': { en: 'What I Work On', ru: 'Чем занимаюсь' },
        'what.1': {
            en: '<strong>Applied research</strong> - paradigms for data storage, transfer and security, and a structural-statistical method for NP-complete problems. Each one ships as a library, not only as a paper.',
            ru: '<strong>Прикладные исследования</strong> — парадигмы хранения, передачи и защиты данных и структурно-статистический метод для NP-полных задач. Каждая выходит не только статьёй, но и библиотекой.'
        },
        'what.2': {
            en: '<strong>Cross-language cores</strong> - one algorithm, one specification, identical behaviour and test vectors in Python, Rust, C#, Go, Kotlin and JavaScript.',
            ru: '<strong>Кросс-языковые ядра</strong> — один алгоритм, одна спецификация, одинаковое поведение и общие тест-векторы на Python, Rust, C#, Go, Kotlin и JavaScript.'
        },
        'what.3': {
            en: '<strong>Security tooling</strong> - password systems with zero storage, TOTP authenticators, SSH key handling and repository access automation.',
            ru: '<strong>Инструменты безопасности</strong> — парольные системы без хранения, TOTP-аутентификаторы, работа с SSH-ключами и автоматизация доступа к репозиториям.'
        },
        'what.4': {
            en: '<strong>Optimization and generators</strong> - TSP solvers from exact branch and bound to heuristics, deterministic text and image generators.',
            ru: '<strong>Оптимизация и генераторы</strong> — решатели TSP от точного метода ветвей и границ до эвристик, детерминированные генераторы текста и изображений.'
        },
        'what.5': {
            en: '<strong>Machine learning from scratch</strong> - multilayer perceptrons in plain JavaScript that train in the browser, with Python and Rust ports.',
            ru: '<strong>Машинное обучение с нуля</strong> — многослойные перцептроны на чистом JavaScript, обучающиеся в браузере, с портами на Python и Rust.'
        },
        'what.6': {
            en: '<strong>Clients</strong> - CLI, TUI, desktop GUI, web, Android and Telegram bots on top of the same core.',
            ru: '<strong>Клиенты</strong> — CLI, TUI, десктопные GUI, веб, Android и Telegram-боты поверх одного и того же ядра.'
        },
        'what.7': {
            en: '<strong>Release engineering</strong> - CI pipelines, static builds, signed release artefacts and package publication across PyPI, crates.io and GitHub releases.',
            ru: '<strong>Релизная инженерия</strong> — CI-пайплайны, статические сборки, артефакты релизов с контрольными суммами и публикация пакетов в PyPI, crates.io и GitHub releases.'
        },
        'what.8': {
            en: '<strong>Backend systems</strong> - Django and Flask services, Redis-backed storage, scheduled workers and API integrations.',
            ru: '<strong>Серверные системы</strong> — сервисы на Django и Flask, хранилища на Redis, фоновые воркеры и интеграции с API.'
        },

        'card.research': { en: 'Publications', ru: 'Публикации' },
        'research.intro': {
            en: 'Open access on Zenodo under CC BY 4.0, with registered DOIs and a maintained implementation behind each result.',
            ru: 'Открытый доступ на Zenodo под CC BY 4.0, зарегистрированные DOI и поддерживаемая реализация за каждым результатом.'
        },
        'research.1.title': { en: 'Local Data Regeneration Paradigm', ru: 'Парадигма локальной регенерации данных' },
        'research.1': { en: '- data transmission replaced by synchronous state discovery.', ru: '— передача данных заменена синхронным обнаружением состояния.' },
        'research.2.title': { en: 'Pointer-Based Security Paradigm', ru: 'Парадигма безопасности на указателях' },
        'research.2': { en: '- from protecting data to not storing it.', ru: '— от защиты данных к отказу от их хранения.' },
        'research.3.title': { en: 'Position-Candidate-Hypothesis Paradigm', ru: 'Парадигма позиций, кандидатов и гипотез (PCH)' },
        'research.3': { en: '- structural-statistical method for NP-complete problems.', ru: '— структурно-статистический метод для NP-полных задач.' },
        'research.4.title': { en: 'Deterministic Game Engine', ru: 'Детерминированный игровой движок' },
        'research.4': { en: '- technical report: 2.8M elements per second, O(1) state access.', ru: '— технический отчёт: 2.8 млн элементов в секунду, доступ к состоянию за O(1).' },
        'research.links': {
            en: 'Full texts: <a href="/research.html">Research</a> · <a href="/articles.html">Articles</a> · <a href="https://zenodo.org/communities/smartlegionlab" target="_blank" rel="noopener">Zenodo community</a>',
            ru: 'Полные тексты: <a href="/research.html">исследования</a> · <a href="/articles.html">статьи</a> · <a href="https://zenodo.org/communities/smartlegionlab" target="_blank" rel="noopener">сообщество на Zenodo</a>'
        },

        'card.eco': { en: 'Ecosystems', ru: 'Экосистемы' },
        'eco.intro': {
            en: 'An ecosystem here is one idea carried through the whole stack: paper, core, libraries, and every client the idea needs. Eight are published.',
            ru: 'Экосистема здесь — одна идея, проведённая через весь стек: статья, ядро, библиотеки и все нужные идее клиенты. Опубликовано восемь.'
        },
        'eco.1.title': { en: 'Smart Passwords', ru: 'Smart Passwords' },
        'eco.1': { en: '- deterministic password generation and managers with zero storage of secrets.', ru: '— детерминированная генерация паролей и менеджеры без хранения секретов.' },
        'eco.2.title': { en: 'NP Problems', ru: 'NP-задачи' },
        'eco.2': { en: '- exact and heuristic TSP solvers with a benchmark framework.', ru: '— точные и эвристические решатели TSP с фреймворком бенчмарков.' },
        'eco.3.title': { en: '2FA Management', ru: 'Управление 2FA' },
        'eco.3': { en: '- offline TOTP managers for desktop, Android, CLI and Bash.', ru: '— офлайн TOTP-менеджеры для десктопа, Android, CLI и Bash.' },
        'eco.4.title': { en: 'Repository Management', ru: 'Управление репозиториями' },
        'eco.4': { en: '- GitHub and Forgejo sync, backup and SSH access automation.', ru: '— синхронизация, резервное копирование и автоматизация SSH-доступа для GitHub и Forgejo.' },
        'eco.5.title': { en: 'Project Management', ru: 'Управление проектами' },
        'eco.5': { en: '- task and project tools from terminal to desktop to web.', ru: '— инструменты задач и проектов от терминала до десктопа и веба.' },
        'eco.6.title': { en: 'Deterministic Generators', ru: 'Детерминированные генераторы' },
        'eco.6': { en: '- infinite text and image libraries regenerated from a seed.', ru: '— бесконечные библиотеки текста и изображений, восстанавливаемые из зерна.' },
        'eco.7.title': { en: 'Neural Networks', ru: 'Нейросети' },
        'eco.7': { en: '- ten from-scratch networks, ports in Python and Rust.', ru: '— десять сетей, написанных с нуля, с портами на Python и Rust.' },
        'eco.8.title': { en: 'Research', ru: 'Исследования' },
        'eco.8': { en: '- the paradigm papers and their reference implementations.', ru: '— статьи о парадигмах и их референсные реализации.' },
        'eco.links': { en: 'All ecosystems', ru: 'Все экосистемы' },

        'card.arch': { en: 'Representative Systems', ru: 'Показательные системы' },
        'arch.1': {
            en: '- password generation from a secret with no stored data. Python package plus reference ports in Rust, Go, C#, Kotlin and JavaScript, all producing identical output for the same inputs and parameters.',
            ru: '— генерация паролей из секрета без хранения данных. Пакет на Python и эталонные порты на Rust, Go, C#, Kotlin и JavaScript дают одинаковый результат при одинаковых входных данных и параметрах.'
        },
        'arch.2': {
            en: '- a heuristic solver, an exact branch-and-bound solver, a benchmark harness and an oracle, in Python, Rust and Go, so heuristic results can be measured against proven optima.',
            ru: '— эвристический решатель, точный решатель методом ветвей и границ, харнесс бенчмарков и оракул на Python, Rust и Go: результат эвристики можно сверить с доказанным оптимумом.'
        },
        'arch.3': {
            en: '- TOTP system with clients for Android, desktop, CLI and Bash, plus a Django integration.',
            ru: '— система TOTP с клиентами для Android, десктопа, CLI и Bash и интеграцией с Django.'
        },
        'arch.4': {
            en: '- core libraries and GUIs for GitHub and Forgejo: batch clone, sync, backup and SSH key handling.',
            ru: '— библиотеки-ядра и GUI для GitHub и Forgejo: пакетное клонирование, синхронизация, резервное копирование и работа с SSH-ключами.'
        },
        'arch.5': {
            en: '- ten standalone pages that train perceptrons in the browser with live weights, loss and decision maps, exportable as JSON.',
            ru: '— десять самодостаточных страниц, которые обучают перцептроны в браузере с живыми весами, функцией потерь и картами решений и выгружают их в JSON.'
        },
        'arch.6': {
            en: '- coordinate-addressed text and image libraries where content is regenerated on demand instead of stored.',
            ru: '— библиотеки текста и изображений с адресацией по координатам, где содержимое восстанавливается по запросу, а не хранится.'
        },
        'arch.7': {
            en: '- a single-file Rust panel widget with a static musl build, backoff on API errors and no runtime dependency except curl.',
            ru: '— виджет панели на одном файле Rust: статическая musl-сборка, откат при ошибках API и единственная зависимость во время работы — curl.'
        },
        'arch.8': {
            en: '- this site: static pages generated from the repository and API data, with interactive demos and a searchable catalogue.',
            ru: '— этот сайт: статические страницы, собираемые из данных репозиториев и API, с интерактивными демо и каталогом с поиском.'
        },
        'arch.links': { en: 'All 94 projects', ru: 'Все 94 проекта' },

        'card.stack': { en: 'Technical Stack', ru: 'Технологический стек' },
        'stack.languages': { en: 'Languages:', ru: 'Языки:' },
        'stack.backend': { en: 'Backend:', ru: 'Бэкенд:' },
        'stack.frontend': { en: 'Frontend:', ru: 'Фронтенд:' },
        'stack.desktop': { en: 'Desktop &amp; mobile:', ru: 'Десктоп и мобильные:' },
        'stack.db': { en: 'Storage:', ru: 'Хранилища:' },
        'stack.security': { en: 'Security:', ru: 'Безопасность:' },
        'stack.algorithms': { en: 'Algorithms:', ru: 'Алгоритмы:' },
        'stack.ml': { en: 'Machine learning:', ru: 'Машинное обучение:' },
        'stack.release': { en: 'Release engineering:', ru: 'Релизная инженерия:' },
        'stack.qa': { en: 'Quality:', ru: 'Качество кода:' },
        'stack.publishing': { en: 'Publishing:', ru: 'Публикации:' },
        'stack.env': { en: 'Primary environment: Arch Linux.', ru: 'Основная среда: Arch Linux.' },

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
        'focus.ar1': { en: 'Systems architecture', ru: 'Архитектура систем' },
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
        'focus.o4': { en: 'Solo delivery', ru: 'Полный цикл в одиночку' },

        'aside.open': { en: 'Open For', ru: 'Открыт для' },
        'open.1': { en: 'Architecture and technical review', ru: 'Архитектура и технический аудит' },
        'open.2': { en: 'Research collaborations', ru: 'Исследовательские коллаборации' },
        'open.3': { en: 'Full-cycle development', ru: 'Разработка полного цикла' },
        'open.4': { en: 'Cross-language cores and libraries', ru: 'Кросс-языковые ядра и библиотеки' },
        'open.5': { en: 'Security tooling', ru: 'Инструменты безопасности' },
        'open.6': { en: 'Release and CI engineering', ru: 'Релизы и CI-инженерия' },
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
