export const STYLES = `
:host {
  --bbl-bg: #0a0806;
  --bbl-panel: rgba(22, 17, 12, 0.94);
  --bbl-ink: #ece0c8;
  --bbl-muted: #a08b6f;
  --bbl-accent: #e0a84e;
  --bbl-accent-strong: #f2c477;
  --bbl-accent-soft: rgba(224, 168, 78, 0.16);
  --bbl-line: rgba(224, 168, 78, 0.24);
  --bbl-danger: #ff8a72;
  --bbl-ok: #86d6a0;
  --apothem: 330px;
  --wall-w: 381px;
  --room-h: 440px;
  --perspective: 520px;
  --zoom: 1;
  display: block;
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  min-height: 420px;
  max-height: 100vh;
  color: var(--bbl-ink);
  color-scheme: dark;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  -webkit-tap-highlight-color: transparent;
}

:host([theme="blue"]) {
  --bbl-bg: #0d1117;
  --bbl-panel: rgba(13, 17, 23, 0.94);
  --bbl-ink: #e0e0e0;
  --bbl-muted: #8b949e;
  --bbl-accent: #58a6ff;
  --bbl-accent-strong: #7ab3ff;
  --bbl-accent-soft: rgba(13, 110, 253, 0.16);
  --bbl-line: rgba(13, 110, 253, 0.28);
}

*, *::before, *::after { box-sizing: border-box; }

.shell {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: 18px;
  border: 1px solid var(--bbl-line);
  background: radial-gradient(120% 90% at 50% 0%, #1b140d 0%, var(--bbl-bg) 62%);
  box-shadow: 0 18px 60px rgba(0, 0, 0, 0.55);
  isolation: isolate;
}

.stage { position: absolute; inset: 0; overflow: hidden; touch-action: pan-y; }

.viewport {
  position: absolute;
  inset: 0;
  transform-origin: 50% 50%;
}

.scene {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 1000px;
  height: 640px;
  margin: -320px 0 0 -500px;
  perspective: var(--perspective);
  perspective-origin: 50% 44%;
  transform: scale(var(--zoom, 1));
  transform-origin: 50% 50%;
}

.world {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  transform: translateZ(var(--perspective)) rotateY(var(--yaw, 180deg));
  transition: transform 0.42s cubic-bezier(0.34, 0.8, 0.32, 1);
}

.room {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
}

.wall {
  position: absolute;
  left: 50%;
  top: 50%;
  width: var(--wall-w);
  height: var(--room-h);
  margin: calc(var(--room-h) / -2) 0 0 calc(var(--wall-w) / -2);
  transform-style: preserve-3d;
  transform: rotateY(calc(var(--i) * 60deg + 180deg)) translateZ(calc(var(--apothem) * -1));
  backface-visibility: hidden;
  transition: opacity 0.24s ease;
}

.wall.is-hidden { opacity: 0; pointer-events: none; }

.wall-plaster {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(255, 214, 150, 0.07), transparent 34%),
    linear-gradient(180deg, #35291c 0%, #241b13 58%, #150f0a 100%);
  box-shadow: inset 0 0 90px rgba(0, 0, 0, 0.75), inset 0 2px 0 rgba(255, 220, 160, 0.05);
}

.wall-plaster::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(90deg, rgba(0, 0, 0, 0.62) 0%, transparent 7%, transparent 93%, rgba(0, 0, 0, 0.62) 100%),
    linear-gradient(180deg, rgba(0, 0, 0, 0.5) 0%, transparent 12%, transparent 86%, rgba(0, 0, 0, 0.48) 100%);
}

.wall-plaster::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 15px;
  pointer-events: none;
  background: linear-gradient(180deg, #4b3926 0%, #322516 58%, rgba(24, 17, 10, 0.2) 100%);
  box-shadow: 0 3px 7px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 224, 170, 0.16);
}

.wall.is-books .wall-plaster {
  box-shadow:
    inset 0 0 90px rgba(0, 0, 0, 0.75),
    inset 0 -22px 20px -16px rgba(0, 0, 0, 0.85),
    inset 0 2px 0 rgba(255, 220, 160, 0.05);
}

.wall-tag {
  position: absolute;
  left: 0;
  right: 0;
  top: 2px;
  z-index: 2;
  font-size: 7px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  text-align: center;
  color: rgba(240, 214, 170, 0.58);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.8);
  pointer-events: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.wall-light {
  position: absolute;
  inset: -10% -6% 40%;
  pointer-events: none;
  background: radial-gradient(60% 55% at 50% 0%, rgba(255, 200, 118, 0.28), transparent 70%);
  animation: lampFlicker 7s ease-in-out infinite;
}

.wall.is-door .wall-light { background: radial-gradient(50% 45% at 50% 10%, rgba(255, 190, 96, 0.32), transparent 72%); }

.wall.is-door .wall-plaster {
  background:
    repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.24) 0 1px, rgba(255, 222, 170, 0.035) 1px 3px, transparent 3px 78px),
    linear-gradient(180deg, rgba(255, 214, 150, 0.08), transparent 34%),
    linear-gradient(180deg, #3a2d1f 0%, #241b13 58%, #150f0a 100%);
  box-shadow: inset 0 0 90px rgba(0, 0, 0, 0.75), inset 0 -90px 70px rgba(0, 0, 0, 0.28);
}

.shelves {
  position: absolute;
  inset: 14px 12px 6px;
  display: grid;
  grid-template-rows: repeat(5, minmax(0, 1fr));
  transform: translateZ(1px);
  transform-style: preserve-3d;
}

.shelf {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 1px;
  padding: 0 2px 7px;
  transform-style: preserve-3d;
}

.shelf-no {
  position: absolute;
  left: -8px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
  font-size: 7px;
  line-height: 1;
  color: rgba(240, 214, 170, 0.42);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.8);
  pointer-events: none;
  user-select: none;
}

.shelf::before {
  content: '';
  position: absolute;
  inset: 0 -4px 7px;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.15) 70%, transparent);
  box-shadow: inset 0 -6px 14px rgba(0, 0, 0, 0.55);
}

.shelf::after {
  content: '';
  position: absolute;
  left: -5px;
  right: -5px;
  bottom: 0;
  height: 7px;
  border-radius: 1px;
  background: linear-gradient(180deg, #4a3723 0%, #332515 55%, #22180e 100%);
  box-shadow: 0 5px 10px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 220, 160, 0.12);
}

.book {
  position: relative;
  flex: 0 0 auto;
  width: var(--w);
  height: var(--h);
  transform-style: preserve-3d;
  cursor: pointer;
}

.book::before {
  content: '';
  position: absolute;
  inset: -5px -1px -2px;
  border-radius: 2px;
}

.book::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -3px;
  width: 150%;
  height: 12px;
  transform: translateX(-50%);
  background: radial-gradient(50% 50% at 50% 50%, rgba(0, 0, 0, 0.65), transparent 70%);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease;
}

.book:hover::after { opacity: 1; }

.spine {
  position: absolute;
  inset: 0;
  border-radius: 1px 1px 0 0;
  background: linear-gradient(90deg, var(--c1) 0%, var(--c2) 46%, var(--c3) 100%);
  box-shadow:
    inset -2px 0 2px rgba(0, 0, 0, 0.45),
    inset 2px 0 1px rgba(255, 236, 200, 0.08),
    0 2px 3px rgba(0, 0, 0, 0.4);
  transform-style: preserve-3d;
  transform-origin: 50% 100%;
  transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.3, 1), filter 0.2s ease, box-shadow 0.2s ease;
}

.spine::before {
  content: '';
  position: absolute;
  left: 1px;
  right: 1px;
  top: 0;
  height: 3px;
  border-radius: 1px 1px 0 0;
  background: linear-gradient(180deg, #e9dcc0, #bda57f);
  opacity: 0.28;
  transition: opacity 0.2s ease;
}

.spine::after {
  content: '';
  position: absolute;
  left: 2px;
  right: 2px;
  top: 18%;
  height: 2px;
  border-radius: 1px;
  background: rgba(238, 214, 168, 0.42);
  opacity: 0;
}

.spine.has-band::after { opacity: 1; }

.book:hover .spine,
.book.is-hovered .spine {
  transform: translateZ(26px) translateY(-3px) rotateX(-6deg) rotateY(-2deg);
  filter: brightness(1.35) saturate(1.06);
  box-shadow:
    0 20px 30px rgba(0, 0, 0, 0.62),
    0 0 22px rgba(224, 168, 78, 0.28),
    inset 0 1px 0 rgba(255, 240, 200, 0.4);
}

.book:hover .spine::before,
.book.is-hovered .spine::before { opacity: 0.95; }

.spine.is-leaning { transform: rotateZ(-4deg); }

.book:hover .spine.is-leaning,
.book.is-hovered .spine.is-leaning {
  transform: rotateZ(-4deg) translateZ(26px) translateY(-3px) rotateX(-6deg) rotateY(-2deg);
}

.doorway {
  appearance: none;
  border: 0;
  padding: 0;
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 156px;
  height: 306px;
  margin-left: -78px;
  border-radius: 80px 80px 0 0;
  cursor: pointer;
  background:
    radial-gradient(70% 60% at 50% 78%, rgba(255, 178, 84, 0.24), transparent 70%),
    linear-gradient(180deg, #0a0705 0%, #17100a 62%, #090604 100%);
  box-shadow:
    inset 0 0 34px rgba(0, 0, 0, 0.95),
    inset 0 0 0 1px rgba(255, 208, 140, 0.08),
    0 0 40px rgba(0, 0, 0, 0.6);
  transition: box-shadow 0.25s ease;
}

.doorway::before {
  content: '';
  position: absolute;
  inset: -12px -12px 0;
  border-radius: 92px 92px 0 0;
  border: 1px solid rgba(224, 168, 78, 0.22);
  border-bottom: none;
  box-shadow: inset 0 0 0 3px rgba(0, 0, 0, 0.35);
}

.doorway::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 62px;
  height: 100%;
  margin-left: -31px;
  background: linear-gradient(180deg, transparent, rgba(255, 190, 100, 0.12));
  filter: blur(6px);
}

.doorway:hover { box-shadow: inset 0 0 34px rgba(0, 0, 0, 0.9), 0 0 46px rgba(224, 168, 78, 0.3); }

.door-label {
  position: absolute;
  left: 50%;
  top: 26px;
  transform: translateX(-50%);
  font-size: 10px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(224, 168, 78, 0.78);
  white-space: nowrap;
  pointer-events: none;
}

.door-arrow {
  position: absolute;
  left: 50%;
  bottom: 12px;
  transform: translateX(-50%);
  font-size: 20px;
  line-height: 1;
  color: rgba(242, 196, 119, 0.42);
  text-shadow: 0 0 12px rgba(224, 168, 78, 0.45);
  pointer-events: none;
  animation: doorGlow 3.4s ease-in-out infinite;
}

.stair {
  position: absolute;
  bottom: 0;
  width: 58px;
  height: 188px;
  border: 1px solid rgba(224, 168, 78, 0.18);
  border-bottom: none;
  border-radius: 8px 8px 0 0;
  background:
    repeating-linear-gradient(180deg, rgba(255, 210, 150, 0.09) 0 6px, rgba(0, 0, 0, 0.3) 6px 15px),
    linear-gradient(180deg, rgba(0, 0, 0, 0.15), rgba(0, 0, 0, 0.55));
  box-shadow: inset 0 0 26px rgba(0, 0, 0, 0.8);
  color: rgba(236, 224, 200, 0.75);
  font-size: 15px;
  font-family: inherit;
  cursor: pointer;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 6px;
}

.stair:hover { color: var(--bbl-accent-strong); border-color: rgba(224, 168, 78, 0.5); box-shadow: inset 0 0 26px rgba(0, 0, 0, 0.7), 0 0 22px rgba(224, 168, 78, 0.25); }
.stair-up { left: 14px; }
.stair-down { right: 14px; }

.mirror {
  position: absolute;
  top: 64px;
  width: 62px;
  height: 116px;
  border-radius: 50% 50% 44% 44%;
  border: 2px solid rgba(224, 168, 78, 0.28);
  background:
    linear-gradient(115deg, rgba(255, 255, 255, 0.14) 0 18%, transparent 32% 62%, rgba(255, 240, 210, 0.1) 72% 78%, transparent 84%),
    linear-gradient(160deg, #2c3038, #101317 60%, #1c1f24);
  box-shadow: inset 0 0 22px rgba(0, 0, 0, 0.8), 0 0 18px rgba(180, 200, 220, 0.08);
  animation: mirrorShimmer 9s ease-in-out infinite;
  pointer-events: none;
}

.mirror-left { left: 14px; }
.mirror-right { right: 14px; }

.vignette {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 4;
  background:
    radial-gradient(120% 95% at 50% 46%, transparent 42%, rgba(0, 0, 0, 0.42) 78%, rgba(0, 0, 0, 0.72) 100%);
  box-shadow: inset 0 0 120px rgba(0, 0, 0, 0.6);
}

.grain {
  position: absolute;
  inset: 0;
  z-index: 5;
  pointer-events: none;
  opacity: 0.055;
  mix-blend-mode: overlay;
  background-image: var(--bbl-grain, none);
  background-size: 180px 180px;
  animation: grainShift 1.6s steps(3) infinite;
}

.fx {
  position: absolute;
  inset: 0;
  z-index: 5;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.step-shade {
  position: absolute;
  inset: 0;
  z-index: 6;
  pointer-events: none;
  overflow: hidden;
}

.step-shade::before,
.step-shade::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  width: 51%;
  background:
    radial-gradient(80% 100% at 50% 50%, rgba(48, 33, 18, 0.55), transparent 70%),
    linear-gradient(180deg, #0b0805 0%, #060403 60%, #030201 100%);
  transition: transform 0.28s cubic-bezier(0.4, 0, 0.2, 1);
}

.step-shade::before {
  left: 0;
  transform: translateX(-101%);
  box-shadow: inset -1px 0 0 rgba(224, 168, 78, 0.45), 12px 0 30px rgba(0, 0, 0, 0.6);
}

.step-shade::after {
  right: 0;
  transform: translateX(101%);
  box-shadow: inset 1px 0 0 rgba(224, 168, 78, 0.45), -12px 0 30px rgba(0, 0, 0, 0.6);
}

.step-shade.is-active::before,
.step-shade.is-active::after { transform: translateX(0); }

.hit-layer {
  position: absolute;
  inset: 0;
  z-index: 7;
  cursor: default;
  touch-action: pan-y;
}

.hud {
  position: absolute;
  z-index: 10;
  display: flex;
  gap: 10px;
  align-items: flex-start;
  pointer-events: none;
}


.hud-top { top: clamp(10px, 1.8vw, 18px); left: clamp(10px, 1.8vw, 18px); right: clamp(10px, 1.8vw, 18px); justify-content: space-between; flex-wrap: wrap; }

.chip {
  appearance: none;
  font: inherit;
  text-align: left;
  pointer-events: auto;
  cursor: pointer;
  background: var(--bbl-panel);
  border: 1px solid var(--bbl-line);
  border-radius: 13px;
  padding: 8px 14px;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.4);
  color: var(--bbl-ink);
  transition: background 0.18s ease, border-color 0.18s ease;
}

.chip:hover { background: var(--bbl-accent-soft); border-color: var(--bbl-accent); }
.chip:active { transform: scale(0.99); }

.chip-label {
  display: block;
  font-size: 9px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--bbl-muted);
}

.chip-value {
  display: block;
  font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
  font-size: 15px;
  font-weight: 600;
  color: var(--bbl-accent-strong);
  line-height: 1.25;
}

.chip-sub {
  display: none;
  max-width: 240px;
  font-size: 10px;
  color: var(--bbl-muted);
  margin-top: 1px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.actions { display: flex; gap: 8px; flex-wrap: wrap; justify-content: flex-end; pointer-events: none; }

.actions .btn { pointer-events: auto; }

.btn {
  appearance: none;
  border: 1px solid var(--bbl-line);
  background: var(--bbl-panel);
  color: var(--bbl-accent-strong);
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  padding: 9px 13px;
  border-radius: 10px;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
  transition: background 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease, transform 0.1s ease;
  user-select: none;
}

.btn:hover { background: var(--bbl-accent-soft); border-color: var(--bbl-accent); box-shadow: 0 0 18px rgba(224, 168, 78, 0.22); }
.btn:active { transform: scale(0.97); }
.btn:disabled { opacity: 0.5; cursor: default; }
.btn-icon { width: 36px; padding: 9px 0; text-align: center; font-size: 14px; }

.hud-bottom {
  bottom: clamp(10px, 1.8vw, 18px);
  left: clamp(10px, 1.8vw, 18px);
  right: clamp(10px, 1.8vw, 18px);
  justify-content: space-between;
  align-items: flex-end;
}

.hints {
  background: var(--bbl-panel);
  border: 1px solid var(--bbl-line);
  border-radius: 11px;
  padding: 8px 12px;
  font-size: 11px;
  line-height: 1.7;
  color: var(--bbl-muted);
  max-width: 62%;
}

.hints kbd {
  font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
  font-size: 10px;
  color: var(--bbl-accent-strong);
  background: rgba(224, 168, 78, 0.1);
  border: 1px solid var(--bbl-line);
  border-radius: 4px;
  padding: 1px 5px;
}

.pad {
  display: none;
  pointer-events: none;
  grid-template-columns: repeat(3, 34px);
  grid-auto-rows: 32px;
  gap: 5px;
  padding: 7px;
  border-radius: 12px;
  border: 1px solid var(--bbl-line);
  background: var(--bbl-panel);
}

.pad-btn {
  appearance: none;
  pointer-events: auto;
  padding: 0;
  border: 1px solid var(--bbl-line);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.03);
  color: var(--bbl-accent-strong);
  font: inherit;
  font-size: 15px;
  line-height: 1;
  cursor: pointer;
  user-select: none;
  transition: background 0.16s ease, border-color 0.16s ease, transform 0.1s ease;
}

.pad-btn:hover { background: var(--bbl-accent-soft); border-color: var(--bbl-accent); }
.pad-btn:active { transform: scale(0.94); }

@media (max-width: 720px), (pointer: coarse) {
  .pad { display: grid; }
}

.map-wrap {
  position: relative;
  width: 142px;
  padding: 5px 6px 3px;
  border-radius: 12px;
  border: 1px solid var(--bbl-line);
  background: var(--bbl-panel);
  pointer-events: auto;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.4);
}

.map-tools {
  display: flex;
  gap: 3px;
  margin-bottom: 3px;
}

.map-tool {
  appearance: none;
  flex: 1 1 0;
  min-width: 0;
  padding: 4px 2px;
  border: 1px solid var(--bbl-line);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.03);
  color: var(--bbl-accent-strong);
  font: inherit;
  font-size: 9px;
  font-weight: 600;
  line-height: 1.1;
  cursor: pointer;
  white-space: nowrap;
}

.map-tool:hover { background: var(--bbl-accent-soft); border-color: var(--bbl-accent); }
.map-tool:active { transform: scale(0.96); }

.hexmap { display: block; width: 100%; }
.hexmap svg { display: block; width: 100%; height: auto; overflow: visible; }
.map-wrap .hexmap { width: 128px; margin: 0 auto; }

.map-room { fill: rgba(224, 168, 78, 0.07); stroke: rgba(224, 168, 78, 0.22); stroke-width: 1; }
.map-wall { transition: opacity 0.2s ease, stroke-width 0.2s ease; }
.map-wall.is-facing { filter: drop-shadow(0 0 4px rgba(224, 168, 78, 0.65)); }

.map-hit {
  stroke: transparent;
  stroke-width: 22;
  pointer-events: stroke;
  cursor: pointer;
}
.map-hit:hover { stroke: rgba(224, 168, 78, 0.14); }
.map-hit:focus { outline: none; stroke: rgba(224, 168, 78, 0.34); }

.map-center-hit {
  fill: transparent;
  pointer-events: all;
  cursor: pointer;
}
.map-center-hit:hover { fill: rgba(224, 168, 78, 0.16); }

.map-wall-label {
  font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
  font-size: 8px;
  font-weight: 600;
  fill: var(--bbl-muted);
  text-anchor: middle;
  letter-spacing: 0.06em;
  pointer-events: none;
}
.map-wall-label.is-facing { fill: var(--bbl-accent-strong); }
.map-door-label { fill: var(--bbl-accent); }

.map-label {
  font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
  font-size: 7.5px;
  fill: var(--bbl-muted);
  text-anchor: middle;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  pointer-events: none;
}

.map-you {
  font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
  font-size: 7px;
  fill: var(--bbl-muted);
  text-anchor: middle;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  pointer-events: none;
}

.map-stair { cursor: pointer; }
.map-stair circle { fill: rgba(10, 8, 6, 0.9); stroke: var(--bbl-line); }
.map-stair text {
  fill: var(--bbl-accent-strong);
  font-family: ui-monospace, monospace;
  font-size: 13px;
  text-anchor: middle;
  dominant-baseline: middle;
  pointer-events: none;
}
.map-stair:hover circle { stroke: var(--bbl-accent); fill: var(--bbl-accent-soft); }
.map-stair:focus { outline: none; }
.map-stair:focus circle { stroke: var(--bbl-accent); }

.map-wrap .map-wall-label,
.map-wrap .map-label,
.map-wrap .map-you { display: none; }

.minimap-label {
  display: block;
  margin-top: 1px;
  text-align: center;
  font-size: 8px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--bbl-muted);
}

.flat {
  position: absolute;
  inset: 0;
  z-index: 8;
  display: none;
  grid-template-rows: auto minmax(0, 1fr);
  gap: 8px;
  padding: 12px;
  overflow: hidden;
  background:
    radial-gradient(120% 80% at 50% 0%, rgba(255, 210, 150, 0.06), transparent 60%),
    radial-gradient(120% 90% at 50% 100%, rgba(0, 0, 0, 0.5), transparent 70%),
    var(--bbl-bg);
}

.shell.is-flat .flat { display: grid; }
.shell.is-flat .stage { display: none; }
.shell.is-flat .hud-top,
.shell.is-flat .hud-bottom,
.shell.is-flat .rotate-hint { display: none; }

.flat-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.flat-title { display: grid; gap: 1px; }

.flat-address {
  font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
  font-size: 12px;
  font-weight: 600;
  color: var(--bbl-accent-strong);
}

.flat-actions { display: flex; gap: 6px; flex-wrap: wrap; }

.flat-body {
  display: grid;
  grid-template-rows: minmax(0, 38%) minmax(0, 1fr);
  gap: 8px;
  min-height: 0;
}

.flat-map {
  display: grid;
  place-items: center;
  min-height: 0;
  padding: 4px;
  border-radius: 12px;
  border: 1px solid var(--bbl-line);
  background: var(--bbl-panel);
}

.flat-map svg { width: auto; height: 100%; max-width: 100%; }

.flat-picker {
  min-height: 0;
  overflow: auto;
  padding: 9px;
  border-radius: 12px;
  border: 1px solid var(--bbl-line);
  background: var(--bbl-panel);
}

.shelf-picker { display: grid; gap: 9px; }

.picker-tabs {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}

.picker-tab {
  appearance: none;
  padding: 5px 8px;
  border-radius: 7px;
  border: 1px solid var(--bbl-line);
  background: rgba(255, 255, 255, 0.03);
  color: var(--bbl-ink);
  font: inherit;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.picker-tab span {
  margin-left: 3px;
  font-size: 9px;
  font-weight: 400;
  color: var(--bbl-muted);
}

.picker-tab:hover { border-color: var(--bbl-accent); background: var(--bbl-accent-soft); }
.picker-tab.is-active { border-color: var(--bbl-accent); background: var(--bbl-accent-soft); color: var(--bbl-accent-strong); }

.picker-grid {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  gap: 4px;
}

.picker-book {
  appearance: none;
  position: relative;
  display: block;
  height: 54px;
  padding: 4px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: rgba(0, 0, 0, 0.28);
  cursor: pointer;
  transition: border-color 0.16s ease, transform 0.16s ease;
}

.picker-book:hover { border-color: var(--bbl-accent); transform: translateY(-2px); }
.picker-book:focus-visible { outline: 2px solid var(--bbl-accent); outline-offset: 1px; }

.picker-spine {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 2px 2px 0 0;
  background: linear-gradient(90deg, var(--c1) 0%, var(--c2) 46%, var(--c3) 100%);
  box-shadow:
    inset -2px 0 2px rgba(0, 0, 0, 0.45),
    inset 2px 0 1px rgba(255, 236, 200, 0.08),
    0 2px 3px rgba(0, 0, 0, 0.4);
}

.picker-no {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 1px;
  text-align: center;
  font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
  font-size: 8px;
  color: rgba(255, 240, 210, 0.85);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.9);
  pointer-events: none;
}

.picker-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 11px;
  color: var(--bbl-muted);
}

.map-large {
  width: min(380px, 100%);
  margin: 5px auto 0;
}

.map-large svg { width: 100%; height: auto; }

.map-legend {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  list-style: none;
  padding: 0;
  margin: 4px 0 10px;
  font-size: 11px;
  color: var(--bbl-muted);
}

.map-legend li { display: flex; align-items: center; gap: 5px; }
.map-legend i { display: inline-block; width: 15px; height: 3px; border-radius: 2px; }
.legend-books { background: var(--bbl-accent); }
.legend-door { background: transparent; border-top: 2px dashed var(--bbl-accent); }
.legend-facing { background: var(--bbl-accent-strong); height: 2px; }

.map-actions { display: flex; gap: 5px; flex-wrap: wrap; margin-bottom: 4px; }

.rotate-hint {
  display: none;
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 172px;
  z-index: 22;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid var(--bbl-line);
  background: rgba(18, 14, 9, 0.94);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.55);
}

.rotate-hint.is-dismissed { display: none !important; }

.rotate-copy { display: flex; align-items: center; gap: 10px; min-width: 0; }
.rotate-copy b { display: block; font-size: 12px; color: var(--bbl-accent-strong); }
.rotate-copy p { margin: 2px 0 0; font-size: 10px; color: var(--bbl-muted); }

.rotate-phone {
  flex: 0 0 auto;
  width: 18px;
  height: 32px;
  border: 2px solid var(--bbl-accent);
  border-radius: 4px;
  box-shadow: 0 0 10px rgba(224, 168, 78, 0.35);
  animation: rotateHint 3s ease-in-out infinite;
}

.rotate-actions { display: flex; gap: 5px; flex-wrap: wrap; }

@media (max-width: 720px) and (orientation: portrait) {
  .rotate-hint:not(.is-dismissed) { display: flex; }
}

@media (min-width: 760px) {
  .flat-body {
    grid-template-columns: minmax(240px, 34%) minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr);
  }
}

.toast {
  position: absolute;
  left: 50%;
  bottom: 96px;
  transform: translate(-50%, 8px);
  z-index: 30;
  max-width: min(92%, 420px);
  padding: 9px 15px;
  border-radius: 10px;
  background: var(--bbl-panel);
  border: 1px solid var(--bbl-line);
  color: var(--bbl-accent-strong);
  font-size: 12px;
  font-weight: 600;
  text-align: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.toast.is-visible { opacity: 1; transform: translate(-50%, 0); }

.tooltip {
  position: absolute;
  z-index: 12;
  padding: 4px 8px;
  border-radius: 6px;
  background: rgba(8, 6, 4, 0.92);
  border: 1px solid var(--bbl-line);
  color: var(--bbl-accent-strong);
  font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
  font-size: 10px;
  pointer-events: none;
  opacity: 0;
  transform: translate(-50%, -6px);
  transition: opacity 0.12s ease;
  white-space: nowrap;
}

.tooltip.is-visible { opacity: 1; }

.reader,
.modal-overlay {
  position: absolute;
  inset: 0;
  z-index: 40;
  display: grid;
  place-items: center;
  padding: clamp(8px, 3vw, 26px);
  background: rgba(4, 3, 2, 0.74);
}

.reader[hidden],
.modal-overlay[hidden] { display: none; }

.reader-card {
  width: min(780px, 100%);
  max-height: 100%;
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  overflow: hidden;
  color: #2b2117;
  background:
    radial-gradient(120% 100% at 50% 0%, #f7ecd6 0%, #ecdcbc 55%, #e2cfa8 100%);
  box-shadow: 0 34px 90px rgba(0, 0, 0, 0.75), inset 0 0 0 1px rgba(90, 60, 25, 0.25);
  animation: readerIn 0.24s ease;
}

.reader-head,
.reader-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 16px;
  background: rgba(78, 52, 24, 0.08);
}

.reader-head { border-bottom: 1px solid rgba(78, 52, 24, 0.18); }
.reader-foot { border-top: 1px solid rgba(78, 52, 24, 0.18); flex-wrap: wrap; }

.reader-title { font-size: 13px; font-weight: 700; letter-spacing: 0.04em; }
.reader-sub { font-size: 11px; color: #7a6144; font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; }

.reader-page {
  position: relative;
  flex: 1;
  min-height: 180px;
  overflow: auto;
  padding: 14px 18px 18px;
  background:
    repeating-linear-gradient(180deg, rgba(120, 90, 50, 0.05) 0 1px, transparent 1px 26px);
}

.page-sheet { transform-origin: 0% 50%; }
.page-sheet.is-turning-next { animation: pageTurnNext 0.3s ease; }
.page-sheet.is-turning-prev { animation: pageTurnPrev 0.3s ease; }

.page-text {
  margin: 0;
  font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
  font-size: var(--page-font, 12px);
  line-height: 1.42;
  letter-spacing: 0;
  white-space: pre;
  color: #33281b;
  user-select: text;
}

.reader-nav { display: flex; align-items: center; gap: 6px; }

.rbtn {
  appearance: none;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  border-radius: 8px;
  border: 1px solid rgba(78, 52, 24, 0.28);
  background: rgba(255, 250, 240, 0.55);
  color: #4a361f;
  padding: 7px 11px;
  cursor: pointer;
}

.rbtn:hover { background: rgba(255, 252, 246, 0.9); }
.rbtn:active { transform: scale(0.97); }
.rbtn:disabled { opacity: 0.4; cursor: default; }
.rbtn[data-active="true"] { background: rgba(196, 140, 52, 0.26); border-color: rgba(120, 80, 20, 0.5); }

.page-input {
  width: 54px;
  font: inherit;
  font-size: 12px;
  font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
  text-align: center;
  padding: 6px 4px;
  border-radius: 7px;
  border: 1px solid rgba(78, 52, 24, 0.3);
  background: rgba(255, 250, 240, 0.6);
  color: #3a2b1a;
}

.page-count { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; font-size: 11px; color: #6d573b; }

.modal {
  width: min(600px, 100%);
  max-height: 100%;
  overflow: auto;
  border-radius: 14px;
  padding: 22px;
  background: var(--bbl-panel);
  border: 1px solid var(--bbl-line);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.7);
  color: var(--bbl-ink);
  font-size: 13px;
  line-height: 1.6;
}

.modal-wide { width: min(760px, 100%); }

.modal h2 { margin: 0 0 10px; font-size: 18px; color: var(--bbl-accent-strong); }
.modal h3 { margin: 16px 0 6px; font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--bbl-accent); }
.modal p { margin: 8px 0; color: #d6c6aa; }
.modal ul, .modal ol { margin: 8px 0; padding-left: 20px; color: #d6c6aa; }
.modal li { margin: 3px 0; }
.modal b { color: #fff3dd; }
.modal a { color: var(--bbl-accent-strong); text-decoration: none; }
.modal a:hover { text-decoration: underline; }
.modal code { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; font-size: 11px; color: var(--bbl-accent-strong); }
.modal-close { position: absolute; top: 10px; right: 10px; }
.modal { position: relative; }
.modal-actions { display: flex; gap: 8px; margin-top: 14px; flex-wrap: wrap; }

.bookmark-list { list-style: none; padding: 0; margin: 8px 0 0; display: grid; gap: 6px; }

.bookmark-list button {
  width: auto;
  min-width: 0;
  text-align: left;
  font: inherit;
  font-size: 12px;
  border-radius: 8px;
  border: 1px solid var(--bbl-line);
  background: rgba(255, 255, 255, 0.03);
  color: var(--bbl-ink);
  padding: 8px 10px;
  cursor: pointer;
}

.bookmark-list button:hover { background: var(--bbl-accent-soft); }
.bookmark-empty { color: var(--bbl-muted); font-size: 12px; }

.address-form { display: flex; gap: 8px; flex-wrap: wrap; margin: 8px 0; }

.text-input {
  flex: 1 1 200px;
  min-width: 0;
  font: inherit;
  font-size: 13px;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid var(--bbl-line);
  background: rgba(0, 0, 0, 0.25);
  color: var(--bbl-ink);
}

.text-input::placeholder { color: var(--bbl-muted); }

.address-result {
  font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
  font-size: 11px;
  color: var(--bbl-accent-strong);
  min-height: 1.4em;
  margin: 6px 0 10px;
}

.btn[hidden] { display: none; }

.bookmark-row { display: flex; gap: 6px; align-items: stretch; }

.bookmark-row > button:first-child { flex: 1 1 auto; min-width: 0; }

.bookmark-remove {
  flex: 0 0 34px;
  width: 34px;
  padding: 0;
  display: grid;
  place-items: center;
  font-size: 15px;
  line-height: 1;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

button:focus-visible,
input:focus-visible,
a:focus-visible {
  outline: 2px solid var(--bbl-accent);
  outline-offset: 2px;
}

:host(:focus-visible) .shell {
  outline: 2px solid var(--bbl-accent);
  outline-offset: -2px;
}

.reader-card:focus { outline: none; }

@keyframes lampFlicker {
  0%, 100% { opacity: 0.92; }
  38% { opacity: 0.82; }
  46% { opacity: 1; }
  54% { opacity: 0.86; }
  67% { opacity: 0.97; }
}

@keyframes mirrorShimmer {
  0%, 100% { filter: brightness(0.92); }
  50% { filter: brightness(1.12); }
}

@keyframes grainShift {
  0% { background-position: 0 0; }
  33% { background-position: -60px 40px; }
  66% { background-position: 40px -50px; }
  100% { background-position: 0 0; }
}

@keyframes pageTurnNext {
  0% { transform: perspective(900px) rotateY(0deg); opacity: 1; }
  45% { transform: perspective(900px) rotateY(-14deg) translateX(-6px); opacity: 0.4; }
  100% { transform: perspective(900px) rotateY(0deg); opacity: 1; }
}

@keyframes pageTurnPrev {
  0% { transform: perspective(900px) rotateY(0deg); opacity: 1; }
  45% { transform: perspective(900px) rotateY(14deg) translateX(6px); opacity: 0.4; }
  100% { transform: perspective(900px) rotateY(0deg); opacity: 1; }
}

@keyframes readerIn {
  0% { transform: translateY(10px) scale(0.985); opacity: 0; }
  100% { transform: none; opacity: 1; }
}

@keyframes doorGlow {
  0%, 100% { opacity: 0.45; }
  50% { opacity: 0.85; }
}

@keyframes rotateHint {
  0%, 18% { transform: rotate(0deg); }
  48%, 74% { transform: rotate(90deg); }
  100% { transform: rotate(0deg); }
}

@keyframes dollyOut {
  0% { transform: scale(1); opacity: 1; }
  100% { transform: scale(1.045); opacity: 0; }
}

@keyframes dollyIn {
  0% { transform: scale(0.975); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}

.viewport.is-walking {
  animation: dollyOut 0.3s ease-in forwards;
  will-change: transform, opacity;
}

.viewport.is-arriving {
  animation: dollyIn 0.36s cubic-bezier(0.2, 0.7, 0.3, 1) both;
  will-change: transform, opacity;
}

:host([quality="low"]) .grain,
:host([quality="low"]) .wall-light { display: none; }

@media (prefers-reduced-motion: reduce) {
  .world,
  .viewport.is-walking,
  .viewport.is-arriving,
  .book,
  .wall-light,
  .mirror,
  .grain,
  .reader-card,
  .page-sheet,
  .toast,
  .door-arrow,
  .rotate-phone,
  .step-shade::before,
  .step-shade::after,
  .spine {
    animation: none !important;
    transition-duration: 0.01ms !important;
  }
}

@media (max-width: 720px) {
  :host { aspect-ratio: 4 / 5; min-height: 480px; }
  .hints { display: none; }
  .map-wrap { width: 122px; padding: 4px; }
  .map-wrap .hexmap { width: 112px; }
  .map-tool { font-size: 8px; padding: 3px 1px; }
  .hud-bottom { justify-content: space-between; }
  .chip-sub { display: none; }
  .btn { padding: 8px 10px; font-size: 11px; }
  .actions { gap: 6px; }
  .flat-actions .btn { padding: 6px 8px; font-size: 10px; }
  .modal { padding: 16px; }
  .picker-book { height: 46px; }
}

@media (max-width: 480px) {
  .hud-top { align-items: stretch; }
  .hud-top .chip { padding: 6px 10px; }
  .chip-value { font-size: 13px; }
  .actions .btn-icon { display: none; }
}
`;
