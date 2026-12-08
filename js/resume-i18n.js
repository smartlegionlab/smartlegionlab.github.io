(function () {
    'use strict';

    var STORAGE_KEY = 'sll-resume-lang';
    var DEFAULT_LANG = 'en';

    var DICT = {
        'doc.title': {
            en: 'Alexander Suvorov Sr. - Chief Systems Architect &amp; Full-Stack Developer · DevOps · Resume / CV',
            ru: 'Александр Суворов ст. - Главный системный архитектор и full-stack разработчик · DevOps · Резюме / CV'
        },
        'doc.description': {
            en: 'Resume of Alexander Suvorov Sr. - Chief Systems Architect, Full-Stack Developer, DevOps, Computer Science Researcher, Paradigm Creator, Neural Networks Engineer, Founder of Smart Legion Lab. 8+ ecosystems, 94+ projects, 50+ applications, 35+ libraries, 15+ years, 4+ paradigms with registered DOIs.',
            ru: 'Резюме Александра Суворова ст.: главный системный архитектор, full-stack разработчик, DevOps, исследователь, автор парадигм, инженер нейросетей, основатель Smart Legion Lab. 8+ экосистем, 94+ проекта, 50+ приложений, 35+ библиотек, 15+ лет опыта, 4+ парадигмы с зарегистрированными DOI.'
        },
        'doc.ogTitle': {
            en: 'Alexander Suvorov Sr. - Chief Systems Architect &amp; Full-Stack Developer · DevOps',
            ru: 'Александр Суворов ст. - Главный системный архитектор и full-stack разработчик · DevOps'
        },
        'doc.ogDescription': {
            en: 'Systems Architect, Full-Stack Developer, DevOps, Researcher, Paradigm Creator, Neural Networks Engineer, Founder of Smart Legion Lab. 8+ ecosystems, 94+ projects, 50+ applications, 4+ paradigms with DOI.',
            ru: 'Системный архитектор, full-stack разработчик, DevOps, исследователь, автор парадигм, инженер нейросетей, основатель Smart Legion Lab. 8+ экосистем, 94+ проекта, 50+ приложений, 4+ парадигмы с DOI.'
        },
        'doc.twitterDescription': {
            en: 'Founder of Smart Legion Lab. Systems Architect, DevOps, researcher and neural networks from scratch. 8+ ecosystems, 94+ projects, 50+ applications, 4+ paradigms with DOI.',
            ru: 'Основатель Smart Legion Lab. Системный архитектор, DevOps, исследователь и нейросети с нуля. 8+ экосистем, 94+ проекта, 50+ приложений, 4+ парадигмы с DOI.'
        },

        'fab.back': { en: 'Back', ru: 'Назад' },
        'fab.print': { en: 'Save as PDF', ru: 'Сохранить в PDF' },

        'hero.role': {
            en: 'Chief Systems Architect · Full-Stack Developer · DevOps · Computer Science Researcher · Paradigm Creator · Neural Networks Engineer · Founder, Smart Legion Lab',
            ru: 'Главный системный архитектор · Full-stack разработчик · DevOps · Исследователь в области информатики · Автор парадигм · Инженер нейросетей · Основатель Smart Legion Lab'
        },

        'about.title': { en: 'About Me', ru: 'Обо мне' },
        'about.p1': {
            en: 'Systems architect, independent researcher and <strong>neural-network engineer</strong>. I design and build multi-layer, cross-platform software ecosystems - from foundational paradigms with registered DOIs to fully working systems - and I develop <strong>machine learning</strong> from scratch: neural networks with live training and interactive implementations. As a <strong>DevOps</strong> engineer I run containerized deployment, CI/CD and server administration. Founder of <strong>Smart Legion Lab</strong>, where I own the full cycle: research, systems architecture, ecosystem design, development and publication.',
            ru: 'Системный архитектор, независимый исследователь и <strong>инженер нейросетей</strong>. Проектирую и строю многослойные кросс-платформенные программные экосистемы: от основополагающих парадигм с зарегистрированными DOI до полностью работающих систем. Разрабатываю <strong>машинное обучение</strong> с нуля: нейросети с обучением в реальном времени и интерактивными реализациями. Как <strong>DevOps</strong>-инженер отвечаю за контейнерное развёртывание, CI/CD и администрирование серверов. Основатель <strong>Smart Legion Lab</strong>, где веду полный цикл: исследование, системная архитектура, проектирование экосистем, разработка и публикация.'
        },
        'about.p2': {
            en: 'Primary language: <strong>Python</strong>; also design and write in <strong>Rust, C#, Go, JavaScript, Kotlin</strong>, keeping one system logic consistent across the whole stack. Libraries are published on PyPI and crates.io under BSD-3-Clause; papers are published in open access on Zenodo with registered DOIs. I also build information systems - CRM, internal platforms and business-process automation. Open for architecture consulting, research collaborations, full-cycle development, DevOps and ML/neural prototyping.',
            ru: 'Основной язык: <strong>Python</strong>. Также проектирую и пишу на <strong>Rust, C#, Go, JavaScript, Kotlin</strong>, сохраняя единую логику системы на всём стеке. Библиотеки публикуются в PyPI и crates.io под лицензией BSD-3-Clause, статьи выходят в открытом доступе на Zenodo с зарегистрированными DOI. Отдельно делаю информационные системы: CRM, внутренние платформы и автоматизацию бизнес-процессов. Открыт для консультаций по архитектуре, исследовательских коллабораций, разработки полного цикла, DevOps и прототипирования ML и нейросетей.'
        },

        'stats.title': { en: 'By the Numbers', ru: 'В цифрах' },
        'stats.projects': { en: 'Projects', ru: 'Проекты' },
        'stats.ecosystems': { en: 'Ecosystems', ru: 'Экосистемы' },
        'stats.applications': { en: 'Applications', ru: 'Приложения' },
        'stats.interactive': { en: 'Interactive', ru: 'Интерактив' },
        'stats.libraries': { en: 'Libraries', ru: 'Библиотеки' },
        'stats.years': { en: 'Years', ru: 'Лет опыта' },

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
        'apps.count': { en: '50+ total', ru: 'всего 50+' },
        'apps.1': { en: '- a collection of interactive from-scratch neural networks covering classification, recognition, sequence decoding and generative tasks, with live training and visualization.', ru: '— набор интерактивных нейросетей с нуля: классификация, распознавание, декодирование последовательностей и генеративные задачи, с обучением в реальном времени и визуализацией.' },
        'apps.2': { en: '- CLI, TUI, GUI (Rust); <a href="/projects/smart-password-manager-desktop.html">Desktop (PyQt5)</a>; <a href="/projects/smart-password-manager-android.html">Android (Kotlin)</a>; <a href="/projects/smart-password-manager-web.html">Web</a>; <a href="/projects/smart-password-manager-csharp-desktop.html">C# Desktop</a>; <a href="/projects/smart-password-manager-csharp-cli.html">C# CLI</a>. Deterministic generation, zero storage.', ru: '— CLI, TUI, GUI (Rust); <a href="/projects/smart-password-manager-desktop.html">десктоп (PyQt5)</a>; <a href="/projects/smart-password-manager-android.html">Android (Kotlin)</a>; <a href="/projects/smart-password-manager-web.html">веб</a>; <a href="/projects/smart-password-manager-csharp-desktop.html">десктоп на C#</a>; <a href="/projects/smart-password-manager-csharp-cli.html">CLI на C#</a>. Детерминированная генерация без хранения.' },
        'apps.3': { en: '- C# CLI, Python console (<a href="/projects/clipassgen.html">CliPassGen</a>).', ru: '— CLI на C#, консоль на Python (<a href="/projects/clipassgen.html">CliPassGen</a>).' },
        'apps.4': { en: '- <a href="/projects/smart-2fa-manager-android.html">Android (Kotlin)</a>, <a href="/projects/smart-2fa-manager-cli.html">CLI</a>, <a href="/projects/smart-2fa-manager-bash.html">Bash</a>. Offline TOTP.', ru: '— <a href="/projects/smart-2fa-manager-android.html">Android (Kotlin)</a>, <a href="/projects/smart-2fa-manager-cli.html">CLI</a>, <a href="/projects/smart-2fa-manager-bash.html">Bash</a>. Офлайн TOTP.' },
        'apps.5': { en: '- GUI and CLI for GitHub repository management.', ru: '— GUI и CLI для управления репозиториями GitHub.' },
        'apps.6': { en: '- GUI and CLI batch sync for Forgejo repositories.', ru: '— GUI и CLI для пакетной синхронизации репозиториев Forgejo.' },
        'apps.7': { en: '- TUI (Rust), Desktop (PyQt5), Web, Telegram bot.', ru: '— TUI (Rust), десктоп (PyQt5), веб, Telegram-бот.' },
        'apps.8': { en: '- grouped shell commands from TOML with confirmation modes and logging.', ru: '— сгруппированные shell-команды из TOML с режимами подтверждения и журналированием.' },
        'apps.9': { en: '- GUI (PyQt) and <a href="/projects/smart-file-duplicate-manager-rs.html">Rust CLI</a>.', ru: '— GUI (PyQt) и <a href="/projects/smart-file-duplicate-manager-rs.html">CLI на Rust</a>.' },
        'apps.10': { en: '- Django-powered platform with real-time messaging.', ru: '— платформа на Django с обменом сообщениями в реальном времени.' },
        'apps.11': { en: '- async automation bots.', ru: '— асинхронные боты для автоматизации.' },
        'apps.12': { en: '- automation and DevOps utilities.', ru: '— утилиты автоматизации и DevOps.' },
        'apps.13': { en: '- console smart password manager and generator (Python).', ru: '— консольные менеджер и генератор умных паролей (Python).' },

        'sel.title': { en: 'Selected Projects', ru: 'Избранные проекты' },
        'sel.count': { en: '94+ total', ru: 'всего 94+' },
        'sel.1': { en: '- educational from-scratch neural networks with live in-browser training and visualization.', ru: '— учебные нейросети с нуля с обучением в браузере в реальном времени и визуализацией.' },
        'sel.2': { en: '- cryptographic password generation without storage. Python, PyPI; ported to <a href="/projects/smartpasslib-rs.html">Rust</a>, <a href="/projects/smartpasslib-go.html">Go</a>, <a href="/projects/smartpasslib-csharp.html">C#</a>, <a href="/projects/smartpasslib-kotlin.html">Kotlin</a>, <a href="/projects/smartpasslib-js.html">JavaScript</a>.', ru: '— криптографическая генерация паролей без хранения. Python, PyPI; портирована на <a href="/projects/smartpasslib-rs.html">Rust</a>, <a href="/projects/smartpasslib-go.html">Go</a>, <a href="/projects/smartpasslib-csharp.html">C#</a>, <a href="/projects/smartpasslib-kotlin.html">Kotlin</a>, <a href="/projects/smartpasslib-js.html">JavaScript</a>.' },
        'sel.3': { en: '- heuristic TSP solver, ~25% improvement over baseline; companion <a href="/projects/smart-tsp-benchmark.html">benchmark</a> &amp; <a href="/projects/smart-tsp-oracle.html">oracle</a>.', ru: '— эвристический решатель TSP, примерно на 25% лучше базового уровня; дополняют <a href="/projects/smart-tsp-benchmark.html">бенчмарк</a> и <a href="/projects/smart-tsp-oracle.html">оракул</a>.' },
        'sel.4': { en: '- exact TSP solvers (Branch &amp; Bound) in Python, Go and Rust.', ru: '— точные решатели TSP (метод ветвей и границ) на Python, Go и Rust.' },
        'sel.5': { en: '- high-performance Rust TSP implementations.', ru: '— производительные реализации TSP на Rust.' },
        'sel.6': { en: '- advanced TOTP 2FA system; cross-platform client implementations.', ru: '— продвинутая система TOTP 2FA; кросс-платформенные клиентские реализации.' },
        'sel.7': { en: '- repository management and batch sync cores.', ru: '— ядра управления репозиториями и пакетной синхронизации.' },
        'sel.8': { en: '- deterministic infinite text and image generators.', ru: '— детерминированные бесконечные генераторы текста и изображений.' },
        'sel.9': { en: '- self-updating technical portfolio, live data from GitHub.', ru: '— самообновляющееся техническое портфолио с данными из GitHub в реальном времени.' },
        'sel.10': { en: '- neural networks implemented from scratch (no ML libraries).', ru: '— нейросети, реализованные с нуля (без ML-библиотек).' },
        'sel.11': { en: '- CLI framework family.', ru: '— семейство CLI-фреймворков.' },
        'sel.12': { en: '- utility library suite.', ru: '— набор утилитарных библиотек.' },
        'sel.13': { en: '- deterministic time-based path generation and Django integration.', ru: '— детерминированная генерация путей на основе времени и интеграция с Django.' },
        'sel.14': { en: '- educational implementations: Python blockchain and design-pattern collection.', ru: '— учебные реализации: блокчейн на Python и коллекция паттернов проектирования.' },
        'sel.16': { en: "- XFCE panel widget with the daily limit, today's spend and the remaining balance of a RouterAI API key.", ru: '— виджет панели XFCE с дневным лимитом, расходом за сегодня и остатком по ключу API RouterAI.' },

        'index.title': { en: 'Extended Project Index', ru: 'Расширенный индекс проектов' },
        'index.count': { en: '94+ projects', ru: '94+ проекта' },
        'index.intro': {
            en: 'Complete machine-readable index of all public repositories. Every name links to its project page.',
            ru: 'Полный машиночитаемый индекс всех публичных репозиториев. Каждое название ведёт на страницу проекта.'
        },

        'oss.title': { en: 'Open Source &amp; Libraries', ru: 'Open source и библиотеки' },
        'oss.count': { en: '35+ total', ru: 'всего 35+' },
        'oss.lead': {
            en: 'Author of <strong>35+ BSD-3-Clause packages</strong> on <a href="https://pypi.org/user/smartlegionlab">PyPI</a> and <a href="https://crates.io/users/smartlegionlab">crates.io</a> - with real usage in industrial and open-source development.',
            ru: 'Автор <strong>более 35 пакетов под BSD-3-Clause</strong> в <a href="https://pypi.org/user/smartlegionlab">PyPI</a> и <a href="https://crates.io/users/smartlegionlab">crates.io</a>, которые используются в промышленной и open-source разработке.'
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
                    saveLang(lang);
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
