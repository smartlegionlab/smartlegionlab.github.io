import { combine, pick, unit } from './hash.js';
import { WALL_COUNT, doorWalls, roomKey } from './coords.js';
import { BookModel, RoomModel, ShelfModel, WallModel } from './model.js';

export const SHELF_COUNT = 5;
export const BOOKS_PER_SHELF = 32;
export const BOOKS_PER_WALL = SHELF_COUNT * BOOKS_PER_SHELF;
export const BOOKS_PER_ROOM = BOOKS_PER_WALL * 4;
export const SPINE_TONES = 8;

export function roomSeed(librarySeed, room) {
  return combine([librarySeed, room.q, room.r, room.z]);
}

export function wallSeed(seed, wall) {
  return combine([seed, 0x51ed270b, wall]);
}

export function shelfSeed(seed, wall, shelf) {
  return combine([seed, 0x2f4a71d3, wall, shelf]);
}

export function bookSeed(seed, wall, shelf, index) {
  return combine([seed, 0xa53c9e21, wall, shelf, index]);
}

export function createBook(seed, wall, shelf, index) {
  const bookSeedValue = bookSeed(seed, wall, shelf, index);
  return new BookModel({
    wall,
    shelf,
    index,
    seed: bookSeedValue,
    tone: pick(bookSeedValue, 1, SPINE_TONES),
    width: 8.5 + unit(bookSeedValue, 2) * 3.6,
    height: 47 + unit(bookSeedValue, 3) * 17,
    band: unit(bookSeedValue, 4) > 0.72,
    lean: unit(bookSeedValue, 5) > 0.93,
  });
}

export function createShelf(seed, wall, shelf) {
  const shelfSeedValue = shelfSeed(seed, wall, shelf);
  const books = [];
  for (let index = 0; index < BOOKS_PER_SHELF; index += 1) {
    books.push(createBook(seed, wall, shelf, index));
  }
  return new ShelfModel({ wall, index: shelf, seed: shelfSeedValue, books });
}

export function createRoom(room, librarySeed) {
  const seed = roomSeed(librarySeed, room);
  const doors = doorWalls(room.z);
  const walls = [];
  for (let wall = 0; wall < WALL_COUNT; wall += 1) {
    const isDoor = doors.includes(wall);
    const shelves = [];
    if (!isDoor) {
      for (let shelf = 0; shelf < SHELF_COUNT; shelf += 1) {
        shelves.push(createShelf(seed, wall, shelf));
      }
    }
    walls.push(new WallModel({
      index: wall,
      kind: isDoor ? 'door' : 'books',
      seed: wallSeed(seed, wall),
      shelves,
    }));
  }
  return new RoomModel({
    q: room.q,
    r: room.r,
    z: room.z,
    key: roomKey(room),
    seed,
    doors,
    walls,
  });
}

export function listBookAddresses(room) {
  const addresses = [];
  for (const wall of room.walls) {
    for (const shelf of wall.shelves) {
      for (const book of shelf.books) {
        addresses.push({ wall: book.wall, shelf: book.shelf, index: book.index });
      }
    }
  }
  return addresses;
}

export function bookLabel(address) {
  return `W${address.wall + 1} S${address.shelf + 1} B${address.index + 1}`;
}

export function isBookAddress(address) {
  if (!address) return false;
  const values = [address.wall, address.shelf, address.index];
  if (!values.every((value) => Number.isInteger(value))) return false;
  return address.wall >= 0 && address.wall < WALL_COUNT
    && address.shelf >= 0 && address.shelf < SHELF_COUNT
    && address.index >= 0 && address.index < BOOKS_PER_SHELF;
}
