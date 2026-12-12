(function () {
    if (typeof document === 'undefined' || !document.body) return;
    if (document.getElementById('devConsole')) return;
    document.body.insertAdjacentHTML('beforeend',
        '<button id="consoleToggle" class="smart-console-toggle" aria-label="Toggle console">' +
        '<i class="bi bi-terminal" aria-hidden="true"></i>' +
        '</button>' +
        '<div id="devConsole" class="smart-dev-console" style="display: none;">' +
        '<div style="padding: 8px 12px; background: rgba(13,110,253,0.15); border-bottom: 1px solid #0d6efd;">' +
        '<span style="color: #7ab3ff; font-size: 12px;">\u256d\u2500[Smart Legion Lab Console]</span>' +
        '<button id="consoleClose" aria-label="Close console" style="float: right; background: none; border: none; color: #ff4444; cursor: pointer; font-size: 16px;"><i class="bi bi-x-lg" aria-hidden="true"></i></button>' +
        '</div>' +
        '<div id="consoleOutput" style="height: 300px; overflow-y: auto; padding: 8px; color: #7ab3ff; font-size: 11px; line-height: 1.4;">' +
        '<div style="color: #666;">\u2570\u2500$ Type &#39;help&#39; for commands</div>' +
        '</div>' +
        '<div style="padding: 6px 10px; border-top: 1px solid #0d6efd;">' +
        '<span style="color: #7ab3ff; font-size: 11px;">$</span>' +
        '<input type="text" id="consoleInput" placeholder="command" class="smart-console-input">' +
        '</div>' +
        '</div>');
})();

let commandHistory = [];
let historyIndex = -1;
let mapAnimationInterval = null;
let mapAnimationTimeout = null;
let snakeActive = false;
let snakeRaf = null;
let snakeCleanup = null;

let consoleBooted = false;
let bootActive = false;
let bootPrinted = 0;
let bootTimers = [];
let bootKeyHandler = null;
let pingInterval = null;
let progressIntervals = [];
let cmatrixState = null;
let slActive = false;
let slRaf = null;
let slCleanup = null;
let dinoActive = false;
let dinoRaf = null;
let dinoCleanup = null;
let mapState = null;

const consoleToggle = document.getElementById('consoleToggle');
const devConsole = document.getElementById('devConsole');
const consoleClose = document.getElementById('consoleClose');
const consoleInput = document.getElementById('consoleInput');
const consoleOutput = document.getElementById('consoleOutput');

const SCRIPT_CACHE = {};

function loadScript(src) {
    if (SCRIPT_CACHE[src]) return SCRIPT_CACHE[src];
    SCRIPT_CACHE[src] = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = src;
        s.async = false;
        s.onload = () => resolve();
        s.onerror = () => reject(new Error('Failed to load ' + src));
        document.head.appendChild(s);
    });
    return SCRIPT_CACHE[src];
}

function getJsBasePath() {
    const scripts = document.getElementsByTagName('script');
    for (let i = 0; i < scripts.length; i++) {
        const src = scripts[i].getAttribute('src') || '';
        if (src.indexOf('console.js') !== -1) {
            return src.replace(/console\.js.*$/, '');
        }
    }
    return 'js/';
}

const JS_BASE = getJsBasePath();

async function ensureModule(name, globalCheck) {
    if (globalCheck()) return true;
    try {
        addConsoleLine(`  Loading ${name}...`);
        await loadScript(JS_BASE + name);
        return true;
    } catch (e) {
        addConsoleLine(`  Failed to load ${name}: ${e.message}`);
        return false;
    }
}

function clearConsole() {
    consoleOutput.innerHTML = '';
    if (typeof stopDinoGame !== 'undefined') {
        stopDinoGame();
    }
    if (typeof stopDemo !== 'undefined') {
        stopDemo();
    }
    stopSnake();
    consoleOutput.lastDemoDiv = null;
    consoleOutput.lastGameDiv = null;
    stopAllConsoleEffects();
}

function addConsoleLine(text) {
    const line = document.createElement('div');
    line.style.marginBottom = '4px';
    line.style.fontFamily = 'monospace';
    line.style.fontSize = '11px';
    line.style.wordWrap = 'break-word';
    line.style.whiteSpace = 'pre-wrap';
    line.style.color = '#7ab3ff';
    line.innerHTML = text;
    consoleOutput.appendChild(line);
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
    return line;
}

function addToHistory(cmd) {
    if (cmd && cmd.trim() !== '') {
        commandHistory.push(cmd);
        historyIndex = commandHistory.length;
    }
}

function calculate(expression) {
    try {
        let expr = expression.replace(/[^0-9+\-*/().%]/g, '');
        if (!expr) return null;
        const result = Function('"use strict";return (' + expr + ')')();
        if (isNaN(result) || !isFinite(result)) return null;
        return Math.round(result * 10000) / 10000;
    } catch(e) {
        return null;
    }
}

function nowStr() {
    const d = new Date(), p = n => String(n).padStart(2, '0');
    return p(d.getDate()) + '.' + p(d.getMonth() + 1) + ' ' +
           p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
}

function isTouchDevice() {
    return window.matchMedia('(any-pointer: coarse)').matches ||
           ('ontouchstart' in window) ||
           navigator.maxTouchPoints > 0;
}

function ensureConsolePositioned() {
    if (devConsole && getComputedStyle(devConsole).position === 'static') {
        devConsole.style.position = 'relative';
    }
}

function panelFullscreen() {
    const fit = document.createElement('style');
    fit.setAttribute('data-sll-fs', '1');
    fit.textContent =
        '@media (orientation: landscape) and (max-height: 560px) {' +
        '  #devConsole.sll-expanded {' +
        '    width: 100vw !important; height: 100vh !important;' +
        '    left: 0 !important; right: 0 !important; top: 0 !important; bottom: 0 !important;' +
        '    max-width: none !important; border: none !important; border-radius: 0 !important;' +
        '    display: flex !important; flex-direction: column; z-index: 10000 !important;' +
        '  }' +
        '}';
    document.head.appendChild(fit);
    devConsole.classList.add('sll-expanded');
    return fit;
}

function panelRestore(fit) {
    if (devConsole) devConsole.classList.remove('sll-expanded');
    if (fit && fit.parentNode) fit.remove();
}

function makeTakeover() {
    ensureConsolePositioned();
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:absolute;top:0;left:0;right:0;bottom:0;' +
        'z-index:50000;background:#05070d;overflow:hidden;';
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;display:block;';
    overlay.appendChild(canvas);
    (devConsole || document.body).appendChild(overlay);
    return { overlay, canvas };
}

function expandConsoleFor(container) {
    const desired = (container.offsetHeight || 300) + 12;
    const h = Math.max(140, Math.min(desired, window.innerHeight - 150));
    const fit = document.createElement('style');
    fit.setAttribute('data-sll-fit', '1');
    fit.textContent =
        '#devConsole.sll-expanded #consoleOutput { height: ' + h + 'px !important; }' +
        '@media (orientation: landscape) and (max-height: 560px) {' +
        '  #devConsole.sll-expanded {' +
        '    width: 100vw !important; height: 100vh !important;' +
        '    left: 0 !important; right: 0 !important; top: 0 !important; bottom: 0 !important;' +
        '    max-width: none !important; border: none !important; border-radius: 0 !important;' +
        '    display: flex !important; flex-direction: column; z-index: 10000 !important;' +
        '  }' +
        '  #devConsole.sll-expanded #consoleOutput {' +
        '    height: auto !important; flex: 1 1 auto;' +
        '  }' +
        '}';
    document.head.appendChild(fit);
    devConsole.classList.add('sll-expanded');
    return fit;
}

function shrinkConsole(fit) {
    if (devConsole) devConsole.classList.remove('sll-expanded');
    if (fit && fit.parentNode) fit.remove();
}

const BOOT_COLORS = {
    gold: '#0d6efd',
    dim:  '#5b8fc9',
    ok:   '#3ddc84',
    info: '#7ab3ff',
    warn: '#ffd76a'
};

const BOOT_LINES = [
    ['SmartLegionLab Console v1.3.7 // boot sequence', 'gold'],
    ['[ 0.000000] SLL Kernel 6.6.1-quantum (engineer@smartlegionlab)', 'dim'],
    ['[ 0.000000] Memory: 0x7F3DC0DE available (blue modules loaded)', 'dim'],
    ['[ 0.873100] Loading modules: console, colors, effects, cmatrix', 'dim'],
    ['[ 1.221800] Mounting virtual filesystem: /sll', 'dim'],
    ['[ 1.994400] systemd: Starting Network Service                    [ OK ]', 'ok'],
    ['[ 2.401100] systemd: Reached target Multi-User System', 'ok'],
    ['[ 2.880000] sshd: Listening on smartlegionlab.com:443', 'ok'],
    ['[ 3.120004] Console: Ready. Type help for commands.', 'gold']
];

