(function () {
    'use strict';

    var DEFAULT_LANG = 'en';

    var SHARED = {
        'fab.back': { en: 'Back', ru: 'Назад' },
        'fab.print': { en: 'Save as PDF', ru: 'Сохранить в PDF' },
        'nav.profile': { en: 'Profile', ru: 'Профиль' },
        'about.title': { en: 'Summary', ru: 'Кратко о себе' },
        'target.title': { en: 'Target Roles', ru: 'Целевые роли' },
        'exp.title': { en: 'Experience', ru: 'Опыт работы' },
        'exp.total': { en: '15 years 9 months', ru: '15 лет 9 месяцев' },
        'stats.title': { en: 'By the Numbers', ru: 'В цифрах' },
        'stats.projects': { en: 'Repositories', ru: 'Репозитории' },
        'stats.ecosystems': { en: 'Ecosystems', ru: 'Экосистемы' },
        'stats.applications': { en: 'Applications', ru: 'Приложения' },
        'stats.libraries': { en: 'Libraries', ru: 'Библиотеки' },
        'stats.years': { en: 'Years in software', ru: 'Лет в разработке' },
        'stats.doi': { en: 'DOI records', ru: 'Публикаций с DOI' },
        'avail.title': { en: 'Availability', ru: 'Условия' },
        'target.3': { en: '<strong>Format:</strong> full-time, remote. No business trips.', ru: '<strong>Формат:</strong> полная занятость, удалённо. Без командировок.' },
        'target.4': { en: '<strong>Location:</strong> remote, worldwide.', ru: '<strong>Локация:</strong> удалённо, по всему миру.' }
    };

    var PAGES = {
        python: {
            'doc.title': {
                en: 'Alexander Suvorov Sr. - Senior Python Developer / Software Architect · Resume / CV',
                ru: 'Александр Суворов ст. - Старший Python-разработчик / Архитектор ПО · Резюме / CV'
            },
            'doc.description': {
                en: 'Resume of Alexander Suvorov Sr. - Senior Python Developer and Software Architect with 15+ years in commercial development. Django, DRF, FastAPI, PostgreSQL, Redis, Celery, Rust, Go. Founder of Smart Legion Lab. 99 repositories, 61 applications, 35 libraries.',
                ru: 'Резюме Александра Суворова ст.: старший Python-разработчик и архитектор ПО, 15+ лет коммерческой разработки. Django, DRF, FastAPI, PostgreSQL, Redis, Celery, Rust, Go. Основатель Smart Legion Lab. 99 репозиториев, 61 приложение, 35 библиотек.'
            },
            'doc.ogTitle': {
                en: 'Alexander Suvorov Sr. - Senior Python Developer / Software Architect · Resume',
                ru: 'Александр Суворов ст. - Старший Python-разработчик / Архитектор ПО · Резюме'
            },
            'doc.ogDescription': {
                en: 'Senior Python Developer and Software Architect. 15+ years in commercial development, CRM transformation, Django/FastAPI backends and cross-language cores. Founder of Smart Legion Lab.',
                ru: 'Старший Python-разработчик и архитектор ПО. 15+ лет коммерческой разработки, трансформация CRM, backend на Django/FastAPI и кросс-языковые ядра. Основатель Smart Legion Lab.'
            },
            'doc.twitterDescription': {
                en: 'Senior Python Developer and Software Architect. CRM rescue, Django/FastAPI backends, Rust/Go porting, 99 repositories. Founder of Smart Legion Lab.',
                ru: 'Старший Python-разработчик и архитектор ПО. Спасение CRM, backend на Django/FastAPI, перенос логики на Rust/Go, 99 репозиториев. Основатель Smart Legion Lab.'
            },
            'nav.other': { en: 'R&D Engineer resume', ru: 'Резюме R&D-инженера' },

            'hero.role': {
                en: 'Senior Python Developer / Software Architect · Technical Lead · Founder, Smart Legion Lab',
                ru: 'Старший Python-разработчик / Архитектор ПО · Technical Lead · Основатель Smart Legion Lab'
            },

            'about.p1': {
                en: 'Senior Python developer and software architect with 15+ years in commercial development, technical consulting and full-cycle system design. I build and rescue production backends: <strong>Django 5.2, DRF, FastAPI, Flask, PostgreSQL, Redis, Celery</strong>. Founder of <strong>Smart Legion Lab</strong>, an independent R&amp;D laboratory.',
                ru: 'Старший Python-разработчик и архитектор ПО, 15+ лет в коммерческой разработке, технологическом консалтинге и проектировании систем полного цикла. Создаю и восстанавливаю продакшн-бэкенды: <strong>Django 5.2, DRF, FastAPI, Flask, PostgreSQL, Redis, Celery</strong>. Основатель <strong>Smart Legion Lab</strong> - независимой R&amp;D-лаборатории.'
            },
            'about.p2': {
                en: '<strong>Engineering base:</strong> 99 public repositories, 61 applications and 35 libraries, 27 of them on PyPI with Rust equivalents on crates.io. Python is my primary language; the same systems are implemented in Rust, Go, C#, Kotlin and JavaScript.',
                ru: '<strong>Инженерная база:</strong> 99 публичных репозиториев, 61 приложение и 35 библиотек, из них 27 на PyPI и аналоги на Rust на crates.io. Основной язык - Python; те же системы реализованы на Rust, Go, C#, Kotlin и JavaScript.'
            },
            'about.p3': {
                en: '<strong>Commercial case:</strong> architecture transformation of a business-critical <strong>CRM with 500,000+ active clients and 25+ daily users</strong>. I led the rescue, reworked the core and the data schema, optimised heavy SQL, extracted performance-critical modules into services and ported hot paths to Rust and Go without stopping the business.',
                ru: '<strong>Коммерческий кейс:</strong> архитектурная трансформация бизнес-критичной <strong>CRM с 500 000+ активных клиентов и 25+ ежедневными пользователями</strong>. Возглавил спасение системы, переработал ядро и схему данных, оптимизировал тяжёлые SQL-запросы, вынес критичные по производительности модули в отдельные сервисы и перенёс горячие участки на Rust и Go без остановки бизнеса.'
            },

            'target.1': { en: '<strong>Senior Python Developer</strong> - backend services, APIs and data processing.', ru: '<strong>Старший Python-разработчик</strong> - backend-сервисы, API и обработка данных.' },
            'target.2': { en: '<strong>Software Architect / Technical Lead</strong> - audits, architecture, performance and legacy rescue.', ru: '<strong>Архитектор ПО / Technical Lead</strong> - аудит, архитектура, производительность и спасение legacy-систем.' },

            'outcomes.title': { en: 'Key Engineering Outcomes', ru: 'Ключевые инженерные результаты' },
            'outcomes.1': {
                en: '<strong>CRM rescue and stabilisation:</strong> eliminated systemic outages of a platform with 500,000+ active clients and 25+ daily users.',
                ru: '<strong>Спасение и стабилизация CRM:</strong> устранил системные падения платформы с 500 000+ активных клиентов и 25+ ежедневными пользователями.'
            },
            'outcomes.2': {
                en: '<strong>Performance:</strong> reworked the data schema, optimised heavy SQL and rewrote bottlenecks in Python and PostgreSQL; multiple-fold response improvement on the same server hardware.',
                ru: '<strong>Производительность:</strong> переработал схему данных, оптимизировал тяжёлые SQL-запросы и переписал узкие места на Python и PostgreSQL; кратно ускорил отклик на прежнем серверном оборудовании.'
            },
            'outcomes.3': {
                en: '<strong>Architecture:</strong> extracted performance-critical modules into separate services and ported part of the logic to Rust and Go without downtime.',
                ru: '<strong>Архитектура:</strong> вынес критичные по производительности модули в отдельные сервисы и перенёс часть логики на Rust и Go без простоя.'
            },
            'outcomes.4': {
                en: '<strong>Security:</strong> introduced a Zero Trust model, RBAC and public-key authentication, removing excess access rights.',
                ru: '<strong>Безопасность:</strong> внедрил модель Zero Trust, ролевой доступ (RBAC) и авторизацию по открытым ключам, закрыв избыточные права доступа.'
            },
            'outcomes.5': {
                en: '<strong>Business result:</strong> communication automation and platform stability produced multiple revenue growth, as assessed by the company owner.',
                ru: '<strong>Бизнес-результат:</strong> автоматизация коммуникаций и стабильность платформы обеспечили кратный рост выручки по оценке собственника компании.'
            },
            'outcomes.6': {
                en: '<strong>Product scale:</strong> 99 repositories, 61 ready applications, 35 libraries (27 on PyPI) and 8 ecosystems.',
                ru: '<strong>Масштаб продуктов:</strong> 99 репозиториев, 61 готовое приложение, 35 библиотек (27 на PyPI) и 8 экосистем.'
            },

            'exp1.title': { en: 'Founder · Lead R&amp;D Engineer and Systems Architect', ru: 'Основатель · Ведущий R&amp;D-инженер и системный архитектор' },
            'exp1.meta': { en: 'Apr 2011 - present · 15 years 9 months · Remote', ru: 'Апрель 2011 - настоящее время · 15 лет 9 месяцев · Удалённо' },
            'exp1.org': { en: 'Smart Legion Lab - independent R&amp;D laboratory', ru: 'Smart Legion Lab - независимая R&amp;D-лаборатория' },
            'exp1.1': {
                en: 'Built the engineering process from hypothesis and prototype to benchmark, publication and product integration.',
                ru: 'Выстроил инженерный процесс от гипотезы и прототипа до бенчмарка, публикации и внедрения в продукт.'
            },
            'exp1.2': {
                en: 'Shipped security libraries, TSP solvers, deterministic generators, 2FA and password managers in Python, Rust and Go.',
                ru: 'Выпускал security-библиотеки, TSP-солверы, детерминированные генераторы, 2FA и менеджеры паролей на Python, Rust и Go.'
            },
            'exp1.3': {
                en: 'Delivered backend services, desktop and web applications, Android clients, CLI tools and Telegram bots.',
                ru: 'Разрабатывал backend-сервисы, десктопные и веб-приложения, Android-клиенты, CLI-утилиты и Telegram-ботов.'
            },
            'exp1.4': {
                en: 'Published 3 paradigms and a technical report with DOI on Zenodo: more than 1,500 views and downloads in the first year.',
                ru: 'Опубликовал 3 парадигмы и технический отчёт с DOI на Zenodo: более 1500 просмотров и скачиваний за первый год.'
            },
            'exp1.5': {
                en: 'Grew the code base to 99 repositories, 61 applications and 35 libraries, with 27 packages on PyPI and Rust crates on crates.io.',
                ru: 'Вырастил кодовую базу до 99 репозиториев, 61 приложение и 35 библиотек, включая 27 пакетов на PyPI и Rust-крейты на crates.io.'
            },

            'exp2.title': { en: 'Technical Lead (CRM Transformation) · Architecture Consultant', ru: 'Technical Lead (трансформация CRM) · Архитектурный консультант' },
            'exp2.meta': { en: 'Dec 2021 - Mar 2024 · 2 years 4 months · Project work', ru: 'Декабрь 2021 - март 2024 · 2 года 4 месяца · Проектная работа' },
            'exp2.org': { en: 'Commercial consulting project: business-critical CRM for an education company', ru: 'Коммерческий консалтинговый проект: бизнес-критичная CRM для образовательной компании' },
            'exp2.1': {
                en: '<strong>Project leadership:</strong> led the rescue of a CRM close to failure due to architectural errors and regular outages under load.',
                ru: '<strong>Ведение проекта:</strong> возглавил спасение CRM, находившейся на грани отказа из-за архитектурных ошибок и регулярных падений под нагрузкой.'
            },
            'exp2.2': {
                en: '<strong>Audit and core refactoring:</strong> full technical audit, redesigned the data schema, optimised heavy SQL queries and rewrote bottlenecks in Python and PostgreSQL.',
                ru: '<strong>Аудит и рефакторинг ядра:</strong> провёл полный технический аудит, переработал схему данных, оптимизировал тяжёлые SQL-запросы и переписал узкие места на Python и PostgreSQL.'
            },
            'exp2.3': {
                en: '<strong>New services:</strong> designed a multichannel messaging service (SMS, Email, VK, Telegram) and an internal communications module from scratch.',
                ru: '<strong>Новые сервисы:</strong> спроектировал с нуля сервис мультиканальных рассылок (SMS, Email, VK, Telegram) и модуль внутренних коммуникаций.'
            },
            'exp2.4': {
                en: '<strong>Performance and architecture:</strong> moved performance-critical modules into separate services and ported part of the logic to Rust and Go without interrupting the business.',
                ru: '<strong>Производительность и архитектура:</strong> вынес критичные по производительности модули в отдельные сервисы и перенёс часть логики на Rust и Go без остановки бизнеса.'
            },
            'exp2.5': {
                en: '<strong>Security:</strong> introduced Zero Trust, role-based access control and public-key authorisation, closing excessive access rights.',
                ru: '<strong>Безопасность:</strong> внедрил Zero Trust, ролевой доступ (RBAC) и авторизацию по открытым ключам, закрыв избыточные права доступа.'
            },
            'exp2.6': {
                en: '<strong>Business communication:</strong> worked directly with the owner and the operations department, agreed architecture decisions, collected requirements and supported releases.',
                ru: '<strong>Работа с бизнесом:</strong> взаимодействовал напрямую с собственником и операционным отделом, согласовывал архитектурные решения, собирал требования и сопровождал релизы.'
            },
            'exp2.result': {
                en: '<strong>Result:</strong> eliminated systemic outages, multiple-fold response and throughput improvement on the same server hardware, and multiple revenue growth enabled by stable operations and automated communications.',
                ru: '<strong>Результат:</strong> полностью устранил системные падения, кратно повысил скорость отклика и общую производительность на прежнем оборудовании, обеспечил кратный рост выручки за счёт стабильной работы и автоматизации коммуникаций.'
            },

            'stack.title': { en: 'Technical Stack', ru: 'Технологический стек' },
            'stack.python': {
                en: '<strong>Python:</strong> Django 5.2 · Django REST Framework · FastAPI · Flask · SQLAlchemy · Celery · pytest · mypy · ruff',
                ru: '<strong>Python:</strong> Django 5.2 · Django REST Framework · FastAPI · Flask · SQLAlchemy · Celery · pytest · mypy · ruff'
            },
            'stack.data': {
                en: '<strong>Data:</strong> PostgreSQL · Redis · MariaDB · SQLite · SQL optimisation · data modelling',
                ru: '<strong>Данные:</strong> PostgreSQL · Redis · MariaDB · SQLite · оптимизация SQL · проектирование данных'
            },
            'stack.backend': {
                en: '<strong>Backend &amp; API:</strong> REST · WebSocket · async I/O · background workers · authentication and authorisation',
                ru: '<strong>Backend и API:</strong> REST · WebSocket · асинхронный ввод-вывод · фоновые воркеры · аутентификация и авторизация'
            },
            'stack.infra': {
                en: '<strong>Infrastructure:</strong> Docker · Kubernetes · Linux · Nginx · Gunicorn / Uvicorn · systemd · CI/CD',
                ru: '<strong>Инфраструктура:</strong> Docker · Kubernetes · Linux · Nginx · Gunicorn / Uvicorn · systemd · CI/CD'
            },
            'stack.langs': {
                en: '<strong>Other languages:</strong> Rust · Go · C# · Kotlin · JavaScript · Bash',
                ru: '<strong>Другие языки:</strong> Rust · Go · C# · Kotlin · JavaScript · Bash'
            },
            'stack.arch': {
                en: '<strong>Architecture:</strong> microservices · Zero Trust · RBAC · performance tuning · legacy refactoring',
                ru: '<strong>Архитектура:</strong> микросервисы · Zero Trust · RBAC · оптимизация производительности · рефакторинг legacy'
            },
            'stack.apps': {
                en: '<strong>Desktop and mobile:</strong> PyQt5/6 · WPF / WinForms · Android SDK (Kotlin)',
                ru: '<strong>Десктоп и мобильные:</strong> PyQt5/6 · WPF / WinForms · Android SDK (Kotlin)'
            },
            'stack.research': {
                en: '<strong>Research tooling:</strong> Zenodo · ORCID · DOI registration · LaTeX / BibTeX / TikZ',
                ru: '<strong>Исследовательские инструменты:</strong> Zenodo · ORCID · регистрация DOI · LaTeX / BibTeX / TikZ'
            },

            'stats.pypi': { en: 'PyPI packages', ru: 'Пакетов на PyPI' },

            'research.title': { en: 'Research &amp; Publications', ru: 'Исследования и публикации' },
            'research.count': { en: '4 DOI records', ru: '4 публикации с DOI' },
            'research.intro': {
                en: 'Research in information security, information theory, deterministic computing and NP-complete problems. Three paradigms and a technical report are published on Zenodo with DOI and a working implementation.',
                ru: 'Исследования в области информационной безопасности, теории информации, детерминированных вычислений и NP-полных задач. Три парадигмы и технический отчёт опубликованы на Zenodo с присвоением DOI, у каждой работы есть рабочая реализация.'
            },
            'research.p1.title': { en: 'Local Data Regeneration Paradigm', ru: 'Парадигма локальной регенерации данных' },
            'research.p1.desc': { en: 'Data transmission to synchronous state discovery.', ru: 'От передачи данных к синхронному обнаружению состояния.' },
            'research.p2.title': { en: 'Pointer-Based Security Paradigm', ru: 'Парадигма безопасности на указателях' },
            'research.p2.desc': { en: 'Architectural shift from data protection to data non-existence.', ru: 'Архитектурный переход от защиты данных к отсутствию данных.' },
            'research.p3.title': { en: 'Position-Candidate-Hypothesis (PCH) Paradigm', ru: 'Парадигма позиций, кандидатов и гипотез (PCH)' },
            'research.p3.desc': { en: 'Structural-statistical approach to NP-complete problems.', ru: 'Структурно-статистический подход к NP-полным задачам.' },
            'research.p4.title': { en: 'Deterministic Game Engine - Technical Report', ru: 'Детерминированный игровой движок - технический отчёт' },
            'research.p4.desc': { en: 'Practical validation of the paradigms: 2.8M elements per second, O(1) state access.', ru: 'Практическая проверка парадигм: 2,8 млн элементов в секунду, доступ к состоянию за O(1).' },

            'oss.title': { en: 'Selected Projects', ru: 'Избранные проекты' },
            'oss.1': { en: 'Django platform with profiles, WebSocket chat, media, custom 2FA and an admin panel.', ru: 'Платформа на Django с профилями, WebSocket-чатом, медиа, собственной 2FA и админ-панелью.' },
            'oss.2': { en: 'server-rendered Django 5.2 project and task manager with TOTP and import/export.', ru: 'серверный менеджер проектов и задач на Django 5.2 с TOTP и импортом/экспортом.' },
            'oss.3': { en: 'web client for deterministic password management without stored secrets.', ru: 'веб-клиент для детерминированного управления паролями без хранения секретов.' },
            'oss.4': { en: 'repository synchronisation core with GitHub and Forgejo automation.', ru: 'ядро синхронизации репозиториев с автоматизацией GitHub и Forgejo.' },
            'oss.5': { en: 'offline TOTP manager with encrypted backups and QR interoperability.', ru: 'офлайн-менеджер TOTP с шифрованными резервными копиями и QR-совместимостью.' },
            'oss.6': { en: 'benchmark suite for TSP heuristics across Python, Rust and Go implementations.', ru: 'набор бенчмарков для эвристик TSP на Python, Rust и Go.' },
            'oss.7': { en: 'Linux desktop player on PyQt5 and GStreamer with a ten-band equaliser.', ru: 'десктопный плеер для Linux на PyQt5 и GStreamer с десятиполосным эквалайзером.' },
            'oss.8': { en: 'deterministic password library, ported to Rust, Go, C#, Kotlin and JavaScript.', ru: 'библиотека детерминированных паролей с портами на Rust, Go, C#, Kotlin и JavaScript.' },
            'oss.link': { en: 'All 99 projects', ru: 'Все 99 проектов' },
            'oss.eco': { en: 'Ecosystems', ru: 'Экосистемы' },
            'oss.apps': { en: 'Applications catalogue', ru: 'Каталог приложений' },
            'oss.libs': { en: 'Libraries catalogue', ru: 'Каталог библиотек' },

            'index.title': { en: 'Project Index', ru: 'Индекс проектов' },
            'index.count': { en: '99 projects', ru: '99 проектов' },
            'index.intro': {
                en: 'All 99 public repositories with the primary language of each. Every name links to its project page.',
                ru: 'Все 99 публичных репозиториев с указанием основного языка. Каждое название ведёт на страницу проекта.'
            },

            'avail.body': {
                en: 'Open to full-time remote roles: Senior Python Developer, Software Architect, Technical Lead. Also open to architecture audits and technical consulting.<br><strong>Format:</strong> remote, full-time. No business trips.',
                ru: 'Открыт к удалённой работе на полную занятость: старший Python-разработчик, архитектор ПО, Technical Lead. Также открыт к архитектурным аудитам и технологическому консалтингу.<br><strong>Формат:</strong> удалённо, полная занятость. Без командировок.'
            }
        },

        research: {
            'doc.title': {
                en: 'Alexander Suvorov Sr. - Lead R&D Engineer / Research Engineer (Python, Rust, Go) · Resume / CV',
                ru: 'Александр Суворов ст. - Ведущий R&D-разработчик / Research Engineer (Python, Rust, Go) · Резюме / CV'
            },
            'doc.description': {
                en: 'Resume of Alexander Suvorov Sr. - Lead R&D Engineer and Research Engineer with 15+ years at the intersection of computer science research and industrial development. 3 paradigms and a technical report with DOI, 4 Zenodo publications, implementations in Python, Rust and Go.',
                ru: 'Резюме Александра Суворова ст.: ведущий R&D-разработчик и research engineer, 15+ лет на стыке computer science и промышленной разработки. 3 парадигмы и технический отчёт с DOI, 4 публикации на Zenodo, реализации на Python, Rust и Go.'
            },
            'doc.ogTitle': {
                en: 'Alexander Suvorov Sr. - Lead R&D Engineer / Research Engineer · Resume',
                ru: 'Александр Суворов ст. - Ведущий R&D-разработчик / Research Engineer · Резюме'
            },
            'doc.ogDescription': {
                en: 'Lead R&D Engineer and Research Engineer: 3 paradigms with DOI, a technical report, 4 Zenodo publications and working implementations in Python, Rust and Go. Founder of Smart Legion Lab.',
                ru: 'Ведущий R&D-разработчик и research engineer: 3 парадигмы с DOI, технический отчёт, 4 публикации на Zenodo и рабочие реализации на Python, Rust и Go. Основатель Smart Legion Lab.'
            },
            'doc.twitterDescription': {
                en: '3 paradigms with DOI, a technical report, 4 Zenodo publications and working implementations in Python, Rust and Go. 99 repositories, 8 ecosystems.',
                ru: '3 парадигмы с DOI, технический отчёт, 4 публикации на Zenodo и рабочие реализации на Python, Rust и Go. 99 репозиториев, 8 экосистем.'
            },
            'nav.other': { en: 'Python / Architect resume', ru: 'Резюме Python / Architect' },

            'hero.role': {
                en: 'Lead R&amp;D Engineer / Research Engineer (Python, Rust, Go) · Founder, Smart Legion Lab',
                ru: 'Ведущий R&D-разработчик / Research Engineer (Python, Rust, Go) · Основатель Smart Legion Lab'
            },

            'about.p1': {
                en: 'Lead R&amp;D engineer and research engineer with 15+ years at the intersection of fundamental computer science and industrial development. I run the full research cycle: hypothesis, mathematical model, prototype, benchmark, publication with DOI, and transfer into a production product.',
                ru: 'Ведущий R&D-разработчик и research engineer, 15+ лет на стыке фундаментального computer science и промышленной разработки. Выстраиваю полный цикл исследований: гипотеза, математическая модель, прототип, бенчмарк, публикация с DOI и внедрение в продакшн-продукт.'
            },
            'about.p2': {
                en: 'Author of 3 paradigms with registered DOIs on Zenodo (<strong>Pointer-Based Security, Local Data Regeneration, Position-Candidate-Hypothesis</strong>) and a technical report on a deterministic game engine. 4 DOI records, more than 1,500 views and downloads in the first year.',
                ru: 'Автор 3 парадигм с зарегистрированными DOI на Zenodo (<strong>Pointer-Based Security, Local Data Regeneration, Position-Candidate-Hypothesis</strong>) и технического отчёта по детерминированному игровому движку. 4 публикации с DOI, более 1500 просмотров и скачиваний за первый год.'
            },
            'about.p3': {
                en: 'Every research model is backed by working code in <strong>Python, Rust and Go</strong>: security libraries, TSP solvers, deterministic generators, 2FA systems and password managers. Engineering base: 99 repositories, 61 applications, 35 libraries and 8 ecosystems.',
                ru: 'Каждая исследовательская модель подтверждена рабочим кодом на <strong>Python, Rust и Go</strong>: security-библиотеки, TSP-солверы, детерминированные генераторы, системы 2FA и менеджеры паролей. Инженерная база: 99 репозиториев, 61 приложение, 35 библиотек и 8 экосистем.'
            },

            'target.1': { en: '<strong>Lead R&amp;D Engineer</strong> - research direction, prototypes, benchmarks and product transfer.', ru: '<strong>Ведущий R&amp;D-разработчик</strong> - исследовательское направление, прототипы, бенчмарки и внедрение в продукт.' },
            'target.2': { en: '<strong>Research Engineer / R&amp;D Team Lead</strong> - applied computer science in security, algorithms and machine learning.', ru: '<strong>Research Engineer / R&amp;D Team Lead</strong> - прикладной computer science в безопасности, алгоритмах и машинном обучении.' },

            'areas.title': { en: 'Research Areas', ru: 'Направления исследований' },
            'areas.1': {
                en: '<strong>Information security:</strong> zero-knowledge and zero-storage architectures, pointer-based security, password and 2FA systems.',
                ru: '<strong>Информационная безопасность:</strong> zero-knowledge и zero-storage архитектуры, безопасность на указателях, парольные системы и 2FA.'
            },
            'areas.2': {
                en: '<strong>Information theory:</strong> local data regeneration, synchronous state discovery instead of data transmission.',
                ru: '<strong>Теория информации:</strong> локальная регенерация данных, синхронное обнаружение состояния вместо передачи данных.'
            },
            'areas.3': {
                en: '<strong>Deterministic computing:</strong> deterministic state machines, infinite generators, constant-time state access.',
                ru: '<strong>Детерминированные вычисления:</strong> детерминированные автоматы, бесконечные генераторы, доступ к состоянию за постоянное время.'
            },
            'areas.4': {
                en: '<strong>NP-complete problems:</strong> structural-statistical heuristics, Position-Candidate-Hypothesis, TSP solvers and benchmarks.',
                ru: '<strong>NP-полные задачи:</strong> структурно-статистические эвристики, Position-Candidate-Hypothesis, TSP-солверы и бенчмарки.'
            },
            'areas.5': {
                en: '<strong>Machine learning from scratch:</strong> multilayer perceptrons, backpropagation, SGD and Adam without external frameworks.',
                ru: '<strong>Машинное обучение с нуля:</strong> многослойные перцептроны, обратное распространение, SGD и Adam без сторонних фреймворков.'
            },

            'research.title': { en: 'Publications &amp; Paradigms', ru: 'Публикации и парадигмы' },
            'research.count': { en: '4 DOI records', ru: '4 публикации с DOI' },
            'research.intro': {
                en: 'Research in information security, information theory, deterministic computing and NP-complete problems. Three paradigms and a technical report are published on Zenodo with DOI; each record is indexed in ORCID and has a working implementation.',
                ru: 'Исследования в области информационной безопасности, теории информации, детерминированных вычислений и NP-полных задач. Три парадигмы и технический отчёт опубликованы на Zenodo с присвоением DOI; каждая работа индексируется в ORCID и имеет рабочую реализацию.'
            },
            'research.p1.title': { en: 'Local Data Regeneration Paradigm', ru: 'Парадигма локальной регенерации данных' },
            'research.p1.desc': {
                en: 'Data transmission replaced by synchronous state discovery: the receiver reconstructs the state locally instead of receiving it.',
                ru: 'Передача данных заменена синхронным обнаружением состояния: получатель восстанавливает состояние локально, а не принимает его.'
            },
            'research.p2.title': { en: 'Pointer-Based Security Paradigm', ru: 'Парадигма безопасности на указателях' },
            'research.p2.desc': {
                en: 'Architectural shift from protecting data to not storing it: only pointers and verification keys remain on the device.',
                ru: 'Архитектурный переход от защиты данных к отказу от их хранения: на устройстве остаются только указатели и ключи проверки.'
            },
            'research.p3.title': { en: 'Position-Candidate-Hypothesis (PCH) Paradigm', ru: 'Парадигма позиций, кандидатов и гипотез (PCH)' },
            'research.p3.desc': {
                en: 'Structural-statistical method for NP-complete problems, validated on TSP instances with PCH-based heuristics and improvers.',
                ru: 'Структурно-статистический метод для NP-полных задач, проверенный на экземплярах TSP с эвристиками и улучшителями на основе PCH.'
            },
            'research.p4.title': { en: 'Deterministic Game Engine - Technical Report', ru: 'Детерминированный игровой движок - технический отчёт' },
            'research.p4.desc': {
                en: 'Practical validation of the paradigms: 2.8M elements per second and O(1) state access on a deterministic engine.',
                ru: 'Практическая проверка парадигм: 2,8 млн элементов в секунду и доступ к состоянию за O(1) в детерминированном движке.'
            },
            'research.orcid': { en: 'ORCID record', ru: 'Запись в ORCID' },
            'research.zenodo': { en: 'Zenodo community', ru: 'Сообщество на Zenodo' },
            'research.site': { en: 'Research on the site', ru: 'Исследования на сайте' },

            'process.title': { en: 'R&amp;D Process', ru: 'R&amp;D-процесс' },
            'process.1': {
                en: '<strong>Hypothesis and model:</strong> formalise the problem, build a mathematical model and define measurable success criteria.',
                ru: '<strong>Гипотеза и модель:</strong> формализую задачу, строю математическую модель и определяю измеримые критерии успеха.'
            },
            'process.2': {
                en: '<strong>Prototype:</strong> implement a minimal working system in the target language, usually Python for research and Rust or Go for performance.',
                ru: '<strong>Прототип:</strong> реализую минимально работающую систему на целевом языке: обычно Python для исследований, Rust или Go для производительности.'
            },
            'process.3': {
                en: '<strong>Benchmark:</strong> compare against baselines on reproducible instances and publish the measurement method.',
                ru: '<strong>Бенчмарк:</strong> сравниваю с базовыми решениями на воспроизводимых экземплярах и публикую методику измерений.'
            },
            'process.4': {
                en: '<strong>Publication:</strong> prepare the paper or technical report in LaTeX, register a DOI on Zenodo, link ORCID and code.',
                ru: '<strong>Публикация:</strong> готовлю статью или технический отчёт в LaTeX, регистрирую DOI на Zenodo, связываю ORCID и код.'
            },
            'process.5': {
                en: '<strong>Transfer to product:</strong> turn the model into a library or application with tests, documentation, packaging and releases.',
                ru: '<strong>Внедрение в продукт:</strong> превращаю модель в библиотеку или приложение с тестами, документацией, упаковкой и релизами.'
            },

            'exp1.title': { en: 'Founder · Lead Researcher and Systems Architect (R&amp;D)', ru: 'Основатель · Ведущий исследователь и системный архитектор (R&D)' },
            'exp1.meta': { en: 'Apr 2011 - present · 15 years 9 months · Remote', ru: 'Апрель 2011 - настоящее время · 15 лет 9 месяцев · Удалённо' },
            'exp1.org': { en: 'Smart Legion Lab - independent R&amp;D laboratory and applied research centre', ru: 'Smart Legion Lab - независимая R&D-лаборатория и центр прикладных исследований' },
            'exp1.1': {
                en: 'Built the full R&amp;D cycle: hypothesis, mathematical modelling, benchmarks, publication and industrial implementation.',
                ru: 'Выстроил полный цикл R&D: гипотеза, математическое моделирование, бенчмарки, публикация и промышленное внедрение.'
            },
            'exp1.2': {
                en: 'Developed new models in information security, information theory, deterministic computing, heuristics for NP-complete problems and machine learning algorithms.',
                ru: 'Разрабатывал новые модели в информационной безопасности, теории информации, детерминированных вычислениях, эвристиках для NP-полных задач и алгоритмах машинного обучения.'
            },
            'exp1.3': {
                en: 'Published 3 original paradigms with DOI and a technical report; 4 records on Zenodo with 1,500+ views and downloads in the first year, verified in ORCID.',
                ru: 'Опубликовал 3 оригинальные парадигмы с DOI и технический отчёт; 4 работы на Zenodo с 1500+ просмотров и скачиваний за первый год, верифицированы в ORCID.'
            },
            'exp1.4': {
                en: 'Transferred research models into commercial and open-source products in Python, Rust and Go: cryptographic libraries, TSP solvers, deterministic generators, 2FA and password managers.',
                ru: 'Перенёс исследовательские модели в коммерческие и open-source продукты на Python, Rust и Go: криптографические библиотеки, TSP-солверы, детерминированные генераторы, 2FA и менеджеры паролей.'
            },
            'exp1.5': {
                en: 'Delivered technology audits and optimisation of complex computational and architectural components for commercial projects.',
                ru: 'Проводил технологические аудиты и оптимизацию сложных вычислительных и архитектурных узлов для коммерческих проектов.'
            },
            'exp1.6': {
                en: 'Engineering base: 99 repositories, 61 applications, 35 libraries on PyPI and crates.io, 14 interactive browser demonstrations.',
                ru: 'Инженерная база: 99 репозиториев, 61 приложение, 35 библиотек на PyPI и crates.io, 14 интерактивных браузерных демонстраций.'
            },

            'exp2.title': { en: 'Technical Lead (CRM Transformation) · Architecture Consultant', ru: 'Technical Lead (трансформация CRM) · Архитектурный консультант' },
            'exp2.meta': { en: 'Dec 2021 - Mar 2024 · 2 years 4 months · Project work', ru: 'Декабрь 2021 - март 2024 · 2 года 4 месяца · Проектная работа' },
            'exp2.org': { en: 'Commercial consulting project: business-critical CRM for an education company', ru: 'Коммерческий консалтинговый проект: бизнес-критичная CRM для образовательной компании' },
            'exp2.1': {
                en: 'Led the rescue of a CRM with 500,000+ active clients and 25+ daily users that was failing under load.',
                ru: 'Возглавил спасение CRM с 500 000+ активных клиентов и 25+ ежедневными пользователями, падавшей под нагрузкой.'
            },
            'exp2.2': {
                en: 'Performed a full technical audit, redesigned the data schema, optimised heavy SQL and rewrote bottlenecks in Python and PostgreSQL.',
                ru: 'Провёл полный технический аудит, переработал схему данных, оптимизировал тяжёлые SQL-запросы и переписал узкие места на Python и PostgreSQL.'
            },
            'exp2.3': {
                en: 'Designed a multichannel messaging service (SMS, Email, VK, Telegram) and an internal communications module from scratch.',
                ru: 'Спроектировал с нуля сервис мультиканальных рассылок (SMS, Email, VK, Telegram) и модуль внутренних коммуникаций.'
            },
            'exp2.4': {
                en: 'Ported performance-critical logic to Rust and Go and introduced Zero Trust, RBAC and public-key authentication.',
                ru: 'Перенёс критичную по производительности логику на Rust и Go, внедрил Zero Trust, RBAC и авторизацию по открытым ключам.'
            },
            'exp2.result': {
                en: '<strong>Result:</strong> systemic outages eliminated, multiple-fold performance improvement on the same hardware and multiple revenue growth for the company.',
                ru: '<strong>Результат:</strong> системные падения устранены, производительность кратно выросла на прежнем оборудовании, выручка компании выросла кратно.'
            },

            'stack.title': { en: 'Research and Engineering Stack', ru: 'Исследовательский и инженерный стек' },
            'stack.langs': {
                en: '<strong>Languages:</strong> Python (primary) · Rust · Go · C# · Kotlin · JavaScript · Bash · LaTeX',
                ru: '<strong>Языки:</strong> Python (основной) · Rust · Go · C# · Kotlin · JavaScript · Bash · LaTeX'
            },
            'stack.ml': {
                en: '<strong>Machine learning:</strong> multilayer perceptrons · backpropagation · SGD / Adam · from-scratch implementations · live in-browser training',
                ru: '<strong>Машинное обучение:</strong> многослойные перцептроны · обратное распространение · SGD / Adam · реализации с нуля · обучение в браузере'
            },
            'stack.algorithms': {
                en: '<strong>Algorithms:</strong> TSP · 2-opt/3-opt · Christofides · Branch &amp; Bound · Dynamic Gravity · Angular-Radial · PCH Improver',
                ru: '<strong>Алгоритмы:</strong> TSP · 2-opt/3-opt · Кристофидес · ветви и границы · Dynamic Gravity · Angular-Radial · PCH Improver'
            },
            'stack.security': {
                en: '<strong>Security:</strong> zero-knowledge · zero-storage · TOTP/HOTP · 2FA · AES-256-GCM · SHA-256 · CSPRNG · GPG · SSH',
                ru: '<strong>Безопасность:</strong> zero-knowledge · zero-storage · TOTP/HOTP · 2FA · AES-256-GCM · SHA-256 · CSPRNG · GPG · SSH'
            },
            'stack.engine': {
                en: '<strong>Systems:</strong> deterministic state machines · O(1) state access · benchmark harnesses · performance profiling',
                ru: '<strong>Системы:</strong> детерминированные автоматы · доступ к состоянию за O(1) · бенчмарк-стенды · профилирование производительности'
            },
            'stack.platform': {
                en: '<strong>Platform:</strong> Linux · Docker · CI/CD · PyPI · crates.io · static musl builds',
                ru: '<strong>Платформа:</strong> Linux · Docker · CI/CD · PyPI · crates.io · статические musl-сборки'
            },
            'stack.academic': {
                en: '<strong>Academic:</strong> Zenodo · ORCID · DOI registration · LaTeX / BibTeX / TikZ',
                ru: '<strong>Академические инструменты:</strong> Zenodo · ORCID · регистрация DOI · LaTeX / BibTeX / TikZ'
            },

            'base.title': { en: 'Engineering Base', ru: 'Инженерная база' },
            'base.1': { en: 'Research and publications', ru: 'Исследования и публикации' },
            'base.1.desc': { en: 'full texts, DOIs, articles and reference implementations.', ru: 'полные тексты, DOI, статьи и референсные реализации.' },
            'base.2': { en: '8 ecosystems', ru: '8 экосистем' },
            'base.2.desc': { en: 'security, 2FA, repository automation, project management, deterministic generators, NP-hard optimisation, neural networks and research.', ru: 'безопасность, 2FA, автоматизация репозиториев, управление проектами, детерминированные генераторы, NP-сложная оптимизация, нейросети и исследования.' },
            'base.3': { en: '14 interactive demos', ru: '14 интерактивных демо' },
            'base.3.desc': { en: 'neural networks and browser experiments that train live without frameworks.', ru: 'нейросети и браузерные эксперименты, которые обучаются в реальном времени без фреймворков.' },
            'base.4': { en: '35 libraries', ru: '35 библиотек' },
            'base.4.desc': { en: '27 on PyPI with Rust equivalents on crates.io.', ru: '27 на PyPI и аналоги на Rust на crates.io.' },
            'base.projects': { en: 'All 99 projects', ru: 'Все 99 проектов' },
            'base.apps': { en: 'Applications catalogue', ru: 'Каталог приложений' },

            'avail.body': {
                en: 'Open to full-time remote roles: Lead R&amp;D Engineer, Research Engineer, R&amp;D Team Lead. Also open to research collaborations and applied research contracts.<br><strong>Format:</strong> remote, full-time. No business trips.',
                ru: 'Открыт к удалённой работе на полную занятость: ведущий R&D-разработчик, research engineer, R&D Team Lead. Также открыт к исследовательским коллаборациям и контрактам на прикладные исследования.<br><strong>Формат:</strong> удалённо, полная занятость. Без командировок.'
            }
        }
    };

    var META = {
        'og:title': 'doc.ogTitle',
        'og:description': 'doc.ogDescription',
        'twitter:title': 'doc.ogTitle',
        'twitter:description': 'doc.twitterDescription'
    };

    var pageKey = (document.body && document.body.getAttribute('data-resume')) || 'python';

    function buildDict() {
        var page = PAGES[pageKey] || PAGES.python;
        var out = {};
        Object.keys(SHARED).forEach(function (key) { out[key] = SHARED[key]; });
        Object.keys(page).forEach(function (key) { out[key] = page[key]; });
        return out;
    }

    var DICT = buildDict();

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
