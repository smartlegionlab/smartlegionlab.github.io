import { galleryCoord } from '../core/coords.js';

export function drawMinimap(canvas, options) {
  const { room, accent = '#e0a84e', muted = '#a08b6f' } = options;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(1, Math.round(canvas.clientWidth || 196));
  const height = Math.max(1, Math.round(canvas.clientHeight || 46));
  if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }
  const context = canvas.getContext('2d');
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  context.clearRect(0, 0, width, height);

  const middle = height / 2;
  const step = Math.max(9, Math.min(15, width / 15));
  const center = width / 2;

  context.strokeStyle = muted;
  context.globalAlpha = 0.35;
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(center - step * 7, middle);
  context.lineTo(center + step * 7, middle);
  context.stroke();

  for (let offset = -7; offset <= 7; offset += 1) {
    const x = center + offset * step;
    const tall = offset % 5 === 0;
    context.globalAlpha = offset === 0 ? 0 : tall ? 0.5 : 0.26;
    context.beginPath();
    context.moveTo(x, middle - (tall ? 6 : 3));
    context.lineTo(x, middle + (tall ? 6 : 3));
    context.stroke();
  }

  context.globalAlpha = 1;
  context.fillStyle = accent;
  context.beginPath();
  context.arc(center, middle, 3.4, 0, Math.PI * 2);
  context.fill();
  context.globalAlpha = 0.22;
  context.beginPath();
  context.arc(center, middle, 7, 0, Math.PI * 2);
  context.fill();

  context.globalAlpha = 0.9;
  context.fillStyle = accent;
  context.font = '10px ui-monospace, monospace';
  context.textAlign = 'center';
  const position = galleryCoord(room);
  context.fillText(String(position), center, height - 3);
  context.globalAlpha = 1;
}