function printBootLine(text, kind) {
    const line = document.createElement('div');
    line.style.marginBottom = '4px';
    line.style.fontFamily = 'monospace';
    line.style.fontSize = '11px';
    line.style.wordWrap = 'break-word';
    line.style.whiteSpace = 'pre-wrap';
    line.style.color = BOOT_COLORS[kind] || '#7ab3ff';
    line.textContent = text;
    consoleOutput.appendChild(line);
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
}

function clearBootTimers() {
    bootTimers.forEach(t => clearTimeout(t));
    bootTimers = [];
}

function finishBootPrint() {
    if (!bootActive) return;
    bootActive = false;
    clearBootTimers();
    if (bootKeyHandler) {
        document.removeEventListener('keydown', bootKeyHandler, true);
        bootKeyHandler = null;
    }
    while (bootPrinted < BOOT_LINES.length) {
        const t = BOOT_LINES[bootPrinted];
        bootPrinted++;
        printBootLine(t[0], t[1]);
    }
    consoleBooted = true;
    addConsoleLine('  <span style="color:#3ddc84">[ OK ] System ready.</span>');
    addConsoleLine('  Welcome to <b><span style="color:#0d6efd">SmartLegionLab</span></b> Console · type <span style="color:#7ab3ff">help</span> for commands');
    if (consoleInput) consoleInput.focus();
}

function startBootSequence() {
    clearConsole();
    bootActive = true;
    bootPrinted = 0;
    clearBootTimers();
    if (consoleInput) consoleInput.blur();
    bootKeyHandler = e => {
        e.preventDefault();
        e.stopPropagation();
        finishBootPrint();
    };
    document.addEventListener('keydown', bootKeyHandler, true);

    const step = () => {
        if (!bootActive) return;
        if (bootPrinted < BOOT_LINES.length) {
            const t = BOOT_LINES[bootPrinted];
            bootPrinted++;
            printBootLine(t[0], t[1]);
            bootTimers.push(setTimeout(step, 170));
        } else {
            finishBootPrint();
        }
    };
    step();
}

function maybeBootConsole() {
    if (consoleBooted) {
        if (consoleInput) consoleInput.focus();
        return;
    }
    startBootSequence();
}

function neofetch() {
    const L = [
        '███████╗ ██╗    ██╗',
        '██╔════╝ ██║    ██║',
        '███████╗ ██║    ██║',
        '╚════██║ ██║    ██║',
        '███████║ ██║    ██║',
        '╚══════╝ ╚════╝ ╚════╝'
    ];
    L.forEach(l => addConsoleLine('<span style="color:#0d6efd">' + l + '</span>'));
    addConsoleLine('  <span style="color:#7ab3ff"><b>user@smartlegionlab</b></span>');
    addConsoleLine('  <span style="color:#5b8fc9">------------------------------</span>');
    addConsoleLine('  <span style="color:#0dcaf0">OS:</span>      Smart Legion Lab OS 1.3 x86_64');
    addConsoleLine('  <span style="color:#0dcaf0">Host:</span>    SLL Web Console');
    addConsoleLine('  <span style="color:#0dcaf0">Kernel:</span> 6.6.1-quantum');
    addConsoleLine('  <span style="color:#0dcaf0">Uptime:</span> 4 hours, 20 mins');
    addConsoleLine('  <span style="color:#0dcaf0">Shell:</span>   bash 5.2 (SLL console)');
    addConsoleLine('  <span style="color:#0dcaf0">Theme:</span>   SLL Blue (#0d6efd)');
    addConsoleLine('  <span style="color:#0dcaf0">Web:</span>     https://smartlegionlab.com');
}

function startCowsay(text) {
    const t = text || 'Moo! Smart Legion Lab!';
    const bar = '_'.repeat(Math.max(1, t.length + 2));
    const bot = '-'.repeat(Math.max(1, t.length + 2));
    addConsoleLine(' ' + bar);
    addConsoleLine('< ' + t + ' >');
    addConsoleLine(' ' + bot);
    addConsoleLine('        \\   ^__^');
    addConsoleLine('         \\  (oo)\\_______');
    addConsoleLine('            (__)\\       )\\/\\');
    addConsoleLine('                ||----w |');
    addConsoleLine('                ||     ||');
}

function startFortune() {
    const q = [
        'A practitioner is someone who can solve a problem that no one else can.',
        'Smart engineers make hard things simple: if it fails, make some tea.',
        'If it works, do not touch it. If it does not work, do not touch it either.',
        'The best way to predict the future is to invent it. Or type it.',
        '44% of all statistics are made up on the spot.',
        'A programmer is a machine that turns coffee into code.',
        'Debugging is twice as hard as writing the code in the first place.',
        'The console is listening... keep typing, engineer.'
    ];
    addConsoleLine('  ' + q[(Math.random() * q.length) | 0]);
}

function stopCMatrix() {
    if (!cmatrixState) return;
    const st = cmatrixState;
    cmatrixState = null;
    if (st.raf) cancelAnimationFrame(st.raf);
    if (st.kd) document.removeEventListener('keydown', st.kd, true);
    if (st.dispose) st.dispose();
    panelRestore(st.fitStyle);
    if (st.overlay && st.overlay.parentNode) st.overlay.remove();
}

function startCMatrix() {
    stopCMatrix();

    const isTouch = isTouchDevice();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const host = makeTakeover();
    const fitStyle = panelFullscreen();
    const ctx = host.canvas.getContext('2d');

    let W = 0, H = 0, fs = 16, cols = 0, drops = [];
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノλΣΔΞ#*';

    function fitCanvas() {
        W = host.overlay.clientWidth;
        H = host.overlay.clientHeight;
        host.canvas.width = W * dpr;
        host.canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fs = Math.max(12, Math.min(18, Math.floor(H / 22)));
        cols = Math.floor(W / fs);
        drops = Array(cols).fill(0).map(() => Math.random() * Math.floor(H / fs));
    }
    fitCanvas();

    const st = { raf: 0, kd: null, overlay: host.overlay, fitStyle, dispose: null };
    cmatrixState = st;

    const kd = e => {
        if (e.key === 'q' || e.key === 'Q' || e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            stopCMatrix();
            if (consoleInput) consoleInput.focus();
        }
    };
    document.addEventListener('keydown', kd, true);
    st.kd = kd;

    if (isTouch) {
        const back = document.createElement('button');
        back.type = 'button';
        back.textContent = '← BACK';
        back.style.cssText = 'position:absolute;bottom:14px;left:50%;transform:translateX(-50%);' +
            'z-index:60000;background:#0d1117;color:#f85149;border:1px solid #f85149;' +
            'border-radius:8px;padding:10px 22px;font-family:monospace;font-size:14px;cursor:pointer;';
        const onBack = e => { e.preventDefault(); e.stopPropagation(); stopCMatrix(); if (consoleInput) consoleInput.focus(); };
        back.addEventListener('touchstart', onBack, { passive: false });
        back.addEventListener('mousedown', onBack);
        host.overlay.appendChild(back);
    } else {
        const hint = document.createElement('div');
        hint.textContent = 'Q - exit';
        hint.style.cssText = 'position:absolute;bottom:12px;right:14px;z-index:60000;' +
            'color:#7ab3ff;font-family:monospace;font-size:12px;opacity:.8;';
        host.overlay.appendChild(hint);
    }

    const onResize = () => { fitCanvas(); };
    window.addEventListener('resize', onResize);
    st.dispose = () => window.removeEventListener('resize', onResize);

    const draw = () => {
        ctx.fillStyle = 'rgba(5,7,13,0.10)';
        ctx.fillRect(0, 0, W, H);
        ctx.font = fs + 'px monospace';
        for (let i = 0; i < cols; i++) {
            const ch = chars[(Math.random() * chars.length) | 0];
            const x = i * fs;
            const y = drops[i] * fs;
            const r = Math.random();
            ctx.fillStyle = r > 0.96 ? '#a8d8ff' : (r > 0.72 ? '#7ab3ff' : '#0d6efd');
            ctx.fillText(ch, x, y);
            if (y > H && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        }
        st.raf = requestAnimationFrame(draw);
    };
    st.raf = requestAnimationFrame(draw);

    if (consoleInput) consoleInput.blur();
}

function stopSl() {
    if (slCleanup) slCleanup();
    slCleanup = null;
    slActive = false;
    if (slRaf) cancelAnimationFrame(slRaf);
    slRaf = null;
}

function startSl() {
    stopSl();

    const isTouch = isTouchDevice();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const host = makeTakeover();
    const fitStyle = panelFullscreen();
    const ctx = host.canvas.getContext('2d');

    let W = 0, H = 0;
    const TRAIN = [
        '      ====        ________',
        '  __________ _/_    _|',
        ' /____SLL___/ \\_____//',
        '/___________________/'
    ];
    let fontPx = 20, groundY = 0, trainW = 0;

    function fitCanvas() {
        W = host.overlay.clientWidth;
        H = host.overlay.clientHeight;
        host.canvas.width = W * dpr;
        host.canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fontPx = Math.max(16, Math.min(22, Math.floor(H / 18)));
        groundY = H - 60;
        trainW = Math.max(...TRAIN.map(l => l.length)) * fontPx * 0.6;
    }
    fitCanvas();

    const st = { fitStyle, overlay: host.overlay, kd: null, dispose: null };
    let x = W;
    let smoke = [];
    let last = performance.now();

    const kd = e => {
        if (e.key === 'q' || e.key === 'Q' || e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            stopSl();
            if (consoleInput) consoleInput.focus();
        }
    };
    document.addEventListener('keydown', kd, true);
    st.kd = kd;

    if (isTouch) {
        const back = document.createElement('button');
        back.type = 'button';
        back.textContent = '← BACK';
        back.style.cssText = 'position:absolute;bottom:14px;left:50%;transform:translateX(-50%);' +
            'z-index:60000;background:#0d1117;color:#f85149;border:1px solid #f85149;' +
            'border-radius:8px;padding:10px 22px;font-family:monospace;font-size:14px;cursor:pointer;';
        const onBack = e => { e.preventDefault(); e.stopPropagation(); stopSl(); if (consoleInput) consoleInput.focus(); };
        back.addEventListener('touchstart', onBack, { passive: false });
        back.addEventListener('mousedown', onBack);
        host.overlay.appendChild(back);
    } else {
        const hint = document.createElement('div');
        hint.textContent = 'Q - exit';
        hint.style.cssText = 'position:absolute;bottom:12px;right:14px;z-index:60000;' +
            'color:#7ab3ff;font-family:monospace;font-size:12px;opacity:.8;';
        host.overlay.appendChild(hint);
    }

    const onResize = () => {
        fitCanvas();
        if (x > W) x = W;
    };
    window.addEventListener('resize', onResize);
    st.dispose = () => window.removeEventListener('resize', onResize);

    slCleanup = () => {
        if (st.kd) document.removeEventListener('keydown', st.kd, true);
        if (st.dispose) st.dispose();
        panelRestore(st.fitStyle);
        if (st.overlay && st.overlay.parentNode) st.overlay.remove();
    };

    const draw = () => {
        ctx.fillStyle = '#0d1117';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#0d6efd';
        ctx.font = fontPx + 'px monospace';
        TRAIN.forEach((line, i) => {
            ctx.fillText(line, x, groundY - (TRAIN.length - 1 - i) * fontPx);
        });
        ctx.strokeStyle = '#0b1a35';
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(0, groundY + 10); ctx.lineTo(W, groundY + 10);
        ctx.moveTo(0, groundY + 30); ctx.lineTo(W, groundY + 30);
        ctx.stroke();
        ctx.strokeStyle = '#1f6feb';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let gx = -80; gx < W; gx += 90) {
            ctx.moveTo(gx, groundY + 10); ctx.lineTo(gx + 30, groundY + 30);
        }
        ctx.stroke();
        smoke.forEach(s => {
            ctx.globalAlpha = Math.max(0, s.a);
            ctx.fillStyle = '#5b8fc9';
            ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
        });
        ctx.globalAlpha = 1;
    };

    const finish = () => {
        stopSl();
        if (consoleInput) consoleInput.focus();
    };

    const loop = t => {
        if (!slActive) return;
        const dt = Math.min(64, t - last);
        last = t;
        x -= 14 * (dt / 16);
        if (Math.random() < 0.3) smoke.push({ x: x + 120, y: groundY - 90, r: 5, a: 0.75 });
        smoke.forEach(s => {
            s.x -= (3 * dt / 16); s.y -= (1.4 * dt / 16);
            s.r += (0.3 * dt / 16); s.a -= (0.02 * dt / 16);
        });
        smoke = smoke.filter(s => s.a > 0);
        draw();
        if (x + trainW < -80) { finish(); return; }
        slRaf = requestAnimationFrame(loop);
    };

    slActive = true;
    if (consoleInput) consoleInput.blur();
    slRaf = requestAnimationFrame(loop);
}

