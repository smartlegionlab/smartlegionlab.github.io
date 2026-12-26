import { BOOKS_PER_ROOM } from './room.js';
import { CHARS_PER_PAGE, PAGES_PER_BOOK } from './book.js';
import { SYMBOL_COUNT } from './alphabet.js';

export const BOOK_CHAR_COUNT = PAGES_PER_BOOK * CHARS_PER_PAGE;
export const ROOM_PAGE_COUNT = BOOKS_PER_ROOM * PAGES_PER_BOOK;

export function formatInteger(value) {
  const rounded = Math.trunc(value);
  return String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function formatRoom(room) {
  return `${room.q}, ${room.r}, ${room.z}`;
}

export function formatHex(room) {
  return `${room.q}.${room.r}.${room.z}`;
}

export function formatFloor(z) {
  if (z === 0) return 'ground level';
  if (z > 0) return `level +${z}`;
  return `level ${z}`;
}

export function totalTextExponent(symbolCount = SYMBOL_COUNT) {
  return Math.floor(BOOK_CHAR_COUNT * Math.log10(symbolCount));
}

export function totalTextsFormula(symbolCount = SYMBOL_COUNT) {
  return `${symbolCount}^${formatInteger(BOOK_CHAR_COUNT)}`;
}

export function totalTextsPower(symbolCount = SYMBOL_COUNT) {
  return `10^${formatInteger(totalTextExponent(symbolCount))}`;
}
