import { sample } from './hash.js';

export const ALPHABETS = Object.freeze({
  borges: 'abcdefghijklmnopqrstuv ,.',
  en: "abcdefghijklmnopqrstuvwxyz .,;:!?'\"-",
  ru: 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя .,;:!?-«»',
});

export const ALPHABET_LABELS = Object.freeze({
  borges: 'Borges',
  en: 'English',
  ru: 'Russian',
});

export const DEFAULT_ALPHABET = 'borges';
export const LETTERS = 'abcdefghijklmnopqrstuv';
export const SYMBOLS = ALPHABETS[DEFAULT_ALPHABET];
export const SYMBOL_COUNT = SYMBOLS.length;

export function resolveAlphabet(name) {
  return Object.prototype.hasOwnProperty.call(ALPHABETS, name) ? name : DEFAULT_ALPHABET;
}

export function symbolsFor(name) {
  return ALPHABETS[resolveAlphabet(name)];
}

export function symbolAt(seed, index, symbols = SYMBOLS) {
  return symbols[sample(seed, index) % symbols.length];
}

export function isSymbol(symbol, symbols = SYMBOLS) {
  return symbols.includes(symbol);
}