function stopDino() {
    if (dinoCleanup) dinoCleanup();
    dinoCleanup = null;
    dinoActive = false;
    if (dinoRaf) cancelAnimationFrame(dinoRaf);
    dinoRaf = null;
}

function startDino() {
    stopDino();
    stopSnake();
    stopCMatrix();
    stopSl();

    const isTouch = isTouchDevice();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const baseW = (consoleOutput.clientWidth || (window.innerWidth - 30)) - 14;
    const baseH = (consoleOutput.clientHeight || 460) - (isTouch ? 0 : 30);
    const W = Math.max(240, Math.min(baseW, 900));
    const H = Math.max(220, Math.min(baseH, 560));

    const container = document.createElement('div');
    container.style.textAlign = 'center';
    container.style.fontFamily = 'monospace';
    container.style.boxSizing = 'border-box';
    container.style.maxWidth = '100%';
    container.style.overflow = 'hidden';
    container.style.padding = '6px 0';
    container.style.background = '#0d1117';
    container.style.borderRadius = '4px';
    container.style.border = '1px solid #30363d';
    container.style.marginBottom = '4px';

    const noteTop = document.createElement('div');
    noteTop.textContent = isTouch
        ? 'DINO: tap the console to jump · ← BACK to terminal'
        : 'DINO: press SPACE to jump · Q - back to terminal';
    noteTop.style.color = '#7ab3ff';
    noteTop.style.fontSize = isTouch ? '11px' : '12px';
    noteTop.style.wordWrap = 'break-word';
    noteTop.style.marginBottom = '6px';
    container.appendChild(noteTop);

    const canvas = document.createElement('canvas');
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    canvas.style.maxWidth = '100%';
    canvas.style.display = 'block';
    canvas.style.margin = '0 auto';
    canvas.style.background = '#0d1117';
    canvas.style.border = '1px solid #0d6efd';
    canvas.style.borderRadius = '8px';
    if (isTouch) canvas.style.touchAction = 'none';
    container.appendChild(canvas);

    const c = canvas.getContext('2d');
    c.scale(dpr, dpr);

    consoleOutput.appendChild(container);
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
    consoleOutput.lastGameDiv = container;

    const fit = expandConsoleFor(container);

    const groundY = H - 46;
    const DW = 40, DH = 44, DX = 70;
    const GRAV = 0.68;
    const JUMP = -14;

    let ready = false, over = false;
    let countMs = 3000;
    let dinoY = 0, vy = 0;
    let score = 0, speed = 4.5;
    let obstacles = [], spawnT = 40, dashX = 0, legFr = 0;
    let jumps = 0;

    function resetRun() {
        ready = false; countMs = 3000; over = false;
        dinoY = 0; vy = 0; score = 0; speed = 4.5;
        obstacles = []; spawnT = 40; dashX = 0; legFr = 0; jumps = 0;
    }

    function jump() {
        if (dinoActive && over) { resetRun(); return; }
        if (!ready || over) return;
        if (jumps < 2) {
            vy = JUMP;
            jumps++;
        }
    }

    function makeObstacle() {
        const fly = Math.random() >= 0.72;
        return {
            x: W + 20,
            w: 16 + Math.random() * 14,
            h: fly ? 22 : 30 + Math.random() * 26,
            fly
        };
    }

    function drawDino() {
        const x = DX, y = groundY - DH + dinoY;
        legFr += 1;
        const stepLeg = Math.floor(legFr / 5) % 2;
        c.fillStyle = '#0d6efd';
        if (dinoY < -1) {
            c.fillRect(x + 4, y + DH - 8, 10, 8);
            c.fillRect(x + 22, y + DH - 8, 10, 8);
        } else {
            const l1 = stepLeg ? 0 : -6, l2 = stepLeg ? -6 : 0;
            c.fillRect(x + 4, y + DH - 12 + l1, 10, 12 - l1);
            c.fillRect(x + 22, y + DH - 12 + l2, 10, 12 - l2);
        }
        c.fillRect(x - 6, y + 10, 8, 8);
        c.fillRect(x - 12, y + 6, 8, 8);
        c.fillRect(x, y, DW, DH - 10);
        c.fillRect(x + 18, y - 14, 24, 22);
        c.fillRect(x + 40, y - 8, 6, 12);
        c.fillStyle = '#e8f2ff';
        c.fillRect(x + 26, y - 10, 6, 6);
    }

    function draw(k) {
        c.fillStyle = '#0d1117';
        c.fillRect(0, 0, W, H);

        c.strokeStyle = '#30363d';
        c.lineWidth = 2;
        c.beginPath(); c.moveTo(0, groundY + 2); c.lineTo(W, groundY + 2); c.stroke();
        if (ready && !over) {
            const gs = 42;
            const off = -(dashX % gs);
            c.fillStyle = '#1f6feb';
            for (let gx = off; gx < W; gx += gs) c.fillRect(gx, groundY + 8, 16, 3);
        }

        obstacles.forEach(o => {
            const oy = o.fly ? groundY - 62 - o.h : groundY - o.h;
            c.fillStyle = o.fly ? '#1f6feb' : '#4d96ff';
            c.fillRect(o.x, oy, o.w, o.h);
            c.fillStyle = 'rgba(168,216,255,0.5)';
            c.fillRect(o.x + 3, oy + 3, 3, o.h - 6);
        });

        drawDino();

        if (!ready) {
            c.fillStyle = 'rgba(13,17,23,0.55)';
            c.fillRect(0, 0, W, H);
            c.fillStyle = '#0d6efd';
            c.textAlign = 'center'; c.textBaseline = 'middle';
            c.font = 'bold ' + Math.floor(H * 0.25) + 'px monospace';
            const elapsed = 3000 - countMs;
            c.fillText(countMs > 800 ? String(3 - Math.floor(elapsed / 1000)) : 'GO!', W / 2, H / 2);
            c.textAlign = 'left'; c.textBaseline = 'alphabetic';
        }

        c.fillStyle = '#0d6efd';
        c.font = 'bold ' + Math.max(11, Math.min(16, Math.floor(W / 50))) + 'px monospace';
        c.fillText('score: ' + Math.floor(score), 8, 18);

        if (over) {
            c.fillStyle = '#f85149';
            c.font = 'bold ' + Math.max(16, Math.floor(W * 0.05)) + 'px monospace';
            c.textAlign = 'center';
            c.fillText('GAME OVER', W / 2, H / 2 - 24);
            c.fillStyle = '#7ab3ff';
            c.font = Math.max(11, Math.min(14, Math.floor(W / 60))) + 'px monospace';
            c.fillText(isTouch ? 'TAP to play again' : 'SPACE to play again', W / 2, H / 2 + 6);
            c.textAlign = 'left';
        }
    }

    let last = performance.now();

    const frame = t => {
        if (!dinoActive) return;
        const dt = Math.min(64, t - last);
        last = t;
        const k = dt / 16;

        if (!ready) {
            countMs -= dt;
            if (countMs <= 0) ready = true;
        } else if (!over) {
            dashX -= speed * k;
            obstacles.forEach(o => o.x -= speed * k);
            obstacles = obstacles.filter(o => o.x + o.w > -20);
            spawnT -= k;
            if (spawnT <= 0) {
                obstacles.push(makeObstacle());
                spawnT = 34 + Math.random() * 42;
            }
            vy += GRAV * k;
            dinoY += vy * k;
            if (dinoY > 0) { dinoY = 0; vy = 0; jumps = 0; }

            score += speed * k;
            speed = Math.min(11, 4.5 + score * 0.004);

            const dy = groundY - DH + dinoY;
            for (const o of obstacles) {
                const oy = o.fly ? groundY - 62 - o.h : groundY - o.h;
                if (DX + 6 < o.x + o.w && DX + DW - 6 > o.x &&
                    dy + 6 < oy + o.h && dy + DH - 4 > oy) {
                    over = true;
                    break;
                }
            }
        }

        draw(k);
        dinoRaf = requestAnimationFrame(frame);
    };

    const kd = e => {
        if (e.code === 'Space' || e.key === 'ArrowUp') {
            e.preventDefault();
            e.stopPropagation();
            jump();
            return;
        }
        if (e.key === 'q' || e.key === 'Q' || e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            stopDino();
            if (consoleInput) consoleInput.focus();
        }
    };
    document.addEventListener('keydown', kd, true);

    const pd = e => {
        e.preventDefault();
        e.stopPropagation();
        jump();
    };
    if (isTouch) canvas.addEventListener('pointerdown', pd);

    if (isTouch) {
        const padRow = document.createElement('div');
        padRow.style.marginTop = '8px';
        padRow.style.display = 'flex';
        padRow.style.justifyContent = 'center';
        const back = document.createElement('button');
        back.type = 'button';
        back.textContent = '← BACK';
        back.style.cssText = 'background:#0d1117;color:#f85149;border:1px solid #f85149;' +
            'border-radius:6px;padding:10px 16px;font-family:monospace;font-size:14px;cursor:pointer;';
        const onBack = e => {
            e.preventDefault();
            e.stopPropagation();
            stopDino();
            if (consoleInput) consoleInput.focus();
        };
        back.addEventListener('touchstart', onBack, { passive: false });
        back.addEventListener('mousedown', onBack);
        padRow.appendChild(back);
        container.appendChild(padRow);
    }

    dinoCleanup = () => {
        document.removeEventListener('keydown', kd, true);
        if (isTouch) canvas.removeEventListener('pointerdown', pd);
        shrinkConsole(fit);
        if (container.parentNode) container.remove();
    };

    dinoActive = true;
    if (consoleInput) consoleInput.blur();
    dinoRaf = requestAnimationFrame(frame);
}

