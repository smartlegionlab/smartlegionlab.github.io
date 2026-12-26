import { doorWalls } from '../core/coords.js';

const SIZE = 240;
const CX = 120;
const CY = 104;
const R = 68;
const A = R * Math.cos(Math.PI / 6);

function point(angleDeg, radius) {
  const angle = (angleDeg * Math.PI) / 180;
  return [CX + Math.cos(angle) * radius, CY + Math.sin(angle) * radius];
}

function wallAngle(wall) {
  return -wall * 60;
}

function edge(wall) {
  return [point(wallAngle(wall) - 30, R), point(wallAngle(wall) + 30, R)];
}

function coordinates([x, y]) {
  return `${x.toFixed(1)},${y.toFixed(1)}`;
}

export function renderHexMap(container, options) {
  const { room, facing, levelLabel = '', accent = '#e0a84e', muted = '#a08b6f' } = options;
  const doors = doorWalls(room.z);
  const parts = [];
  parts.push(`<svg viewBox="0 0 ${SIZE} 220" role="group" aria-label="Hexagon map">`);

  const hex = [];
  for (let index = 0; index < 6; index += 1) {
    hex.push(coordinates(point(30 + index * 60, R)));
  }
  parts.push(`<polygon class="map-room" points="${hex.join(' ')}"></polygon>`);

  for (let wall = 0; wall < 6; wall += 1) {
    const [start, end] = edge(wall);
    const door = doors.includes(wall);
    const active = wall === facing;
    const mid = point(wallAngle(wall), A);
    const normal = [Math.cos((wallAngle(wall) * Math.PI) / 180), Math.sin((wallAngle(wall) * Math.PI) / 180)];
    const inner = [(CX - mid[0]) / A, (CY - mid[1]) / A];
    if (door) {
      const bright = wallAngle(wall);
      parts.push(`<line class="map-wall map-door${active ? ' is-facing' : ''}" x1="${start[0]}" y1="${start[1]}" x2="${end[0]}" y2="${end[1]}" stroke="${muted}" stroke-width="3" stroke-dasharray="3 5" opacity="0.7"></line>`);
      const gapStart = point(bright - 14, R);
      const gapEnd = point(bright + 14, R);
      parts.push(`<line class="map-door-gap" x1="${gapStart[0]}" y1="${gapStart[1]}" x2="${gapEnd[0]}" y2="${gapEnd[1]}" stroke="#58a6ff" stroke-width="4" stroke-linecap="round"></line>`);
      const tip = [mid[0] + normal[0] * 12, mid[1] + normal[1] * 12];
      const left = [mid[0] + normal[0] * 5 - normal[1] * 5, mid[1] + normal[1] * 5 + normal[0] * 5];
      const right = [mid[0] + normal[0] * 5 + normal[1] * 5, mid[1] + normal[1] * 5 - normal[0] * 5];
      parts.push(`<polygon class="map-door-arrow" points="${coordinates(tip)} ${coordinates(left)} ${coordinates(right)}" fill="#58a6ff" opacity="0.9"></polygon>`);
    } else {
      parts.push(`<line class="map-wall map-books${active ? ' is-facing' : ''}" x1="${start[0]}" y1="${start[1]}" x2="${end[0]}" y2="${end[1]}" stroke="${accent}" stroke-width="${active ? 7 : 4}" stroke-linecap="round" opacity="${active ? 1 : 0.7}"></line>`);
      for (let tick = 1; tick <= 4; tick += 1) {
        const ratio = tick / 5;
        const x = start[0] + (end[0] - start[0]) * ratio;
        const y = start[1] + (end[1] - start[1]) * ratio;
        parts.push(`<line class="map-shelf-tick" x1="${x}" y1="${y}" x2="${x + inner[0] * 11}" y2="${y + inner[1] * 11}" stroke="rgba(255, 226, 176, 0.45)" stroke-width="2"></line>`);
      }
    }
    const action = door ? 'map-walk' : 'map-wall';
    const label = door ? `Corridor, wall ${wall + 1}` : `Books, wall ${wall + 1}`;
    parts.push(`<line class="map-hit" x1="${start[0]}" y1="${start[1]}" x2="${end[0]}" y2="${end[1]}" data-action="${action}" data-wall="${wall}"><title>${label}</title></line>`);
  }

  const tip = point(wallAngle(facing), A * 0.7);
  const baseLeft = point(wallAngle(facing) - 7, A * 0.5);
  const baseRight = point(wallAngle(facing) + 7, A * 0.5);
  parts.push(`<line class="map-facing-line" x1="${CX}" y1="${CY}" x2="${tip[0]}" y2="${tip[1]}" stroke="${accent}" stroke-width="2" opacity="0.75"></line>`);
  parts.push(`<polygon class="map-facing-arrow" points="${coordinates(tip)} ${coordinates(baseLeft)} ${coordinates(baseRight)}" fill="${accent}"></polygon>`);
  parts.push(`<circle class="map-center" cx="${CX}" cy="${CY}" r="4" fill="${accent}"></circle>`);
  parts.push(`<circle class="map-center-hit" cx="${CX}" cy="${CY}" r="17" data-action="map-shelves"><title>Open shelves</title></circle>`);

  parts.push(`<g class="map-stair" data-action="floor-up" role="button" aria-label="Climb one level"><title>Climb one level</title><circle cx="22" cy="22" r="12"></circle><text x="22" y="23">+</text></g>`);
  parts.push(`<g class="map-stair" data-action="floor-down" role="button" aria-label="Descend one level"><title>Descend one level</title><circle cx="218" cy="22" r="12"></circle><text x="218" y="23">-</text></g>`);
  parts.push(`<text class="map-label" x="${CX}" y="212">${levelLabel}</text>`);
  parts.push('</svg>');
  container.innerHTML = parts.join('');
}
