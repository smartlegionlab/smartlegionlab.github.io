import { unit } from '../core/hash.js';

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

export function spineColors(seed, tone) {
  const [hue, saturation, lightness] = SPINE_PALETTE[tone % SPINE_PALETTE.length];
  const shift = (unit(seed, 7) - 0.5) * 6;
  const base = Math.round(lightness + shift);
  return [
    `hsl(${hue} ${saturation}% ${base + 10}%)`,
    `hsl(${hue} ${saturation}% ${base}%)`,
    `hsl(${hue} ${saturation}% ${Math.max(12, base - 9)}%)`,
  ];
}