function fakePing(host) {
    addConsoleLine('  PING ' + host + ' (10.0.0.1) 56(84) bytes of data.');
    let sent = 0;
    pingInterval = setInterval(() => {
        const ms = (Math.random() * 120 + 8).toFixed(2);
        addConsoleLine('  64 bytes from ' + host + ': icmp_seq=' + (sent + 1) + ' ttl=64 time=' + ms + ' ms');
        sent++;
        if (sent >= 4) {
            clearInterval(pingInterval);
            pingInterval = null;
            addConsoleLine('');
            addConsoleLine('  --- ' + host + ' ping statistics ---');
            addConsoleLine('  4 packets transmitted, 4 received, 0% packet loss');
        }
    }, 220);
}

function runProgress(label, doneText) {
    const el = document.createElement('div');
    el.style.marginBottom = '4px';
    el.style.fontFamily = 'monospace';
    el.style.fontSize = '11px';
    el.style.wordWrap = 'break-word';
    el.style.whiteSpace = 'pre-wrap';
    el.style.color = '#5b8fc9';
    el.textContent = label + ' ...';
    consoleOutput.appendChild(el);
    let p = 0;
    const iv = setInterval(() => {
        p += 12;
        const filled = Math.min(8, Math.round(p / 12));
        el.textContent = label + ' [' + '#'.repeat(filled) + '·'.repeat(8 - filled) + '] ' + Math.min(100, p) + '%';
        consoleOutput.scrollTop = consoleOutput.scrollHeight;
        if (p >= 100) {
            clearInterval(iv);
            progressIntervals = progressIntervals.filter(x => x !== iv);
            addConsoleLine('  <span style="color:#3ddc84">[✓] ' + doneText + '</span>');
        }
    }, 80);
    progressIntervals.push(iv);
}

function doApt(args) {
    const s = args.join(' ');
    if (s.includes('install')) {
        const pkg = args[args.length - 1];
        const jokes = {
            'girlfriend': 'The girlfriend package requires a physical connection to reality. Not found.',
            'java': 'java: are you sure? (better install kubernetes)',
            'vi': 'vi is already there. Vim is already there. Everything is already there.',
            'sl': 'sl is already installed! Run: sl',
            'cowsay': 'cowsay is already installed! Run: cowsay',
            'cmatrix': 'cmatrix is already installed! Run: cmatrix',
            'neofetch': 'neofetch is already installed! Run: neofetch'
        };
        if (jokes[pkg]) { addConsoleLine('  ' + jokes[pkg]); return; }
        runProgress('apt-get install ' + pkg + ' -y', 'Done: ' + pkg + ' installed (demo mode)');
        return;
    }
    if (s.includes('update')) {
        addConsoleLine('  Hit:1 http://deb.sll.org stable InRelease');
        addConsoleLine('  Reading package lists... Done.');
        return;
    }
    if (s.includes('upgrade')) {
        addConsoleLine('  0 upgraded, 0 newly installed, 0 to remove - in perfect shape.');
        return;
    }
    addConsoleLine('  usage: apt install <package>  ·  apt update  ·  apt upgrade');
}

function fakeWget(args) {
    const url = args[0] || 'https://smartlegionlab.com';
    addConsoleLine('  --' + nowStr() + '--  ' + url);
    runProgress('wget ' + url, 'Downloaded: index.html [200 OK]');
}

function stopAllConsoleEffects() {
    stopMapRocket();
    stopCMatrix();
    stopSl();
    stopDino();
    if (pingInterval) {
        clearInterval(pingInterval);
        pingInterval = null;
    }
    progressIntervals.forEach(iv => clearInterval(iv));
    progressIntervals = [];
    clearBootTimers();
    if (bootActive) finishBootPrint();
}

function closeConsole() {
    if (typeof stopDinoGame !== 'undefined') {
        stopDinoGame();
    }
    if (typeof stopDemo !== 'undefined') {
        stopDemo();
    }
    stopSnake();
    stopAllConsoleEffects();
    devConsole.style.display = 'none';
}

function stopMapRocket() {
    if (!mapState) return;
    const st = mapState;
    mapState = null;
    if (st.raf) cancelAnimationFrame(st.raf);
    if (st.kd) document.removeEventListener('keydown', st.kd, true);
    if (st.dispose) st.dispose();
    if (st.redirectTimer) clearTimeout(st.redirectTimer);
    panelRestore(st.fitStyle);
    if (st.overlay && st.overlay.parentNode) st.overlay.remove();
}

