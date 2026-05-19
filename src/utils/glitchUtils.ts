export function applyGlitchEffect(
  ctx: CanvasRenderingContext2D,
  intensity: number,
  time: number
): void {
  if (intensity <= 0) return;

  const canvas = ctx.canvas;
  const width = canvas.width;
  const height = canvas.height;

  if (Math.random() < intensity * 0.1) {
    const sliceCount = Math.floor(3 + Math.random() * 5);
    for (let i = 0; i < sliceCount; i++) {
      const y = Math.random() * height;
      const heightSlice = Math.max(5, Math.random() * 30);
      const offset = (Math.random() - 0.5) * 20 * intensity;
      
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, y, width, heightSlice);
      ctx.clip();
      
      if (Math.random() < 0.5) {
        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = `rgba(0, 255, 255, ${0.3 * intensity})`;
        ctx.fillRect(offset, y, width, heightSlice);
      } else {
        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = `rgba(255, 0, 255, ${0.3 * intensity})`;
        ctx.fillRect(offset, y, width, heightSlice);
      }
      ctx.restore();
    }
  }

  if (Math.random() < intensity * 0.05) {
    const lineCount = Math.floor(5 + Math.random() * 10);
    for (let i = 0; i < lineCount; i++) {
      const y = Math.random() * height;
      ctx.strokeStyle = `rgba(${Math.random() < 0.5 ? 0 : 255}, ${Math.random() < 0.5 ? 255 : 0}, ${Math.random() < 0.5 ? 255 : 0}, ${0.5 * intensity})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  }

  const scanlineOffset = Math.sin(time * 0.001) * 5 * intensity;
  ctx.globalCompositeOperation = 'overlay';
  for (let y = 0; y < height; y += 2) {
    ctx.fillStyle = `rgba(0, 0, 0, ${0.03 * intensity})`;
    ctx.fillRect(0, y + scanlineOffset, width, 1);
  }
  ctx.globalCompositeOperation = 'source-over';
}

export function generateNoiseOverlay(
  width: number,
  height: number,
  intensity: number
): ImageData {
  const imageData = new ImageData(width, height);
  const data = imageData.data;

  for (let i = 0; i < data.length; i += 4) {
    const noise = (Math.random() - 0.5) * 255 * intensity;
    data[i] = noise;
    data[i + 1] = noise;
    data[i + 2] = noise;
    data[i + 3] = Math.floor(30 * intensity);
  }

  return imageData;
}
