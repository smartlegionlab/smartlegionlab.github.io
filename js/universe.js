(function() {
    const loadingUI = document.getElementById('loadingUI');
    const sectionCountEl = document.getElementById('sectionCount');
    const pageCountEl = document.getElementById('pageCount');
    const fpsCounterEl = document.getElementById('fpsCounter');

    let isPaused = false;
    const pauseBtn = document.getElementById('pauseBtn');

    const helpBtn = document.getElementById('helpBtn');
    const helpModalOverlay = document.getElementById('helpModalOverlay');
    const helpModalClose = document.getElementById('helpModalClose');
    const helpModalCloseBtn = document.getElementById('helpModalCloseBtn');

    const UNIVERSE_DATA = {
        sun: {
            label: 'Smart Legion Lab',
            url: 'https://smartlegionlab.com/',
            description: 'Smart Legion Lab home page. Start your journey through the universe of projects, libraries and research.'
        },
        planets: [
            {
                name: 'projects',
                label: 'Projects',
                url: 'https://smartlegionlab.com/projects.html',
                description: 'All projects: apps, CLI tools, desktop programs and experiments.',
                moons: [
                    { label: 'smartpasslib', url: 'https://smartlegionlab.com/projects/smartpasslib.html' },
                    { label: 'clipassman', url: 'https://smartlegionlab.com/projects/clipassman.html' },
                    { label: 'clipassgen', url: 'https://smartlegionlab.com/projects/clipassgen.html' },
                    { label: 'smart-2fa-secure', url: 'https://smartlegionlab.com/projects/smart-2fa-secure.html' },
                    { label: 'smart-babylon-library', url: 'https://smartlegionlab.com/projects/smart-babylon-library.html' },
                    { label: 'babylonian-image-library', url: 'https://smartlegionlab.com/projects/babylonian-image-library.html' },
                    { label: 'smart-tsp-solver', url: 'https://smartlegionlab.com/projects/smart-tsp-solver.html' },
                    { label: 'smart-tsp-benchmark', url: 'https://smartlegionlab.com/projects/smart-tsp-benchmark.html' },
                    { label: 'smart-tsp-oracle', url: 'https://smartlegionlab.com/projects/smart-tsp-oracle.html' },
                    { label: 'smart-dynamic-path', url: 'https://smartlegionlab.com/projects/smart-dynamic-path.html' },
                    { label: 'django-smart-dynamic-path', url: 'https://smartlegionlab.com/projects/django-smart-dynamic-path.html' },
                    { label: 'github-ssh-key', url: 'https://smartlegionlab.com/projects/github-ssh-key.html' },
                    { label: 'smartauthen', url: 'https://smartlegionlab.com/projects/smartauthen.html' },
                    { label: 'smartcliapp', url: 'https://smartlegionlab.com/projects/smartcliapp.html' },
                    { label: 'smartrandom', url: 'https://smartlegionlab.com/projects/smartrandom.html' },
                    { label: 'smarttextdecorator', url: 'https://smartlegionlab.com/projects/smarttextdecorator.html' },
                    { label: 'smartprinter', url: 'https://smartlegionlab.com/projects/smartprinter.html' },
                    { label: 'smartpathlibrary', url: 'https://smartlegionlab.com/projects/smartpathlibrary.html' },
                    { label: 'smartexecutorlib', url: 'https://smartlegionlab.com/projects/smartexecutorlib.html' },
                    { label: 'smart-redis-storage', url: 'https://smartlegionlab.com/projects/smart-redis-storage.html' },
                    { label: 'commandex', url: 'https://smartlegionlab.com/projects/commandex.html' },
                    { label: 'commandman', url: 'https://smartlegionlab.com/projects/commandman.html' },
                    { label: 'commandpack', url: 'https://smartlegionlab.com/projects/commandpack.html' },
                    { label: 'climan', url: 'https://smartlegionlab.com/projects/climan.html' },
                    { label: 'smart-pch-tsp', url: 'https://smartlegionlab.com/projects/smart-pch-tsp.html' },
                    { label: 'smart-dynamic-gravity-tsp-rs', url: 'https://smartlegionlab.com/projects/smart-dynamic-gravity-tsp-rs.html' },
                    { label: 'smartpasslib-rs', url: 'https://smartlegionlab.com/projects/smartpasslib-rs.html' },
                    { label: 'smartpasslib-csharp', url: 'https://smartlegionlab.com/projects/smartpasslib-csharp.html' },
                    { label: 'smartpasslib-go', url: 'https://smartlegionlab.com/projects/smartpasslib-go.html' },
                    { label: 'smartpasslib-js', url: 'https://smartlegionlab.com/projects/smartpasslib-js.html' },
                    { label: 'smartpasslib-kotlin', url: 'https://smartlegionlab.com/projects/smartpasslib-kotlin.html' },
                    { label: 'forgejo-sync-manager-core', url: 'https://smartlegionlab.com/projects/forgejo-sync-manager-core.html' },
                    { label: 'smart-repository-manager-core', url: 'https://smartlegionlab.com/projects/smart-repository-manager-core.html' },
                    { label: 'smart-text-randomizer', url: 'https://smartlegionlab.com/projects/smart-text-randomizer.html' },
                    { label: 'name-gender-nn-py', url: 'https://smartlegionlab.com/projects/name-gender-nn-py.html' },
                    { label: 'name-gender-nn-rs', url: 'https://smartlegionlab.com/projects/name-gender-nn-rs.html' }
                ]
            },
            {
                name: 'libraries',
                label: 'Libraries',
                url: 'https://smartlegionlab.com/libraries.html',
                description: 'Reusable libraries and core modules.',
                moons: [
                    { label: 'smartpasslib', url: 'https://smartlegionlab.com/projects/smartpasslib.html' },
                    { label: 'smartpasslib-rs', url: 'https://smartlegionlab.com/projects/smartpasslib-rs.html' },
                    { label: 'smartpasslib-csharp', url: 'https://smartlegionlab.com/projects/smartpasslib-csharp.html' },
                    { label: 'smartpasslib-go', url: 'https://smartlegionlab.com/projects/smartpasslib-go.html' },
                    { label: 'smartpasslib-js', url: 'https://smartlegionlab.com/projects/smartpasslib-js.html' },
                    { label: 'smartpasslib-kotlin', url: 'https://smartlegionlab.com/projects/smartpasslib-kotlin.html' },
                    { label: 'smartcliapp', url: 'https://smartlegionlab.com/projects/smartcliapp.html' },
                    { label: 'smartprinter', url: 'https://smartlegionlab.com/projects/smartprinter.html' },
                    { label: 'smartpathlibrary', url: 'https://smartlegionlab.com/projects/smartpathlibrary.html' },
                    { label: 'smartexecutorlib', url: 'https://smartlegionlab.com/projects/smartexecutorlib.html' },
                    { label: 'smartrandom', url: 'https://smartlegionlab.com/projects/smartrandom.html' },
                    { label: 'smarttextdecorator', url: 'https://smartlegionlab.com/projects/smarttextdecorator.html' },
                    { label: 'smart-redis-storage', url: 'https://smartlegionlab.com/projects/smart-redis-storage.html' },
                    { label: 'smart-babylon-library', url: 'https://smartlegionlab.com/projects/smart-babylon-library.html' },
                    { label: 'babylonian-image-library', url: 'https://smartlegionlab.com/projects/babylonian-image-library.html' },
                    { label: 'commandex', url: 'https://smartlegionlab.com/projects/commandex.html' },
                    { label: 'commandman', url: 'https://smartlegionlab.com/projects/commandman.html' },
                    { label: 'commandpack', url: 'https://smartlegionlab.com/projects/commandpack.html' },
                    { label: 'climan', url: 'https://smartlegionlab.com/projects/climan.html' },
                    { label: 'smartauthen', url: 'https://smartlegionlab.com/projects/smartauthen.html' },
                    { label: 'django-smart-dynamic-path', url: 'https://smartlegionlab.com/projects/django-smart-dynamic-path.html' },
                    { label: 'smart-dynamic-path', url: 'https://smartlegionlab.com/projects/smart-dynamic-path.html' },
                    { label: 'smart-2fa-secure', url: 'https://smartlegionlab.com/projects/smart-2fa-secure.html' },
                    { label: 'smart-tsp-solver', url: 'https://smartlegionlab.com/projects/smart-tsp-solver.html' },
                    { label: 'smart-tsp-benchmark', url: 'https://smartlegionlab.com/projects/smart-tsp-benchmark.html' },
                    { label: 'smart-tsp-oracle', url: 'https://smartlegionlab.com/projects/smart-tsp-oracle.html' },
                    { label: 'smart-pch-tsp', url: 'https://smartlegionlab.com/projects/smart-pch-tsp.html' },
                    { label: 'smart-dynamic-gravity-tsp-rs', url: 'https://smartlegionlab.com/projects/smart-dynamic-gravity-tsp-rs.html' },
                    { label: 'forgejo-sync-manager-core', url: 'https://smartlegionlab.com/projects/forgejo-sync-manager-core.html' },
                    { label: 'smart-repository-manager-core', url: 'https://smartlegionlab.com/projects/smart-repository-manager-core.html' },
                    { label: 'github-ssh-key', url: 'https://smartlegionlab.com/projects/github-ssh-key.html' },
                    { label: 'smart-text-randomizer', url: 'https://smartlegionlab.com/projects/smart-text-randomizer.html' }
                ]
            },
            {
                name: 'ecosystems',
                label: 'Ecosystems',
                url: 'https://smartlegionlab.com/ecosystems.html',
                description: 'Groups of projects that work together.',
                moons: [
                    { label: 'Smart Passwords Ecosystem', url: 'https://smartlegionlab.com/ecosystems/smart-passwords-ecosystem.html' },
                    { label: 'Deterministic Ecosystem', url: 'https://smartlegionlab.com/ecosystems/deterministic-ecosystem.html' },
                    { label: 'Repository Management Ecosystem', url: 'https://smartlegionlab.com/ecosystems/repository-management-ecosystem.html' },
                    { label: '2FA Management Ecosystem', url: 'https://smartlegionlab.com/ecosystems/2fa-management-ecosystem.html' },
                    { label: 'NP Problem Ecosystem', url: 'https://smartlegionlab.com/ecosystems/np-problem-ecosystem.html' },
                    { label: 'Research Ecosystem', url: 'https://smartlegionlab.com/ecosystems/research-ecosystem.html' },
                    { label: 'Todo Ecosystem', url: 'https://smartlegionlab.com/ecosystems/todo-ecosystem.html' }
                ]
            },
            {
                name: 'applications',
                label: 'Applications',
                url: 'https://smartlegionlab.com/applications.html',
                description: 'Ready-to-use applications for desktop, mobile and web.',
                moons: [
                    { label: 'Smart Social Network', url: 'https://smartlegionlab.com/projects/smart-social-network.html' },
                    { label: 'Smart Password Manager (Desktop)', url: 'https://smartlegionlab.com/projects/smart-password-manager-desktop.html' },
                    { label: 'Smart Password Manager (Android)', url: 'https://smartlegionlab.com/projects/smart-password-manager-android.html' },
                    { label: 'Smart Password Manager (Web)', url: 'https://smartlegionlab.com/projects/smart-password-manager-web.html' },
                    { label: 'Smart Password Manager (C# Desktop)', url: 'https://smartlegionlab.com/projects/smart-password-manager-csharp-desktop.html' },
                    { label: 'Smart Password Manager (C# CLI)', url: 'https://smartlegionlab.com/projects/smart-password-manager-csharp-cli.html' },
                    { label: 'Smart Password Generator (C# CLI)', url: 'https://smartlegionlab.com/projects/smart-password-generator-csharp-cli.html' },
                    { label: 'Smart Password Generator (C#)', url: 'https://smartlegionlab.com/projects/smart-password-generator.html' },
                    { label: 'CliPassMan', url: 'https://smartlegionlab.com/projects/clipassman.html' },
                    { label: 'CliPassGen', url: 'https://smartlegionlab.com/projects/clipassgen.html' },
                    { label: 'Smart Repository Manager (GUI)', url: 'https://smartlegionlab.com/projects/smart-repository-manager-gui.html' },
                    { label: 'Smart Repository Manager (CLI)', url: 'https://smartlegionlab.com/projects/smart-repository-manager-cli.html' },
                    { label: 'Forgejo Sync Manager (GUI)', url: 'https://smartlegionlab.com/projects/forgejo-sync-manager-gui.html' },
                    { label: 'Forgejo Sync Manager (CLI)', url: 'https://smartlegionlab.com/projects/forgejo-sync-manager-cli.html' },
                    { label: 'Smart 2FA Manager (Desktop)', url: 'https://smartlegionlab.com/projects/smart-2fa-manager-desktop.html' },
                    { label: 'Smart 2FA Manager (Android)', url: 'https://smartlegionlab.com/projects/smart-2fa-manager-android.html' },
                    { label: 'Smart 2FA Manager (CLI)', url: 'https://smartlegionlab.com/projects/smart-2fa-manager-cli.html' },
                    { label: 'Smart 2FA Manager (Bash)', url: 'https://smartlegionlab.com/projects/smart-2fa-manager-bash.html' },
                    { label: 'Smart Project Manager', url: 'https://smartlegionlab.com/projects/smart-project-manager.html' },
                    { label: 'Smart Task Manager', url: 'https://smartlegionlab.com/projects/smart-task-manager.html' },
                    { label: 'Smart File Duplicate Manager (GUI)', url: 'https://smartlegionlab.com/projects/smart-file-duplicate-manager.html' },
                    { label: 'Smart File Duplicate Manager (Rust)', url: 'https://smartlegionlab.com/projects/smart-file-duplicate-manager-rs.html' },
                    { label: 'GitHub Repos Backup Tools', url: 'https://smartlegionlab.com/projects/github-repos-backup-tools.html' },
                    { label: 'GitHub SSH Key Manager', url: 'https://smartlegionlab.com/projects/github-ssh-key.html' },
                    { label: 'TODO App (CLI)', url: 'https://smartlegionlab.com/projects/todo-app-cli.html' },
                    { label: 'Smart Pip Collector', url: 'https://smartlegionlab.com/projects/smart-pip-collector.html' },
                    { label: 'Personal Telegram Bot', url: 'https://smartlegionlab.com/projects/personal-telegram-bot.html' },
                    { label: 'Todo App Telegram Bot', url: 'https://smartlegionlab.com/projects/todo-app-tg-bot.html' },
                    { label: 'Smart ToDo App (Desktop)', url: 'https://smartlegionlab.com/projects/smart-todo-app-desktop.html' },
                    { label: 'Smart ToDo App (Web)', url: 'https://smartlegionlab.com/projects/smart-todo-app-local.html' },
                    { label: 'Smart Bug Tracker', url: 'https://smartlegionlab.com/projects/smart-bug-tracker.html' },
                    { label: 'GitHub Repos Downloader', url: 'https://smartlegionlab.com/projects/github-repos-downloader.html' },
                    { label: 'Smart Guitar Tuner (Android)', url: 'https://smartlegionlab.com/projects/smart-guitar-tuner-android.html' },
                    { label: 'CLI Files Manager', url: 'https://smartlegionlab.com/projects/cli-files-manager.html' },
                    { label: 'CLI ToDo Manager', url: 'https://smartlegionlab.com/projects/cli-todo-manager.html' },
                    { label: 'Simple Social Network', url: 'https://smartlegionlab.com/projects/simple-social-network.html' },
                    { label: 'QR Code Scanner', url: 'https://smartlegionlab.com/projects/qr-code-scanner.html' },
                    { label: 'Android Todo App', url: 'https://smartlegionlab.com/projects/android-todo-app.html' },
                    { label: 'Smart Notebook', url: 'https://smartlegionlab.com/projects/smart-notebook.html' },
                    { label: 'ToDo App (Web)', url: 'https://smartlegionlab.com/projects/todo-app-web-version.html' },
                    { label: 'Get SSH IP Bot', url: 'https://smartlegionlab.com/projects/get-ssh-ip.html' },
                    { label: 'Official TG Bot', url: 'https://smartlegionlab.com/projects/official-tg-bot.html' },
                    { label: 'Calculator', url: 'https://smartlegionlab.com/projects/calculator.html' },
                    { label: 'Snake', url: 'https://smartlegionlab.com/projects/snake.html' },
                    { label: 'GitHub Explorer', url: 'https://smartlegionlab.com/projects/github-explorer.html' },
                    { label: 'GitHubInformer', url: 'https://smartlegionlab.com/projects/githubinformer.html' },
                    { label: 'Web App TG Bot', url: 'https://smartlegionlab.com/projects/web-app-tg-bot.html' },
                    { label: 'QR Codes Gen', url: 'https://smartlegionlab.com/projects/qr-codes-gen.html' },
                    { label: 'OutputDecorator', url: 'https://smartlegionlab.com/projects/outputdecorator.html' },
                    { label: 'GitHub Open Repos Copy Manager', url: 'https://smartlegionlab.com/projects/github-open-repos-copy-manager.html' }
                ]
            },
            {
                name: 'team',
                label: 'Team',
                url: 'https://smartlegionlab.com/team.html',
                description: 'People behind Smart Legion Lab.',
                moons: [
                    { label: 'Smart Legion Lab profile', url: 'https://smartlegionlab.com/profiles/smartlegionlab.html' },
                    { label: 'Aixandrolab profile', url: 'https://smartlegionlab.com/profiles/aixandrolab.html' }
                ]
            },
            {
                name: 'articles',
                label: 'Articles',
                url: 'https://smartlegionlab.com/articles.html',
                description: 'Articles and essays.',
                moons: [
                    { label: 'Pointer-Based Security Paradigm', url: 'https://smartlegionlab.com/articles/pointer-based-security-paradigm-article.html' },
                    { label: 'Local Data Regeneration Paradigm', url: 'https://smartlegionlab.com/articles/local-data-regeneration-paradigm-article.html' },
                    { label: 'Deterministic Game Engine', url: 'https://smartlegionlab.com/articles/deterministic-game-engine-tech-report-article.html' },
                    { label: 'Position-Candidate-Hypothesis', url: 'https://smartlegionlab.com/articles/position-candidate-hypothesis-paradigm-article.html' }
                ]
            },
            {
                name: 'research',
                label: 'Research',
                url: 'https://smartlegionlab.com/research.html',
                description: 'Research papers and paradigms.',
                moons: [
                    { label: 'Pointer-Based Security Paradigm', url: 'https://smartlegionlab.com/research/pointer-based-security-paradigm.html' },
                    { label: 'Local Data Regeneration Paradigm', url: 'https://smartlegionlab.com/research/local-data-regeneration-paradigm.html' },
                    { label: 'Deterministic Game Engine', url: 'https://smartlegionlab.com/research/deterministic-game-engine-tech-report.html' },
                    { label: 'Position-Candidate-Hypothesis', url: 'https://smartlegionlab.com/research/position-candidate-hypothesis-paradigm.html' }
                ]
            }
        ]
    };

    function openHelpModal() { helpModalOverlay.classList.add('active'); if (controls) controls.autoRotate = false; }
    function closeHelpModal() { helpModalOverlay.classList.remove('active'); if (controls && !isPaused) controls.autoRotate = true; }
    if (helpBtn) helpBtn.addEventListener('click', openHelpModal);
    if (helpModalClose) helpModalClose.addEventListener('click', closeHelpModal);
    if (helpModalCloseBtn) helpModalCloseBtn.addEventListener('click', closeHelpModal);
    if (helpModalOverlay) helpModalOverlay.addEventListener('click', (e) => { if (e.target === helpModalOverlay) closeHelpModal(); });

    function buildGraph() {
        const nodes = [];
        const edges = [];
        const sun = UNIVERSE_DATA.sun;
        const rootId = 'root';
        nodes.push({ id: rootId, label: sun.label, group: 'root', url: sun.url, description: sun.description });

        const sectionColors = [0x0b5ed7, 0x0d6efd, 0x1f6feb, 0x2f81f7, 0x3b82f6, 0x5aa7ff, 0x4d96ff, 0x7ab3ff];
        const hasRing = [false, true, false, true, true, false, true, false];
        const orbitRadii = [7, 10, 13, 16, 19, 22, 25];

        UNIVERSE_DATA.planets.forEach((planet, idx) => {
            const sectionId = 'sec_' + planet.name;
            const color = sectionColors[idx % sectionColors.length];
            const ring = hasRing[idx % hasRing.length];
            const radius = orbitRadii[idx % orbitRadii.length];
            const size = 0.7 + (idx % 3) * 0.25;
            nodes.push({ id: sectionId, label: planet.label, group: 'section', url: planet.url, description: planet.description, size: size, orbitRadius: radius, color: color, hasRing: ring });
            edges.push({ from: rootId, to: sectionId });
            (planet.moons || []).forEach(moon => {
                const nodeId = 'node_' + moon.url.replace(/[^a-zA-Z0-9]/g, '_');
                nodes.push({ id: nodeId, label: moon.label, group: 'page', url: moon.url, fullLabel: moon.label, description: moon.description || ('Page: ' + moon.label) });
                edges.push({ from: sectionId, to: nodeId });
            });
        });
        return { nodes, edges };
    }

    let scene, camera, renderer, controls;
    let sectionObjects = [], sectionData = [], pageData = [], orbitLines = [], labelObjects = [];
    let stars, belt = null;
    let comets = [], nebulae = [], cometSpawnT = 60;
    let aliens = [], alienSpawnT = 750, impacts = [], impactSpawnT = 750, fx = [];
    let raycaster, mouse;
    let ships = [], shipTargets = [], clickableObjects = [];
    let allNodes = [], allSections = [], allPages = [];

    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const modalIcon = document.getElementById('modalIcon');
    const modalType = document.getElementById('modalType');
    const modalTitle = document.getElementById('modalTitle');
    const modalUrl = document.getElementById('modalUrl');
    const modalDesc = document.getElementById('modalDesc');
    const modalGoBtn = document.getElementById('modalGoBtn');
    const modalBackBtn = document.getElementById('modalBackBtn');

    const historyData = { 'Aixandrolab': [], 'SmartLegionLab': [], 'You': [] };
    const userColors = { 'Aixandrolab': '#7aa2ff', 'SmartLegionLab': '#4d96ff', 'You': '#0d6efd' };
    const userInfo = {
        'Aixandrolab': { name: 'Aixandrolab', url: 'https://github.com/aixandrolab', description: 'AI researcher and developer' },
        'SmartLegionLab': { name: 'Smart Legion Lab', url: 'https://github.com/smartlegionlab', description: 'Open source community' },
        'You': { name: 'You', url: '#', description: 'Space traveler' }
    };
    let historyOpen = { 'You': true, 'Aixandrolab': false, 'SmartLegionLab': false };

    let historyEntryCounter = 0, clickTimer = null, clickTarget = null;
    document.getElementById('currentYear').textContent = new Date().getFullYear();

    let touchStartTime = 0, touchStartPos = { x: 0, y: 0 }, lastTime = 0;

    function togglePause() {
        isPaused = !isPaused;
        if (isPaused) { pauseBtn.innerHTML = '<i class="bi bi-play-fill me-1"></i>Play'; pauseBtn.classList.add('paused'); if (controls) controls.autoRotate = false; }
        else { pauseBtn.innerHTML = '<i class="bi bi-pause-fill me-1"></i>Pause'; pauseBtn.classList.remove('paused'); if (controls) controls.autoRotate = true; }
    }
    pauseBtn.addEventListener('click', togglePause);

    function addHistoryEntry(userName, target) {
        if (!historyData[userName]) return;
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const entry = { id: ++historyEntryCounter, target, time: timeStr, timestamp: now.getTime(), label: target.userData.fullLabel || target.userData.label, url: target.userData.url, type: target.userData.type, group: target.userData.group };
        historyData[userName].push(entry);
        renderHistory();
    }

    function renderHistory() {
        const accordion = document.getElementById('historyAccordion');
        if (!accordion) return;
        let html = '';
        const userNames = ['You', 'Aixandrolab', 'SmartLegionLab'];
        userNames.forEach(name => {
            const entries = historyData[name] || [];
            const color = userColors[name] || '#ffffff';
            html += `
                <div class="accordion-item">
                    <div class="accordion-header">
                        <button class="accordion-button" onclick="toggleHistory('${name}')" style="color:${color};">
                            <span><span class="user-dot" style="background:${color};"></span>${name}</span>
                            <span class="badge-count">${entries.length}</span>
                        </button>
                    </div>
                    <div class="accordion-body" id="history_${name}">
                        ${entries.length === 0 ? '<div class="history-empty">No visits yet...</div>' : ''}
                        ${entries.slice().reverse().map(entry => `
                            <div class="history-item" onclick="travelToHistory('${name}', ${historyData[name].indexOf(entry)})" title="Click to travel">
                                <span><span class="type-icon" style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${color};"></span>${entry.label}</span>
                                <span class="time">${entry.time}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>`;
        });
        accordion.innerHTML = html;
        userNames.forEach(name => {
            const body = document.getElementById('history_' + name);
            if (body) body.style.display = historyOpen[name] ? 'block' : 'none';
        });
    }

    window.toggleHistory = function(name) {
        historyOpen[name] = !historyOpen[name];
        const body = document.getElementById('history_' + name);
        if (body) body.style.display = historyOpen[name] ? 'block' : 'none';
    };

    window.travelToHistory = function(userName, entryIndex) {
        const entries = historyData[userName];
        if (!entries || !entries[entryIndex]) return;
        const entry = entries[entryIndex];
        const targetObj = findObjectByUrl(entry.url);
        if (!targetObj) { console.warn('Target not found:', entry.url); return; }
        openModal(targetObj.userData);
        const playerShip = ships.find(s => s.userData.isPlayer);
        if (playerShip && targetObj.userData.group !== 'root') {
            if (playerShip.userData.currentTarget !== targetObj) movePlayerTo(targetObj);
            else { playerShip.userData.phase = 'hold'; playerShip.userData.target = null; }
        }
    };

    function findObjectByUrl(url) {
        for (const obj of clickableObjects) if (obj.userData && obj.userData.url === url) return obj;
        return null;
    }

    function glowTexture(colorHex) {
        const canvas = document.createElement('canvas');
        canvas.width = 64; canvas.height = 64;
        const ctx = canvas.getContext('2d');
        const col = new THREE.Color(colorHex);
        const r = Math.floor(col.r * 255), g = Math.floor(col.g * 255), b = Math.floor(col.b * 255);
        const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',1)');
        grad.addColorStop(0.25, 'rgba(' + r + ',' + g + ',' + b + ',0.6)');
        grad.addColorStop(0.55, 'rgba(' + r + ',' + g + ',' + b + ',0.18)');
        grad.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = grad; ctx.fillRect(0, 0, 64, 64);
        return new THREE.CanvasTexture(canvas);
    }

    function makeGlow(colorHex, opacity) {
        return new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(colorHex), transparent: true, opacity: opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
    }

    function createStarTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 32; canvas.height = 32;
        const ctx = canvas.getContext('2d');
        const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
        grad.addColorStop(0, 'rgba(255,255,255,1)');
        grad.addColorStop(0.25, 'rgba(214,228,255,0.9)');
        grad.addColorStop(0.55, 'rgba(112,150,255,0.25)');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad; ctx.fillRect(0, 0, 32, 32);
        return new THREE.CanvasTexture(canvas);
    }

    function createPlanetTexture(baseHex) {
        const c = document.createElement('canvas');
        c.width = 256; c.height = 128;
        const g = c.getContext('2d');
        const base = new THREE.Color(baseHex);
        const hsl = base.getHSL({});
        g.clearRect(0, 0, 256, 128);
        const bands = 4 + Math.floor(Math.random() * 3);
        for (let i = 0; i < bands; i++) {
            const y0 = (i / bands) * 128, y1 = ((i + 1) / bands) * 128;
            const l = Math.min(0.85, Math.max(0.12, hsl.l * (0.7 + Math.random() * 0.55)));
            g.fillStyle = '#' + new THREE.Color().setHSL(hsl.h, Math.min(0.8, hsl.s + 0.1), l).getHexString();
            g.fillRect(0, y0, 256, y1 - y0 + 1);
        }
        for (let i = 0; i < 1500; i++) {
            const x = Math.random() * 256, y = Math.random() * 128, r = Math.random() * 1.6 + 0.3, a = Math.random() * 0.22;
            g.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,' + a + ')' : 'rgba(0,0,0,' + (a * 0.6) + ')';
            g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
        }
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = THREE.RepeatWrapping;
        return tex;
    }

    function initScene() {
        const container = document.getElementById('canvas-container');
        scene = new THREE.Scene();
        scene.background = new THREE.Color(0x04070f);
        camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 500);
        camera.position.set(30, 25, 40);
        camera.lookAt(0, 0, 0);
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.2));
        renderer.shadowMap.enabled = false;
        container.appendChild(renderer.domElement);

        controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true; controls.dampingFactor = 0.08;
        controls.rotateSpeed = 0.6; controls.zoomSpeed = 1.2;
        controls.autoRotate = true; controls.autoRotateSpeed = 0.3;
        controls.target.set(0, 0, 0); controls.minDistance = 15; controls.maxDistance = 80;

        scene.add(new THREE.AmbientLight(0x223355, 0.5));
        const dir1 = new THREE.DirectionalLight(0xbfd8ff, 0.8); dir1.position.set(15, 25, 15); scene.add(dir1);
        const dir2 = new THREE.DirectionalLight(0x4488ff, 0.4); dir2.position.set(-15, -10, -15); scene.add(dir2);
        const pl = new THREE.PointLight(0x4d96ff, 1.4, 45); pl.position.set(0, 0, 0); scene.add(pl);

        createStars();
        createAsteroidBelt();
        createNebulae();
        createComets();

        raycaster = new THREE.Raycaster();
        mouse = new THREE.Vector2();
        setupInteraction();
        setupResize();
        setupModal();
        animate(0);
    }

    function createStars() {
        const starTexture = createStarTexture();
        const farCount = 1100;
        const farGeo = new THREE.BufferGeometry();
        const pos = new Float32Array(farCount * 3), col = new Float32Array(farCount * 3), siz = new Float32Array(farCount);
        const farCols = [new THREE.Color(0xffffff), new THREE.Color(0xcfe4ff), new THREE.Color(0x7ab3ff), new THREE.Color(0x4d96ff), new THREE.Color(0x0d6efd)];
        for (let i = 0; i < farCount; i++) {
            const r = 45 + Math.random() * 190, theta = Math.random() * Math.PI * 2, phi = Math.acos((Math.random() * 2) - 1);
            pos[i*3] = Math.sin(phi) * Math.cos(theta) * r;
            pos[i*3+1] = Math.sin(phi) * Math.sin(theta) * r * 0.8;
            pos[i*3+2] = Math.cos(phi) * r;
            const c = farCols[(Math.random() * farCols.length) | 0], bright = 0.55 + Math.random() * 0.45;
            col[i*3] = c.r * bright; col[i*3+1] = c.g * bright; col[i*3+2] = c.b * bright;
            siz[i] = 0.12 + Math.random() * 0.5;
        }
        farGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        farGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
        farGeo.setAttribute('size', new THREE.BufferAttribute(siz, 1));
        const farMat = new THREE.PointsMaterial({ size: 0.35, map: starTexture, vertexColors: true, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, sizeAttenuation: true, depthWrite: false });
        stars = new THREE.Points(farGeo, farMat);
        scene.add(stars);

        const brightMats = [glowTexture(0x4d96ff), glowTexture(0x7ab3ff), glowTexture(0xffffff), glowTexture(0x0d6efd)];
        for (let i = 0; i < 60; i++) {
            const r = 50 + Math.random() * 150, theta = Math.random() * Math.PI * 2, phi = Math.acos((Math.random() * 2) - 1);
            const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: brightMats[(Math.random() * 4) | 0], transparent: true, opacity: 0.5 + Math.random() * 0.45, depthWrite: false, blending: THREE.AdditiveBlending }));
            const sc = 0.6 + Math.random() * 1.4;
            sp.scale.set(sc, sc, 1);
            sp.position.set(Math.sin(phi) * Math.cos(theta) * r, Math.sin(phi) * Math.sin(theta) * r * 0.8, Math.cos(phi) * r);
            scene.add(sp);
        }
    }

    function createAsteroidBelt() {
        const count = 1800;
        const geo = new THREE.BufferGeometry();
        const pos = new Float32Array(count * 3);
        const col = new Float32Array(count * 3);
        const colC = new THREE.Color(0x9fb6d4);
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const r = 21 + Math.random() * 6;
            const y = (Math.random() - 0.5) * 2.6;
            pos[i*3] = Math.cos(angle) * r;
            pos[i*3+1] = y;
            pos[i*3+2] = Math.sin(angle) * r;
            const b = 0.55 + Math.random() * 0.45;
            col[i*3] = colC.r * b; col[i*3+1] = colC.g * b; col[i*3+2] = colC.b * b;
        }
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
        const mat = new THREE.PointsMaterial({
            color: 0xffffff, vertexColors: true, size: 0.28,
            map: createStarTexture(), transparent: true, opacity: 0.75,
            blending: THREE.AdditiveBlending, sizeAttenuation: true, depthWrite: false
        });
        belt = new THREE.Points(geo, mat);
        scene.add(belt);
    }

    function createNebulaTexture(colorHex) {
        const canvas = document.createElement('canvas');
        canvas.width = 512; canvas.height = 512;
        const ctx = canvas.getContext('2d');
        const col = new THREE.Color(colorHex);
        const g = ctx.createRadialGradient(256, 256, 0, 256, 256, 256);
        g.addColorStop(0, 'rgba(' + (col.r*255|0) + ',' + (col.g*255|0) + ',' + (col.b*255|0) + ',0.5)');
        g.addColorStop(0.4, 'rgba(' + (col.r*255|0) + ',' + (col.g*255|0) + ',' + (col.b*255|0) + ',0.18)');
        g.addColorStop(0.7, 'rgba(' + (col.r*255|0) + ',' + (col.g*255|0) + ',' + (col.b*255|0) + ',0.05)');
        g.addColorStop(1, 'rgba(' + (col.r*255|0) + ',' + (col.g*255|0) + ',' + (col.b*255|0) + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 512, 512);
        return new THREE.CanvasTexture(canvas);
    }

    function createNebulae() {
        const cols = [0x0d6efd, 0x1f6feb, 0x4d96ff];
        cols.forEach(colorHex => {
            const sp = new THREE.Sprite(new THREE.SpriteMaterial({
                map: createNebulaTexture(colorHex),
                transparent: true,
                opacity: 0.16,
                depthWrite: false,
                blending: THREE.AdditiveBlending
            }));
            const sc = 150 + Math.random() * 60;
            sp.scale.set(sc, sc, 1);
            const r = 55 + Math.random() * 35, theta = Math.random() * Math.PI * 2, phi = Math.acos((Math.random() * 2) - 1);
            sp.position.set(Math.sin(phi) * Math.cos(theta) * r, Math.sin(phi) * Math.sin(theta) * r * 0.7, Math.cos(phi) * r);
            sp.userData = { base: 0.16, phase: Math.random() * Math.PI * 2, speed: 0.1 };
            scene.add(sp);
            nebulae.push(sp);
        });
    }

    function spawnComet() {
        const group = new THREE.Group();
        const head = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(0x4d96ff), color: 0xa8c8ff, transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending }));
        head.scale.set(0.5, 0.5, 1); group.add(head);
        const L = 14, pts = [], cols = [], tailCol = new THREE.Color(0x0d6efd);
        for (let j = 0; j <= 14; j++) {
            const t = j / 14;
            pts.push(new THREE.Vector3(0, 0, -t * L));
            const c = tailCol.clone().multiplyScalar(Math.max(0, 1 - t * 0.95));
            cols.push(c.r, c.g, c.b);
        }
        const tailGeo = new THREE.BufferGeometry().setFromPoints(pts);
        tailGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
        group.add(new THREE.Line(tailGeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending })));
        const vel = new THREE.Vector3(
            Math.sin(Math.random() * 6.28) * (Math.random() * 2 - 1),
            (Math.random() * 2 - 1) * 0.7,
            Math.cos(Math.random() * 6.28) * (Math.random() * 2 - 1)
        ).normalize();
        group.userData = { vel, speed: 0.4 + Math.random() * 0.3 };
        const r = 25 + Math.random() * 35, a = Math.random() * 6.28, b = Math.acos((Math.random() * 2) - 1);
        group.position.set(Math.sin(b) * Math.cos(a) * r, Math.sin(b) * Math.sin(a) * r * 0.7, Math.cos(b) * r);
        scene.add(group);
        comets.push(group);
    }

    function createComets() {
        spawnComet();
        cometSpawnT = 120;
    }

    function updateComets(delta) {
        cometSpawnT -= delta;
        if (cometSpawnT <= 0 && comets.length < 2) { spawnComet(); cometSpawnT = 120 + Math.random() * 60; }

        const axisZ = new THREE.Vector3(0, 0, 1);
        for (let i = comets.length - 1; i >= 0; i--) {
            const c = comets[i];
            const v = c.userData.vel;
            c.position.addScaledVector(v, c.userData.speed * delta);
            c.quaternion.setFromUnitVectors(axisZ, v);
            if (c.position.length() > 95) {
                scene.remove(c);
                comets.splice(i, 1);
            }
        }
    }

    function updateNebulae(delta) {
        for (let i = 0; i < nebulae.length; i++) {
            const n = nebulae[i];
            n.userData.phase += n.userData.speed * 0.01 * delta;
            n.material.opacity = n.userData.base * (0.85 + 0.15 * Math.sin(n.userData.phase));
        }
    }

    function createSectionMesh(color, size, emissiveIntensity, hasRing) {
        const group = new THREE.Group();
        const tex = createPlanetTexture(color);
        group.add(new THREE.Mesh(new THREE.SphereGeometry(size, 24, 20), new THREE.MeshPhongMaterial({ map: tex, color: 0xffffff, emissive: color, emissiveIntensity: emissiveIntensity || 0.15, shininess: 60, specular: 0x334466 })));
        group.add(new THREE.Mesh(new THREE.SphereGeometry(size * 1.12, 20, 16), new THREE.MeshPhongMaterial({ color: color, transparent: true, opacity: 0.1, side: THREE.BackSide, blending: THREE.AdditiveBlending })));
        const halo = makeGlow(color, 0.5); halo.scale.set(size * 4.2, size * 4.2, 1); group.add(halo);
        if (hasRing) {
            const ringColor = new THREE.Color(color); ringColor.offsetHSL(0, -0.15, 0.3);
            const ring = new THREE.Mesh(new THREE.TorusGeometry(size * 1.7, size * 0.13, 8, 40), new THREE.MeshPhongMaterial({ color: ringColor, transparent: true, opacity: 0.28, side: THREE.DoubleSide, emissive: ringColor, emissiveIntensity: 0.06 }));
            ring.rotation.x = Math.PI / 2; group.add(ring);
            const ring2 = new THREE.Mesh(new THREE.TorusGeometry(size * 1.95, size * 0.06, 6, 40), new THREE.MeshPhongMaterial({ color: 0x7ab3ff, transparent: true, opacity: 0.14, side: THREE.DoubleSide, emissive: 0x7ab3ff, emissiveIntensity: 0.05 }));
            ring2.rotation.x = Math.PI / 2; ring2.rotation.z = 0.15; group.add(ring2);
        }
        return group;
    }

    function createPageMesh(pageColor, pageSize, sectionSize) {
        const group = new THREE.Group();
        const finalSize = Math.max(0.05, Math.min(pageSize, sectionSize * 0.1));
        const color = new THREE.Color(pageColor);
        color.offsetHSL((Math.random() - 0.5) * 0.28, 0.25 + Math.random() * 0.5, 0.15 + Math.random() * 0.45);
        const mesh = new THREE.Mesh(new THREE.SphereGeometry(finalSize, 10, 8), new THREE.MeshPhongMaterial({ color, emissive: color, emissiveIntensity: 0.16, transparent: true, opacity: 0.97, shininess: 40, specular: 0x223355 }));
        mesh.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
        group.add(mesh);
        if (Math.random() < 0.16) { const glow = makeGlow(color, 0.5); glow.scale.set(finalSize * 5, finalSize * 5, 1); group.add(glow); }
        return group;
    }

    function createLabel(text, color, scale) {
        scale = scale || 1;
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const width = Math.max(512, text.length * 18), height = 128;
        canvas.width = width; canvas.height = height;
        let fontSize = 40; if (text.length > 20) fontSize = 32; if (text.length > 30) fontSize = 26; if (text.length > 40) fontSize = 20;
        ctx.font = 'Bold ' + fontSize + 'px "Segoe UI", system-ui, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 15; ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(0,0,0,0.85)';
        ctx.strokeText(text, canvas.width / 2, canvas.height / 2);
        ctx.fillStyle = color; ctx.fillText(text, canvas.width / 2, canvas.height / 2);
        ctx.shadowColor = color; ctx.shadowBlur = 26; ctx.globalAlpha = 0.25; ctx.fillText(text, canvas.width / 2, canvas.height / 2); ctx.globalAlpha = 1;
        const material = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending });
        const sprite = new THREE.Sprite(material);
        const scaleX = Math.max(4, text.length * 0.25);
        sprite.scale.set(scaleX * scale, 1 * scale, 1);
        return sprite;
    }

    function openUserModal(userName) {
        const info = userInfo[userName]; if (!info) return;
        const color = userColors[userName] || '#0d6efd';
        modalIcon.textContent = '•'; modalIcon.style.color = color;
        modalType.textContent = 'User'; modalType.style.color = color; modalType.style.borderColor = color;
        modalTitle.textContent = info.name; modalUrl.textContent = info.url;
        modalDesc.textContent = info.description || 'Space traveler exploring the universe.';
        modalGoBtn.href = info.url || '#'; modalGoBtn.textContent = 'Visit Profile';
        modalOverlay.classList.add('active');
        if (!isPaused) controls.autoRotate = false;
    }

    function createShuttle(color, label) {
        const group = new THREE.Group();
        const bodyMat = new THREE.MeshPhongMaterial({ color, emissive: color, emissiveIntensity: 0.35, shininess: 90, specular: 0x88bbff });
        const darkMat = new THREE.MeshPhongMaterial({ color: 0x223355, emissive: 0x223355, emissiveIntensity: 0.2 });
        const body = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.17, 0.52, 10), bodyMat); body.rotation.x = Math.PI / 2; group.add(body);
        const nose = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.22, 10), bodyMat); nose.rotation.x = Math.PI / 2; nose.position.z = 0.37; group.add(nose);
        const cockpit = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), new THREE.MeshBasicMaterial({ color: 0xa8c8ff })); cockpit.position.set(0, 0.13, 0.04); group.add(cockpit);
        const w1 = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.012, 0.16), bodyMat); w1.position.set(0.16, -0.03, -0.14); group.add(w1);
        const w2 = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.012, 0.16), bodyMat); w2.position.set(-0.16, -0.03, -0.14); group.add(w2);
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.16, 0.12), darkMat); fin.position.set(0, 0.08, -0.24); group.add(fin);
        const engine = makeGlow(0x0d6efd, 0.95); engine.scale.set(0.24, 0.24, 1); engine.position.z = -0.34; group.add(engine);
        const tail = makeGlow(0x4d96ff, 0.45); tail.scale.set(0.16, 0.7, 1); tail.position.z = -0.6; group.add(tail);
        const halo = makeGlow(color, 0.22); halo.scale.set(0.9, 0.9, 1); group.add(halo);
        group.userData.glowPulse = Math.random() * Math.PI * 2;
        if (label) { const lb = createLabel(label, '#ffffff', 0.35); lb.position.set(0, 0.7, 0); group.add(lb); }
        group.scale.setScalar(1.2);
        return group;
    }

    function makeAlienShip() {
        const group = new THREE.Group();
        const hullMat = new THREE.MeshPhongMaterial({ color: 0x8aa0c0, emissive: 0x334455, emissiveIntensity: 0.35, shininess: 50 });
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 9), hullMat); body.scale.set(1, 0.4, 0.7); group.add(body);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.04, 6, 18), new THREE.MeshPhongMaterial({ color: 0x4466aa, emissive: 0x4466aa, emissiveIntensity: 0.3, transparent: true, opacity: 0.7 })); ring.rotation.x = Math.PI / 2; group.add(ring);
        const dome = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff5a6e })); dome.position.set(0, 0.14, 0); group.add(dome);
        const glow = makeGlow(0xff5a6e, 0.5); glow.scale.set(0.9, 0.9, 1); group.add(glow);
        group.scale.setScalar(1.5);
        return group;
    }

    function makeCatTail(furMat, stripeMat) {
        const g = new THREE.Group();
        const shape = [
            [0,    0.14, -0.18],
            [0.02, 0.20, -0.30],
            [0.04, 0.26, -0.40],
            [0.07, 0.29, -0.50],
            [0.12, 0.27, -0.60],
            [0.16, 0.23, -0.66]
        ];
        const pts = shape.map(p => new THREE.Vector3(p[0], p[1], p[2]));
        const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
        const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.022, 8, false), furMat);
        g.add(tube);
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 6), stripeMat);
        tip.position.copy(curve.getPoint(1));
        g.add(tip);
        return g;
    }

    function makeArrivalSubject() {
        const g = new THREE.Group();
        const fur = 0xd98b3a, furDark = 0xb06a22, cream = 0xffe6c2, pink = 0xf2a3b0;
        const furMat = new THREE.MeshPhongMaterial({ color: fur, emissive: fur, emissiveIntensity: 0.18, shininess: 30, specular: 0x332211 });
        const stripeMat = new THREE.MeshPhongMaterial({ color: furDark, emissive: furDark, emissiveIntensity: 0.1 });
        const creamMat = new THREE.MeshPhongMaterial({ color: cream, emissive: cream, emissiveIntensity: 0.08 });
        const pinkMat = new THREE.MeshPhongMaterial({ color: pink, emissive: pink, emissiveIntensity: 0.12 });
        const whMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

        const body = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), furMat);
        body.scale.set(1.2, 0.85, 1.4);
        body.position.y = 0.14;
        g.add(body);

        for (let i = 0; i < 3; i++) {
            const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.17, 0.02), stripeMat);
            stripe.position.set(0, 0.17, -0.36 + i * 0.22);
            stripe.rotation.x = 0.12;
            g.add(stripe);
        }

        const belly = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), creamMat);
        belly.scale.set(1.1, 0.7, 1.2);
        belly.position.set(0, 0.08, 0.06);
        g.add(belly);

        for (const sx of [-0.09, 0.09]) {
            for (const sz of [0.1, -0.09]) {
                const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.03, 0.12, 8), furMat);
                leg.position.set(sx, 0.05, sz);
                g.add(leg);
                const paw = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 6), creamMat);
                paw.position.set(sx, 0.0, sz);
                g.add(paw);
            }
        }

        g.add(makeCatTail(furMat, stripeMat));

        const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), furMat);
        head.scale.set(1, 0.92, 0.92);
        head.position.set(0, 0.3, 0.16);
        g.add(head);

        for (const sx of [-0.055, 0.055]) {
            const ear = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.07, 6), furMat);
            ear.position.set(sx, 0.4, 0.13);
            g.add(ear);
            const inner = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.04, 6), pinkMat);
            inner.position.set(sx, 0.4, 0.13);
            g.add(inner);
        }

        for (const sx of [-0.04, 0.04]) {
            const eye = new THREE.Mesh(new THREE.SphereGeometry(0.017, 8, 6), new THREE.MeshPhongMaterial({ color: 0x66ff88, emissive: 0x66ff88, emissiveIntensity: 0.9, shininess: 90 }));
            eye.position.set(sx, 0.31, 0.27);
            eye.scale.set(0.8, 1.4, 0.3);
            g.add(eye);
        }

        const nose = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 4), pinkMat);
        nose.position.set(0, 0.27, 0.27);
        g.add(nose);
        for (const sx of [-0.024, 0.024]) {
            const m = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 5), creamMat);
            m.position.set(sx, 0.25, 0.26);
            m.scale.set(1, 0.8, 0.8);
            g.add(m);
        }

        for (const sx of [-1, 1]) {
            for (let w = -1; w <= 1; w++) {
                const wh = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.0012, 0.0012), whMat);
                wh.position.set(sx * 0.07, 0.26 + w * 0.02, 0.25);
                wh.rotation.z = sx * (0.12 + Math.abs(w) * 0.06);
                g.add(wh);
            }
        }

        g.scale.setScalar(0.72);
        return g;
    }

    function makeTractorBeam(fromLocal, toLocal, color) {
        const dir = new THREE.Vector3().subVectors(toLocal, fromLocal);
        const len = dir.length();
        const mid = new THREE.Vector3().addVectors(fromLocal, toLocal).multiplyScalar(0.5);
        const geom = new THREE.CylinderGeometry(0.05, 0.14, len, 8, 1, true);
        const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
        const mesh = new THREE.Mesh(geom, mat);
        mesh.position.copy(mid);
        mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
        return mesh;
    }

    function updateBeamTo(beam, fromLocal, toLocal) {
        const dir = new THREE.Vector3().subVectors(toLocal, fromLocal);
        const len = dir.length();
        if (len < 0.0001) return;
        const mid = new THREE.Vector3().addVectors(fromLocal, toLocal).multiplyScalar(0.5);
        beam.position.copy(mid);
        beam.scale.set(1, len / beam.userData.baseLen, 1);
        beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    }

    function removeBeam(d) {
        if (d.beam) { if (d.section) d.section.remove(d.beam); d.beam = null; }
    }

    function beginAbduction(a, section) {
        const d = a.userData;
        const size = (section.userData.sectionSize || 1);
        const topY = size * 2.6;
        const surfaceY = size * 1.02;

        d.state = 'beam';
        d.beamT = 0;
        d.duration = 140;
        d.action = Math.random() < 0.5 ? 'send' : 'abduct';
        d.kind = 'cat';

        scene.remove(a);
        section.add(a);
        a.position.set(0, topY, 0);

        const subj = makeArrivalSubject();
        d.subj = subj;
        if (d.action === 'abduct') subj.position.set(0, surfaceY, 0);
        else subj.position.set(0, topY - 0.2, 0);
        subj.scale.setScalar(0.55);
        section.add(subj);

        d.surfaceY = surfaceY;
        d.beamFrom = new THREE.Vector3(0, topY - 0.2, 0);
        const toSurface = new THREE.Vector3(0, surfaceY, 0);
        d.beam = makeTractorBeam(d.beamFrom.clone(), toSurface.clone(), d.action === 'send' ? 0x2ecc71 : 0x7ab3ff);
        d.beam.userData.baseLen = topY - 0.2 - surfaceY;
        section.add(d.beam);
    }

    function spawnAlien() {
        if (allSections.length === 0) return;
        const a = makeAlienShip();
        const r = 60 + Math.random() * 25, th = Math.random() * 6.28, ph = Math.acos((Math.random() * 2) - 1);
        a.position.set(Math.sin(ph) * Math.cos(th) * r, Math.sin(ph) * Math.sin(th) * r * 0.7, Math.cos(ph) * r);
        a.userData = { state: 'fly', speed: 0.5, section: allSections[(Math.random() * allSections.length) | 0] };
        scene.add(a);
        aliens.push(a);
    }

    function updateAliens(delta) {
        alienSpawnT -= delta;
        if (alienSpawnT <= 0 && aliens.length < 1) { spawnAlien(); alienSpawnT = 7200; }

        for (let i = aliens.length - 1; i >= 0; i--) {
            const a = aliens[i];
            const d = a.userData;

            if (d.state === 'fly') {
                const target = d.section;
                const toT = new THREE.Vector3().subVectors(target.position, a.position);
                const dist = toT.length();
                if (dist > 0.001) {
                    toT.normalize();
                    a.position.addScaledVector(toT, Math.min(d.speed, dist) * delta);
                }
                a.lookAt(target.position);
                if (dist < 4.5) beginAbduction(a, target);

            } else if (d.state === 'beam') {
                d.beamT += delta;
                if (d.beam && d.subj) updateBeamTo(d.beam, d.beamFrom, d.subj.position);

                const size = (d.section.userData.sectionSize || 1);
                const topY = size * 2.6;
                const surfaceY = size * 1.02;
                const t = Math.min(1, d.beamT / d.duration);

                if (d.subj) {
                    if (d.action === 'abduct') {
                        const y = surfaceY + (topY - surfaceY) * t;
                        d.subj.position.y = y;
                        d.subj.scale.setScalar(Math.max(0.08, 0.55 * (1 - t)));
                        if (t >= 1) {
                            d.section.remove(d.subj);
                            d.subj = null;
                        }
                    } else {
                        const y = topY - (topY - surfaceY) * t;
                        d.subj.position.y = y;
                        d.subj.scale.setScalar(Math.min(0.55, Math.max(0.05, t * 0.6)));
                    }
                }

                if (t >= 1) {
                    d.state = 'leave';
                    removeBeam(d);
                    const worldPos = new THREE.Vector3();
                    a.getWorldPosition(worldPos);
                    d.section.remove(a);
                    scene.add(a);
                    a.position.copy(worldPos);
                }

            } else if (d.state === 'leave') {
                const out = a.position.clone();
                if (out.length() < 0.001) out.set(1, 0, 0);
                out.normalize();
                a.position.addScaledVector(out, d.speed * 1.6 * delta);
                a.lookAt(a.position.clone().add(out));
                if (a.position.length() > 100) { scene.remove(a); aliens.splice(i, 1); }
            }
        }
    }

    function spawnImpactComet() {
        if (allSections.length === 0) return;
        const target = allSections[(Math.random() * allSections.length) | 0];
        const group = new THREE.Group();
        const head = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(0x4d96ff), color: 0xcfe4ff, transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending }));
        head.scale.set(0.7, 0.7, 1); group.add(head);
        const L = 14, pts = [], cols = [];
        for (let j = 0; j <= 12; j++) { const t = j / 12; pts.push(new THREE.Vector3(0, 0, t * L)); const c = new THREE.Color(0x4d96ff).multiplyScalar(1 - t); cols.push(c.r, c.g, c.b); }
        const tg = new THREE.BufferGeometry().setFromPoints(pts);
        tg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
        group.add(new THREE.Line(tg, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending })));
        const far = target.position.clone().normalize().multiplyScalar(60);
        group.position.copy(far);
        group.userData = { target, speed: 0.5 + Math.random() * 0.3 };
        scene.add(group);
        impacts.push(group);
    }

    function updateImpacts(delta) {
        impactSpawnT -= delta;
        if (impactSpawnT <= 0) { spawnImpactComet(); impactSpawnT = 3600 + Math.random() * 1800; }
        for (let i = impacts.length - 1; i >= 0; i--) {
            const c = impacts[i];
            const tgt = c.userData.target;
            const dir = tgt.position.clone().sub(c.position).normalize();
            c.position.addScaledVector(dir, c.userData.speed * delta);
            const dist = c.position.distanceTo(tgt.position);
            const impactR = (tgt.userData.sectionSize || 1) + 0.9;
            if (dist < impactR) {
                explode(tgt.position);
                scene.remove(c);
                impacts.splice(i, 1);
            }
        }
    }

    function explode(pos) {
        const flash = makeGlow(0x4d96ff, 0.9); flash.scale.set(0.8, 0.8, 1); flash.position.copy(pos); scene.add(flash);
        fx.push({ kind: 'flash', obj: flash, age: 0, maxAge: 30, base: 0.9 });

        const ringGeo = new THREE.RingGeometry(0.5, 0.7, 24);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0x0b5ed7, transparent: true, opacity: 0.8, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.position.copy(pos);
        scene.add(ring);
        fx.push({ kind: 'ring', obj: ring, age: 0, maxAge: 34, base: 0.8 });

        const sparkColors = [0xffffff, 0x7ab3ff, 0x0d6efd, 0x0b5ed7];
        for (let s = 0; s < 14; s++) {
            const sp = makeGlow(sparkColors[(Math.random() * 4) | 0], 0.9);
            const sc = 0.3 + Math.random() * 0.25;
            sp.scale.set(sc, sc, 1);
            sp.position.copy(pos);
            const vel = new THREE.Vector3(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1).normalize().multiplyScalar(0.25 + Math.random() * 0.3);
            scene.add(sp);
            fx.push({ kind: 'spark', obj: sp, age: 0, maxAge: 26 + Math.random() * 18, vel, base: 0.9 });
        }
    }

    function updateFx(delta) {
        for (let i = fx.length - 1; i >= 0; i--) {
            const f = fx[i];
            f.age += delta;
            const t = Math.min(1, f.age / f.maxAge);
            if (f.kind === 'flash') {
                f.obj.material.opacity = f.base * (1 - t);
                const sc = 0.8 + t * 6;
                f.obj.scale.set(sc, sc, 1);
            } else if (f.kind === 'ring') {
                f.obj.material.opacity = f.base * (1 - t);
                const sc = 1 + t * 7;
                f.obj.scale.set(sc, sc, sc);
            } else if (f.kind === 'spark') {
                f.obj.material.opacity = f.base * (1 - t);
                f.obj.position.addScaledVector(f.vel, delta);
                f.obj.scale.multiplyScalar(0.99);
            }
            if (f.age >= f.maxAge) {
                scene.remove(f.obj);
                if (f.obj.geometry) f.obj.geometry.dispose();
                fx.splice(i, 1);
            }
        }
    }

    function buildSolarSystem(graph) {
        sectionObjects.forEach(obj => scene.remove(obj));
        sectionData.forEach(obj => scene.remove(obj));
        pageData.forEach(obj => scene.remove(obj));
        orbitLines.forEach(obj => scene.remove(obj));
        labelObjects.forEach(obj => scene.remove(obj));
        ships.forEach(obj => scene.remove(obj));
        aliens.forEach(obj => scene.remove(obj));
        impacts.forEach(obj => scene.remove(obj));
        sectionObjects = []; sectionData = []; pageData = []; orbitLines = []; labelObjects = [];
        ships = []; allSections = []; allPages = []; clickableObjects = []; allNodes = graph.nodes;
        aliens = []; impacts = [];

        const rootNode = graph.nodes.find(n => n.group === 'root');
        const sections = graph.nodes.filter(n => n.group === 'section');

        const sunGroup = new THREE.Group();
        sunGroup.add(new THREE.Mesh(new THREE.SphereGeometry(2.0, 32, 32), new THREE.MeshPhongMaterial({ color: 0x4d96ff, emissive: 0x7ab3ff, emissiveIntensity: 1.2 })));
        const corona = new THREE.Mesh(new THREE.SphereGeometry(3.6, 16, 16), new THREE.MeshBasicMaterial({ color: 0x0d6efd, transparent: true, opacity: 0.08, blending: THREE.AdditiveBlending, wireframe: true }));
        sunGroup.add(corona);
        const sunGlow = makeGlow(0x7ab3ff, 0.9); sunGlow.scale.set(9, 9, 1); sunGroup.add(sunGlow);
        sunGroup.userData = { nodeId: rootNode.id, label: rootNode.label, url: rootNode.url || 'https://smartlegionlab.com/', group: 'root', type: 'Main page', description: rootNode.description || 'Smart Legion Lab home page.' };
        scene.add(sunGroup); sectionObjects.push(sunGroup); clickableObjects.push(sunGroup);
        const sunLabel = createLabel(rootNode.label, '#4d96ff'); sunLabel.position.set(0, 4.2, 0); scene.add(sunLabel); labelObjects.push(sunLabel);

        const angleOffset = Math.random() * Math.PI * 2;

        sections.forEach((section, idx) => {
            const radius = section.orbitRadius || 12 + idx * 2;
            const angle = (idx / sections.length) * Math.PI * 2 + angleOffset;
            const x = Math.cos(angle) * radius, z = Math.sin(angle) * radius, y = (Math.random() - 0.5) * 2;
            const size = section.size || 0.8, color = section.color || 0x0d6efd, hasRing = section.hasRing || false;

            const sectionGroup = createSectionMesh(color, size, 0.22, hasRing);
            sectionGroup.position.set(x, y, z);
            sectionGroup.userData = { nodeId: section.id, label: section.label, url: section.url, group: 'section', type: 'Section', description: section.description || ('Section ' + section.label), angle, radius, speed: 0.04 + Math.random() * 0.04, orbitY: y, sectionSize: size };
            scene.add(sectionGroup); sectionObjects.push(sectionGroup); sectionData.push(sectionGroup); clickableObjects.push(sectionGroup); allSections.push(sectionGroup);

            const label = createLabel(section.label, '#' + new THREE.Color(color).getHexString());
            label.position.set(0, size * 2.0 + 0.8, 0); sectionGroup.add(label); labelObjects.push(label);

            const orbitPoints = [];
            for (let i = 0; i <= 48; i++) { const th = (i / 48) * Math.PI * 2; orbitPoints.push(new THREE.Vector3(Math.cos(th) * radius, y, Math.sin(th) * radius)); }
            const orbitLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(orbitPoints), new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: 0.08 }));
            scene.add(orbitLine); orbitLines.push(orbitLine);

            const sectionPages = graph.edges.filter(e => e.from === section.id).map(e => graph.nodes.find(n => n.id === e.to)).filter(n => n && n.group === 'page');
            sectionPages.forEach((page, pIdx) => {
                const pageOrbitRadius = 1.7 + (pIdx / Math.max(sectionPages.length, 1)) * 1.6;
                const incl = 0.45 + Math.random() * 0.6;
                const pageAngle = (pIdx / Math.max(sectionPages.length, 1)) * Math.PI * 2 + Math.random() * 0.3;
                const pageSize = size * 0.04 + Math.random() * (size * 0.06);
                const pageColor = new THREE.Color(color); pageColor.offsetHSL((Math.random() - 0.5) * 0.3, 0.2 + Math.random() * 0.5, 0.2 + Math.random() * 0.4);
                const pageGroup = createPageMesh(pageColor, pageSize, size);
                pageGroup.userData = { nodeId: page.id, label: page.label, url: page.url, fullLabel: page.fullLabel || page.label, group: 'page', type: 'Page', description: page.description || ('Page ' + page.label), section: sectionGroup, angle: pageAngle, radius: pageOrbitRadius, incl, speed: 0.12 + Math.random() * 0.15, orbitY: y };
                scene.add(pageGroup); sectionObjects.push(pageGroup); pageData.push(pageGroup); clickableObjects.push(pageGroup); allPages.push(pageGroup);
                const pageLabel = createLabel(page.label, '#6c8cba', 0.5); pageLabel.scale.set(2.5, 0.6, 1); pageLabel.position.set(0, pageSize * 4 + 0.3, 0); pageGroup.add(pageLabel); labelObjects.push(pageLabel);
            });
        });

        sectionCountEl.textContent = sections.length;
        pageCountEl.textContent = graph.nodes.filter(n => n.group === 'page').length;
        createUsers();
        renderHistory();
    }

    function createUsers() {
        const u1 = createShuttle(0x7aa2ff, 'Aixandrolab');
        u1.userData = { name: 'Aixandrolab', color: 0x7aa2ff, speed: 0.018, isPlayer: false, phase: 'fly', currentTarget: null, lastTarget: null, isUser: true, label: 'Aixandrolab', url: 'https://github.com/aixandrolab', description: 'AI researcher and developer' };
        u1.position.copy(getRandomSectionPosition()); scene.add(u1); ships.push(u1); clickableObjects.push(u1);

        const u2 = createShuttle(0x4d96ff, 'SmartLegionLab');
        u2.userData = { name: 'SmartLegionLab', color: 0x4d96ff, speed: 0.016, isPlayer: false, phase: 'fly', currentTarget: null, lastTarget: null, isUser: true, label: 'SmartLegionLab', url: 'https://github.com/smartlegionlab', description: 'Open source community' };
        u2.position.copy(getRandomSectionPosition()); scene.add(u2); ships.push(u2); clickableObjects.push(u2);

        const u3 = createShuttle(0x0d6efd, 'You');
        u3.userData = { name: 'You', color: 0x0d6efd, speed: 0.025, isPlayer: true, phase: 'hold', target: null, currentTarget: null, isArrived: false, lastTarget: null, isUser: true, label: 'You', url: '#', description: 'Space traveler' };
        u3.position.set(0, 2, 0); scene.add(u3); ships.push(u3); clickableObjects.push(u3);

        document.getElementById('userCount').textContent = ships.length;
        updateShipTargets();
    }

    function getRandomSectionPosition() {
        if (allSections.length === 0) return new THREE.Vector3(0, 0, 0);
        return allSections[Math.floor(Math.random() * allSections.length)].position.clone();
    }

    function updateShipTargets() {
        shipTargets = [];
        const allTargets = [...allSections, ...allPages];
        ships.forEach((ship, idx) => {
            if (ship.userData.isPlayer) { shipTargets.push(null); return; }
            let target, attempts = 0;
            do { target = allTargets[Math.floor(Math.random() * allTargets.length)]; attempts++; } while (target === shipTargets[idx - 1] && attempts < 10);
            shipTargets.push(target);
        });
    }

    const LAND_DIST = 1.6;
    function getSurfacePoint(targetObj) {
        const p = targetObj.position.clone();
        if (targetObj.userData.group === 'page') return p;
        const size = (targetObj.userData.sectionSize || 1) + 0.55;
        const dir = p.clone(); if (dir.length() < 0.001) dir.set(1, 0, 0); else dir.normalize();
        return p.add(dir.multiplyScalar(size));
    }
    function easeShipTo(ship, point, k, scaleTarget) {
        ship.position.lerp(point, Math.min(1, k));
        const cs = ship.scale.x;
        ship.scale.setScalar(cs + (scaleTarget - cs) * Math.min(1, k));
    }

    function handleApproach(ship, target, delta) {
        moveShipToTarget(ship, target, delta);
        if (ship.position.distanceTo(target.position) < LAND_DIST) {
            const d = ship.userData;
            d.phase = 'land'; d.landT = 0; d.landPoint = getSurfacePoint(target); d.currentTarget = target;
        }
    }
    function handleLand(ship, data, delta) {
        data.landT += delta;
        easeShipTo(ship, data.landPoint, 0.06 * delta, 0.65);
        if (ship.position.distanceTo(data.landPoint) < 0.15 || data.landT > 120) {
            data.phase = 'parked'; data.parkT = 40 + Math.random() * 80;
            if (data.lastTarget !== data.currentTarget) { addHistoryEntry(data.name, data.currentTarget); data.lastTarget = data.currentTarget; }
        }
    }
    function handleTakeoff(ship, data, delta, done) {
        data.takeoffT = (data.takeoffT || 0) + delta;
        easeShipTo(ship, data.hoverPoint, 0.05 * delta, 1.2);
        ship.lookAt(ship.position.clone().add(new THREE.Vector3(0, 0, 1)));
        if (ship.position.distanceTo(data.hoverPoint) < 0.2 || (data.takeoffT) > 140) { if (done) done(); }
    }

    function updateShips(delta) {
        if (isPaused) return;
        const allTargets = [...allSections, ...allPages];
        if (allTargets.length === 0) return;

        ships.forEach((ship, idx) => {
            const data = ship.userData;
            if (data.isPlayer) {
                if (data.phase === 'fly' && data.target) handleApproach(ship, data.target, delta);
                else if (data.phase === 'land') handleLand(ship, data, delta);
                else if (data.phase === 'parked') {
                    data.parkT -= delta;
                    if (data.parkT <= 0) { data.phase = 'takeoff'; data.takeoffT = 0; data.hoverPoint = data.landPoint.clone().add(new THREE.Vector3(0, 2.5, 0)); }
                } else if (data.phase === 'takeoff') {
                    handleTakeoff(ship, data, delta, () => { data.phase = 'hold'; data.isMoving = false; data.target = null; });
                }
                return;
            }

            const target = shipTargets[idx];
            if (!target) return;
            if (data.phase === 'fly') handleApproach(ship, target, delta);
            else if (data.phase === 'land') handleLand(ship, data, delta);
            else if (data.phase === 'parked') {
                data.parkT -= delta;
                if (data.parkT <= 0) { data.phase = 'takeoff'; data.takeoffT = 0; data.hoverPoint = data.landPoint.clone().add(new THREE.Vector3(0, 2.6, 0)); }
            } else if (data.phase === 'takeoff') {
                handleTakeoff(ship, data, delta, () => {
                    let newTarget, attempts = 0;
                    do { newTarget = allTargets[Math.floor(Math.random() * allTargets.length)]; attempts++; } while (newTarget === target && attempts < 10);
                    shipTargets[idx] = newTarget;
                    data.phase = 'fly';
                });
            }
        });
    }

    function moveShipToTarget(ship, target, delta) {
        const direction = new THREE.Vector3().copy(target.position).sub(ship.position);
        const distance = direction.length();
        if (distance < 0.05) return;
        direction.normalize();
        const speed = (ship.userData.speed || 0.015) * delta;
        ship.position.add(direction.clone().multiplyScalar(Math.min(speed, distance)));
        ship.lookAt(target.position);
    }

    function movePlayerTo(target) {
        const ps = ships.find(s => s.userData.isPlayer);
        if (!ps) return;
        const d = ps.userData;
        if (d.currentTarget === target) { d.phase = 'hold'; d.target = null; return; }
        d.target = target; d.phase = 'fly'; d.currentTarget = target; d.isArrived = false;
        addHistoryEntry('You', target);
    }

    function setupModal() {
        modalClose.addEventListener('click', closeModal);
        modalBackBtn.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });
    }

    function openModal(data) {
        if (data.isUser) { openUserModal(data.name); return; }
        const typeMap = { 'root': 'Main Page', 'section': 'Section', 'page': 'Page' };
        modalIcon.textContent = '•'; modalIcon.style.color = data.group === 'root' ? '#4d96ff' : '#0d6efd';
        modalType.textContent = typeMap[data.group] || 'Object';
        modalTitle.textContent = data.fullLabel || data.label || 'Untitled';
        modalUrl.textContent = data.url || '—';
        modalDesc.textContent = data.description || 'Smart Legion Lab page.';
        modalGoBtn.href = data.url || '#'; modalGoBtn.textContent = 'Visit Page';
        modalOverlay.classList.add('active');
        if (!isPaused) controls.autoRotate = false;
    }

    function closeModal() { modalOverlay.classList.remove('active'); if (!isPaused) controls.autoRotate = true; }

    let hoveredObject = null;
    const tooltip = document.getElementById('tooltip');
    const tooltipLabel = document.getElementById('tooltipLabel');
    const tooltipUrl = document.getElementById('tooltipUrl');
    const tooltipType = document.getElementById('tooltipType');

    function handleTap(obj) {
        if (!obj || !obj.userData) return;
        if (clickTimer) {
            clearTimeout(clickTimer); clickTimer = null;
            if (clickTarget === obj) { openModal(obj.userData); clickTarget = null; return; }
        }
        clickTarget = obj;
        clickTimer = setTimeout(() => {
            const playerShip = ships.find(s => s.userData.isPlayer);
            if (playerShip && obj.userData.group !== 'root' && !obj.userData.isUser) {
                if (playerShip.userData.currentTarget !== obj) movePlayerTo(obj);
                else { playerShip.userData.phase = 'hold'; playerShip.userData.target = null; }
            }
            clickTimer = null; clickTarget = null;
        }, 300);
    }

    function setupInteraction() {
        renderer.domElement.addEventListener('mousemove', (event) => {
            const rect = renderer.domElement.getBoundingClientRect();
            mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
            raycaster.setFromCamera(mouse, camera);
            const intersects = raycaster.intersectObjects(clickableObjects, true);
            if (intersects.length > 0) {
                let obj = intersects[0].object;
                while (obj && !obj.userData?.label && obj.parent) obj = obj.parent;
                if (obj && obj.userData && obj.userData.label) {
                    tooltip.style.display = 'block';
                    let left = event.clientX + 15, top = event.clientY - 10;
                    if (left + 350 > window.innerWidth) left = event.clientX - 360;
                    if (top + 100 > window.innerHeight) top = window.innerHeight - 110;
                    tooltip.style.left = left + 'px'; tooltip.style.top = top + 'px';
                    tooltipLabel.textContent = obj.userData.fullLabel || obj.userData.label;
                    tooltipUrl.textContent = obj.userData.url || '—';
                    tooltipType.textContent = obj.userData.type || '';
                    if (hoveredObject && hoveredObject !== obj) {
                        if (hoveredObject.children) hoveredObject.children.forEach(ch => { if (ch.material && ch.material.emissiveIntensity !== undefined) ch.material.emissiveIntensity = 0.15; });
                    }
                    hoveredObject = obj;
                    if (obj.children) obj.children.forEach(ch => { if (ch.material && ch.material.emissiveIntensity !== undefined) ch.material.emissiveIntensity = 0.6; });
                }
            } else {
                tooltip.style.display = 'none';
                if (hoveredObject && hoveredObject.children) hoveredObject.children.forEach(ch => { if (ch.material && ch.material.emissiveIntensity !== undefined) ch.material.emissiveIntensity = 0.15; });
                hoveredObject = null;
            }
        });

        renderer.domElement.addEventListener('click', (event) => {
            const rect = renderer.domElement.getBoundingClientRect();
            mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
            raycaster.setFromCamera(mouse, camera);
            const intersects = raycaster.intersectObjects(clickableObjects, true);
            if (intersects.length > 0) {
                let obj = intersects[0].object;
                while (obj && !obj.userData?.url && obj.parent) obj = obj.parent;
                if (obj && obj.userData) handleTap(obj);
            } else if (clickTimer) { clearTimeout(clickTimer); clickTimer = null; clickTarget = null; }
        });

        renderer.domElement.addEventListener('touchstart', (event) => {
            const touch = event.touches[0];
            touchStartTime = Date.now();
            touchStartPos.x = touch.clientX; touchStartPos.y = touch.clientY;
        }, { passive: true });

        renderer.domElement.addEventListener('touchend', (event) => {
            const touch = event.changedTouches[0];
            const dt = Date.now() - touchStartTime;
            const dx = Math.abs(touch.clientX - touchStartPos.x), dy = Math.abs(touch.clientY - touchStartPos.y);
            if (dt < 300 && dx < 20 && dy < 20) {
                const rect = renderer.domElement.getBoundingClientRect();
                mouse.x = ((touch.clientX - rect.left) / rect.width) * 2 - 1;
                mouse.y = -((touch.clientY - rect.top) / rect.height) * 2 + 1;
                raycaster.setFromCamera(mouse, camera);
                const intersects = raycaster.intersectObjects(clickableObjects, true);
                if (intersects.length > 0) {
                    let obj = intersects[0].object;
                    while (obj && !obj.userData?.url && obj.parent) obj = obj.parent;
                    if (obj && obj.userData) { handleTap(obj); event.preventDefault(); }
                }
            }
        }, { passive: false });
    }

    function setupResize() {
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    let fpsFrames = 0, fpsTime = 0, time = 0;

    function animate(timestamp) {
        requestAnimationFrame(animate);
        let delta = 1;
        if (lastTime === 0) lastTime = timestamp;
        else {
            delta = (timestamp - lastTime) / 16.667;
            if (delta > 3) delta = 3; if (delta < 0.1) delta = 0.1;
            lastTime = timestamp;
        }
        time += 0.01 * delta;

        fpsFrames++;
        const now = performance.now();
        if (now - fpsTime > 1000) {
            const fps = fpsFrames;
            fpsCounterEl.textContent = fps;
            if (fps < 25) fpsCounterEl.className = 'fps-value critical';
            else if (fps < 45) fpsCounterEl.className = 'fps-value low';
            else fpsCounterEl.className = 'fps-value';
            fpsFrames = 0; fpsTime = now;
        }

        controls.update();

        if (!isPaused) {
            sectionData.forEach(section => {
                const d = section.userData;
                d.angle += d.speed * 0.01 * delta;
                section.position.x = Math.cos(d.angle) * d.radius;
                section.position.z = Math.sin(d.angle) * d.radius;
                section.rotation.y += 0.008 * delta;
            });

            pageData.forEach(page => {
                const d = page.userData;
                d.angle += d.speed * 0.015 * delta;
                const sp = d.section.position, a = d.angle, r = d.radius, inc = d.incl;
                page.position.x = sp.x + Math.cos(a) * r;
                page.position.z = sp.z + Math.sin(a) * r;
                page.position.y = d.orbitY + Math.sin(a) * inc * r * 0.55 + Math.sin(time * 0.5 + a) * 0.15;
                page.rotation.y += 0.02 * delta; page.rotation.x += 0.01 * delta;
            });

            if (sectionObjects[0]) sectionObjects[0].rotation.y += 0.002 * delta;
            if (belt) belt.rotation.y += 0.0016 * delta;
            if (stars) stars.rotation.y += 0.0001 * delta;

            updateShips(delta);
            updateComets(delta);
            updateNebulae(delta);
            updateAliens(delta);
            updateImpacts(delta);
            updateFx(delta);
        }

        renderer.render(scene, camera);
    }

    function init() {
        const graph = buildGraph();
        initScene();
        buildSolarSystem(graph);
        setTimeout(() => updateShipTargets(), 1000);
        setTimeout(() => { if (controls) controls.autoRotate = true; }, 1500);
        if (loadingUI) loadingUI.classList.add('hidden');
        console.log('Smart Legion Lab Universe loaded!');
        console.log('Sections:', graph.nodes.filter(n => n.group === 'section').length);
        console.log('Pages:', graph.nodes.filter(n => n.group === 'page').length);
    }

    init();
})();