function startRocketAnimation() {
    stopMapRocket();
    stopCMatrix();
    stopSl();
    stopDino();
    stopSnake();

    const isTouch = isTouchDevice();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const host = makeTakeover();
    const fitStyle = panelFullscreen();
    const ctx = host.canvas.getContext('2d');

    let W = 0, H = 0;
    let rocketH = 120, rocketW = 50, padY = 0;

    function fitCanvas() {
        W = host.overlay.clientWidth;
        H = host.overlay.clientHeight;
        host.canvas.width = W * dpr;
        host.canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        rocketH = Math.max(90, Math.min(150, H * 0.2));
        rocketW = rocketH * 0.42;
        padY = H - 140;
    }
    fitCanvas();

    const st = { raf: 0, kd: null, overlay: host.overlay, fitStyle, dispose: null, redirectTimer: null };
    mapState = st;

    const kd = e => {
        if (e.key === 'q' || e.key === 'Q' || e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            stopMapRocket();
            if (consoleInput) consoleInput.focus();
        }
    };
    document.addEventListener('keydown', kd, true);
    st.kd = kd;

    if (isTouch) {
        const back = document.createElement('button');
        back.type = 'button';
        back.textContent = '← BACK';
        back.style.cssText = 'position:absolute;bottom:14px;left:50%;transform:translateX(-50%);' +
            'z-index:60000;background:#0d1117;color:#f85149;border:1px solid #f85149;' +
            'border-radius:8px;padding:10px 22px;font-family:monospace;font-size:14px;cursor:pointer;';
        const onBack = e => { e.preventDefault(); e.stopPropagation(); stopMapRocket(); if (consoleInput) consoleInput.focus(); };
        back.addEventListener('touchstart', onBack, { passive: false });
        back.addEventListener('mousedown', onBack);
        host.overlay.appendChild(back);
    } else {
        const hint = document.createElement('div');
        hint.textContent = 'Q - skip';
        hint.style.cssText = 'position:absolute;bottom:12px;right:14px;z-index:60000;' +
            'color:#7ab3ff;font-family:monospace;font-size:12px;opacity:.8;';
        host.overlay.appendChild(hint);
    }

    const onResize = () => fitCanvas();
    window.addEventListener('resize', onResize);
    st.dispose = () => window.removeEventListener('resize', onResize);

    const stars = [];
    for (let i = 0; i < 170; i++) {
        stars.push({
            x: Math.random(), y: Math.random(),
            r: 0.5 + Math.random() * 1.6,
            tw: Math.random() * Math.PI * 2,
            ts: 1 + Math.random() * 2.5,
            col: ['#7ab3ff', '#a8d8ff', '#0dcaf0', '#ffffff'][(Math.random() * 4) | 0]
        });
    }

    let phase = 'count';
    let tLast = performance.now();
    let countTimer = 0;
    let countDown = 3;
    let rocketAlt = 0;
    let vy = 0;
    let fire = 0;
    let flash = 0;
    let shake = 0;
    let smoke = [];
    let lines = [];
    let spaceT = 0;
    let banner = 0;

    function drawRocket(cx, bottomY, now) {
        const h = rocketH;
        const w = rocketW;
        const x0 = cx - w / 2;

        ctx.fillStyle = '#0b5ed7';
        ctx.beginPath();
        ctx.moveTo(x0, bottomY - h * 0.5);
        ctx.lineTo(x0 - w * 0.3, bottomY - h * 0.06);
        ctx.lineTo(x0 + 1, bottomY - h * 0.2);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x0 + w, bottomY - h * 0.5);
        ctx.lineTo(x0 + w + w * 0.3, bottomY - h * 0.06);
        ctx.lineTo(x0 + w - 1, bottomY - h * 0.2);
        ctx.closePath();
        ctx.fill();

        const bg = ctx.createLinearGradient(x0, 0, x0 + w, 0);
        bg.addColorStop(0, '#7ab3ff');
        bg.addColorStop(0.4, '#eef6ff');
        bg.addColorStop(0.55, '#dceaff');
        bg.addColorStop(1, '#1f6feb');
        ctx.fillStyle = bg;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x0, bottomY - h * 0.85, w, h * 0.85, w * 0.18);
        else ctx.rect(x0, bottomY - h * 0.85, w, h * 0.85);
        ctx.fill();

        ctx.fillStyle = '#0d6efd';
        ctx.beginPath();
        ctx.moveTo(x0, bottomY - h * 0.85);
        ctx.lineTo(cx, bottomY - h * 1.32);
        ctx.lineTo(x0 + w, bottomY - h * 0.85);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#0dcaf0';
        ctx.beginPath(); ctx.arc(cx, bottomY - h * 0.52, w * 0.15, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.beginPath(); ctx.arc(cx - w * 0.045, bottomY - h * 0.55, w * 0.055, 0, Math.PI * 2); ctx.fill();

        if (fire > 0) {
            const fl = h * (1.0 + 0.45 * Math.sin(now / 45)) * (0.9 + 0.25 * Math.random());
            const fg = ctx.createLinearGradient(0, bottomY, 0, bottomY + fl);
            fg.addColorStop(0, '#ffffff');
            fg.addColorStop(0.3, '#7ab3ff');
            fg.addColorStop(0.65, '#0dcaf0');
            fg.addColorStop(1, 'rgba(13,110,253,0)');
            ctx.fillStyle = fg;
            ctx.beginPath();
            ctx.moveTo(cx - w * 0.18, bottomY);
            ctx.quadraticCurveTo(cx - w * 0.18, bottomY + fl * 0.6, cx, bottomY + fl);
            ctx.quadraticCurveTo(cx + w * 0.18, bottomY + fl * 0.6, cx + w * 0.18, bottomY);
            ctx.closePath();
            ctx.fill();

            const glow = ctx.createRadialGradient(cx, bottomY + fl * 0.5, 4, cx, bottomY + fl * 0.5, fl * 0.9);
            glow.addColorStop(0, 'rgba(13,110,253,0.5)');
            glow.addColorStop(1, 'rgba(13,110,253,0)');
            ctx.fillStyle = glow;
            ctx.beginPath(); ctx.arc(cx, bottomY + fl * 0.5, fl * 0.9, 0, Math.PI * 2); ctx.fill();
        }
    }

    const draw = () => {
        const now = performance.now();
        const dt = Math.min(48, now - tLast);
        tLast = now;
        const k = dt / 16;

        if (phase === 'count') {
            countTimer += dt;
            if (countTimer >= 1000) {
                countTimer = 0;
                countDown--;
                if (countDown <= 0) {
                    phase = 'launch';
                    flash = 1;
                    shake = 1;
                    fire = 1;
                }
            }
        } else if (phase === 'launch') {
            vy += 1.1 * k;
            if (vy > 22) vy = 22;
            rocketAlt += vy * k;
            if (Math.random() < 0.55) {
                smoke.push({
                    x: W / 2 + (Math.random() * 70 - 35),
                    y: padY + 12,
                    r: 8 + Math.random() * 16,
                    a: 0.7 + Math.random() * 0.3,
                    vx: (Math.random() * 2 - 1) * 2.5,
                    vy: 0.8 + Math.random() * 1.6
                });
            }
            if (Math.random() < 0.45) lines.push({ x: Math.random() * W, y: H + 20, s: 14 + Math.random() * 20 });
            flash *= 0.9;
            shake *= 0.9;
            if (rocketAlt >= padY + 70) {
                phase = 'space';
                spaceT = 0;
            }
        } else {
            spaceT += dt;
            rocketAlt += 4 * k;
            flash = 0;
            shake = 0;
            fire = 0;
            banner = Math.max(0, Math.min(1, (spaceT - 800) / 700));
            if (banner >= 1 && !st.redirectTimer) {
                st.redirectTimer = setTimeout(() => {
                    window.location.href = '/smartlegionlab-map.html';
                }, 2200);
            }
        }

        smoke.forEach(s => {
            s.y += s.vy * k;
            s.x += s.vx * k;
            s.r += 0.35 * k;
            s.a -= 0.014 * k;
        });
        smoke = smoke.filter(s => s.a > 0.02);
        lines.forEach(l => { l.y -= l.s * k; });
        lines = lines.filter(l => l.y > -30);

        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, '#02040a');
        grad.addColorStop(0.6, '#05070d');
        grad.addColorStop(1, '#0a0d1a');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        for (const s of stars) {
            const tw = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(now / 1000 * s.ts + s.tw));
            const bright = phase === 'space' ? 1 : 0.6;
            ctx.globalAlpha = tw * bright;
            ctx.fillStyle = s.col;
            ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;

        if (phase === 'space' && spaceT > 400) {
            const px = W * 0.76, py = H * 0.24, pr = Math.min(W, H) * 0.17;
            const pg = ctx.createRadialGradient(px - pr * 0.3, py - pr * 0.3, pr * 0.1, px, py, pr);
            pg.addColorStop(0, '#4d96ff');
            pg.addColorStop(0.5, '#1f43b8');
            pg.addColorStop(1, '#0a1233');
            ctx.fillStyle = pg;
            ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fill();
            ctx.save();
            ctx.translate(px, py);
            ctx.scale(1, 0.35);
            ctx.strokeStyle = 'rgba(122,179,255,0.5)';
            ctx.lineWidth = Math.max(3, pr * 0.12);
            ctx.beginPath(); ctx.arc(0, 0, pr * 1.5, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();
            ctx.fillStyle = 'rgba(255,255,255,0.22)';
            ctx.beginPath(); ctx.arc(px - pr * 0.35, py - pr * 0.3, pr * 0.16, 0, Math.PI * 2); ctx.fill();
        }

        ctx.strokeStyle = 'rgba(122,179,255,0.5)';
        ctx.lineWidth = 1;
        for (const l of lines) {
            ctx.beginPath(); ctx.moveTo(l.x, l.y); ctx.lineTo(l.x, l.y + 26); ctx.stroke();
        }

        const padAlpha = phase === 'space' ? 0 : (1 - Math.min(1, rocketAlt / 220) * 0.92);
        if (padAlpha > 0) {
            ctx.globalAlpha = padAlpha;
            ctx.fillStyle = '#141c2e';
            ctx.fillRect(W / 2 - rocketW * 1.5, padY, rocketW * 3, 10);
            ctx.fillStyle = '#0d6efd';
            ctx.fillRect(W / 2 + rocketW, padY - 50, 6, 50);
            ctx.fillStyle = '#0b5ed7';
            ctx.fillRect(W / 2 + rocketW - 4, padY - 58, 14, 9);
            ctx.globalAlpha = 1;
        }

        for (const s of smoke) {
            ctx.globalAlpha = Math.max(0, s.a);
            ctx.fillStyle = '#5b8fc9';
            ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;

        const visible = phase !== 'space' || rocketAlt < padY + 60;
        if (visible) {
            let cx = W / 2;
            if (shake > 0.05) cx += (Math.random() * 2 - 1) * shake * 8;
            drawRocket(cx, padY - rocketAlt, now);
        }

        if (phase === 'count') {
            ctx.fillStyle = 'rgba(2,4,10,0.4)';
            ctx.fillRect(0, 0, W, H);
            ctx.fillStyle = countDown === 1 ? '#ffffff' : '#7ab3ff';
            ctx.font = 'bold ' + Math.floor(H * 0.3) + 'px monospace';
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(String(countDown), W / 2, H * 0.42);
            ctx.fillStyle = '#0d6efd';
            ctx.font = Math.max(12, Math.floor(H * 0.03)) + 'px monospace';
            ctx.fillText('LAUNCH SEQUENCE INITIATED', W / 2, H * 0.66);
            ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
        }

        if (flash > 0.04) {
            ctx.globalAlpha = flash * 0.35;
            ctx.fillStyle = '#7ab3ff';
            ctx.fillRect(0, 0, W, H);
            ctx.globalAlpha = 1;
        }

        if (phase === 'space' && banner > 0.01) {
            ctx.globalAlpha = banner;
            ctx.textAlign = 'center';
            ctx.fillStyle = '#a8d8ff';
            ctx.shadowColor = 'rgba(13,110,253,0.9)';
            ctx.shadowBlur = 22;
            ctx.font = 'bold ' + Math.max(22, Math.min(46, Math.floor(W * 0.055))) + 'px monospace';
            ctx.fillText('Welcome to Site Map', W / 2, H * 0.58);
            ctx.shadowBlur = 0;
            ctx.fillStyle = '#0d6efd';
            ctx.font = Math.max(12, Math.min(18, Math.floor(W * 0.026))) + 'px monospace';
            ctx.fillText('<<< smartlegionlab-map.html --- redirecting', W / 2, H * 0.58 + 36);
            ctx.textAlign = 'left';
            ctx.globalAlpha = 1;
        }

        st.raf = requestAnimationFrame(draw);
    };

    if (consoleInput) consoleInput.blur();
    st.raf = requestAnimationFrame(draw);
}

