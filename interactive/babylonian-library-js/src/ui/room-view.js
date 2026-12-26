import { unit } from '../core/hash.js';
import { bookLabel } from '../core/room.js';

const SPINE_PALETTE = [
  [12, 36, 35],
  [32, 32, 35],
  [44, 30, 33],
  [96, 20, 31],
  [168, 24, 29],
  [212, 28, 33],
  [266, 22, 35],
  [338, 28, 33],
];

function spineColors(seed, tone) {
  const [hue, saturation, lightness] = SPINE_PALETTE[tone % SPINE_PALETTE.length];
  const shift = (unit(seed, 7) - 0.5) * 6;
  const base = Math.round(lightness + shift);
  return [
    `hsl(${hue} ${saturation}% ${base + 10}%)`,
    `hsl(${hue} ${saturation}% ${base}%)`,
    `hsl(${hue} ${saturation}% ${Math.max(12, base - 9)}%)`,
  ];
}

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

  const doorway = element('button', 'doorway', {
    type: 'button',
    'data-action': 'walk',
    'aria-label': 'Walk through this corridor',
  });
  const label = element('span', 'door-label');
  label.textContent = 'corridor';
  doorway.appendChild(label);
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
  const node = element('div', 'wall is-books', { 'data-wall': wall.index, 'data-kind': 'books' });
  node.style.setProperty('--i', wall.index);
  node.appendChild(element('div', 'wall-plaster'));
  node.appendChild(element('div', 'wall-light'));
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
