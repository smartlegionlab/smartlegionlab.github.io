import { hashText } from './hash.js';
import { ALPHABETS, ALPHABET_LABELS, resolveAlphabet } from './alphabet.js';
import { BOOKS_PER_ROOM, createRoom } from './room.js';
import { PAGES_PER_BOOK, pageLines, pageText } from './book.js';
import {
  BOOK_CHAR_COUNT,
  ROOM_PAGE_COUNT,
  totalTextExponent,
  totalTextsFormula,
  totalTextsPower,
} from './format.js';

export const DEFAULT_SEED = 'babylon';

export function createLibrary(options = {}) {
  const rawSeed = options.seed === undefined ? DEFAULT_SEED : String(options.seed);
  const seed = hashText(rawSeed);
  const alphabet = resolveAlphabet(options.alphabet);
  const symbols = ALPHABETS[alphabet];
  return {
    rawSeed,
    seed,
    alphabet,
    symbols,
    room(room) {
      return createRoom(room, seed);
    },
    page(bookSeed, page) {
      return pageText(bookSeed, page, symbols);
    },
    lines(bookSeed, page) {
      return pageLines(bookSeed, page, symbols);
    },
    summary() {
      return {
        booksPerRoom: BOOKS_PER_ROOM,
        pagesPerBook: PAGES_PER_BOOK,
        charactersPerBook: BOOK_CHAR_COUNT,
        pagesPerRoom: ROOM_PAGE_COUNT,
        symbols: symbols.length,
        alphabet,
        alphabetLabel: ALPHABET_LABELS[alphabet],
        texts: totalTextsFormula(symbols.length),
        magnitude: totalTextsPower(symbols.length),
        magnitudeExponent: totalTextExponent(symbols.length),
      };
    },
  };
}
