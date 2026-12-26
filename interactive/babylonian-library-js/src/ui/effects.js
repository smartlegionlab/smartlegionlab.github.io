export function createGrainDataUrl(size = 96) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  const image = context.createImageData(size, size);
  for (let index = 0; index < image.data.length; index += 4) {
    const value = Math.floor(Math.random() * 255);
    image.data[index] = value;
    image.data[index + 1] = value;
    image.data[index + 2] = value;
    image.data[index + 3] = Math.random() < 0.55 ? 110 : 0;
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL('image/png');
}

function createMoteSprite() {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const context = canvas.getContext('2d');
  const gradient = context.createRadialGradient(16, 16, 0, 16, 16, 16);
  gradient.addColorStop(0, 'rgba(255, 226, 176, 1)');
  gradient.addColorStop(0.35, 'rgba(255, 206, 140, 0.55)');
  gradient.addColorStop(1, 'rgba(255, 196, 110, 0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 32, 32);
  return canvas;
}

export class Atmosphere {
  constructor(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext('2d');
    this.sprite = createMoteSprite();
    this.particles = [];
    this.frameId = 0;
    this.running = false;
    this.width = 1;
    this.height = 1;
    this.dpr = 1;
    this.time = 0;
    this.onVisibility = () => {
      if (document.hidden) this.pause();
      else if (this.wanted) this.play();
    };
    this.onResize = () => {
      this.resize();
      this.seed();
    };
    this.observer = new ResizeObserver(this.onResize);
    document.addEventListener('visibilitychange', this.onVisibility);
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(1, Math.round(rect.width));
    this.height = Math.max(1, Math.round(rect.height));
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
  }

  seed() {
    const target = Math.round((this.width * this.height) / 26000);
    const count = Math.max(18, Math.min(64, target));
    this.particles = [];
    for (let index = 0; index < count; index += 1) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: 1.2 + Math.random() * 3.4,
        speed: 3 + Math.random() * 9,
        sway: 4 + Math.random() * 12,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.16 + Math.random() * 0.34,
      });
    }
  }

  play() {
    if (this.running) return;
    this.wanted = true;
    this.running = true;
    this.resize();
    if (!this.particles.length) this.seed();
    this.observer.observe(this.canvas);
    this.last = 0;
    this.frameId = requestAnimationFrame(this.frame);
  }

  pause() {
    this.running = false;
    cancelAnimationFrame(this.frameId);
  }

  stop() {
    this.wanted = false;
    this.pause();
  }

  destroy() {
    this.stop();
    this.observer.disconnect();
    document.removeEventListener('visibilitychange', this.onVisibility);
    this.particles = [];
  }

  frame = (timestamp) => {
    if (!this.running) return;
    const delta = this.last ? Math.min(64, timestamp - this.last) : 16;
    this.last = timestamp;
    this.time += delta;
    this.draw(delta / 1000);
    this.frameId = requestAnimationFrame(this.frame);
  };

  draw(seconds) {
    const context = this.context;
    context.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    context.clearRect(0, 0, this.width, this.height);
    context.globalCompositeOperation = 'lighter';
    for (const particle of this.particles) {
      particle.y -= particle.speed * seconds;
      particle.phase += seconds * 0.6;
      if (particle.y < -8) {
        particle.y = this.height + 8;
        particle.x = Math.random() * this.width;
      }
      const x = particle.x + Math.sin(particle.phase) * particle.sway;
      const size = particle.radius * 6;
      context.globalAlpha = particle.alpha * (0.6 + Math.sin(particle.phase * 1.7) * 0.4);
      context.drawImage(this.sprite, x - size / 2, particle.y - size / 2, size, size);
    }
    context.globalAlpha = 1;
    context.globalCompositeOperation = 'source-over';
  }
}