function stopSnake() {
    if (snakeCleanup) {
        snakeCleanup();
    }
    snakeCleanup = null;
    snakeActive = false;
    if (snakeRaf) {
        cancelAnimationFrame(snakeRaf);
        snakeRaf = null;
    }
}

function startSnake() {
    stopSnake();

    const isTouch = window.matchMedia('(any-pointer: coarse)').matches ||
                    ('ontouchstart' in window) ||
                    navigator.maxTouchPoints > 0;

    const baseW = (consoleOutput.clientWidth || (window.innerWidth - 30)) - 66;
    const baseH = (consoleOutput.clientHeight || 420) - (isTouch ? 150 : 68);
    const s = Math.max(120, Math.min(baseW, baseH));

    const container = document.createElement('div');
    container.style.textAlign = 'center';
    container.style.fontFamily = 'monospace';
    container.style.boxSizing = 'border-box';
    container.style.maxWidth = '100%';
    container.style.overflow = 'hidden';
    container.style.padding = '6px 0';
    container.style.background = '#0d1117';
    container.style.borderRadius = '4px';
    container.style.border = '1px solid #30363d';
    container.style.marginBottom = '4px';

    const noteTop = document.createElement('div');
    noteTop.textContent = isTouch
        ? 'SNAKE: swipe the field or use the buttons'
        : 'SNAKE: arrows to move · Q - back to terminal';
    noteTop.style.color = '#7ab3ff';
    noteTop.style.fontSize = isTouch ? '11px' : '12px';
    noteTop.style.wordWrap = 'break-word';
    noteTop.style.marginBottom = '6px';
    container.appendChild(noteTop);

    const canvas = document.createElement('canvas');
    canvas.width = s;
    canvas.height = s;
    canvas.style.width = s + 'px';
    canvas.style.height = s + 'px';
    canvas.style.maxWidth = '100%';
    canvas.style.display = 'block';
    canvas.style.margin = '0 auto';
    canvas.style.background = '#0d1117';
    canvas.style.border = '1px solid #0d6efd';
    canvas.style.borderRadius = '8px';
    if (isTouch) canvas.style.touchAction = 'none';
    container.appendChild(canvas);

    const c = canvas.getContext('2d');
    const N = 18;
    const cell = s / N;
    let snake = [{ x: 9, y: 9 }, { x: 8, y: 9 }];
    let dir = { x: 1, y: 0 };
    let next = dir;
    let food = null;
    let pts = 0;
    let over = false;
    let ready = false;
    let countMs = 3800;

    function placeFood() {
        do {
            food = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) };
        } while (snake.some(seg => seg.x === food.x && seg.y === food.y));
    }
    placeFood();

    const setDir = (dx, dy) => {
        if (!(dx === -dir.x && dy === -dir.y)) next = { x: dx, y: dy };
    };

    if (isTouch) {
        const pad = document.createElement('div');
        pad.style.display = 'flex';
        pad.style.flexDirection = 'column';
        pad.style.alignItems = 'center';
        pad.style.gap = '6px';
        pad.style.marginTop = '8px';

        const baseBtn = (label, w) => {
            const b = document.createElement('div');
            b.textContent = label;
            b.style.boxSizing = 'border-box';
            b.style.width = w + 'px';
            b.style.height = '38px';
            b.style.lineHeight = '36px';
            b.style.textAlign = 'center';
            b.style.fontFamily = 'monospace';
            b.style.fontSize = '14px';
            b.style.fontWeight = 'bold';
            b.style.color = '#7ab3ff';
            b.style.background = '#0d1117';
            b.style.border = '1px solid #0d6efd';
            b.style.borderRadius = '6px';
            b.style.cursor = 'pointer';
            b.style.userSelect = 'none';
            b.style.webkitUserSelect = 'none';
            b.style.webkitTapHighlightColor = 'transparent';
            b.style.touchAction = 'manipulation';
            return b;
        };

        const bindBtn = (b, dx, dy) => {
            const press = e => {
                e.preventDefault();
                e.stopPropagation();
                setDir(dx, dy);
                b.style.background = '#1f6feb';
                b.style.color = '#ffffff';
            };
            const release = e => {
                e.preventDefault();
                b.style.background = '#0d1117';
                b.style.color = '#7ab3ff';
            };
            b.addEventListener('touchstart', press, { passive: false });
            b.addEventListener('touchend', release, { passive: false });
            b.addEventListener('touchcancel', release, { passive: false });
            b.addEventListener('mousedown', press);
            b.addEventListener('mouseup', release);
        };

        const rowTop = document.createElement('div');
        rowTop.style.display = 'flex';
        rowTop.style.justifyContent = 'center';
        const up = baseBtn('▲', 44);
        bindBtn(up, 0, -1);
        rowTop.appendChild(up);
        pad.appendChild(rowTop);

        const rowMid = document.createElement('div');
        rowMid.style.display = 'flex';
        rowMid.style.gap = '6px';
        const left = baseBtn('◀', 44);
        bindBtn(left, -1, 0);
        const down = baseBtn('▼', 44);
        bindBtn(down, 0, 1);
        const right = baseBtn('▶', 44);
        bindBtn(right, 1, 0);
        rowMid.append(left, down, right);
        pad.appendChild(rowMid);

        const back = baseBtn('← BACK', 110);
        back.style.color = '#f85149';
        back.style.borderColor = '#f85149';
        const backRow = document.createElement('div');
        backRow.style.display = 'flex';
        backRow.style.justifyContent = 'center';
        backRow.appendChild(back);
        pad.appendChild(backRow);

        const backHandler = e => {
            e.preventDefault();
            e.stopPropagation();
            stopSnake();
            consoleInput.focus();
        };
        back.addEventListener('touchstart', backHandler, { passive: false });
        back.addEventListener('mousedown', backHandler);

        container.appendChild(pad);
    } else {
        const noteBottom = document.createElement('div');
        noteBottom.textContent = 'Q - back to terminal';
        noteBottom.style.color = '#7ab3ff';
        noteBottom.style.fontSize = '12px';
        noteBottom.style.marginTop = '6px';
        container.appendChild(noteBottom);
    }

    consoleOutput.appendChild(container);
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
    consoleOutput.lastGameDiv = container;

    let fit = null;
    if (isTouch && devConsole) {
        const desired = container.offsetHeight + 12;
        const h = Math.max(140, Math.min(desired, window.innerHeight - 150));
        fit = document.createElement('style');
        fit.setAttribute('data-snake-fit', '1');
        fit.textContent =
            '#devConsole.snake-expanded #consoleOutput { height: ' + h + 'px !important; }' +
            '@media (orientation: landscape) and (max-height: 560px) {' +
            '  #devConsole.snake-expanded {' +
            '    width: 100vw !important; height: 100vh !important;' +
            '    left: 0 !important; right: 0 !important; top: 0 !important; bottom: 0 !important;' +
            '    max-width: none !important; border: none !important; border-radius: 0 !important;' +
            '    display: flex !important; flex-direction: column; z-index: 10000 !important;' +
            '  }' +
            '  #devConsole.snake-expanded #consoleOutput {' +
            '    height: auto !important; flex: 1 1 auto;' +
            '  }' +
            '}';
        document.head.appendChild(fit);
        devConsole.classList.add('snake-expanded');
    }

    let last = performance.now();
    let acc = 0;

    const frame = t => {
        if (!snakeActive) return;
        const dt = t - last;
        last = t;

        if (!ready) {
            countMs -= dt;
            if (countMs <= 0) {
                ready = true;
                acc = 0;
            }
        } else {
            acc += dt;
            if (!over && acc >= 120) {
                acc = 0;
                dir = next;
                const hd = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
                if (hd.x < 0 || hd.x >= N || hd.y < 0 || hd.y >= N || snake.some(seg => seg.x === hd.x && seg.y === hd.y)) {
                    over = true;
                } else {
                    snake.unshift(hd);
                    if (hd.x === food.x && hd.y === food.y) {
                        pts += 10;
                        placeFood();
                    } else {
                        snake.pop();
                    }
                }
            }
        }

        c.fillStyle = '#0d1117';
        c.fillRect(0, 0, s, s);
        for (let i = 0; i < N; i++) {
            c.strokeStyle = '#0b1a35';
            c.strokeRect(i * cell, 0, cell, s);
        }
        snake.forEach((seg, i) => {
            c.fillStyle = i === 0 ? '#0d6efd' : '#0b5ed7';
            c.fillRect(seg.x * cell + 1, seg.y * cell + 1, cell - 2, cell - 2);
        });
        const anim = t / 1000;
        const fx = food.x * cell + cell / 2;
        const fy = food.y * cell + cell / 2;
        const pulse = 1 + 0.14 * Math.sin(anim * 4.2);
        const rad = (cell / 3) * pulse;
        const halo = rad * 2.6;
        let g = c.createRadialGradient(fx, fy, rad * 0.2, fx, fy, halo);
        g.addColorStop(0, 'rgba(13,110,253,0.55)');
        g.addColorStop(0.6, 'rgba(13,110,253,0.16)');
        g.addColorStop(1, 'rgba(13,110,253,0)');
        c.fillStyle = g;
        c.beginPath();
        c.arc(fx, fy, halo, 0, Math.PI * 2);
        c.fill();
        g = c.createRadialGradient(fx - rad * 0.3, fy - rad * 0.3, rad * 0.1, fx, fy, rad);
        g.addColorStop(0, 'rgba(255,255,255,0.92)');
        g.addColorStop(1, 'rgba(13,110,253,0.62)');
        c.fillStyle = g;
        c.beginPath();
        c.arc(fx, fy, rad, 0, Math.PI * 2);
        c.fill();

        if (!ready) {
            c.fillStyle = 'rgba(13,17,23,0.55)';
            c.fillRect(0, 0, s, s);
            c.fillStyle = '#0d6efd';
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.font = 'bold ' + Math.floor(s * 0.3) + 'px monospace';
            const elapsed = 3800 - countMs;
            c.fillText(countMs > 800 ? String(3 - Math.floor(elapsed / 1000)) : 'GO!', s / 2, s / 2);
            c.textAlign = 'left';
            c.textBaseline = 'alphabetic';
        }

        c.fillStyle = '#0d6efd';
        const scoreFont = isTouch ? Math.max(9, Math.min(12, Math.floor(s / 40))) : 12;
        c.font = scoreFont + 'px monospace';
        c.fillText('score: ' + pts + (over ? (isTouch ? '  ·  GAME OVER' : '  ·  GAME OVER (Q)') : ''), 6, 14);
        snakeRaf = requestAnimationFrame(frame);
    };

    const kd = e => {
        const m = { ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 }, ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 } };
        if (m[e.key] && !(m[e.key].x === -dir.x && m[e.key].y === -dir.y)) {
            next = m[e.key];
            e.preventDefault();
            e.stopPropagation();
        }
        if (e.key === 'q' || e.key === 'Q' || e.key === 'Escape') {
            stopSnake();
            consoleInput.focus();
        }
    };
    document.addEventListener('keydown', kd, true);

    let swipeStart = null;
    const onTouchStart = e => {
        e.preventDefault();
        e.stopPropagation();
        const t = e.touches[0];
        swipeStart = { x: t.clientX, y: t.clientY };
    };
    const onTouchMove = e => {
        e.preventDefault();
        e.stopPropagation();
        if (!swipeStart) return;
        const t = e.touches[0];
        const dxx = t.clientX - swipeStart.x;
        const dyy = t.clientY - swipeStart.y;
        if (Math.abs(dxx) < 22 && Math.abs(dyy) < 22) return;
        if (Math.abs(dxx) > Math.abs(dyy)) {
            setDir(dxx > 0 ? 1 : -1, 0);
        } else {
            setDir(0, dyy > 0 ? 1 : -1);
        }
        swipeStart = { x: t.clientX, y: t.clientY };
    };
    const onTouchEnd = () => { swipeStart = null; };
    canvas.addEventListener('touchstart', onTouchStart, { passive: false });
    canvas.addEventListener('touchmove', onTouchMove, { passive: false });
    canvas.addEventListener('touchend', onTouchEnd);
    canvas.addEventListener('touchcancel', onTouchEnd);

    snakeCleanup = () => {
        document.removeEventListener('keydown', kd, true);
        canvas.removeEventListener('touchstart', onTouchStart);
        canvas.removeEventListener('touchmove', onTouchMove);
        canvas.removeEventListener('touchend', onTouchEnd);
        canvas.removeEventListener('touchcancel', onTouchEnd);
        if (devConsole) devConsole.classList.remove('snake-expanded');
        if (fit && fit.parentNode) fit.remove();
        if (container.parentNode) {
            container.remove();
        }
    };

    snakeActive = true;
    consoleInput.blur();
    snakeRaf = requestAnimationFrame(frame);
}

