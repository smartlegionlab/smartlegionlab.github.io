let commandHistory = [];
let historyIndex = -1;
let mapAnimationInterval = null;
let mapAnimationTimeout = null;
let snakeActive = false;
let snakeRaf = null;
let snakeCleanup = null;

const consoleToggle = document.getElementById('consoleToggle');
const devConsole = document.getElementById('devConsole');
const consoleClose = document.getElementById('consoleClose');
const consoleInput = document.getElementById('consoleInput');
const consoleOutput = document.getElementById('consoleOutput');

/* ============================================
   LAZY-LOAD INFRASTRUCTURE
   ============================================ */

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

/* ============================================
   CONSOLE UTILITIES
   ============================================ */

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
    if (mapAnimationInterval) {
        clearInterval(mapAnimationInterval);
        mapAnimationInterval = null;
    }
    if (mapAnimationTimeout) {
        clearTimeout(mapAnimationTimeout);
        mapAnimationTimeout = null;
    }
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

/* ============================================
   ROCKET ANIMATION (map command)
   ============================================ */

function startRocketAnimation() {
    clearConsole();

    const container = document.createElement('div');
    container.style.textAlign = 'center';
    container.style.fontFamily = 'monospace';
    container.style.fontSize = '13px';
    container.style.lineHeight = '1.3';
    container.style.padding = '10px 0';
    container.style.position = 'relative';
    container.style.minHeight = '500px';
    container.style.background = '#0a0a0a';
    container.style.borderRadius = '4px';
    container.style.border = '1px solid #1a2230';
    consoleOutput.appendChild(container);

    const groundDiv = document.createElement('div');
    groundDiv.style.position = 'absolute';
    groundDiv.style.bottom = '0';
    groundDiv.style.left = '0';
    groundDiv.style.width = '100%';
    groundDiv.style.height = '40px';
    groundDiv.style.display = 'flex';
    groundDiv.style.alignItems = 'flex-end';
    groundDiv.style.justifyContent = 'center';
    groundDiv.style.color = '#0d6efd';
    groundDiv.style.fontSize = '13px';
    groundDiv.style.zIndex = '2';

    const groundLine = document.createElement('div');
    groundLine.textContent = '________________________________________________________________________________';
    groundLine.style.color = '#0d6efd';
    groundLine.style.opacity = '0.5';
    groundDiv.appendChild(groundLine);
    container.appendChild(groundDiv);

    const rocket = [
        '      ▲',
        '     /▲\\',
        '    / ▲ \\',
        '   /  ▲  \\',
        '  /   ▲   \\',
        ' /    ▲    \\',
        '/_____▲_____\\',
        '   ███████',
        '   ███████',
        '   ███████',
        '   ███████',
        '   ███████'
    ];

    let countdown = 3;

    const statusDiv = document.createElement('div');
    statusDiv.style.marginBottom = '15px';
    statusDiv.style.fontWeight = 'bold';
    statusDiv.style.fontSize = '16px';
    statusDiv.style.color = '#7ab3ff';
    statusDiv.style.position = 'relative';
    statusDiv.style.zIndex = '10';
    container.appendChild(statusDiv);

    const rocketDiv = document.createElement('div');
    rocketDiv.style.position = 'relative';
    rocketDiv.style.marginBottom = '20px';
    rocketDiv.style.zIndex = '5';
    container.appendChild(rocketDiv);

    const flameDiv = document.createElement('div');
    flameDiv.style.position = 'relative';
    flameDiv.style.marginTop = '-5px';
    flameDiv.style.zIndex = '4';
    flameDiv.style.display = 'none';
    container.appendChild(flameDiv);

    let starsContainer = null;

    function createStars() {
        starsContainer = document.createElement('div');
        starsContainer.style.position = 'absolute';
        starsContainer.style.top = '0';
        starsContainer.style.left = '0';
        starsContainer.style.width = '100%';
        starsContainer.style.height = '100%';
        starsContainer.style.pointerEvents = 'none';
        starsContainer.style.zIndex = '1';
        starsContainer.style.display = 'none';
        container.appendChild(starsContainer);

        for (let i = 0; i < 80; i++) {
            const star = document.createElement('div');
            star.style.position = 'absolute';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.color = ['#0d6efd', '#7ab3ff', '#0dcaf0', '#6f42c1'][Math.floor(Math.random() * 4)];
            star.style.fontSize = (Math.random() * 8 + 4) + 'px';
            star.style.opacity = Math.random() * 0.8 + 0.2;
            star.textContent = ['*', '✦', '✧', '•', '★'][Math.floor(Math.random() * 5)];
            star.style.animation = `twinkle ${Math.random() * 2 + 1}s infinite alternate`;
            starsContainer.appendChild(star);
        }
    }

    createStars();

    function updateRocket(yOffset, showFlame = false) {
        let rocketHTML = '';
        rocket.forEach(line => {
            rocketHTML += `<div style="margin: 1px 0; color: #0d6efd;">${line}</div>`;
        });
        rocketDiv.innerHTML = rocketHTML;
        rocketDiv.style.transform = `translateY(${yOffset}px)`;

        if (showFlame) {
            let flameHeight = Math.floor(Math.random() * 6 + 8);
            let flameHTML = '';
            const padding = ' '.repeat(6);
            const flameChars = ['▓', '▒', '░', '█'];

            for (let i = 0; i < flameHeight; i++) {
                const char = flameChars[Math.floor(Math.random() * flameChars.length)];
                const opacity = 0.4 + Math.random() * 0.6;
                const flicker = Math.random() > 0.3 ? '' : 'opacity: 0.2;';
                flameHTML += `<div style="margin: 0; color: #0d6efd; opacity: ${opacity}; ${flicker}">${padding}${char}${char}${char}${char}${char}${char}</div>`;
            }

            flameDiv.innerHTML = flameHTML;
            flameDiv.style.display = 'block';
            flameDiv.style.transform = `translateY(${yOffset + 12}px)`;
        } else {
            flameDiv.style.display = 'none';
        }
    }

    updateRocket(0, false);

    function animateRocket() {
        if (countdown > 0) {
            statusDiv.textContent = `[SYSTEM] ROCKET PREPARING FOR LAUNCH... ${countdown}`;
            statusDiv.style.color = countdown === 1 ? '#ff4444' : '#7ab3ff';

            const shakeIntensity = (3 - countdown) * 3;
            if (shakeIntensity > 0) {
                rocketDiv.style.animation = `shake ${0.2}s infinite`;
            }

            countdown--;
            setTimeout(animateRocket, 1000);
        } else {
            rocketDiv.style.animation = 'none';
            statusDiv.textContent = '[SYSTEM] LAUNCH SEQUENCE INITIATED!';
            statusDiv.style.color = '#ff8800';

            groundDiv.style.opacity = '0.3';

            let yPos = 0;
            const targetY = -750;
            const step = 22;

            updateRocket(yPos, true);

            mapAnimationInterval = setInterval(() => {
                yPos -= step;
                updateRocket(yPos, true);

                if (yPos < -50 && yPos > -400) {
                    const smoke = document.createElement('div');
                    smoke.style.position = 'absolute';
                    smoke.style.bottom = '30px';
                    smoke.style.left = (Math.random() * 40 + 30) + '%';
                    smoke.style.color = '#1a2230';
                    smoke.style.fontSize = (Math.random() * 15 + 10) + 'px';
                    smoke.textContent = '░';
                    smoke.style.zIndex = '3';
                    smoke.style.opacity = '0.5';
                    container.appendChild(smoke);

                    setTimeout(() => {
                        smoke.style.opacity = '0';
                        smoke.style.transform = `scale(2) translateY(-30px)`;
                        smoke.style.transition = 'all 0.8s';
                        setTimeout(() => smoke.remove(), 800);
                    }, 100);
                }

                if (yPos <= targetY) {
                    clearInterval(mapAnimationInterval);
                    mapAnimationInterval = null;

                    statusDiv.textContent = '[SYSTEM] ROCKET REACHED SPACE!';
                    statusDiv.style.color = '#7ab3ff';
                    statusDiv.style.textShadow = '0 0 20px rgba(13,110,253,0.6)';

                    flameDiv.style.display = 'none';
                    groundDiv.style.display = 'none';

                    if (starsContainer) {
                        starsContainer.style.display = 'block';
                    }

                    mapAnimationTimeout = setTimeout(() => {
                        const redirectMsg = document.createElement('div');
                        redirectMsg.style.color = '#7ab3ff';
                        redirectMsg.style.fontSize = '14px';
                        redirectMsg.style.marginTop = '15px';
                        redirectMsg.style.animation = 'blink 0.5s infinite';
                        redirectMsg.textContent = '[SYSTEM] Redirecting to Site Map...';
                        container.appendChild(redirectMsg);

                        setTimeout(() => {
                            window.location.href = '/smartlegionlab-map.html';
                        }, 1500);
                    }, 2000);
                }
            }, 40);
        }
    }

    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0) translateY(0); }
            25% { transform: translateX(-3px) translateY(-2px); }
            75% { transform: translateX(3px) translateY(2px); }
        }
        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.3; }
        }
        @keyframes twinkle {
            0% { opacity: 0.2; }
            100% { opacity: 0.8; }
        }
    `;
    container.appendChild(style);

    animateRocket();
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

/* ============================================
   COMMAND PROCESSOR
   ============================================ */

async function processCommand(cmd) {
    addConsoleLine(`> ${cmd}`);
    addToHistory(cmd);

    if (cmd === 'help') {
        addConsoleLine('  randpass   - Generate random password');
        addConsoleLine('  smartpass  - Generate smart password');
        addConsoleLine('  calc       - Calculate expression (calc 2+2)');
        addConsoleLine('  dino       - Play Dino Jump game');
        addConsoleLine('  snake      - Play Snake game');
        addConsoleLine('  demo       - Smart Legion Lab DEMO');
        addConsoleLine('  map        - Go to Site Map');
        addConsoleLine('  history    - Show command history');
        addConsoleLine('  history -c - Clear history');
        addConsoleLine('  clear      - Clear console');
        addConsoleLine('  exit       - Close console');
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
    else if (cmd === 'dino') {
        if (await ensureModule('console-game.js', () => typeof startDinoGame !== 'undefined')) {
            if (window.gameActive) {
                stopDinoGame();
            }
            addConsoleLine('  Game started! Press SPACE to jump');
            startDinoGame(consoleOutput);
        }
    }
    else if (cmd === 'snake') {
        if (typeof stopDinoGame !== 'undefined') {
            stopDinoGame();
        }
        if (typeof stopDemo !== 'undefined') {
            stopDemo();
        }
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
        if (typeof stopDinoGame !== 'undefined') {
            stopDinoGame();
        }
        if (typeof stopDemo !== 'undefined') {
            stopDemo();
        }
        stopSnake();
        if (mapAnimationInterval) {
            clearInterval(mapAnimationInterval);
            mapAnimationInterval = null;
        }
        if (mapAnimationTimeout) {
            clearTimeout(mapAnimationTimeout);
            mapAnimationTimeout = null;
        }
        devConsole.style.display = 'none';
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

/* ============================================
   EVENT HANDLERS
   ============================================ */

if (consoleToggle) {
    consoleToggle.onclick = () => {
        if (devConsole.style.display === 'none') {
            devConsole.style.display = 'block';
            consoleInput.focus();
        } else {
            if (typeof stopDinoGame !== 'undefined') {
                stopDinoGame();
            }
            if (typeof stopDemo !== 'undefined') {
                stopDemo();
            }
            stopSnake();
            if (mapAnimationInterval) {
                clearInterval(mapAnimationInterval);
                mapAnimationInterval = null;
            }
            if (mapAnimationTimeout) {
                clearTimeout(mapAnimationTimeout);
                mapAnimationTimeout = null;
            }
            devConsole.style.display = 'none';
        }
    };
}

if (consoleClose) {
    consoleClose.onclick = () => {
        if (typeof stopDinoGame !== 'undefined') {
            stopDinoGame();
        }
        if (typeof stopDemo !== 'undefined') {
            stopDemo();
        }
        stopSnake();
        if (mapAnimationInterval) {
            clearInterval(mapAnimationInterval);
            mapAnimationInterval = null;
        }
        if (mapAnimationTimeout) {
            clearTimeout(mapAnimationTimeout);
            mapAnimationTimeout = null;
        }
        devConsole.style.display = 'none';
    };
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
