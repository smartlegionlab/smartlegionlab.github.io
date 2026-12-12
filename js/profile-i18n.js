(function () {
    'use strict';

    var DEFAULT_LANG = 'en';

    var DICT = {
        'doc.title': {
            en: 'Alexander Suvorov Sr. · Founder & Chief Systems Architect, Smart Legion Lab',
            ru: 'Александр Суворов ст. · Основатель и главный системный архитектор Smart Legion Lab'
        },
        'doc.description': {
            en: 'Profile of Alexander Suvorov Sr.: founder and Chief Systems Architect of Smart Legion Lab, full-stack developer and researcher in computer security and information theory. 95 public repositories in 8 languages, libraries on PyPI and crates.io, 8 ecosystems, 4 publications with DOI.',
            ru: 'Профиль Александра Суворова ст.: основатель и главный системный архитектор Smart Legion Lab, full-stack разработчик и исследователь в области компьютерной безопасности и теории информации. 95 публичных репозиториев на 8 языках, библиотеки на PyPI и crates.io, 8 экосистем, 4 публикации с DOI.'
        },
        'doc.ogTitle': {
            en: 'Alexander Suvorov Sr. · Founder & Chief Systems Architect, Smart Legion Lab',
            ru: 'Александр Суворов ст. · Основатель и главный системный архитектор Smart Legion Lab'
        },
        'doc.ogDescription': {
            en: 'Founder and Chief Systems Architect of Smart Legion Lab. 95 public repositories, libraries on PyPI and crates.io, 8 ecosystems, 4 publications with DOI.',
            ru: 'Основатель и главный системный архитектор Smart Legion Lab. 95 публичных репозиториев, библиотеки на PyPI и crates.io, 8 экосистем, 4 публикации с DOI.'
        },
        'doc.twitterDescription': {
            en: 'Founder of Smart Legion Lab. 95 repositories, libraries on PyPI and crates.io, 8 ecosystems, 4 DOI publications.',
            ru: 'Основатель Smart Legion Lab. 95 репозиториев, библиотеки на PyPI и crates.io, 8 экосистем, 4 публикации с DOI.'
        },

        'hero.role': {
            en: 'Founder and Chief Systems Architect of <strong>Smart Legion Lab</strong>. I take an idea through architecture and a deterministic core to cross-language packages on PyPI and crates.io and to client applications for desktop, web, mobile, CLI and automation. Research is the instrument: it answers what engineering cannot settle by testing alone.',
            ru: 'Основатель и главный системный архитектор <strong>Smart Legion Lab</strong>. Провожу идею через архитектуру и детерминированное ядро к кросс-языковым пакетам в PyPI и crates.io и клиентским приложениям для десктопа, веба, мобильных платформ, CLI и автоматизации. Исследование здесь — инструмент: оно отвечает на вопросы, которые нельзя решить одним тестированием.'
        },
        'hero.badge.role1': { en: 'Founder &amp; Chief Systems Architect', ru: 'Основатель и главный системный архитектор' },
        'hero.badge.role2': { en: 'Full-Stack Developer', ru: 'Full-stack разработчик' },
        'hero.badge.role3': { en: 'Security &amp; Information Theory Researcher', ru: 'Исследователь в области безопасности и теории информации' },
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
            en: 'I founded <strong>Smart Legion Lab</strong> and lead its engineering. A project starts from an idea: what a system, an algorithm or a security model should do better. Then comes the architecture - the structure, the cross-language contracts, the data model and the boundaries of the system - and only after that the code: a deterministic core with tests, packages for other languages and client applications. Research is not the starting point but the instrument of this process, the way to answer questions that engineering alone cannot settle.',
            ru: 'Я основал <strong>Smart Legion Lab</strong> и отвечаю за инженерию в ней. Проект начинается с идеи: что именно система, алгоритм или модель безопасности должны делать лучше. Затем идёт архитектура: структура, кросс-языковые контракты, модель данных и границы системы. И только после этого код: детерминированное ядро с тестами, пакеты для других языков и клиентские приложения. Исследование здесь не отправная точка, а инструмент процесса — способ ответить на вопросы, которые нельзя закрыть одним тестированием.'
        },
        'about.2': {
            en: 'The result is a catalogue of <strong>95 public repositories</strong> across <strong>Python, Rust, JavaScript, C#, Kotlin, Go, Bash and LaTeX</strong>, with libraries published on <strong>PyPI</strong> and <strong>crates.io</strong>, and clients covering desktop, web, Android, CLI, TUI and terminal automation. Cross-language ports share one specification and identical test vectors, and the whole catalogue is released software with documentation, tests and version history.',
            ru: 'Результат — каталог из <strong>95 публичных репозиториев</strong> на <strong>Python, Rust, JavaScript, C#, Kotlin, Go, Bash и LaTeX</strong>, с библиотеками в <strong>PyPI</strong> и <strong>crates.io</strong> и клиентами для десктопа, веба, Android, CLI, TUI и терминальной автоматизации. Кросс-языковые порты опираются на единую спецификацию и общие тестовые векторы, а весь каталог — это выпущенное ПО с документацией, тестами и историей версий.'
        },
        'about.3': {
            en: 'Research follows the same path and supports engineering rather than replacing it. An idea is studied and formalised, the validated result is published in open access on Zenodo with a registered DOI, and the paradigm is delivered as a working reference implementation. Four paradigms are published this way, each with a running implementation in this catalogue.',
            ru: 'Исследование идёт тем же путём и поддерживает инженерию, а не заменяет её. Идея изучается и формализуется, проверенный результат публикуется в открытом доступе на Zenodo с зарегистрированным DOI, а парадигма доводится до работающей эталонной реализации. Так опубликованы четыре парадигмы, и у каждой есть работающая реализация в этом каталоге.'
        },
        'about.4': {
            en: 'I work across the whole stack and take responsibility for the full cycle: architecture, research, implementation, quality assurance, packaging, CI and delivery.',
            ru: 'Работаю на всём стеке и отвечаю за полный цикл: архитектура, исследование, реализация, контроль качества, пакетирование, CI и поставка.'
        },

        'card.what': { en: 'What I Work On', ru: 'Чем занимаюсь' },
        'what.1': {
            en: '<strong>Systems architecture</strong> - ecosystem design, cross-language contracts, modular cores and release pipelines that keep dozens of repositories consistent.',
            ru: '<strong>Системная архитектура</strong> — проектирование экосистем, кросс-языковые контракты, модульные ядра и релизные пайплайны, которые держат десятки репозиториев в согласованном состоянии.'
        },
        'what.2': {
            en: '<strong>Full-stack development</strong> - backends on Django and Flask with Redis-backed storage, desktop GUI applications, web interfaces, Android clients and terminal tools.',
            ru: '<strong>Full-stack разработка</strong> — серверы на Django и Flask с хранилищем на Redis, десктопные GUI, веб-интерфейсы, клиенты для Android и терминальные инструменты.'
        },
        'what.3': {
            en: '<strong>Cross-language libraries</strong> - one specification and one set of test vectors implemented in Python, Rust, Go, C#, Kotlin and JavaScript, packaged for PyPI, crates.io and GitHub releases.',
            ru: '<strong>Кросс-языковые библиотеки</strong> — одна спецификация и один набор тест-векторов, реализованные на Python, Rust, Go, C#, Kotlin и JavaScript и упакованные для PyPI, crates.io и GitHub releases.'
        },
        'what.4': {
            en: '<strong>Quality and delivery</strong> - automated test suites, static analysis, CI pipelines, reproducible builds and published release artefacts.',
            ru: '<strong>Качество и поставка</strong> — автоматические тесты, статический анализ, CI-пайплайны, воспроизводимые сборки и опубликованные артефакты релизов.'
        },
        'what.5': {
            en: '<strong>Security and information theory research</strong> - paradigms for data storage, transmission and protection, and a structural-statistical method for NP-complete problems, each published and implemented.',
            ru: '<strong>Исследования в области безопасности и теории информации</strong> — парадигмы хранения, передачи и защиты данных и структурно-статистический метод для NP-полных задач: каждое направление опубликовано и реализовано.'
        },
        'what.6': {
            en: '<strong>Algorithms and optimisation</strong> - exact branch and bound, heuristics and benchmark frameworks for NP-hard problems, plus deterministic data generators.',
            ru: '<strong>Алгоритмы и оптимизация</strong> — точный метод ветвей и границ, эвристики и фреймворки бенчмарков для NP-сложных задач, а также детерминированные генераторы данных.'
        },
        'what.7': {
            en: '<strong>Machine learning</strong> - multilayer perceptrons written from scratch that train in the browser and ship with Python and Rust ports.',
            ru: '<strong>Машинное обучение</strong> — многослойные перцептроны, написанные с нуля, обучающиеся в браузере и поставляемые с портами на Python и Rust.'
        },
        'what.8': {
            en: '<strong>Security engineering</strong> - zero-storage password systems, TOTP two-factor authentication, SSH key management and automation of repository access.',
            ru: '<strong>Инженерия безопасности</strong> — парольные системы без хранения, двухфакторная аутентификация TOTP, управление SSH-ключами и автоматизация доступа к репозиториям.'
        },

        'card.research': { en: 'Research &amp; Publications', ru: 'Исследования и публикации' },
        'research.intro': {
            en: 'Open access on Zenodo with registered DOIs. The work covers deterministic data regeneration, security through non-storage, structural-statistical optimisation for NP-complete problems and their practical validation.',
            ru: 'Открытый доступ на Zenodo с зарегистрированными DOI. Работы охватывают детерминированную регенерацию данных, безопасность через отказ от хранения, структурно-статистическую оптимизацию NP-полных задач и их практическую проверку.'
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
            en: 'Eight ecosystems are in production, covering password systems, two-factor authentication, repository automation, project and task management, deterministic generators, NP-hard optimisation, machine learning and the research line itself.',
            ru: 'Восемь экосистем находятся в работе: парольные системы, двухфакторная аутентификация, автоматизация репозиториев, управление проектами и задачами, детерминированные генераторы, NP-сложная оптимизация, машинное обучение и сама исследовательская линия.'
        },
        'eco.2': {
            en: 'The relation between repositories is structural, not editorial: clients sit on published cores, cores follow one specification, and ports in other languages share the same behaviour and test vectors. That is what keeps a catalogue of this size maintainable.',
            ru: 'Связи между репозиториями структурные, а не декларативные: клиенты опираются на опубликованные ядра, ядра следуют одной спецификации, а порты на других языках имеют одинаковое поведение и общие тест-векторы. Именно это позволяет держать каталог такого размера в рабочем состоянии.'
        },
        'eco.links': {
            en: '<a href="/ecosystems.html">All ecosystems</a> · <a href="/projects.html">All 95 projects</a> · <a href="/libraries.html">All libraries</a>',
            ru: '<a href="/ecosystems.html">Все экосистемы</a> · <a href="/projects.html">Все 95 проектов</a> · <a href="/libraries.html">Все библиотеки</a>'
        },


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
        'focus.ar1': { en: 'Chief Systems Architect', ru: 'Главный системный архитектор' },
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

        'aside.open': { en: 'Open For', ru: 'Открыт для' },
        'open.1': { en: 'Systems architecture and technical review', ru: 'Системная архитектура и технический аудит' },
        'open.2': { en: 'Research collaborations', ru: 'Исследовательские коллаборации' },
        'open.3': { en: 'Full-cycle development', ru: 'Разработка полного цикла' },
        'open.4': { en: 'Cross-language cores and libraries', ru: 'Кросс-языковые ядра и библиотеки' },
        'open.5': { en: 'Security tooling', ru: 'Инструменты безопасности' },
        'open.6': { en: 'Release engineering and CI', ru: 'Релизная инженерия и CI' },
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
