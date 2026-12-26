import { DIRECTION_NAMES } from '../core/coords.js';
import { bookLabel } from '../core/room.js';
import { spineColors } from './palette.js';

export function renderShelfPicker(container, options) {
  const { room, wall, shelf, accent = '#e0a84e' } = options;
  const bookWalls = room.walls.filter((candidate) => candidate.kind === 'books');
  const currentWall = room.walls[wall] && room.walls[wall].kind === 'books' ? room.walls[wall] : bookWalls[0];
  const currentShelf = currentWall.shelves[shelf] || currentWall.shelves[0];
  const parts = [];
  parts.push('<div class="picker">');

  parts.push('<div class="picker-tabs" role="tablist" aria-label="Book walls">');
  for (const candidate of bookWalls) {
    const active = candidate.index === currentWall.index;
    parts.push(`<button class="picker-tab${active ? ' is-active' : ''}" type="button" role="tab" aria-selected="${active}" data-shelf-wall="${candidate.index}">Wall ${candidate.index + 1}<span>${DIRECTION_NAMES[candidate.index]}</span></button>`);
  }
  parts.push('</div>');

  parts.push('<div class="picker-tabs" role="tablist" aria-label="Shelves">');
  for (const candidate of currentWall.shelves) {
    const active = candidate.index === currentShelf.index;
    parts.push(`<button class="picker-tab${active ? ' is-active' : ''}" type="button" role="tab" aria-selected="${active}" data-shelf-level="${candidate.index}">Shelf ${candidate.index + 1}</button>`);
  }
  parts.push('</div>');

  parts.push('<div class="picker-grid" role="list">');
  for (const book of currentShelf.books) {
    const [first, middle, last] = spineColors(book.seed, book.tone);
    const label = bookLabel(book);
    parts.push(`<button class="picker-book" type="button" role="listitem" data-open-book data-wall="${book.wall}" data-shelf="${book.shelf}" data-index="${book.index}" aria-label="Open book ${label}" title="Book ${label}">`
      + `<span class="picker-spine" style="--c1:${first};--c2:${middle};--c3:${last}"></span>`
      + `<span class="picker-no" aria-hidden="true">${book.index + 1}</span>`
      + '</button>');
  }
  parts.push('</div>');

  parts.push('<div class="picker-foot">');
  parts.push(`<span>Wall ${currentWall.index + 1} \u00b7 ${DIRECTION_NAMES[currentWall.index]} \u00b7 shelf ${currentShelf.index + 1} \u00b7 ${currentShelf.books.length} books</span>`);
  parts.push('<button class="btn" type="button" data-action="shelf-random">Random book</button>');
  parts.push('</div>');

  parts.push('</div>');
  container.innerHTML = parts.join('');
}
