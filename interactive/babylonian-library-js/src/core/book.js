import { sample } from './hash.js';
import { SYMBOLS } from './alphabet.js';

export const PAGES_PER_BOOK = 410;
export const CHARS_PER_PAGE = 3200;
export const COLUMNS = 80;
export const LINES_PER_PAGE = 40;

const BOOK_CHARS = PAGES_PER_BOOK * CHARS_PER_PAGE;

export function clampPage(page) {
  const value = Number.isInteger(page) ? page : Number.parseInt(String(page), 10);
  if (!Number.isFinite(value) || !Number.isInteger(value)) return 1;
  return Math.min(PAGES_PER_BOOK, Math.max(1, value));
}

export function characterAt(seed, page, offset, symbols = SYMBOLS) {
  const index = (clampPage(page) - 1) * CHARS_PER_PAGE + offset;
  return symbols[sample(seed, index) % symbols.length];
}

export function pageText(seed, page, symbols = SYMBOLS) {
  const start = (clampPage(page) - 1) * CHARS_PER_PAGE;
  let text = '';
  for (let offset = 0; offset < CHARS_PER_PAGE; offset += 1) {
    text += symbols[sample(seed, start + offset) % symbols.length];
  }
  return text;
}

export function pageLines(seed, page, symbols = SYMBOLS) {
  const text = pageText(seed, page, symbols);
  const lines = [];
  for (let line = 0; line < LINES_PER_PAGE; line += 1) {
    lines.push(text.slice(line * COLUMNS, (line + 1) * COLUMNS));
  }
  return lines;
}

export function textToLines(text) {
  const lines = [];
  for (let line = 0; line < text.length; line += COLUMNS) {
    lines.push(text.slice(line, line + COLUMNS));
  }
  return lines;
}

export function bookCharacters() {
  return BOOK_CHARS;
}

export function pageLabel(page) {
  return `${clampPage(page)} / ${PAGES_PER_BOOK}`;
}
