const IMUL = Math.imul;
const GOLDEN = 0x9e3779b1;
const FNV_OFFSET = 0x811c9dc5;
const FNV_PRIME = 0x01000193;

export function fmix32(value) {
  let h = value >>> 0;
  h ^= h >>> 16;
  h = IMUL(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = IMUL(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

export function hashText(text) {
  let h = FNV_OFFSET;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = IMUL(h, FNV_PRIME);
  }
  return fmix32(h);
}

export function combine(values) {
  let h = FNV_OFFSET;
  for (let i = 0; i < values.length; i += 1) {
    h = fmix32((h ^ (values[i] | 0)) + GOLDEN);
  }
  return h >>> 0;
}

export function sample(seed, index) {
  return fmix32((seed ^ IMUL(index | 0, GOLDEN)) >>> 0);
}

export function unit(seed, index) {
  return sample(seed, index) / 4294967296;
}

export function pick(seed, index, length) {
  return sample(seed, index) % length;
}
