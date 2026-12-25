(function () {
    'use strict';

    var DEFAULT_LANG = 'en';

    var DICT = {
        'doc.title': {
            en: 'Alexander Suvorov Sr. - Chief Systems Architect &amp; Full-Stack Developer · Computer Science Researcher · Paradigm Creator · Resume / CV',
            ru: 'Александр Суворов ст. - Chief Systems Architect &amp; Full-Stack Developer · Computer Science Researcher · Paradigm Creator · Резюме / CV'
        },
        'doc.description': {
            en: 'Resume of Alexander Suvorov Sr. - Chief Systems Architect, Full-Stack Developer, Computer Science Researcher and founder of Smart Legion Lab. 96 public repositories, 8 ecosystems, 59 applications, 35 libraries, 3 paradigms with DOI, 15+ years in software.',
            ru: 'Резюме Александра Суворова ст.: Chief Systems Architect, Full-Stack Developer, исследователь в области computer science и основатель Smart Legion Lab. 96 публичных репозиториев, 8 экосистем, 59 приложений, 35 библиотек, 3 парадигмы с DOI, 15+ лет в разработке.'
        },
        'doc.ogTitle': {
            en: 'Alexander Suvorov Sr. - Chief Systems Architect &amp; Full-Stack Developer · Paradigm Creator',
            ru: 'Александр Суворов ст. - Chief Systems Architect &amp; Full-Stack Developer · Paradigm Creator'
        },
        'doc.ogDescription': {
            en: 'Chief Systems Architect, Full-Stack Developer, Computer Science Researcher, Paradigm Creator. Founder of Smart Legion Lab. 96 repositories, 8 ecosystems, 59 applications, 3 paradigms with DOI.',
            ru: 'Chief Systems Architect, Full-Stack Developer, исследователь в области computer science, создатель парадигм. Основатель Smart Legion Lab. 96 репозиториев, 8 экосистем, 59 приложений, 3 парадигмы с DOI.'
        },
        'doc.twitterDescription': {
            en: 'Founder of Smart Legion Lab. Chief Systems Architect, Full-Stack Developer and Computer Science Researcher. 96 repositories, 8 ecosystems, 59 applications, 3 paradigms with DOI.',
            ru: 'Основатель Smart Legion Lab. Chief Systems Architect, Full-Stack Developer и исследователь в области computer science. 96 репозиториев, 8 экосистем, 59 приложений, 3 парадигмы с DOI.'
        },

        'fab.back': { en: 'Back', ru: 'Назад' },
        'fab.print': { en: 'Save as PDF', ru: 'Сохранить в PDF' },

        'hero.role': {
            en: 'Chief Systems Architect &amp; Full-Stack Developer · Computer Science Researcher · Paradigm Creator · Founder, Smart Legion Lab',
            ru: 'Chief Systems Architect &amp; Full-Stack Developer · Computer Science Researcher · Paradigm Creator · Founder, Smart Legion Lab'
        },

        'about.title': { en: 'Who I Am', ru: 'Кто я' },
        'about.p1': {
            en: 'Founder of <strong>Smart Legion Lab</strong>. Independent software engineer and researcher in computer security and information theory. 15+ years in software. Author of three paradigms with DOI on Zenodo. ORCID and the Smart Legion Lab community on Zenodo.',
            ru: 'Основатель <strong>Smart Legion Lab</strong>. Независимый разработчик и исследователь в области компьютерной безопасности и теории информации. 15+ лет в разработке. Автор трёх парадигм с DOI на Zenodo. ORCID и сообщество Smart Legion Lab на Zenodo.'
        },
        'about.p2': {
            en: '<strong>Portfolio:</strong> 96 public repositories, 8 ecosystems, 59 applications, 35 libraries. <strong>Python</strong> is my primary language; the same systems are implemented in <strong>Rust, Go, C#, Kotlin and JavaScript</strong>, with libraries published on PyPI and crates.io under BSD-3-Clause.',
            ru: '<strong>Портфель:</strong> 96 публичных репозиториев, 8 экосистем, 59 приложений, 35 библиотек. Основной язык - <strong>Python</strong>; те же системы реализованы на <strong>Rust, Go, C#, Kotlin и JavaScript</strong>, библиотеки опубликованы на PyPI и crates.io под BSD-3-Clause.'
        },
        'about.p3': {
            en: '<strong>Full cycle:</strong> requirements, architecture, implementation, testing, documentation, packaging, CI/CD, releases and maintenance.',
            ru: '<strong>Полный цикл:</strong> постановка задачи, архитектура, реализация, тестирование, документация, упаковка, CI/CD, релизы и поддержка.'
        },

        'outcomes.title': { en: 'Key Outcomes', ru: 'Ключевые результаты' },
        'about.o1': {
            en: '<strong>Ecosystem architecture:</strong> designed and shipped 8 ecosystems: 96 repositories, 59 applications and 35 libraries.',
            ru: '<strong>Архитектура экосистем:</strong> спроектировал и выпустил 8 экосистем: 96 репозиториев, 59 приложений и 35 библиотек.'
        },
        'about.o2': {
            en: '<strong>Cross-language delivery:</strong> built cores and libraries in Python, Rust, Go, C#, Kotlin and JavaScript; published on PyPI and crates.io under BSD-3-Clause.',
            ru: '<strong>Кросс-языковая разработка:</strong> реализовал ядра и библиотеки на Python, Rust, Go, C#, Kotlin и JavaScript; публикации на PyPI и crates.io под BSD-3-Clause.'
        },
        'about.o3': {
            en: '<strong>Security:</strong> delivered zero-storage password managers, TOTP/HOTP 2FA, SSH and repository governance tools for desktop, web, Android and CLI.',
            ru: '<strong>Безопасность:</strong> выпустил zero-storage менеджеры паролей, TOTP/HOTP 2FA, SSH и инструменты управления репозиториями для desktop, web, Android и CLI.'
        },
        'about.o4': {
            en: '<strong>Research:</strong> published 3 paradigms with DOI on Zenodo and a technical report; more than 1,500 views and downloads in the first year.',
            ru: '<strong>Исследования:</strong> опубликовал 3 парадигмы с DOI на Zenodo и технический отчёт; более 1500 просмотров и скачиваний за первый год.'
        },
        'about.o5': {
            en: '<strong>Algorithms and ML:</strong> implemented TSP, branch and bound, 2-opt/3-opt, Christofides, Dynamic Gravity, PCH, MLP, backpropagation, SGD/Adam from scratch.',
            ru: '<strong>Алгоритмы и ML:</strong> реализовал TSP, branch and bound, 2-opt/3-opt, Christofides, Dynamic Gravity, PCH, MLP, backpropagation, SGD/Adam с нуля.'
        },

        'process.title': { en: 'What I Do', ru: 'Что я делаю' },
        'process.intro': {
            en: 'From architecture and cross-language cores to applications, research and delivery.',
            ru: 'От архитектуры и кросс-языковых ядер до приложений, исследований и поставки.'
        },
        'process.eng.title': { en: 'Development', ru: 'Разработка' },
        'process.eng.1': {
            en: '<strong>Architecture.</strong> Design the architecture of software ecosystems: core, libraries, applications and tooling.',
            ru: '<strong>Архитектура.</strong> Проектирую архитектуру программных экосистем: ядро, библиотеки, приложения, инструменты.'
        },
        'process.eng.2': {
            en: '<strong>Cross-language cores.</strong> Build cores and libraries in Python, Rust, Go, C#, Kotlin and JavaScript.',
            ru: '<strong>Кросс-языковые ядра.</strong> Реализую ядра и библиотеки на Python, Rust, Go, C#, Kotlin и JavaScript.'
        },
        'process.eng.3': {
            en: '<strong>Packages.</strong> Publish libraries to PyPI and crates.io.',
            ru: '<strong>Пакеты.</strong> Публикую библиотеки в PyPI и crates.io.'
        },
        'process.eng.4': {
            en: '<strong>Backend and web.</strong> Build backend services and web applications.',
            ru: '<strong>Backend и web.</strong> Разрабатываю backend-сервисы и веб-приложения.'
        },
        'process.eng.5': {
            en: '<strong>Desktop.</strong> Build desktop applications for Linux and Windows.',
            ru: '<strong>Desktop.</strong> Разрабатываю десктопные приложения для Linux и Windows.'
        },
        'process.eng.6': {
            en: '<strong>Mobile.</strong> Build Android clients.',
            ru: '<strong>Mobile.</strong> Разрабатываю Android-клиенты.'
        },
        'process.res.title': { en: 'Research and delivery', ru: 'Исследования и поставка' },
        'process.res.1': {
            en: '<strong>CLI and automation.</strong> Build CLI, TUI, bots and automation.',
            ru: '<strong>CLI и автоматизация.</strong> Разрабатываю CLI, TUI, ботов и автоматизацию.'
        },
        'process.res.2': {
            en: '<strong>Research.</strong> Conduct research in computer security and information theory, publish paradigms with DOI.',
            ru: '<strong>Исследования.</strong> Провожу исследования по компьютерной безопасности и теории информации, публикую парадигмы с DOI.'
        },
        'process.res.3': {
            en: '<strong>Implementation.</strong> Turn research models into working products.',
            ru: '<strong>Реализация.</strong> Реализую исследованные модели в рабочих продуктах.'
        },
        'process.res.4': {
            en: '<strong>Ecosystems.</strong> Build ecosystems where the core, libraries and applications evolve as one product.',
            ru: '<strong>Экосистемы.</strong> Формирую экосистемы, в которых ядро, библиотеки и приложения развиваются как один продукт.'
        },
        'process.res.5': {
            en: '<strong>Full cycle.</strong> Own requirements, architecture, implementation, testing, documentation, packaging, CI/CD, releases and maintenance.',
            ru: '<strong>Полный цикл.</strong> Отвечаю за постановку задачи, архитектуру, реализацию, тестирование, документацию, упаковку, CI/CD, релизы и поддержку.'
        },

        'stats.title': { en: 'By the Numbers', ru: 'В цифрах' },
        'stats.projects': { en: 'Repositories', ru: 'Репозитории' },
        'stats.ecosystems': { en: 'Ecosystems', ru: 'Экосистемы' },
        'stats.applications': { en: 'Applications', ru: 'Приложения' },
        'stats.interactive': { en: 'Interactive', ru: 'Интерактив' },
        'stats.libraries': { en: 'Libraries', ru: 'Библиотеки' },
        'stats.years': { en: 'Years in software', ru: 'Лет в разработке' },

        'research.title': { en: "Research &amp; Author's Paradigms", ru: 'Исследования и авторские парадигмы' },
        'research.count': { en: '3 with DOI', ru: '3 с DOI' },
        'research.p1.title': { en: 'Local Data Regeneration Paradigm', ru: 'Парадигма локальной регенерации данных' },
        'research.p1.desc': { en: 'Data transmission to synchronous state discovery.', ru: 'От передачи данных к синхронному обнаружению состояния.' },
        'research.p2.title': { en: 'Pointer-Based Security Paradigm', ru: 'Парадигма безопасности на указателях' },
        'research.p2.desc': { en: 'Architectural shift from data protection to data non-existence.', ru: 'Архитектурный переход от защиты данных к отсутствию данных.' },
        'research.p3.title': { en: 'Position-Candidate-Hypothesis (PCH) Paradigm', ru: 'Парадигма позиций, кандидатов и гипотез (PCH)' },
        'research.p3.desc': { en: 'Structural-statistical approach to NP-complete problems.', ru: 'Структурно-статистический подход к NP-полным задачам.' },
        'research.p4.title': { en: 'Deterministic Game Engine - Technical Report', ru: 'Детерминированный игровой движок - технический отчёт' },
        'research.p4.desc': { en: 'Technical report: practical validation of the paradigms, 2.8M elements/sec, O(1) state access.', ru: 'Технический отчёт: практическая проверка парадигм, 2.8 млн элементов в секунду, доступ к состоянию за O(1).' },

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
        'eco.8.desc': { en: '3 paradigms with DOI, a technical report and working reference implementations.', ru: '3 парадигмы с DOI, технический отчёт и рабочие референсные реализации.' },

        'apps.title': { en: 'Applications', ru: 'Приложения' },
        'apps.count': { en: '59 products', ru: '59 продуктов' },
        'apps.intro': {
            en: 'The catalogue contains 59 released applications built on the published cores of the laboratory: command-line and terminal tools, desktop applications for Linux and Windows, web platforms, Android clients and automation bots. Each product is delivered with documentation, tests and a versioned release.',
            ru: 'В каталоге 59 выпущенных приложений на опубликованных ядрах лаборатории: консольные и терминальные инструменты, десктопные приложения для Linux и Windows, веб-платформы, клиенты для Android и боты автоматизации. Каждый продукт поставляется с документацией, тестами и версионированным релизом.'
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
            en: 'Thirty-five libraries are published, twenty-seven of them on PyPI with Rust equivalents on crates.io. Domains: security and password primitives, two-factor authentication, TSP solvers and benchmarks, deterministic generators, CLI frameworks, path and executor utilities, storage adapters and repository cores.',
            ru: 'Опубликовано 35 библиотек, из них 27 на PyPI и их аналоги на Rust на crates.io. Домены: примитивы безопасности и паролей, двухфакторная аутентификация, решатели TSP и бенчмарки, детерминированные генераторы, CLI-фреймворки, утилиты путей и исполнителей, адаптеры хранилищ и ядра работы с репозиториями.'
        },
        'libs.1.title': { en: 'Python', ru: 'Python' },
        'libs.1.desc': {
            en: 'Twenty-seven libraries on PyPI: security and password primitives, two-factor authentication, TSP solvers and benchmarks, deterministic generators, CLI frameworks, path and executor utilities, storage adapters and repository cores.',
            ru: 'Двадцать семь библиотек на PyPI: примитивы безопасности и паролей, двухфакторная аутентификация, решатели TSP и бенчмарки, детерминированные генераторы, CLI-фреймворки, утилиты путей и исполнителей, адаптеры хранилищ и ядра работы с репозиториями.'
        },
        'libs.2.title': { en: 'Rust', ru: 'Rust' },
        'libs.2.desc': {
            en: 'Crates on crates.io: cryptographic password generation, TSP heuristics and improvers, command execution and file tooling, all with static musl builds and no runtime dependency beyond the standard library.',
            ru: 'Крейты на crates.io: криптографическая генерация паролей, эвристики и улучшители TSP, запуск команд и файловые утилиты - со статическими musl-сборками и без зависимостей во время работы, кроме стандартной библиотеки.'
        },
        'libs.3.title': { en: 'Go, C#, Kotlin, JavaScript', ru: 'Go, C#, Kotlin, JavaScript' },
        'libs.3.desc': {
            en: 'Reference ports of the security and determinism cores in Go, C#, Kotlin and JavaScript.',
            ru: 'Эталонные порты ядер безопасности и детерминизма на Go, C#, Kotlin и JavaScript.'
        },
        'libs.4.title': { en: 'LaTeX and Bash', ru: 'LaTeX и Bash' },
        'libs.4.desc': {
            en: 'Typeset research publications and shell tooling distributed with the ecosystem releases.',
            ru: 'Вёрстка исследовательских публикаций и shell-инструменты, поставляемые вместе с релизами экосистем.'
        },
        'libs.link': { en: 'Libraries catalogue', ru: 'Каталог библиотек' },

        'index.title': { en: 'Project Index', ru: 'Индекс проектов' },
        'index.count': { en: '96 projects', ru: '96 проектов' },
        'index.intro': {
            en: 'All 96 public repositories with the primary language of each. Every name links to its project page.',
            ru: 'Все 96 публичных репозиториев с указанием основного языка. Каждое название ведёт на страницу проекта.'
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
        'stack.env': { en: 'Native Development Environment: Arch Linux', ru: 'Основная среда разработки: Arch Linux' },

        'comp.title': { en: 'Core Competencies', ru: 'Ключевые компетенции' },
        'comp.1': { en: 'Systems architecture and ecosystem design', ru: 'Системная архитектура и проектирование экосистем' },
        'comp.2': { en: 'Cross-language development and porting', ru: 'Кросс-языковая разработка и портирование' },
        'comp.3': { en: 'Backend and frontend development', ru: 'Backend- и frontend-разработка' },
        'comp.4': { en: 'Desktop and mobile development', ru: 'Десктопная и мобильная разработка' },
        'comp.5': { en: 'CLI, TUI and automation development', ru: 'Разработка CLI, TUI и автоматизации' },
        'comp.6': { en: 'Data design, DevOps and CI/CD', ru: 'Проектирование данных, DevOps и CI/CD' },
        'comp.7': { en: 'Computer security, cryptography and information theory', ru: 'Компьютерная безопасность, криптография и теория информации' },
        'comp.8': { en: 'Algorithms, optimization and machine learning', ru: 'Алгоритмы, оптимизация и машинное обучение' },
        'comp.9': { en: 'Deterministic generators and generative systems', ru: 'Детерминированные генераторы и генеративные системы' },
        'comp.10': { en: 'Game engine and browser game development', ru: 'Разработка игровых движков и браузерных игр' },
        'comp.11': { en: 'Research and academic publishing', ru: 'Научные исследования и публикации' },
        'comp.12': { en: 'Package distribution (PyPI, crates.io)', ru: 'Распространение пакетов (PyPI, crates.io)' },

        'pub.title': { en: 'Publications (Zenodo)', ru: 'Публикации (Zenodo)' },
        'pub.1': { en: 'Suvorov, A. <em>Local Data Regeneration Paradigm.</em> Zenodo.', ru: 'Суворов, А. <em>Парадигма локальной регенерации данных.</em> Zenodo.' },
        'pub.2': { en: 'Suvorov, A. <em>Pointer-Based Security Paradigm.</em> Zenodo.', ru: 'Суворов, А. <em>Парадигма безопасности на указателях.</em> Zenodo.' },
        'pub.3': { en: 'Suvorov, A. <em>Position-Candidate-Hypothesis (PCH) Paradigm.</em> Zenodo.', ru: 'Суворов, А. <em>Парадигма позиций, кандидатов и гипотез (PCH).</em> Zenodo.' },
        'pub.4': { en: 'Suvorov, A. <em>Deterministic Game Engine - Technical Report.</em> Zenodo.', ru: 'Суворов, А. <em>Детерминированный игровой движок - технический отчёт.</em> Zenodo.' },

        'avail.title': { en: 'What I Am Looking For', ru: 'Что я ищу' },
        'avail.body': {
            en: 'Architecture projects and technical audits · Research collaborations · Full-cycle development · Cross-language cores and libraries · Security tooling · Release engineering and CI.<br><strong>Location:</strong> Remote / Worldwide.',
            ru: 'Архитектурные проекты и технический аудит · Исследовательские коллаборации · Разработка полного цикла · Кросс-языковые ядра и библиотеки · Security-инструменты · Релиз-инжиниринг и CI.<br><strong>Локация:</strong> удалённо, по всему миру.'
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
