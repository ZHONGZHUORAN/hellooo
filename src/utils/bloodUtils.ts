export function perlinNoise(x: number, y: number, seed: number = 0): number {
  const n = Math.floor(x) + seed * 1000;
  const m = Math.floor(y) + seed * 1000;
  return (Math.sin(n * 0.01 + m * 0.02) + Math.sin(n * 0.02 - m * 0.01)) / 2;
}

export function generateBloodTexture(
  width: number,
  height: number,
  flowSpeed: number,
  time: number
): ImageData {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Failed to create canvas context');

  const imageData = ctx.createImageData(width, height);
  const data = imageData.data;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const noise = perlinNoise(x * 0.1, y * 0.1 + time * flowSpeed * 0.01);
      const noise2 = perlinNoise(x * 0.05 + 100, y * 0.05 + time * flowSpeed * 0.005);
      
      const baseAlpha = Math.max(0, Math.min(255, 150 + noise * 50 + noise2 * 30));
      
      if (y < height * 0.3) {
        data[i] = 139;
        data[i + 1] = 0;
        data[i + 2] = 0;
        data[i + 3] = Math.floor(baseAlpha * 0.8);
      } else {
        const gradient = (y / height) * 0.8 + 0.2;
        data[i] = Math.floor(255 * gradient);
        data[i + 1] = Math.floor(34 * gradient);
        data[i + 2] = Math.floor(34 * gradient);
        data[i + 3] = Math.floor(baseAlpha);
      }
    }
  }

  return imageData;
}

export function generateDriedBloodTexture(width: number, height: number): ImageData {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Failed to create canvas context');

  const imageData = ctx.createImageData(width, height);
  const data = imageData.data;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const noise = perlinNoise(x * 0.08, y * 0.08, 1);
      const noise2 = perlinNoise(x * 0.15 + 500, y * 0.15 + 500, 2);
      
      const alpha = Math.max(30, Math.min(80, 50 + noise * 20 + noise2 * 10));
      const darkness = 0.6 + noise * 0.2;
      
      data[i] = Math.floor(139 * darkness);
      data[i + 1] = Math.floor(0 * darkness);
      data[i + 2] = Math.floor(0 * darkness);
      data[i + 3] = Math.floor(alpha);
    }
  }

  return imageData;
}
