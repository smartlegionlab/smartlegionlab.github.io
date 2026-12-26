export const WALL_COUNT = 6;
export const AXIS_COUNT = 3;

export const DIRECTIONS = Object.freeze([
  Object.freeze([1, 0]),
  Object.freeze([1, -1]),
  Object.freeze([0, -1]),
  Object.freeze([-1, 0]),
  Object.freeze([-1, 1]),
  Object.freeze([0, 1]),
]);

export const DIRECTION_NAMES = Object.freeze(['east', 'north-east', 'north-west', 'west', 'south-west', 'south-east']);

export function wrap(value, size) {
  return ((value % size) + size) % size;
}

export function normalizeWall(wall) {
  return wrap(wall, WALL_COUNT);
}

export function oppositeWall(wall) {
  return normalizeWall(wall + 3);
}

export function axisOf(z) {
  return wrap(z, AXIS_COUNT);
}

export function doorWalls(z) {
  const axis = axisOf(z);
  return [axis * 2, normalizeWall(axis * 2 + 3)];
}

export function isDoor(z, wall) {
  return doorWalls(z).includes(normalizeWall(wall));
}

export function axisDirection(z) {
  return DIRECTIONS[axisOf(z) * 2];
}

export function axisName(z) {
  return DIRECTION_NAMES[axisOf(z) * 2];
}

export function galleryCoord(room) {
  return axisOf(room.z) === 1 ? room.r : room.q;
}

export function neighbor(room, wall) {
  const [dq, dr] = DIRECTIONS[normalizeWall(wall)];
  return { q: room.q + dq, r: room.r + dr, z: room.z };
}

export function floorNeighbor(room, delta) {
  return { q: room.q, r: room.r, z: room.z + delta };
}

export function roomKey(room) {
  return `${room.q}.${room.r}.${room.z}`;
}

export function roomsEqual(a, b) {
  return Boolean(a && b && a.q === b.q && a.r === b.r && a.z === b.z);
}

const COORD_LIMIT = 1000000;
const FLOOR_LIMIT = 1000;

function toInteger(value) {
  if (typeof value === 'number') {
    return Number.isInteger(value) ? value : null;
  }
  if (typeof value !== 'string' || value.trim() === '') return null;
  if (!/^-?\d+$/.test(value.trim())) return null;
  const number = Number.parseInt(value, 10);
  return Number.isSafeInteger(number) ? number : null;
}

export function sanitizeRoom(input) {
  if (!input || typeof input !== 'object') return null;
  const q = toInteger(input.q);
  const r = toInteger(input.r);
  const z = toInteger(input.z);
  if (q === null || r === null || z === null) return null;
  if (Math.abs(q) > COORD_LIMIT || Math.abs(r) > COORD_LIMIT || Math.abs(z) > FLOOR_LIMIT) return null;
  return { q, r, z };
}