async function processCommand(cmd) {
    addConsoleLine(`> ${cmd}`);
    addToHistory(cmd);

    const parts = cmd.split(/\s+/);
    const c0 = parts[0];
    const args = parts.slice(1);

    if (cmd === 'help') {
        addConsoleLine('  randpass   - Generate random password');
        addConsoleLine('  smartpass  - Generate smart password');
        addConsoleLine('  calc <expr> - Calculate expression (calc 2+2)');
        addConsoleLine('  SYSTEM:   neofetch · uname · hostname · arch · uptime · date');
        addConsoleLine('  PROCESS:  ps · top · free · df · history');
        addConsoleLine('  NETWORK:  ping · ipconfig · ip · curl · wget · nmap · ssh · scp');
        addConsoleLine('  PACKAGES: apt install <pkg> · apt update · apt upgrade');
        addConsoleLine('  FUN:      dino · snake · cmatrix · cowsay · fortune · sl · vim · dd · yes');
        addConsoleLine('  OTHER:    demo · map · history -c · clear · exit');
    }
    else if (cmd === 'randpass') {
        if (await ensureModule('smartpasslib.js', () => typeof SmartPassLib !== 'undefined')) {
            addConsoleLine('  Enter password length (12-100):');
            window.waitingForRandLength = true;
        }
    }
    else if (cmd === 'smartpass') {
        if (await ensureModule('smartpasslib.js', () => typeof SmartPassLib !== 'undefined')) {
            addConsoleLine('  Enter secret phrase (min 12 chars):');
            window.waitingForSecret = true;
        }
    }
    else if (cmd.startsWith('calc ')) {
        const expr = cmd.substring(5);
        const result = calculate(expr);
        if (result !== null) {
            addConsoleLine(`  ${expr} = ${result}`);
        } else {
            addConsoleLine('  Invalid expression');
        }
    }
    else if (cmd === 'calc') {
        addConsoleLine('  Usage: calc 2+2, calc 10*5, calc (10+5)*2');
    }
    else if (c0 === 'neofetch') {
        neofetch();
    }
    else if (c0 === 'cmatrix') {
        stopSnake(); stopDino(); stopSl();
        startCMatrix();
    }
    else if (c0 === 'cowsay') {
        startCowsay(args.join(' ') || 'Moo! Smart Legion Lab!');
    }
    else if (c0 === 'fortune') {
        startFortune();
    }
    else if (c0 === 'sl') {
        stopSnake(); stopDino(); stopCMatrix();
        startSl();
    }
    else if (c0 === 'ping') {
        fakePing(args[0] || 'smartlegionlab.com');
    }
    else if (c0 === 'ipconfig') {
        addConsoleLine('  eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500');
        addConsoleLine('        inet 10.0.0.7  netmask 255.255.255.0');
        addConsoleLine('        web smartlegionlab.com:443');
    }
    else if (c0 === 'ip') {
        addConsoleLine(args[0] === 'a'
            ? '  1: lo: <LOOPBACK,UP> mtu 65536\n  2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500  inet 10.0.0.7/24'
            : '  usage: ip a');
    }
    else if (c0 === 'ps') {
        addConsoleLine('    PID TTY      STAT   TIME COMMAND');
        addConsoleLine('      1 ?        Ss     0:01 systemd');
        addConsoleLine('   7777 pts/0    Ss     0:42 bash --login');
        addConsoleLine('   2048 pts/0    S+     0:00 top');
        addConsoleLine('   3131 pts/0    R+     0:66 sll-helper');
    }
    else if (c0 === 'top') {
        addConsoleLine('  top - ' + nowStr() + '  up 4:20, 1 user');
        addConsoleLine('  Tasks: 69 total, 1 running, 68 sleeping');
        addConsoleLine('  %Cpu(s): 5.0 us, 3.0 sy, 90.0 id');
        addConsoleLine('    PID  %CPU  %MEM  COMMAND');
        addConsoleLine('   3131  12.3   8.0   sll-helper');
        addConsoleLine('   7777   2.0   4.0   bash --login');
    }
    else if (c0 === 'free') {
        addConsoleLine('                total       used       free');
        addConsoleLine('  devenv:      1024 MiB     512 MiB     512 MiB');
        addConsoleLine('  swap:        2048 MiB     128 MiB    1920 MiB');
    }
    else if (c0 === 'df') {
        addConsoleLine('  Filesystem    Size  Used  Avail  Use%  Mounted on');
        addConsoleLine('  /dev/sda1      20G   12G    8G   60%  /');
        addConsoleLine('  tmpfs         512M    1M  511M    1%  /dev');
    }
    else if (c0 === 'uname') {
        addConsoleLine(args.includes('-a') ? '  Linux it-server 6.6.1-quantum x86_64 GNU/Linux' : '  Linux');
    }
    else if (c0 === 'hostname') {
        addConsoleLine('  smartlegionlab');
    }
    else if (c0 === 'arch') {
        addConsoleLine('  x86_64');
    }
    else if (c0 === 'uptime') {
        addConsoleLine('  ' + nowStr() + ' up 4:20, 1 user, load average: 0.42, 0.13, 0.66');
    }
    else if (c0 === 'date') {
        addConsoleLine('  ' + nowStr() + ' MSK');
    }
    else if (c0 === 'apt' || c0 === 'apt-get') {
        doApt(args);
    }
    else if (c0 === 'vim') {
        addConsoleLine(args[0] === ':wq' || args[0] === ':wq!'
            ? '  ' + args[0] + ': saved and exited. Enough. Stopping.'
            : '  Vim is the best editor in history. (try: vim :wq)');
    }
    else if (c0 === 'dd') {
        runProgress('dd if=/dev/urandom of=/dev/null', 'copied, 0 B, straight to nowhere');
    }
    else if (c0 === 'yes') {
        addConsoleLine('  linux');
        addConsoleLine('  linux');
        addConsoleLine('  linux');
        addConsoleLine('  (... an infinite amount of linux remains)');
    }
    else if (c0 === 'curl') {
        addConsoleLine(args[0]
            ? '  <!DOCTYPE html>\n  <html><body><h1>smartlegionlab.com</h1><p>Hi! You are on the right track.</p></body></html>'
            : '  curl: missing URL.');
    }
    else if (c0 === 'wget') {
        fakeWget(args);
    }
    else if (c0 === 'nmap') {
        addConsoleLine('  nmap: scanning neighbors is not approved by SLL admin. ⚠');
    }
    else if (c0 === 'ssh') {
        addConsoleLine('  ssh: connection interrupted. The channel is unstable. (demo)');
    }
    else if (c0 === 'scp') {
        addConsoleLine('  scp: copying is forbidden on the training server.');
    }
    else if (cmd === 'dino') {
        stopSnake(); stopCMatrix(); stopSl();
        startDino();
    }
    else if (cmd === 'snake') {
        if (typeof stopDinoGame !== 'undefined') {
            stopDinoGame();
        }
        if (typeof stopDemo !== 'undefined') {
            stopDemo();
        }
        stopDino(); stopCMatrix(); stopSl();
        startSnake();
    }
    else if (cmd === 'demo') {
        if (await ensureModule('demo.js', () => typeof startDemo !== 'undefined')) {
            if (window._stopDemo) {
                window._stopDemo();
                window._stopDemo = null;
            }
            setTimeout(() => startDemo(), 100);
        }
    }
    else if (cmd === 'map') {
        if (typeof stopDinoGame !== 'undefined') {
            stopDinoGame();
        }
        if (typeof stopDemo !== 'undefined') {
            stopDemo();
        }
        startRocketAnimation();
    }
    else if (cmd === 'history') {
        if (commandHistory.length === 0) {
            addConsoleLine('  History is empty');
        } else {
            commandHistory.forEach((h, i) => {
                addConsoleLine(`  ${i + 1}. ${h}`);
            });
        }
    }
    else if (cmd === 'history -c') {
        commandHistory = [];
        historyIndex = -1;
        addConsoleLine('  History cleared');
    }
    else if (cmd === 'clear') {
        clearConsole();
    }
    else if (cmd === 'exit') {
        closeConsole();
    }
    else if (cmd !== '') {
        if (window.waitingForRandLength) {
            const length = parseInt(cmd);
            if (isNaN(length) || length < 12 || length > 100) {
                addConsoleLine(`  Invalid length. Use 12-100. Try again:`);
            } else {
                addConsoleLine(`  Generating random password (${length} chars)...`);
                try {
                    const password = await SmartPassLib.generateStrongPassword(length);
                    addConsoleLine(`  Password: ${password}`);
                } catch(e) {
                    addConsoleLine(`  Error: ${e.message}`);
                }
                window.waitingForRandLength = false;
            }
        } else if (window.waitingForSecret) {
            if (cmd.length < 12) {
                addConsoleLine(`  Secret too short (${cmd.length} chars). Need at least 12. Try again:`);
            } else {
                addConsoleLine(`  Enter password length (12-100):`);
                window.smartSecret = cmd;
                window.waitingForLength = true;
                window.waitingForSecret = false;
            }
        } else if (window.waitingForLength) {
            const length = parseInt(cmd);
            if (isNaN(length) || length < 12 || length > 100) {
                addConsoleLine(`  Invalid length. Use 12-100. Try again:`);
            } else {
                addConsoleLine(`  Generating smart password...`);
                try {
                    const password = await SmartPassLib.generateSmartPassword(window.smartSecret, length);
                    addConsoleLine(`  Password (${length} chars): ${password}`);
                } catch(e) {
                    addConsoleLine(`  Error: ${e.message}`);
                }
                window.waitingForLength = false;
                window.smartSecret = null;
            }
        } else {
            addConsoleLine(`  Unknown: ${cmd}`);
        }
    }
}

if (consoleToggle) {
    consoleToggle.onclick = () => {
        if (devConsole.style.display === 'none') {
            devConsole.style.display = 'block';
            maybeBootConsole();
        } else {
            closeConsole();
        }
    };
}

if (consoleClose) {
    consoleClose.onclick = closeConsole;
}

if (consoleInput) {
    consoleInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const cmd = consoleInput.value.trim().toLowerCase();
            if (cmd) processCommand(cmd);
            consoleInput.value = '';
            historyIndex = commandHistory.length;
        }
        else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (commandHistory.length > 0 && historyIndex > 0) {
                historyIndex--;
                consoleInput.value = commandHistory[historyIndex];
            }
        }
        else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex < commandHistory.length - 1) {
                historyIndex++;
                consoleInput.value = commandHistory[historyIndex];
            } else if (historyIndex === commandHistory.length - 1) {
                historyIndex++;
                consoleInput.value = '';
            }
        }
    });
}

const yearSpan = document.getElementById('currentYear');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}