import { normalizeWall, sanitizeRoom } from './coords.js';
import { clampPage } from './book.js';
import { resolveAlphabet } from './alphabet.js';
import { isBookAddress } from './room.js';

export const HASH_PREFIX = '#bbl=';

function readFacing(value) {
  if (value === null || value === '') return 0;
  const facing = Number.parseInt(value, 10);
  if (!Number.isInteger(facing)) return 0;
  return normalizeWall(facing);
}

export function encodeAddress(state) {
  const params = new URLSearchParams();
  params.set('q', String(state.room.q));
  params.set('r', String(state.room.r));
  params.set('z', String(state.room.z));
  params.set('f', String(normalizeWall(state.facing || 0)));
  params.set('a', resolveAlphabet(state.alphabet));
  if (state.book) {
    params.set('w', String(state.book.address.wall + 1));
    params.set('s', String(state.book.address.shelf + 1));
    params.set('b', String(state.book.address.index + 1));
    params.set('p', String(clampPage(state.book.page)));
  }
  return `${HASH_PREFIX}${params.toString()}`;
}

export function decodeAddress(hash) {
  const raw = String(hash || '');
  const body = raw.startsWith(HASH_PREFIX) ? raw.slice(HASH_PREFIX.length) : '';
  if (!body) return null;
  const params = new URLSearchParams(body);
  const room = sanitizeRoom({
    q: params.get('q'),
    r: params.get('r'),
    z: params.get('z'),
  });
  if (!room) return null;
  const state = {
    room,
    facing: readFacing(params.get('f')),
    alphabet: resolveAlphabet(params.get('a')),
    book: null,
  };
  const wall = Number.parseInt(params.get('w'), 10);
  const shelf = Number.parseInt(params.get('s'), 10);
  const index = Number.parseInt(params.get('b'), 10);
  const address = { wall: wall - 1, shelf: shelf - 1, index: index - 1 };
  if (isBookAddress(address)) {
    state.book = { address, page: clampPage(params.get('p')) };
  }
  return state;
}
