import { bookLabel } from '../core/room.js';
import { DIRECTION_NAMES } from '../core/coords.js';
import { spineColors } from './palette.js';

function element(tag, className, attributes = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  for (const [name, value] of Object.entries(attributes)) {
    node.setAttribute(name, String(value));
  }
  return node;
}

function buildBook(book) {
  const [first, middle, last] = spineColors(book.seed, book.tone);
  const node = element('div', 'book', {
    role: 'button',
    'aria-label': `Book ${bookLabel(book)}`,
    'data-wall': book.wall,
    'data-shelf': book.shelf,
    'data-index': book.index,
    'data-label': bookLabel(book),
  });
  const spine = element('span', 'spine');
  if (book.band) spine.classList.add('has-band');
  if (book.lean) spine.classList.add('is-leaning');
  node.style.setProperty('--w', `${book.width.toFixed(2)}px`);
  node.style.setProperty('--h', `${book.height.toFixed(2)}px`);
  node.style.setProperty('--c1', first);
  node.style.setProperty('--c2', middle);
  node.style.setProperty('--c3', last);
  node.appendChild(spine);
  return node;
}

function buildShelf(shelf) {
  const node = element('div', 'shelf', { 'data-shelf': shelf.index });
  const number = element('span', 'shelf-no', { 'aria-hidden': 'true' });
  number.textContent = String(shelf.index + 1);
  node.appendChild(number);
  for (const book of shelf.books) {
    node.appendChild(buildBook(book));
  }
  return node;
}

function buildDoorWall(wall) {
  const node = element('div', 'wall is-door', {
    'data-wall': wall.index,
    'data-kind': 'door',
    'data-action': 'walk',
  });
  node.style.setProperty('--i', wall.index);
  node.appendChild(element('div', 'wall-plaster'));
  node.appendChild(element('div', 'wall-light'));

  const tag = element('div', 'wall-tag', { 'aria-hidden': 'true' });
  tag.textContent = `Corridor ${DIRECTION_NAMES[wall.index]}`;
  node.appendChild(tag);

  const doorway = element('button', 'doorway', {
    type: 'button',
    'data-action': 'walk',
    'aria-label': `Walk through the corridor to the ${DIRECTION_NAMES[wall.index]}`,
  });
  const label = element('span', 'door-label');
  label.textContent = 'corridor';
  doorway.appendChild(label);
  const arrow = element('span', 'door-arrow', { 'aria-hidden': 'true' });
  arrow.textContent = '\u2192';
  doorway.appendChild(arrow);
  node.appendChild(doorway);

  const up = element('button', 'stair stair-up', {
    type: 'button',
    'data-action': 'floor-up',
    'aria-label': 'Climb to the level above',
    title: 'Climb one level',
  });
  up.textContent = '^';
  node.appendChild(up);

  const down = element('button', 'stair stair-down', {
    type: 'button',
    'data-action': 'floor-down',
    'aria-label': 'Descend to the level below',
    title: 'Descend one level',
  });
  down.textContent = 'v';
  node.appendChild(down);

  node.appendChild(element('div', 'mirror mirror-left'));
  node.appendChild(element('div', 'mirror mirror-right'));
  return node;
}

function buildBookWall(wall) {
  const node = element('div', 'wall is-books', {
    'data-wall': wall.index,
    'data-kind': 'books',
    'aria-label': `Wall ${wall.index + 1}, book shelves`,
  });
  node.style.setProperty('--i', wall.index);
  node.appendChild(element('div', 'wall-plaster'));
  node.appendChild(element('div', 'wall-light'));

  const tag = element('div', 'wall-tag', { 'aria-hidden': 'true' });
  tag.textContent = `Wall ${wall.index + 1} \u00b7 books`;
  node.appendChild(tag);

  const shelves = element('div', 'shelves', { 'aria-hidden': 'true' });
  for (const shelf of wall.shelves) {
    shelves.appendChild(buildShelf(shelf));
  }
  node.appendChild(shelves);
  return node;
}

export function buildRoom(room) {
  const fragment = document.createDocumentFragment();
  for (const wall of room.walls) {
    fragment.appendChild(wall.kind === 'door' ? buildDoorWall(wall) : buildBookWall(wall));
  }
  return fragment;
}

export function renderRoom(container, room) {
  container.replaceChildren(buildRoom(room));
}

export function setWallVisibility(container, facing, previousFacing) {
  const isVisible = (wallIndex) => {
    const offset = (delta) => {
      const raw = (delta + 540) % 360 - 180;
      return Math.abs(raw) <= 100;
    };
    return offset(wallIndex * 60 - facing * 60) || offset(wallIndex * 60 - previousFacing * 60);
  };
  for (const wall of container.querySelectorAll('.wall')) {
    const index = Number(wall.dataset.wall);
    wall.classList.toggle('is-hidden', !isVisible(index));
  }
}
