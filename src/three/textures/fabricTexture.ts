import * as THREE from 'three';

/**
 * Generates rich vertical walnut architectural wood grain for the studio acoustic slat wall.
 */
export function createWalnutWoodTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#472d1d';
  ctx.fillRect(0, 0, width, height);

  let seed = 9183;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 180; i++) {
    const x = rand() * width;
    const w = 1 + rand() * 5;
    const shade = rand() > 0.5 ? 'rgba(98, 63, 40, 0.35)' : 'rgba(32, 18, 10, 0.38)';
    ctx.fillStyle = shade;
    ctx.fillRect(x, 0, w, height);
  }

  // Subtle organic grain waves
  ctx.strokeStyle = 'rgba(28, 15, 8, 0.25)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 42; i++) {
    const xBase = (i / 42) * width;
    ctx.beginPath();
    ctx.moveTo(xBase, 0);
    for (let y = 0; y <= height; y += 32) {
      const wave = Math.sin(y * 0.02 + i * 0.7) * 4;
      ctx.lineTo(xBase + wave, y);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}
