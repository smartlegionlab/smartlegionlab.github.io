(function () {
    'use strict';

    var DEFAULT_LANG = 'en';

    var DICT = {
        'doc.title': {
            en: 'Alexander Suvorov Sr. - Chief Systems Architect &amp; Full-Stack Developer · DevOps · Resume / CV',
            ru: 'Александр Суворов ст. - Главный системный архитектор и full-stack разработчик · DevOps · Резюме / CV'
        },
        'doc.description': {
            en: 'Resume of Alexander Suvorov Sr. - systems architect, full-stack developer and independent researcher. 95 public repositories in 8 languages, 27 PyPI packages, 8 ecosystems, 4 publications with DOIs, 15+ years in software.',
            ru: 'Резюме Александра Суворова ст.: системный архитектор, full-stack разработчик и независимый исследователь. 95 публичных репозиториев на 8 языках, 27 пакетов на PyPI, 8 экосистем, 4 публикации с DOI, 15+ лет в разработке.'
        },
        'doc.ogTitle': {
            en: 'Alexander Suvorov Sr. - Chief Systems Architect &amp; Full-Stack Developer · DevOps',
            ru: 'Александр Суворов ст. - Главный системный архитектор и full-stack разработчик · DevOps'
        },
        'doc.ogDescription': {
            en: 'Systems architect, full-stack developer and independent researcher. 95 public repositories in 7 languages, 27 PyPI packages, 8 ecosystems, 4 publications with DOI.',
            ru: 'Системный архитектор, full-stack разработчик и независимый исследователь. 95 публичных репозиториев на 7 языках, 27 пакетов на PyPI, 8 экосистем, 4 публикации с DOI.'
        },
        'doc.twitterDescription': {
            en: 'Independent systems architect and full-stack developer. 95 repositories, 27 PyPI packages, 8 ecosystems, 4 publications with DOI.',
            ru: 'Независимый системный архитектор и full-stack разработчик. 95 репозиториев, 27 пакетов на PyPI, 8 экосистем, 4 публикации с DOI.'
        },

        'fab.back': { en: 'Back', ru: 'Назад' },
        'fab.print': { en: 'Save as PDF', ru: 'Сохранить в PDF' },

        'hero.role': {
            en: 'Founder &amp; Chief Systems Architect, Smart Legion Lab · Full-Stack Developer · Researcher in Computer Security and Information Theory',
            ru: 'Основатель и главный системный архитектор Smart Legion Lab · Full-stack разработчик · Исследователь в области компьютерной безопасности и теории информации'
        },

        'about.title': { en: 'About Me', ru: 'Обо мне' },
        'about.p3': {
            en: 'I work across the whole stack - backend services, desktop and mobile clients, web interfaces and terminal tooling - and I am responsible for the full delivery cycle: architecture, research, implementation, testing, packaging, CI and release.',
            ru: 'Работаю на всём стеке: серверные сервисы, десктопные и мобильные клиенты, веб-интерфейсы и терминальные инструменты. Отвечаю за полный цикл поставки: архитектура, исследование, реализация, тестирование, пакетирование, CI и релиз.'
        },

        'outcomes.title': { en: 'Key Engineering Outcomes', ru: 'Ключевые инженерные результаты' },
        'about.o1': {
            en: '<strong>Ecosystem Architecture:</strong> designed and shipped 8 production ecosystems comprising 95 repositories, 58 standalone applications and 35 open-source libraries on PyPI and crates.io under BSD-3-Clause.',
            ru: '<strong>Архитектура экосистем:</strong> спроектировал и выпустил 8 работающих экосистем: 95 репозиториев, 58 прикладных приложений и 35 open-source библиотек в PyPI и crates.io под лицензией BSD-3-Clause.'
        },
        'about.o2': {
            en: '<strong>Security &amp; Cryptography:</strong> engineered zero-storage password generation, TOTP/HOTP 2FA managers and automated SSH and repository governance tools for Linux, Windows, Android, web and CLI.',
            ru: '<strong>Безопасность и криптография:</strong> реализовал генерацию паролей без хранения секретов, менеджеры 2FA (TOTP/HOTP) и инструменты автоматизации SSH-ключей и управления репозиториями для Linux, Windows, Android, веба и CLI.'
        },
        'about.o3': {
            en: '<strong>Applied Research &amp; Algorithms:</strong> authored 4 research publications with registered DOIs on Zenodo - Local Data Regeneration, Pointer-Based Security, Position-Candidate-Hypothesis (PCH) for NP-hard TSP, and a deterministic engine at 2.8M elements/sec with O(1) state access.',
            ru: '<strong>Исследования и алгоритмы:</strong> автор 4 научных публикаций с DOI на Zenodo: локальная регенерация данных, указательная безопасность (Pointer-Based Security), парадигма Position-Candidate-Hypothesis (PCH) для NP-трудной задачи TSP и детерминированный движок с производительностью 2.8 млн элементов в секунду и доступом к состоянию за O(1).'
        },
        'about.o4': {
            en: '<strong>Neural Networks &amp; Web ML:</strong> implemented multilayer perceptrons, backpropagation, SGD and Adam optimisers from scratch in pure JavaScript with live in-browser training, plus Python and Rust ports.',
            ru: '<strong>Нейронные сети без фреймворков:</strong> реализовал многослойные перцептроны, обратное распространение ошибки и оптимизаторы SGD и Adam с нуля на чистом JavaScript с обучением прямо в браузере, а также порты на Python и Rust.'
        },
        'about.o5': {
            en: '<strong>Multi-Stack Delivery:</strong> production engineering in Python (Django, DRF, FastAPI, PyQt), Rust (Tokio, static musl builds), Go, C#, Kotlin (Android, Jetpack Compose) and the frontend stack (HTML5, CSS3, UIkit, Canvas, WebGL).',
            ru: '<strong>Разработка на нескольких стеках:</strong> продакшн-код на Python (Django, DRF, FastAPI, PyQt), Rust (Tokio, статические сборки musl), Go, C#, Kotlin (Android, Jetpack Compose) и фронтенд-стеке (HTML5, CSS3, UIkit, Canvas, WebGL).'
        },
        'about.p1': {
            en: 'Founder and Chief Systems Architect of <strong>Smart Legion Lab</strong>, a software laboratory that designs complete ecosystems: a research model, a cross-language core, libraries distributed to package registries and clients for desktop, web, mobile, CLI and automation. I own the architecture of the catalogue and the technical direction of every lineage in it.',
            ru: 'Основатель и главный системный архитектор <strong>Smart Legion Lab</strong> - программной лаборатории, которая проектирует полные экосистемы: исследовательская модель, кросс-языковое ядро, библиотеки в реестрах пакетов и клиенты для десктопа, веба, мобильных платформ, CLI и автоматизации. Отвечаю за архитектуру каталога и техническое направление каждой линии проектов.'
        },
        'about.p2': {
            en: 'My research specialisation is <strong>computer security and information theory</strong>: four paradigms published with registered DOIs, each with a working reference implementation. <strong>Python</strong> is my primary language; the same systems are implemented in <strong>Rust, Go, C#, Kotlin and JavaScript</strong>, with libraries published on PyPI and crates.io under BSD-3-Clause.',
            ru: 'Исследовательская специализация - <strong>компьютерная безопасность и теория информации</strong>: четыре парадигмы с зарегистрированными DOI, и у каждой есть работающая эталонная реализация. Основной язык - <strong>Python</strong>; те же системы реализованы на <strong>Rust, Go, C#, Kotlin и JavaScript</strong>, библиотеки опубликованы на PyPI и crates.io под BSD-3-Clause.'
        },

        'process.title': { en: 'How I Work', ru: 'Как я работаю' },
        'process.intro': {
            en: 'Engineering turns an idea into a product; research produces the paradigms that engineering can build on.',
            ru: 'Инженерия превращает идею в продукт; исследование создаёт парадигмы, на которых эта инженерия строится.'
        },
        'process.eng.title': { en: 'From idea to release', ru: 'От идеи до релиза' },
        'process.eng.1': {
            en: '<strong>Idea.</strong> What the project is, why it is needed and which problem it changes: purpose, scope and expected outcome.',
            ru: '<strong>Идея.</strong> Что это за проект, зачем он нужен и какую проблему меняет: назначение, границы и ожидаемый результат.'
        },
        'process.eng.2': {
            en: '<strong>Architecture.</strong> Universal design for any project: components, interfaces, data model, cross-language contracts and platform boundaries.',
            ru: '<strong>Архитектура.</strong> Универсальный проект для любой задачи: компоненты, интерфейсы, модель данных, кросс-языковые контракты и границы платформ.'
        },
        'process.eng.3': {
            en: '<strong>Core.</strong> One implementation of the shared logic, independent of language and platform, so it can be ported and reused.',
            ru: '<strong>Ядро.</strong> Единая реализация общей логики, независимая от языка и платформы, чтобы её можно было переносить и переиспользовать.'
        },
        'process.eng.4': {
            en: '<strong>Packages.</strong> Reusable libraries for PyPI, crates.io and other registries, built from one specification and identical test vectors.',
            ru: '<strong>Пакеты.</strong> Переиспользуемые библиотеки для PyPI, crates.io и других реестров на основе единой спецификации и общих тестовых векторов.'
        },
        'process.eng.5': {
            en: '<strong>Clients.</strong> Applications on top of the core, or standalone implementations of the same idea for desktop, web, Android, CLI and TUI.',
            ru: '<strong>Клиенты.</strong> Приложения на основе ядра или самостоятельные реализации той же идеи для десктопа, веба, Android, CLI и TUI.'
        },
        'process.eng.6': {
            en: '<strong>Release.</strong> Ready-to-use products: installable applications, published packages, documentation, versioning, CI and signed artefacts.',
            ru: '<strong>Релиз.</strong> Готовые к применению продукты: устанавливаемые приложения, опубликованные пакеты, документация, версионирование, CI и подписанные артефакты.'
        },
        'process.res.title': { en: 'How research is carried out', ru: 'Как ведётся исследование' },
        'process.res.1': {
            en: '<strong>Paradigm.</strong> A new approach that replaces the established one: what the current model cannot do and how the new paradigm changes the result.',
            ru: '<strong>Парадигма.</strong> Новый подход, заменяющий принятый: чего не может текущая модель и как новая парадигма меняет результат.'
        },
        'process.res.2': {
            en: '<strong>Research and experiments.</strong> The paradigm is formalised and tested on real implementations: models, proofs, measurements and comparison with existing approaches.',
            ru: '<strong>Исследование и эксперименты.</strong> Парадигма формализуется и проверяется на реальных реализациях: модели, доказательства, измерения и сравнение с существующими подходами.'
        },
        'process.res.3': {
            en: '<strong>Preprint and DOI.</strong> The result is published as an open-access preprint on Zenodo with a registered DOI before the work is finished.',
            ru: '<strong>Препринт и DOI.</strong> Результат публикуется как препринт в открытом доступе на Zenodo с зарегистрированным DOI до завершения работы.'
        },
        'process.res.4': {
            en: '<strong>Implementations.</strong> Working projects built on the new paradigm, published in the catalogue and showing better results than the approaches they replace.',
            ru: '<strong>Реализации.</strong> Работающие проекты на новой парадигме, опубликованные в каталоге и показывающие лучшие результаты, чем подходы, которые они заменяют.'
        },

        'stats.title': { en: 'By the Numbers', ru: 'В цифрах' },
        'stats.projects': { en: 'Repositories', ru: 'Репозитории' },
        'stats.ecosystems': { en: 'Ecosystems', ru: 'Экосистемы' },
        'stats.applications': { en: 'Applications', ru: 'Приложения' },
        'stats.interactive': { en: 'Interactive', ru: 'Интерактив' },
        'stats.libraries': { en: 'Libraries', ru: 'Библиотеки' },
        'stats.years': { en: 'Years in software', ru: 'Лет в разработке' },

        'research.title': { en: "Research &amp; Author's Paradigms", ru: 'Исследования и авторские парадигмы' },
        'research.count': { en: '4 with DOI', ru: '4 с DOI' },
        'research.p1.title': { en: 'Local Data Regeneration Paradigm', ru: 'Парадигма локальной регенерации данных' },
        'research.p1.desc': { en: 'Data transmission to synchronous state discovery.', ru: 'От передачи данных к синхронному обнаружению состояния.' },
        'research.p2.title': { en: 'Pointer-Based Security Paradigm', ru: 'Парадигма безопасности на указателях' },
        'research.p2.desc': { en: 'Architectural shift from data protection to data non-existence.', ru: 'Архитектурный переход от защиты данных к отсутствию данных.' },
        'research.p3.title': { en: 'Position-Candidate-Hypothesis (PCH) Paradigm', ru: 'Парадигма позиций, кандидатов и гипотез (PCH)' },
        'research.p3.desc': { en: 'Structural-statistical approach to NP-complete problems.', ru: 'Структурно-статистический подход к NP-полным задачам.' },
        'research.p4.title': { en: 'Deterministic Game Engine - Tech Report', ru: 'Детерминированный игровой движок - технический отчёт' },
        'research.p4.desc': { en: 'Practical validation of theoretical paradigms - 2.8M elements/sec, O(1) state access.', ru: 'Практическая проверка теоретических парадигм: 2.8 млн элементов в секунду, доступ к состоянию за O(1).' },

        'eco.title': { en: 'Ecosystems', ru: 'Экосистемы' },
        'eco.count': { en: '8 total', ru: 'всего 8' },
        'eco.1.title': { en: 'Smart Passwords Ecosystem', ru: 'Экосистема Smart Passwords' },
        'eco.1.desc': {
            en: 'Deterministic smart password generators, managers and libraries - no storage, no cloud. Full vertical stack: theory → core → CLI, TUI, GUI, web, Android, C#.',
            ru: 'Детерминированные умные генераторы и менеджеры паролей, а также библиотеки: без хранения и облака. Полный вертикальный стек: теория → ядро → CLI, TUI, GUI, веб, Android, C#.'
        },
        'eco.2.title': { en: 'NP Problem Ecosystem', ru: 'Экосистема NP-задач' },
        'eco.2.desc': { en: 'TSP solvers, benchmarks and exact Branch &amp; Bound implementations across Python, Rust and Go.', ru: 'Решатели TSP, бенчмарки и точные реализации методом ветвей и границ на Python, Rust и Go.' },
        'eco.3.title': { en: '2FA Management Ecosystem', ru: 'Экосистема управления 2FA' },
        'eco.3.desc': { en: 'Cross-platform TOTP managers - desktop, Android, CLI and Bash.', ru: 'Кросс-платформенные TOTP-менеджеры: десктоп, Android, CLI и Bash.' },
        'eco.4.title': { en: 'Repository Management Ecosystem', ru: 'Экосистема управления репозиториями' },
        'eco.4.desc': { en: 'Smart repository managers, Forgejo sync cores, GitHub backup automation.', ru: 'Умные менеджеры репозиториев, ядра синхронизации Forgejo, автоматизация резервного копирования GitHub.' },
        'eco.5.title': { en: 'Project Management Ecosystem', ru: 'Экосистема управления проектами' },
        'eco.5.desc': { en: 'An ecosystem of solutions for project and task management.', ru: 'Набор решений для управления проектами и задачами.' },
        'eco.6.title': { en: 'Deterministic Ecosystem', ru: 'Экосистема детерминированных решений' },
        'eco.6.desc': { en: 'Deterministic infinite generators - text, image and library generators.', ru: 'Детерминированные бесконечные генераторы: текста, изображений и библиотек.' },
        'eco.7.title': { en: 'Neural Networks Ecosystem', ru: 'Экосистема нейросетей' },
        'eco.7.desc': { en: 'From-scratch neural networks in pure JavaScript with live training, plus Python and Rust ports.', ru: 'Нейросети с нуля на чистом JavaScript с обучением в реальном времени, а также порты на Python и Rust.' },
        'eco.8.title': { en: 'Research Ecosystem', ru: 'Экосистема исследований' },
        'eco.8.desc': { en: '4 paradigms with DOI and working reference implementations.', ru: '4 парадигмы с DOI и рабочими референсными реализациями.' },



        'apps.title': { en: 'Applications', ru: 'Приложения' },
        'apps.count': { en: '58 products', ru: '58 продуктов' },
        'apps.intro': {
            en: 'The catalogue contains 58 released applications built on the published cores of the laboratory: command-line and terminal tools, desktop applications for Linux and Windows, web platforms, Android clients and automation bots. Each product is delivered with documentation, tests and a versioned release.',
            ru: 'В каталоге 58 выпущенных приложений на опубликованных ядрах лаборатории: консольные и терминальные инструменты, десктопные приложения для Linux и Windows, веб-платформы, клиенты для Android и боты автоматизации. Каждый продукт поставляется с документацией, тестами и версионированным релизом.'
        },
        'apps.p1': {
            en: '<strong>Terminal and CLI</strong> - command-line utilities and full-screen terminal applications for Linux, including password and 2FA managers, file and repository tooling.',
            ru: '<strong>Терминал и CLI</strong> - консольные утилиты и полноэкранные терминальные приложения для Linux: менеджеры паролей и 2FA, работа с файлами и репозиториями.'
        },
        'apps.p2': {
            en: '<strong>Desktop</strong> - native applications for Linux and Windows built with PyQt, WPF and WinForms.',
            ru: '<strong>Десктоп</strong> - нативные приложения для Linux и Windows на PyQt, WPF и WinForms.'
        },
        'apps.p3': {
            en: '<strong>Web</strong> - Django and Flask platforms with server-rendered interfaces and API backends.',
            ru: '<strong>Веб</strong> - платформы на Django и Flask с серверным рендерингом интерфейсов и API-бэкендами.'
        },
        'apps.p4': {
            en: '<strong>Mobile</strong> - Android clients in Kotlin built on the same security cores.',
            ru: '<strong>Мобильные</strong> - клиенты для Android на Kotlin, построенные на тех же ядрах безопасности.'
        },
        'apps.p5': {
            en: '<strong>Automation</strong> - Telegram bots, scheduled workers and repository synchronisation services.',
            ru: '<strong>Автоматизация</strong> - Telegram-боты, фоновые воркеры по расписанию и сервисы синхронизации репозиториев.'
        },
        'apps.link': { en: 'Applications catalogue', ru: 'Каталог приложений' },

        'libs.title': { en: 'Libraries &amp; Languages', ru: 'Библиотеки и языки' },
        'libs.count': { en: '35 libraries', ru: '35 библиотек' },
        'libs.intro': {
            en: 'Thirty-five libraries are published, twenty-seven of them on PyPI with Rust equivalents on crates.io. Each library exposes one stable specification, ships with documentation and tests, and is mirrored in the other languages of the stack so that a client written in any of them behaves identically.',
            ru: 'Опубликовано 35 библиотек, из них 27 на PyPI и их аналоги на Rust на crates.io. Каждая библиотека следует одной стабильной спецификации, поставляется с документацией и тестами и повторена на остальных языках стека, чтобы клиент на любом из них вёл себя одинаково.'
        },
        'libs.1.title': { en: 'Python', ru: 'Python' },
        'libs.1.desc': {
            en: 'Twenty-eight libraries on PyPI: security and password primitives, two-factor authentication, TSP solvers and benchmarks, deterministic generators, CLI frameworks, path and executor utilities, storage adapters and repository cores.',
            ru: 'Двадцать восемь библиотек на PyPI: примитивы безопасности и паролей, двухфакторная аутентификация, решатели TSP и бенчмарки, детерминированные генераторы, CLI-фреймворки, утилиты путей и исполнителей, адаптеры хранилищ и ядра работы с репозиториями.'
        },
        'libs.2.title': { en: 'Rust', ru: 'Rust' },
        'libs.2.desc': {
            en: 'Crates on crates.io: cryptographic password generation, TSP heuristics and improvers, command execution and file tooling, all with static musl builds and no runtime dependency beyond the standard library.',
            ru: 'Крейты на crates.io: криптографическая генерация паролей, эвристики и улучшители TSP, запуск команд и файловые утилиты - со статическими musl-сборками и без зависимостей во время работы, кроме стандартной библиотеки.'
        },
        'libs.3.title': { en: 'Go, C#, Kotlin, JavaScript', ru: 'Go, C#, Kotlin, JavaScript' },
        'libs.3.desc': {
            en: 'Reference ports of the security and determinism cores, validated against the same test vectors as the Python and Rust implementations.',
            ru: 'Эталонные порты ядер безопасности и детерминизма, проверенные на тех же тест-векторах, что и реализации на Python и Rust.'
        },
        'libs.4.title': { en: 'LaTeX and Bash', ru: 'LaTeX и Bash' },
        'libs.4.desc': {
            en: 'Typeset research publications and shell tooling distributed with the ecosystem releases.',
            ru: 'Вёрстка исследовательских публикаций и shell-инструменты, поставляемые вместе с релизами экосистем.'
        },
        'libs.link': { en: 'Libraries catalogue', ru: 'Каталог библиотек' },


        'index.title': { en: 'Project Index', ru: 'Индекс проектов' },
        'index.count': { en: '95 projects', ru: '95 проектов' },
        'index.intro': {
            en: 'All 95 public repositories with the primary language of each. Every name links to its project page.',
            ru: 'Все 95 публичных репозиториев с указанием основного языка. Каждое название ведёт на страницу проекта.'
        },

        'oss.title': { en: 'Open Source &amp; Libraries', ru: 'Open source и библиотеки' },
        'oss.count': { en: '35 total', ru: 'всего 35' },
        'oss.lead': {
            en: 'Author of <strong>35 BSD-3-Clause packages</strong>, 27 of them published on <a href="https://pypi.org/user/smartlegionlab">PyPI</a>, with Rust equivalents on <a href="https://crates.io/users/smartlegionlab">crates.io</a>. Each package ships with documentation, tests and a published version history.',
            ru: 'Автор <strong>35 пакетов под BSD-3-Clause</strong>, из них 27 опубликованы на <a href="https://pypi.org/user/smartlegionlab">PyPI</a>, а их аналоги на Rust - на <a href="https://crates.io/users/smartlegionlab">crates.io</a>. Каждый пакет выходит с документацией, тестами и историей версий.'
        },

        'stack.title': { en: 'Technical Stack', ru: 'Технологический стек' },
        'stack.languages': { en: '<strong>Languages:</strong> Python (primary) · Rust · C# · Go · JavaScript · Kotlin · Bash · LaTeX · HTML/CSS', ru: '<strong>Языки:</strong> Python (основной) · Rust · C# · Go · JavaScript · Kotlin · Bash · LaTeX · HTML/CSS' },
        'stack.nn': { en: '<strong>Neural Networks:</strong> from-scratch neural networks · MLP architectures · backpropagation · SGD / Adam · live in-browser training', ru: '<strong>Нейросети:</strong> сети с нуля · архитектуры MLP · обратное распространение · SGD / Adam · обучение в браузере' },
        'stack.backend': { en: '<strong>Backend &amp; API:</strong> Django · DRF · FastAPI · Flask · ASP.NET Core · Celery · REST · Async I/O · WebSockets/SSE', ru: '<strong>Бэкенд и API:</strong> Django · DRF · FastAPI · Flask · ASP.NET Core · Celery · REST · асинхронный ввод-вывод · WebSockets/SSE' },
        'stack.frontend': { en: '<strong>Frontend:</strong> HTML5 · CSS3 · UIkit · JavaScript · HTMX · Alpine.js', ru: '<strong>Фронтенд:</strong> HTML5 · CSS3 · UIkit · JavaScript · HTMX · Alpine.js' },
        'stack.desktop': { en: '<strong>Desktop / Mobile:</strong> PyQt5/6 · Flet · WinForms · WPF · Tkinter · Pygame · Android SDK (Kotlin) · Jetpack Compose', ru: '<strong>Десктоп и мобильные:</strong> PyQt5/6 · Flet · WinForms · WPF · Tkinter · Pygame · Android SDK (Kotlin) · Jetpack Compose' },
        'stack.db': { en: '<strong>Databases &amp; Caching:</strong> PostgreSQL · Redis · MariaDB · SQLite · Django ORM · SQLAlchemy', ru: '<strong>Базы данных и кеширование:</strong> PostgreSQL · Redis · MariaDB · SQLite · Django ORM · SQLAlchemy' },
        'stack.data': { en: '<strong>Data &amp; Imaging:</strong> NumPy · Pillow · Matplotlib · Pandas', ru: '<strong>Данные и изображения:</strong> NumPy · Pillow · Matplotlib · Pandas' },
        'stack.devops': { en: '<strong>DevOps &amp; Infra:</strong> Docker · Kubernetes · Linux (Arch) · Nginx · Gunicorn/Uvicorn · GitHub Actions · Terraform · Ansible · systemd', ru: '<strong>DevOps и инфраструктура:</strong> Docker · Kubernetes · Linux (Arch) · Nginx · Gunicorn/Uvicorn · GitHub Actions · Terraform · Ansible · systemd' },
        'stack.security': { en: '<strong>Security &amp; Crypto:</strong> Zero-Knowledge · Zero-Storage Cryptography · TOTP/HOTP · 2FA · AES-256-GCM · SHA-256 · CSPRNG · GPG · SSH', ru: '<strong>Безопасность и криптография:</strong> zero-knowledge · криптография без хранения · TOTP/HOTP · 2FA · AES-256-GCM · SHA-256 · CSPRNG · GPG · SSH' },
        'stack.algorithms': { en: '<strong>Algorithms:</strong> Heuristic Optimization · TSP · 2-opt/3-opt · Christofides · Branch &amp; Bound · Dynamic Gravity · Angular-Radial · PCH Improver', ru: '<strong>Алгоритмы:</strong> эвристическая оптимизация · TSP · 2-opt/3-opt · Кристофидес · ветви и границы · Dynamic Gravity · Angular-Radial · PCH Improver' },
        'stack.cli': { en: '<strong>CLI Frameworks:</strong> Click · argparse · smartcliapp · climan · commandex · commandpack · commandman', ru: '<strong>CLI-фреймворки:</strong> Click · argparse · smartcliapp · climan · commandex · commandpack · commandman' },
        'stack.bots': { en: '<strong>Bots &amp; Async:</strong> aiogram · python-telegram-bot · asyncio · Celery workers · Telegram/VK automation', ru: '<strong>Боты и асинхронность:</strong> aiogram · python-telegram-bot · asyncio · Celery workers · автоматизация Telegram/VK' },
        'stack.packaging': { en: '<strong>Packaging:</strong> PyPI · Cargo/Crates.io · NuGet · npm · Maven/Gradle · pyproject.toml', ru: '<strong>Пакетирование:</strong> PyPI · Cargo/Crates.io · NuGet · npm · Maven/Gradle · pyproject.toml' },
        'stack.qa': { en: '<strong>QA &amp; Tooling:</strong> pytest · mypy · flake8 · black · ruff · pre-commit · Coverage', ru: '<strong>QA и инструменты:</strong> pytest · mypy · flake8 · black · ruff · pre-commit · Coverage' },
        'stack.academic': { en: '<strong>Academic:</strong> Zenodo · ORCID · DOI Registration · LaTeX/BibTeX · TikZ', ru: '<strong>Академические:</strong> Zenodo · ORCID · регистрация DOI · LaTeX/BibTeX · TikZ' },
        'stack.infosys': { en: '<strong>Information Systems:</strong> CRM · internal platforms · business-process automation', ru: '<strong>Информационные системы:</strong> CRM · внутренние платформы · автоматизация бизнес-процессов' },
        'stack.env': { en: 'Native Development Environment: Arch Linux', ru: 'Основная среда разработки: Arch Linux' },

        'comp.title': { en: 'Core Competencies', ru: 'Ключевые компетенции' },
        'comp.1': { en: 'Systems Architecture', ru: 'Системная архитектура' },
        'comp.2': { en: 'Paradigm Creation (R&amp;D)', ru: 'Создание парадигм (R&amp;D)' },
        'comp.3': { en: 'Neural Networks / ML From Scratch', ru: 'Нейросети и ML с нуля' },
        'comp.4': { en: 'Cryptography', ru: 'Криптография' },
        'comp.5': { en: 'Zero-Storage Architecture', ru: 'Архитектура без хранения' },
        'comp.6': { en: 'NP-Hard Optimization', ru: 'Оптимизация NP-сложных задач' },
        'comp.7': { en: 'Multi-Language Development', ru: 'Разработка на нескольких языках' },
        'comp.8': { en: 'Full-Stack', ru: 'Full-stack' },
        'comp.9': { en: 'Cross-Platform Porting', ru: 'Кросс-платформенное портирование' },
        'comp.10': { en: 'Deterministic Systems', ru: 'Детерминированные системы' },
        'comp.11': { en: 'Information Security', ru: 'Информационная безопасность' },
        'comp.12': { en: 'Ecosystem Engineering', ru: 'Проектирование экосистем' },
        'comp.13': { en: 'Academic Publishing', ru: 'Академические публикации' },
        'comp.14': { en: 'R&amp;D Leadership', ru: 'Руководство R&amp;D' },
        'comp.15': { en: 'High-Load &amp; Performance', ru: 'Высокие нагрузки и производительность' },
        'comp.16': { en: 'DevOps &amp; Infrastructure', ru: 'DevOps и инфраструктура' },
        'comp.17': { en: 'Repository Management (Git/Forgejo)', ru: 'Управление репозиториями (Git/Forgejo)' },
        'comp.18': { en: 'Information Systems / CRM', ru: 'Информационные системы и CRM' },

        'pub.title': { en: 'Publications (Zenodo)', ru: 'Публикации (Zenodo)' },
        'pub.1': { en: 'Suvorov, A. <em>Local Data Regeneration Paradigm.</em> Zenodo.', ru: 'Суворов, А. <em>Парадигма локальной регенерации данных.</em> Zenodo.' },
        'pub.2': { en: 'Suvorov, A. <em>Pointer-Based Security Paradigm.</em> Zenodo.', ru: 'Суворов, А. <em>Парадигма безопасности на указателях.</em> Zenodo.' },
        'pub.3': { en: 'Suvorov, A. <em>Position-Candidate-Hypothesis (PCH) Paradigm.</em> Zenodo.', ru: 'Суворов, А. <em>Парадигма позиций, кандидатов и гипотез (PCH).</em> Zenodo.' },
        'pub.4': { en: 'Suvorov, A. <em>Deterministic Game Engine - Tech Report.</em> Zenodo.', ru: 'Суворов, А. <em>Детерминированный игровой движок - технический отчёт.</em> Zenodo.' },

        'avail.title': { en: 'Availability', ru: 'Форматы сотрудничества' },
        'avail.body': {
            en: 'Open for: architecture consulting · research collaborations · full-cycle software development · neural networks &amp; ML prototyping · DevOps &amp; infrastructure · multi-language cores and ecosystems.<br><strong>Location:</strong> Remote / Worldwide.',
            ru: 'Открыт для: консультаций по архитектуре · исследовательских коллабораций · разработки полного цикла · прототипирования нейросетей и ML · DevOps и инфраструктуры · мультиязычных ядер и экосистем.<br><strong>Локация:</strong> удалённо, по всему миру.'
        }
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
        var title = pick(DICT['doc.title'], lang).replace(/&amp;/g, '&');
        document.title = title;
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
        if (buttons.length) {
            buttons.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    var lang = btn.getAttribute('data-lang') || DEFAULT_LANG;
                        apply(lang);
                });
            });
        }

        var printBtn = document.getElementById('printBtn');
        if (printBtn) {
            printBtn.addEventListener('click', function () {
                window.print();
            });
        }

        apply(readLang());
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
