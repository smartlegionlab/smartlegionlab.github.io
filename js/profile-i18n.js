(function () {
    'use strict';

    var DEFAULT_LANG = 'en';

    var DICT = {
        'doc.title': {
            en: 'Alexander Suvorov Sr. · Senior Python Developer / Software Architect · R&D Engineer · Smart Legion Lab',
            ru: 'Александр Суворов ст. · Старший Python-разработчик / Архитектор ПО · R&D-инженер · Smart Legion Lab'
        },
        'doc.description': {
            en: 'Profile of Alexander Suvorov Sr.: Senior Python Developer, Software Architect and R&D Engineer, founder of Smart Legion Lab. 15+ years in commercial development and research: Django, FastAPI, PostgreSQL, Rust, Go. 99 repositories, 8 ecosystems, 61 applications, 35 libraries, 4 DOI publications.',
            ru: 'Профиль Александра Суворова ст.: старший Python-разработчик, архитектор ПО и R&D-инженер, основатель Smart Legion Lab. 15+ лет коммерческой разработки и исследований: Django, FastAPI, PostgreSQL, Rust, Go. 99 репозиториев, 8 экосистем, 61 приложение, 35 библиотек, 4 публикации с DOI.'
        },
        'doc.ogTitle': {
            en: 'Alexander Suvorov Sr. · Senior Python Developer / Software Architect · R&D Engineer',
            ru: 'Александр Суворов ст. · Старший Python-разработчик / Архитектор ПО · R&D-инженер'
        },
        'doc.ogDescription': {
            en: '15+ years in commercial development and research. Django, FastAPI, PostgreSQL, Rust, Go. 99 repositories, 61 applications, 35 libraries, 4 DOI publications. Founder of Smart Legion Lab.',
            ru: '15+ лет коммерческой разработки и исследований. Django, FastAPI, PostgreSQL, Rust, Go. 99 репозиториев, 61 приложение, 35 библиотек, 4 публикации с DOI. Основатель Smart Legion Lab.'
        },
        'doc.twitterDescription': {
            en: '15+ years in commercial development and research. Django, FastAPI, PostgreSQL, Rust, Go. 99 repositories, 4 DOI publications.',
            ru: '15+ лет коммерческой разработки и исследований. Django, FastAPI, PostgreSQL, Rust, Go. 99 репозиториев, 4 публикации с DOI.'
        },

        'hero.role': {
            en: 'Senior Python Developer / Software Architect · R&D Engineer (Python, Rust, Go) · Founder, <strong>Smart Legion Lab</strong>. 15+ years building production backends and research systems: Django, FastAPI, PostgreSQL, Rust and Go.',
            ru: 'Старший Python-разработчик / Архитектор ПО · R&D-инженер (Python, Rust, Go) · Основатель <strong>Smart Legion Lab</strong>. 15+ лет создаю продакшн-бэкенды и исследовательские системы: Django, FastAPI, PostgreSQL, Rust и Go.'
        },
        'hero.badge.role1': { en: 'Senior Python Developer', ru: 'Старший Python-разработчик' },
        'hero.badge.role2': { en: 'Software Architect', ru: 'Архитектор ПО' },
        'hero.badge.role3': { en: 'R&D Engineer', ru: 'R&D-инженер' },
        'hero.badge.role4': { en: 'Paradigm Creator', ru: 'Создатель парадигм' },
        'hero.badge.remote': { en: 'Remote / full-time', ru: 'Удалённо, полная занятость' },
        'hero.resume.python': { en: 'Resume · Python / Architect', ru: 'Резюме · Python / Архитектор' },
        'hero.resume.research': { en: 'Resume · R&D Engineer', ru: 'Резюме · R&D-инженер' },
        'hero.email': { en: 'Email', ru: 'Почта' },

        'stat.projects': { en: 'Repositories', ru: 'Репозитории' },
        'stat.applications': { en: 'Applications', ru: 'Приложения' },
        'stat.libraries': { en: 'Libraries', ru: 'Библиотеки' },
        'stat.ecosystems': { en: 'Ecosystems', ru: 'Экосистемы' },
        'stat.interactive': { en: 'Interactive demos', ru: 'Интерактивные демо' },
        'stat.paradigms': { en: 'DOI publications', ru: 'Публикации с DOI' },

        'card.profile': { en: 'Who I Am', ru: 'Кто я' },
        'about.1': {
            en: 'Founder of <strong>Smart Legion Lab</strong>. Senior Python developer, software architect and R&D engineer with 15+ years in commercial development, technical consulting and research. Python is my primary language: Django 5.2, DRF, FastAPI, Flask, PostgreSQL, Redis and Celery. The same systems are implemented in Rust, Go, C#, Kotlin and JavaScript.',
            ru: 'Основатель <strong>Smart Legion Lab</strong>. Старший Python-разработчик, архитектор ПО и R&D-инженер, 15+ лет в коммерческой разработке, технологическом консалтинге и исследованиях. Основной язык - Python: Django 5.2, DRF, FastAPI, Flask, PostgreSQL, Redis и Celery. Те же системы реализованы на Rust, Go, C#, Kotlin и JavaScript.'
        },
        'about.2': {
            en: '<strong>Portfolio:</strong> 99 public repositories, 8 ecosystems, 61 applications, 35 libraries, including 27 packages on PyPI with Rust equivalents on crates.io.',
            ru: '<strong>Портфель:</strong> 99 публичных репозиториев, 8 экосистем, 61 приложение, 35 библиотек, включая 27 пакетов на PyPI и аналоги на Rust на crates.io.'
        },
        'about.3': {
            en: '<strong>Commercial case:</strong> led the rescue and architecture transformation of a business-critical CRM with 500,000+ active clients and 25+ daily users. Reworked the core and data schema, optimised heavy SQL, extracted services and ported hot paths to Rust and Go without downtime; introduced Zero Trust, RBAC and public-key authentication. Outages eliminated, multiple-fold performance on the same hardware and multiple revenue growth.',
            ru: '<strong>Коммерческий кейс:</strong> возглавил спасение и архитектурную трансформацию бизнес-критичной CRM с 500 000+ активных клиентов и 25+ ежедневными пользователями. Переработал ядро и схему данных, оптимизировал тяжёлые SQL-запросы, вынес сервисы и перенёс горячие участки на Rust и Go без простоя; внедрил Zero Trust, RBAC и авторизацию по открытым ключам. Падения устранены, производительность кратно выросла на прежнем оборудовании, выручка выросла кратно.'
        },
        'about.4': {
            en: '<strong>Research:</strong> author of 3 paradigms with DOI on Zenodo (Pointer-Based Security, Local Data Regeneration, Position-Candidate-Hypothesis) and a technical report on a deterministic game engine. 4 DOI records, more than 1,500 views and downloads in the first year, verified in ORCID.',
            ru: '<strong>Исследования:</strong> автор 3 парадигм с DOI на Zenodo (Pointer-Based Security, Local Data Regeneration, Position-Candidate-Hypothesis) и технического отчёта по детерминированному игровому движку. 4 публикации с DOI, более 1500 просмотров и скачиваний за первый год, верифицированы в ORCID.'
        },
        'about.5': {
            en: '<strong>Full cycle:</strong> requirements, architecture, implementation, testing, documentation, packaging, CI/CD, releases and maintenance.',
            ru: '<strong>Полный цикл:</strong> постановка задачи, архитектура, реализация, тестирование, документация, упаковка, CI/CD, релизы и поддержка.'
        },

        'card.exp': { en: 'Experience', ru: 'Опыт работы' },
        'exp.1.title': { en: 'Founder · Lead R&amp;D Engineer and Systems Architect', ru: 'Основатель · Ведущий R&amp;D-инженер и системный архитектор' },
        'exp.1.meta': { en: 'Smart Legion Lab · Apr 2011 - present · 15 years 9 months · Remote', ru: 'Smart Legion Lab · апрель 2011 - настоящее время · 15 лет 9 месяцев · Удалённо' },
        'exp.1.1': {
            en: 'Built the engineering process from hypothesis and prototype to benchmark, publication and product integration.',
            ru: 'Выстроил инженерный процесс от гипотезы и прототипа до бенчмарка, публикации и внедрения в продукт.'
        },
        'exp.1.2': {
            en: 'Shipped security libraries, TSP solvers, deterministic generators, 2FA and password managers in Python, Rust and Go.',
            ru: 'Выпускал security-библиотеки, TSP-солверы, детерминированные генераторы, 2FA и менеджеры паролей на Python, Rust и Go.'
        },
        'exp.1.3': {
            en: 'Delivered backend services, desktop and web applications, Android clients, CLI tools and Telegram bots.',
            ru: 'Разрабатывал backend-сервисы, десктопные и веб-приложения, Android-клиенты, CLI-утилиты и Telegram-ботов.'
        },
        'exp.1.4': {
            en: 'Grew the code base to 99 repositories, 61 applications and 35 libraries, with 27 packages on PyPI and Rust crates on crates.io.',
            ru: 'Вырастил кодовую базу до 99 репозиториев, 61 приложение и 35 библиотек, включая 27 пакетов на PyPI и Rust-крейты на crates.io.'
        },
        'exp.2.title': { en: 'Technical Lead (CRM Transformation) · Architecture Consultant', ru: 'Technical Lead (трансформация CRM) · Архитектурный консультант' },
        'exp.2.meta': { en: 'Commercial consulting project, education company · Dec 2021 - Mar 2024 · 2 years 4 months', ru: 'Коммерческий консалтинговый проект, образовательная компания · декабрь 2021 - март 2024 · 2 года 4 месяца' },
        'exp.2.1': {
            en: 'Led the rescue of a CRM with 500,000+ active clients and 25+ daily users that was failing under load.',
            ru: 'Возглавил спасение CRM с 500 000+ активных клиентов и 25+ ежедневными пользователями, падавшей под нагрузкой.'
        },
        'exp.2.2': {
            en: 'Full technical audit, new data schema, optimised heavy SQL and rewritten bottlenecks in Python and PostgreSQL.',
            ru: 'Полный технический аудит, новая схема данных, оптимизация тяжёлых SQL-запросов и переписанные узкие места на Python и PostgreSQL.'
        },
        'exp.2.3': {
            en: 'Designed a multichannel messaging service (SMS, Email, VK, Telegram) and an internal communications module from scratch.',
            ru: 'Спроектировал с нуля сервис мультиканальных рассылок (SMS, Email, VK, Telegram) и модуль внутренних коммуникаций.'
        },
        'exp.2.4': {
            en: 'Extracted performance-critical modules into services, ported part of the logic to Rust and Go without downtime.',
            ru: 'Вынес критичные по производительности модули в отдельные сервисы, перенёс часть логики на Rust и Go без простоя.'
        },
        'exp.2.5': {
            en: 'Introduced Zero Trust, RBAC and public-key authentication; worked directly with the owner and operations.',
            ru: 'Внедрил Zero Trust, RBAC и авторизацию по открытым ключам; работал напрямую с собственником и операционным отделом.'
        },
        'exp.2.6': {
            en: '<strong>Result:</strong> outages eliminated, multiple-fold performance on the same hardware and multiple revenue growth.',
            ru: '<strong>Результат:</strong> падения устранены, производительность кратно выросла на прежнем оборудовании, выручка выросла кратно.'
        },
        'exp.links': {
            en: '<a href="/profiles/alexander-suvorov-sr-resume.html">Full engineering resume</a> · <a href="/profiles/alexander-suvorov-sr-research-engineer-resume.html">Full R&amp;D resume</a>',
            ru: '<a href="/profiles/alexander-suvorov-sr-resume.html">Полное резюме инженера</a> · <a href="/profiles/alexander-suvorov-sr-research-engineer-resume.html">Полное резюме R&amp;D</a>'
        },

        'card.what': { en: 'What I Do', ru: 'Что я делаю' },
        'what.1': { en: 'Design the architecture of software ecosystems: core, libraries, applications and tooling.', ru: 'Проектирую архитектуру программных экосистем: ядро, библиотеки, приложения, инструменты.' },
        'what.2': { en: 'Build Python backends with Django 5.2, DRF, FastAPI and Flask: REST and WebSocket APIs.', ru: 'Разрабатываю backend на Python: Django 5.2, DRF, FastAPI и Flask, REST и WebSocket API.' },
        'what.3': { en: 'Design the data layer: PostgreSQL, Redis, schema design and SQL query optimisation.', ru: 'Проектирую слой данных: PostgreSQL, Redis, схема данных и оптимизация SQL-запросов.' },
        'what.4': { en: 'Run asynchronous and background processing: Celery, workers and queues.', ru: 'Организую асинхронную и фоновую обработку: Celery, воркеры и очереди.' },
        'what.5': { en: 'Build and port cross-language cores and libraries in Python, Rust, Go, C#, Kotlin and JavaScript.', ru: 'Реализую и портирую кросс-языковые ядра и библиотеки на Python, Rust, Go, C#, Kotlin и JavaScript.' },
        'what.6': { en: 'Publish libraries to PyPI and crates.io.', ru: 'Публикую библиотеки в PyPI и crates.io.' },
        'what.7': { en: 'Build desktop applications for Linux and Windows.', ru: 'Разрабатываю десктопные приложения для Linux и Windows.' },
        'what.8': { en: 'Build Android clients.', ru: 'Разрабатываю Android-клиенты.' },
        'what.9': { en: 'Build CLI, TUI, bots and automation.', ru: 'Разрабатываю CLI, TUI, ботов и автоматизацию.' },
        'what.10': { en: 'Operate services: Docker, Kubernetes, Nginx, Gunicorn, systemd and CI/CD.', ru: 'Эксплуатирую сервисы: Docker, Kubernetes, Nginx, Gunicorn, systemd и CI/CD.' },
        'what.11': { en: 'Design security: Zero Trust, RBAC, cryptography, password and 2FA systems.', ru: 'Проектирую безопасность: Zero Trust, RBAC, криптография, парольные системы и 2FA.' },
        'what.12': { en: 'Conduct research in computer security and information theory, publish paradigms with DOI.', ru: 'Провожу исследования по компьютерной безопасности и теории информации, публикую парадигмы с DOI.' },
        'what.13': { en: 'Turn research models into working products.', ru: 'Реализую исследовательские модели в рабочих продуктах.' },
        'what.14': { en: 'Own the full cycle: requirements, architecture, implementation, testing, documentation, packaging, CI/CD, releases and maintenance.', ru: 'Отвечаю за полный цикл: постановка задачи, архитектура, реализация, тестирование, документация, упаковка, CI/CD, релизы и поддержка.' },

        'card.research': { en: 'Research &amp; Publications', ru: 'Исследования и публикации' },
        'research.intro': {
            en: 'Research in information security, information theory, deterministic computing and NP-complete problems. Three paradigms and a technical report are published on Zenodo with DOI and a working implementation. More than 1,500 views and downloads in the first year.',
            ru: 'Провожу исследования в области информационной безопасности, теории информации, детерминированных вычислений и NP-полных задач. Три парадигмы и технический отчёт опубликованы на Zenodo с присвоением DOI, у каждой работы есть рабочая реализация. Более 1500 просмотров и скачиваний за первый год.'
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
            en: '<a href="/ecosystems.html">All ecosystems</a> · <a href="/projects.html">All 99 projects</a> · <a href="/libraries.html">All libraries</a>',
            ru: '<a href="/ecosystems.html">Все экосистемы</a> · <a href="/projects.html">Все 99 проектов</a> · <a href="/libraries.html">Все библиотеки</a>'
        },

        'card.stack': { en: 'Competencies', ru: 'Компетенции' },
        'stack.python': { en: '<strong>Python (primary):</strong> Django 5.2 · DRF · FastAPI · Flask · SQLAlchemy · Celery · pytest · mypy · ruff', ru: '<strong>Python (основной):</strong> Django 5.2 · DRF · FastAPI · Flask · SQLAlchemy · Celery · pytest · mypy · ruff' },
        'stack.data': { en: '<strong>Data:</strong> PostgreSQL · Redis · MariaDB · SQLite · data modelling · SQL optimisation', ru: '<strong>Данные:</strong> PostgreSQL · Redis · MariaDB · SQLite · проектирование данных · оптимизация SQL' },
        'stack.backend': { en: '<strong>Backend &amp; API:</strong> REST · WebSocket · async I/O · background workers · authentication and authorisation', ru: '<strong>Backend и API:</strong> REST · WebSocket · асинхронный ввод-вывод · фоновые воркеры · аутентификация и авторизация' },
        'stack.devops': { en: '<strong>DevOps:</strong> Docker · Kubernetes · Linux · Nginx · Gunicorn / Uvicorn · systemd · CI/CD', ru: '<strong>DevOps:</strong> Docker · Kubernetes · Linux · Nginx · Gunicorn / Uvicorn · systemd · CI/CD' },
        'stack.languages': { en: '<strong>Languages:</strong> Python, Rust, Go, C#, Kotlin, JavaScript, Bash, LaTeX', ru: '<strong>Языки:</strong> Python, Rust, Go, C#, Kotlin, JavaScript, Bash, LaTeX' },
        'stack.desktop': { en: '<strong>Desktop &amp; mobile:</strong> PyQt5/6 · WPF / WinForms · Android SDK (Kotlin)', ru: '<strong>Десктоп и мобильные:</strong> PyQt5/6 · WPF / WinForms · Android SDK (Kotlin)' },
        'stack.arch': { en: '<strong>Architecture:</strong> systems architecture · ecosystem design · microservices · cross-language parity · legacy refactoring', ru: '<strong>Архитектура:</strong> системная архитектура · проектирование экосистем · микросервисы · паритет между языками · рефакторинг legacy' },
        'stack.security': { en: '<strong>Security:</strong> Zero Trust · RBAC · cryptography · zero-storage · TOTP/HOTP · 2FA', ru: '<strong>Безопасность:</strong> Zero Trust · RBAC · криптография · zero-storage · TOTP/HOTP · 2FA' },
        'stack.algorithms': { en: '<strong>Algorithms &amp; ML:</strong> TSP · 2-opt/3-opt · Christofides · Branch &amp; Bound · PCH · MLP · SGD / Adam', ru: '<strong>Алгоритмы и ML:</strong> TSP · 2-opt/3-opt · Кристофидес · ветви и границы · PCH · MLP · SGD / Adam' },
        'stack.qa': { en: '<strong>QA &amp; tooling:</strong> pytest · mypy · flake8 · ruff · coverage · pre-commit', ru: '<strong>QA и инструменты:</strong> pytest · mypy · flake8 · ruff · coverage · pre-commit' },
        'stack.research': { en: '<strong>Research:</strong> DOI publications · LaTeX / BibTeX / TikZ · Zenodo · ORCID', ru: '<strong>Исследования:</strong> публикации с DOI · LaTeX / BibTeX / TikZ · Zenodo · ORCID' },
        'stack.packaging': { en: '<strong>Packaging:</strong> PyPI · crates.io · NuGet · npm · Maven / Gradle', ru: '<strong>Пакетирование:</strong> PyPI · crates.io · NuGet · npm · Maven / Gradle' },
        'stack.bots': { en: '<strong>Bots &amp; async:</strong> aiogram · python-telegram-bot · asyncio · Telegram / VK automation', ru: '<strong>Боты и асинхронность:</strong> aiogram · python-telegram-bot · asyncio · автоматизация Telegram / VK' },
        'stack.release': { en: '<strong>Delivery:</strong> requirements · architecture · implementation · testing · documentation · releases and maintenance', ru: '<strong>Поставка:</strong> требования · архитектура · реализация · тестирование · документация · релизы и поддержка' },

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
        'focus.backend': { en: 'Backend', ru: 'Backend' },
        'focus.b1': { en: 'Python', ru: 'Python' },
        'focus.b2': { en: 'Django / FastAPI', ru: 'Django / FastAPI' },
        'focus.b3': { en: 'PostgreSQL / Redis', ru: 'PostgreSQL / Redis' },
        'focus.b4': { en: 'Celery / async', ru: 'Celery / async' },
        'focus.b5': { en: 'Docker / Kubernetes', ru: 'Docker / Kubernetes' },
        'focus.b6': { en: 'CI / CD', ru: 'CI / CD' },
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
        'open.1': { en: 'Senior Python Developer - full-time, remote', ru: 'Старший Python-разработчик - полная занятость, удалённо' },
        'open.2': { en: 'Software Architect / Technical Lead - full-time, remote', ru: 'Архитектор ПО / Technical Lead - полная занятость, удалённо' },
        'open.3': { en: 'Lead R&amp;D Engineer / Research Engineer - full-time, remote', ru: 'Ведущий R&amp;D-инженер / Research Engineer - полная занятость, удалённо' },
        'open.4': { en: 'Architecture audits and technical consulting', ru: 'Архитектурные аудиты и технологический консалтинг' },
        'open.5': { en: 'Research collaborations and applied research', ru: 'Исследовательские коллаборации и прикладные исследования' },
        'open.6': { en: 'Full-cycle development and legacy rescue', ru: 'Разработка полного цикла и спасение legacy-систем' },
        'open.7': { en: 'Security tooling and release engineering', ru: 'Security-инструменты и релизная инженерия' },
        'open.location': { en: 'Remote, full-time · no business trips', ru: 'Удалённо, полная занятость · без командировок' },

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
