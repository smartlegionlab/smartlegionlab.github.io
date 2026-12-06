/**
 * Console Background - self-typing session log.
 * Multiple scenarios, random pick per session.
 * Scenarios reflect the lab's focus: research & publications,
 * system architecture, cross-platform ecosystems, core libraries,
 * security apps and infrastructure automation.
 * Activated only when <div id="background-trigger" hidden></div> is present.
 * v0.2.0
 */

(function () {
    'use strict';

    function start() {
        if (!document.getElementById('background-trigger')) return;
        if (document.getElementById('console-bg')) return;

        var style = document.createElement('style');
        style.textContent = '@keyframes console-bg-blink { 0%,100% {opacity:1} 50% {opacity:0} }';
        document.head.appendChild(style);

        var container = document.createElement('div');
        container.id = 'console-bg';
        document.body.prepend(container);

        var stream = document.createElement('div');
        stream.id = 'console-bg-stream';
        container.appendChild(stream);

        var cursor = document.createElement('div');
        cursor.id = 'console-bg-cursor';
        cursor.textContent = '▊';
        stream.appendChild(cursor);

        function isMobileNow() {
            return window.innerWidth < 768;
        }

        function applyLayout() {
            var mobile = isMobileNow();
            container.style.cssText = [
                'position: fixed;',
                'inset: 0;',
                'z-index: 0;',
                'pointer-events: none;',
                'overflow: hidden;',
                'background: #0d1117;',
                "font-family: 'Fira Code', 'Consolas', 'Monaco', monospace;",
                'font-size: ' + (mobile ? '10px' : '13px') + ';',
                'line-height: 1.4;',
                'color: #6c757d;',
                'opacity: ' + (mobile ? '0.2' : '0.3') + ';'
            ].join('\n');
            stream.style.cssText = [
                'position: absolute;',
                'left: ' + (mobile ? '10px' : '24px') + ';',
                'right: ' + (mobile ? '10px' : '24px') + ';',
                'bottom: 0;',
                'display: flex;',
                'flex-direction: column;',
                'justify-content: flex-end;',
                'white-space: pre-wrap;',
                'word-break: break-all;',
                'overflow-wrap: anywhere;'
            ].join('\n');
            cursor.style.cssText = [
                'font-family: inherit;',
                'font-size: inherit;',
                'color: #c9d1d9;',
                'animation: console-bg-blink 1s steps(1) infinite;'
            ].join('\n');
        }
        applyLayout();

        var SCENARIO_RESEARCH = [
            { cmd: '$ cd ~/research/pointer-based-security-paradigm', out: [] },
            { cmd: '$ ls', out: [
                { t: '> main.tex  sections/  figures/  refs.bib  Makefile', c: '#6c757d' }
            ]},
            { cmd: '$ make', out: [
                { t: '> pdflatex main.tex', c: '#6c757d' },
                { t: '> bibtex main', c: '#6c757d' },
                { t: '> pdflatex main.tex', c: '#6c757d' },
                { t: '> output: main.pdf (21 pages, 412 KiB)', c: '#198754' }
            ]},
            { cmd: '$ grep -c "\\\\cite" sections/*.tex', out: [
                { t: '> 63 citations, 0 undefined', c: '#6c757d' }
            ]},
            { cmd: '$ curl -s -H "Authorization: Bearer $ZENODO_TOKEN" -X POST \\', out: [
                { t: '>   https://zenodo.org/api/deposit/depositions', c: '#6c757d' },
                { t: '> {"id": 17204738, "state": "unsubmitted"}', c: '#0dcaf0' }
            ]},
            { cmd: '$ curl -s -X PUT $BUCKET/main.pdf --data-binary @main.pdf', out: [
                { t: '> uploaded 412 KiB in 1.8s', c: '#6c757d' }
            ]},
            { cmd: '$ curl -s -X POST $DEPOSITION/actions/publish', out: [
                { t: '> doi: 10.5281/zenodo.17204738', c: '#0dcaf0' },
                { t: '> state: published', c: '#198754' }
            ]},
            { cmd: '$ git tag -a v1.0.0 -m "published: 10.5281/zenodo.17204738"', out: [] },
            { cmd: '$ git push --tags', out: [
                { t: '> * [new tag] v1.0.0 -> v1.0.0', c: '#198754' }
            ]},
            { cmd: '$ curl -s https://zenodo.org/api/records/17204738 | jq .stats', out: [
                { t: '> {"views": 2031, "unique_views": 1612, "downloads": 788}', c: '#0dcaf0' }
            ]}
        ];

        var SCENARIO_PARITY = [
            { cmd: '$ cd ~/lab/smartpasslib && source .venv/bin/activate', out: [
                { t: '> (.venv) python 3.12.7', c: '#6c757d' }
            ]},
            { cmd: '$ make parity SECRET=demo-secret LENGTH=24', out: [
                { t: '> python   9f2c41b0e7...', c: '#6c757d' },
                { t: '> rust     9f2c41b0e7...', c: '#6c757d' },
                { t: '> go       9f2c41b0e7...', c: '#6c757d' },
                { t: '> csharp   9f2c41b0e7...', c: '#6c757d' },
                { t: '> kotlin   9f2c41b0e7...', c: '#6c757d' },
                { t: '> node     9f2c41b0e7...', c: '#6c757d' },
                { t: '> 6/6 languages agree', c: '#198754' }
            ]},
            { cmd: '$ python -m pytest -q --cov=smartpasslib', out: [
                { t: '> 128 passed in 2.1s', c: '#198754' },
                { t: '> coverage 94.2%', c: '#0dcaf0' }
            ]},
            { cmd: '$ python -m build', out: [
                { t: '> built smartpasslib-1.5.1.tar.gz', c: '#6c757d' },
                { t: '> built smartpasslib-1.5.1-py3-none-any.whl', c: '#6c757d' }
            ]},
            { cmd: '$ twine upload dist/*', out: [
                { t: '> View at: https://pypi.org/project/smartpasslib/1.5.1/', c: '#0dcaf0' }
            ]},
            { cmd: '$ cd ../smartpasslib-rs && cargo test --release', out: [
                { t: '> running 42 tests', c: '#6c757d' },
                { t: '> test result: ok. 42 passed', c: '#198754' }
            ]},
            { cmd: '$ cargo publish', out: [
                { t: '> Uploading smartpasslib v0.5.1', c: '#6c757d' },
                { t: '> View at: https://crates.io/crates/smartpasslib', c: '#0dcaf0' }
            ]}
        ];

        var SCENARIO_TSP = [
            { cmd: '$ cd ~/lab/smart-tsp-solver', out: [] },
            { cmd: '$ python -m smart_tsp solve --instance tsplib/berlin52.tsp --seed 7', out: [
                { t: '> berlin52: 52 nodes', c: '#6c757d' },
                { t: '> best known: 7542', c: '#6c757d' },
                { t: '> dynamic gravity: 7561 (gap 0.25%)', c: '#0dcaf0' },
                { t: '> 0.84s, 118 iterations', c: '#6c757d' }
            ]},
            { cmd: '$ cargo run --release --bin exact -- tsplib/eil51.tsp', out: [
                { t: '> branch and bound, mst+2-edge bound', c: '#6c757d' },
                { t: '> optimal 426 proven, 1.2M nodes, 3.1s', c: '#198754' }
            ]},
            { cmd: '$ python -m bench compare --instances "tsplib/*.tsp"', out: [
                { t: '> solver            avg gap   avg time', c: '#6c757d' },
                { t: '> exact             0.00%      3.4s', c: '#198754' },
                { t: '> dynamic gravity   0.61%      0.9s', c: '#0dcaf0' },
                { t: '> pch improver      0.34%      0.6s', c: '#0dcaf0' },
                { t: '> angular radial    0.88%      0.7s', c: '#0dcaf0' }
            ]},
            { cmd: '$ git commit -am "perf: tighten dynamic gravity schedule"', out: [
                { t: '> [master c4d20f7] 3 files changed, 42 insertions(+), 11 deletions(-)', c: '#198754' }
            ]},
            { cmd: '$ python -m bench report --output report.html', out: [
                { t: '> report saved: report.html (84 KiB)', c: '#198754' }
            ]}
        ];

        var SCENARIO_NN = [
            { cmd: '$ cd ~/lab/from-scratch-neural-networks', out: [] },
            { cmd: '$ node train.js --model digits --epochs 12 --lr 0.08', out: [
                { t: '> arch 144-24-10, params 3,974, relu+softmax', c: '#6c757d' },
                { t: '> epoch 1  loss 1.873  acc 0.41', c: '#6c757d' },
                { t: '> epoch 4  loss 0.786  acc 0.74', c: '#6c757d' },
                { t: '> epoch 8  loss 0.284  acc 0.91', c: '#6c757d' },
                { t: '> epoch 12 loss 0.112  acc 0.96', c: '#198754' }
            ]},
            { cmd: '$ node export.js --model digits --format json', out: [
                { t: '> weights.json 18 KiB, 3,974 values', c: '#0dcaf0' }
            ]},
            { cmd: '$ node eval.js --model digits --input samples/7.png', out: [
                { t: '> prediction: 7 (0.983)', c: '#198754' },
                { t: '> runner-up: 1 (0.009)', c: '#6c757d' }
            ]},
            { cmd: '$ node train.js --model logic --gates xor --stop-at 4/4', out: [
                { t: '> arch 2-3-1, 13 params', c: '#6c757d' },
                { t: '> epoch 5120  loss 0.0004', c: '#6c757d' },
                { t: '> target reached, stopped', c: '#198754' }
            ]}
        ];

        var SCENARIO_SECURITY = [
            { cmd: '$ cd ~/apps/smart-2fa-manager', out: [] },
            { cmd: '$ smart-2fa vault unlock', out: [
                { t: '> master password: ********', c: '#6c757d' },
                { t: '> vault decrypted (AES-256-GCM)', c: '#0dcaf0' }
            ]},
            { cmd: '$ smart-2fa list', out: [
                { t: '> github    TOTP  SHA1    6 digits  30s', c: '#6c757d' },
                { t: '> gitlab    TOTP  SHA1    6 digits  30s', c: '#6c757d' },
                { t: '> aws       TOTP  SHA256  6 digits  30s', c: '#6c757d' }
            ]},
            { cmd: '$ smart-2fa code github', out: [
                { t: '> 482913  (28s left)', c: '#0dcaf0' }
            ]},
            { cmd: '$ smart-2fa backup --to ~/backups --gpg', out: [
                { t: '> 2fa-2026-12-06.gpg 4.1 KiB', c: '#6c757d' },
                { t: '> gpg signature: good', c: '#198754' }
            ]},
            { cmd: '$ smart-2fa restore --verify ~/backups/2fa-2026-12-06.gpg', out: [
                { t: '> 4 accounts restored, 0 errors', c: '#198754' }
            ]},
            { cmd: '$ python -m pytest -q tests', out: [
                { t: '> 64 passed in 1.1s', c: '#198754' },
                { t: '> coverage 96.8%', c: '#0dcaf0' }
            ]}
        ];

        var SCENARIO_REPOS = [
            { cmd: '$ cd ~/lab/smart-repository-manager', out: [] },
            { cmd: '$ smart-repo sync --all', out: [
                { t: '> token ok, rate limit 4872/5000', c: '#6c757d' },
                { t: '> cloned 9, updated 84, failed 0', c: '#198754' }
            ]},
            { cmd: '$ forgejo-sync --server https://git.lab.local --all', out: [
                { t: '> auth ok, 14 repositories', c: '#6c757d' },
                { t: '> done in 42s, 0 errors', c: '#198754' }
            ]},
            { cmd: '$ github-repos-backup --all --include-gists', out: [
                { t: '> repositories 93, gists 12', c: '#6c757d' },
                { t: '> archive backup-2026-12-06.tar.gz 214 MiB', c: '#6c757d' },
                { t: '> sha256 8f4a1b2c9d3e...', c: '#0dcaf0' }
            ]},
            { cmd: '$ github-ssh-key rotate --label workstation', out: [
                { t: '> new ed25519 key added', c: '#6c757d' },
                { t: '> ssh -T git@github.com', c: '#6c757d' },
                { t: '> Hi smartlegionlab! authenticated', c: '#198754' }
            ]}
        ];

        var SCENARIO_DEPLOY = [
            { cmd: '$ cd ~/lab/smartlegionlab.github.io', out: [] },
            { cmd: '$ python3 -m http.server 8000', out: [
                { t: '> Serving HTTP on 0.0.0.0 port 8000', c: '#6c757d' }
            ]},
            { cmd: '$ curl -s -o /dev/null -w "%{http_code}" localhost:8000/projects.html', out: [
                { t: '> 200', c: '#198754' }
            ]},
            { cmd: '$ git add -A && git commit -m "style: unify card badges"', out: [
                { t: '> 7 files changed, 68 insertions(+), 24 deletions(-)', c: '#198754' }
            ]},
            { cmd: '$ git push origin master --follow-tags', out: [
                { t: '> To github.com:smartlegionlab/smartlegionlab.github.io.git', c: '#6c757d' },
                { t: '>    dab99bad..0fe12327  master -> master', c: '#198754' }
            ]},
            { cmd: '$ gh run list --limit 1', out: [
                { t: '> completed  success  Update Data  3m12s', c: '#198754' }
            ]},
            { cmd: '$ curl -s -o /dev/null -w "%{http_code}\\n" https://smartlegionlab.com', out: [
                { t: '> 200', c: '#198754' }
            ]},
            { cmd: '$ docker compose -f deploy/compose.yml up -d', out: [
                { t: '> postgres   started', c: '#6c757d' },
                { t: '> redis      started', c: '#6c757d' },
                { t: '> app        started', c: '#198754' }
            ]},
            { cmd: '$ curl -s localhost:8000/health | jq -c .', out: [
                { t: '> {"db":"ok","cache":"ok","version":"2.4.1"}', c: '#0dcaf0' }
            ]}
        ];

        var SCENARIOS = [
            SCENARIO_RESEARCH,
            SCENARIO_PARITY,
            SCENARIO_TSP,
            SCENARIO_NN,
            SCENARIO_SECURITY,
            SCENARIO_REPOS,
            SCENARIO_DEPLOY
        ];

        function maxLines() {
            return isMobileNow() ? 12 : 18;
        }

        function makeLine(color) {
            var mobile = isMobileNow();
            var line = document.createElement('div');
            line.style.cssText = [
                'white-space: ' + (mobile ? 'pre-wrap' : 'pre') + ';',
                'word-break: ' + (mobile ? 'break-all' : 'normal') + ';',
                'font-family: inherit;',
                'font-size: inherit;',
                'color: ' + (color || '#6c757d') + ';',
                'opacity: 1;'
            ].join('\n');
            var span = document.createElement('span');
            line.appendChild(span);
            stream.insertBefore(line, cursor);
            return span;
        }

        function typeText(span, text, speed, done) {
            var i = 0;
            function tick() {
                if (stopped) {
                    if (done) done();
                    return;
                }
                if (i <= text.length) {
                    span.textContent = text.slice(0, i);
                    i++;
                    setTimeout(tick, speed);
                } else if (done) {
                    done();
                }
            }
            tick();
        }

        function wait(ms) {
            return new Promise(function (res) { setTimeout(res, ms); });
        }

        function trimLines() {
            var limit = maxLines();
            while (stream.children.length - 1 > limit) {
                stream.removeChild(stream.firstChild);
            }
        }

        function clearStream() {
            while (stream.firstChild && stream.firstChild !== cursor) {
                stream.removeChild(stream.firstChild);
            }
        }

        async function playScenario(scenario) {
            for (var s = 0; s < scenario.length; s++) {
                var step = scenario[s];
                if (stopped) return;
                var cmdSpan = makeLine('#c9d1d9');
                await new Promise(function (res) { typeText(cmdSpan, step.cmd, 22, res); });
                await wait(150);
                for (var o = 0; o < step.out.length; o++) {
                    if (stopped) return;
                    var out = step.out[o];
                    var span = makeLine(out.c);
                    await wait(90);
                    typeText(span, out.t, 8, null);
                    await wait(50);
                }
                await wait(220);
                trimLines();
            }
        }

        var stopped = false;
        var running = false;
        var lastIndex = -1;

        function pickScenario() {
            if (SCENARIOS.length === 1) return SCENARIOS[0];
            var idx;
            do {
                idx = Math.floor(Math.random() * SCENARIOS.length);
            } while (idx === lastIndex);
            lastIndex = idx;
            return SCENARIOS[idx];
        }

        async function loop() {
            if (running) return;
            running = true;
            while (!stopped) {
                var scenario = pickScenario();
                await playScenario(scenario);
                if (stopped) break;
                await wait(4500);
                if (stopped) break;
                clearStream();
            }
            running = false;
        }

        var resizeTimer = null;
        function handleResize() {
            if (resizeTimer) clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function () {
                applyLayout();
                trimLines();
            }, 150);
        }

        window.addEventListener('resize', handleResize);
        window.addEventListener('orientationchange', handleResize);
        document.addEventListener('visibilitychange', function () {
            stopped = document.hidden;
            if (!stopped) loop();
        });

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            (function () {
                container.style.opacity = '0.35';
                var scenario = pickScenario();
                scenario.forEach(function (step) {
                    var cmd = makeLine('#c9d1d9');
                    cmd.textContent = step.cmd;
                    step.out.forEach(function (out) {
                        var line = makeLine(out.c);
                        line.textContent = out.t;
                    });
                });
            })();
            return;
        }

        loop();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();