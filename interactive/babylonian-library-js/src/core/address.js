import { hashText, sample } from './hash.js';
import { WALL_COUNT, doorWalls } from './coords.js';
import { BOOKS_PER_SHELF, SHELF_COUNT } from './room.js';
import { PAGES_PER_BOOK } from './book.js';

const COORD_RANGE = 1000;
const LEVEL_RANGE = 9;

export function textAddress(text) {
  const raw = String(text === undefined || text === null ? '' : text).trim();
  if (!raw) return null;
  const seed = hashText(raw);
  const q = (sample(seed, 1) % (COORD_RANGE * 2 + 1)) - COORD_RANGE;
  const r = (sample(seed, 2) % (COORD_RANGE * 2 + 1)) - COORD_RANGE;
  const z = (sample(seed, 3) % (LEVEL_RANGE * 2 + 1)) - LEVEL_RANGE;
  const doors = doorWalls(z);
  const walls = [];
  for (let wall = 0; wall < WALL_COUNT; wall += 1) {
    if (!doors.includes(wall)) walls.push(wall);
  }
  const wall = walls[sample(seed, 4) % walls.length];
  const shelf = sample(seed, 5) % SHELF_COUNT;
  const index = sample(seed, 6) % BOOKS_PER_SHELF;
  const page = (sample(seed, 7) % PAGES_PER_BOOK) + 1;
  return {
    text: raw,
    room: { q, r, z },
    address: { wall, shelf, index },
    page,
    key: `${q}.${r}.${z}.${wall}.${shelf}.${index}.${page}`,
  };
}
