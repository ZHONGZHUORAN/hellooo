import { useEffect, useRef } from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export function EffectsLayer() {
  const { effects } = usePortfolioStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (effects.glitchActive) {
        if (Math.random() < 0.05) {
          const glitchHeight = Math.random() * 50 + 10;
          const glitchY = Math.random() * canvas.height;
          const offset = (Math.random() - 0.5) * 30;

          ctx.globalCompositeOperation = 'screen';
          ctx.fillStyle = `rgba(0, 255, 255, ${Math.random() * 0.3 + 0.1})`;
          ctx.fillRect(offset, glitchY, canvas.width, glitchHeight);
          
          ctx.fillStyle = `rgba(255, 0, 255, ${Math.random() * 0.3 + 0.1})`;
          ctx.fillRect(-offset, glitchY + glitchHeight, canvas.width, glitchHeight * 0.5);
          
          ctx.globalCompositeOperation = 'source-over';
        }

        for (let i = 0; i < Math.floor(Math.random() * 5); i++) {
          const y = Math.random() * canvas.height;
          ctx.strokeStyle = `rgba(${Math.random() < 0.5 ? 0 : 255}, ${Math.random() < 0.5 ? 255 : 0}, ${Math.random() < 0.5 ? 255 : 0}, 0.3)`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(canvas.width, y);
          ctx.stroke();
        }
      }

      if (effects.waterFogActive && effects.waterFogOpacity > 0) {
        const imageData = ctx.createImageData(canvas.width, canvas.height);
        const data = imageData.data;

        for (let i = 0; i < data.length; i += 4) {
          const noise = (Math.random() - 0.5) * 255;
          data[i] = noise;
          data[i + 1] = noise;
          data[i + 2] = noise + Math.random() * 30;
          data[i + 3] = Math.floor(effects.waterFogOpacity * 80);
        }

        ctx.putImageData(imageData, 0, 0);

        ctx.fillStyle = `rgba(200, 220, 255, ${effects.waterFogOpacity * 0.15})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < 50; i++) {
          const x = Math.random() * canvas.width;
          const y = Math.random() * canvas.height;
          const radius = Math.random() * 3 + 1;
          
          const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
          gradient.addColorStop(0, `rgba(255, 255, 255, ${effects.waterFogOpacity * 0.3})`);
          gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
          
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationRef.current);
    };
  }, [effects.glitchActive, effects.waterFogActive, effects.waterFogOpacity]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      style={{ mixBlendMode: 'overlay' }}
    />
  );
}
