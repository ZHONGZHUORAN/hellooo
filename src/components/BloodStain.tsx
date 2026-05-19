import { useEffect, useRef, useCallback } from 'react';
import p5 from 'p5';
import { usePortfolioStore } from '@/store/usePortfolioStore';

interface BloodStainProps {
  id: string;
  label: string;
  index: number;
  total: number;
}

export function BloodStain({ id, label, index, total }: BloodStainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const p5Instance = useRef<p5 | null>(null);
  const { bloodStains, setBloodStainState, scrollProgress, eyeStateData } = usePortfolioStore();
  
  const state = bloodStains[id];
  const currentFlowProgress = useRef(0);

  const drawBloodStain = useCallback((p: p5, time: number) => {
    p.clear();
    
    const width = canvasRef.current?.width || 40;
    const height = canvasRef.current?.height || 600;
    
    const baseY = height * 0.15;
    const maxLength = height * 0.8;
    const scrollLength = maxLength * Math.min(scrollProgress, 1);
    
    currentFlowProgress.current += (state.flowProgress - currentFlowProgress.current) * 0.1;
    const flowLength = maxLength * currentFlowProgress.current;
    const finalLength = Math.max(scrollLength, flowLength);
    
    const flowSpeed = eyeStateData.bloodFlowSpeed + (state.isFlowing ? 0.8 : 0);

    p.noStroke();
    
    for (let layer = 0; layer < 3; layer++) {
      const layerOffset = layer * 2;
      const layerOpacity = 0.8 - layer * 0.25;
      
      if (!state.isFlowing && !state.isHovered) {
        for (let y = baseY; y < baseY + finalLength; y += 3) {
          const noise = Math.sin(y * 0.02 + layer * 50) * 3 + Math.sin(y * 0.05 + layer * 100) * 2;
          const widthVar = 4 + Math.sin(y * 0.03) * 2;
          
          p.fill(139, 0, 0, 40 * layerOpacity);
          p.beginShape();
          p.ellipse(
            width / 2 + noise + layerOffset,
            y,
            widthVar + layer,
            8 + layer * 2
          );
          p.endShape();
        }
        
        for (let y = baseY + finalLength - 50; y < baseY + finalLength; y += 2) {
          const spread = Math.sin(y * 0.1) * 15;
          p.fill(80, 0, 0, 20);
          p.beginShape();
          p.ellipse(
            width / 2 + spread,
            y,
            20 + Math.sin(y * 0.05) * 10,
            5
          );
          p.endShape();
        }
      } else {
        for (let y = baseY; y < baseY + finalLength; y += 2) {
          const flowOffset = Math.sin(time * 0.002 * flowSpeed + y * 0.05) * 3;
          const widthVar = 6 + Math.sin(time * 0.003 * flowSpeed + y * 0.02) * 3;
          const alpha = Math.max(80, Math.min(200, 120 + Math.sin(time * 0.002 + y * 0.03) * 40));
          
          p.fill(255, 34, 34, alpha * layerOpacity);
          p.beginShape();
          p.ellipse(
            width / 2 + flowOffset + layerOffset,
            y,
            widthVar + layer,
            10 + layer * 2
          );
          p.endShape();
        }

        if (flowSpeed > 0.3) {
          for (let i = 0; i < Math.floor(flowSpeed * 3); i++) {
            const dropY = baseY + Math.sin(time * 0.005 * (i + 1) + i) * 50 + (time * 0.1 * flowSpeed * (i + 1)) % (finalLength - 50);
            const dropSize = 3 + flowSpeed * 4;
            p.fill(255, 60, 60, 180);
            p.beginShape();
            p.ellipse(
              width / 2 + Math.sin(time * 0.003 + i) * 5,
              dropY,
              dropSize,
              dropSize * 1.5
            );
            p.endShape();
          }
        }

        const poolY = baseY + finalLength;
        const poolSize = 30 + Math.sin(time * 0.002) * 5;
        const poolGradient = p.drawingContext.createRadialGradient(
          width / 2, poolY, 0,
          width / 2, poolY, poolSize
        );
        poolGradient.addColorStop(0, 'rgba(255, 34, 34, 0.6)');
        poolGradient.addColorStop(0.5, 'rgba(139, 0, 0, 0.4)');
        poolGradient.addColorStop(1, 'rgba(80, 0, 0, 0.1)');
        
        p.drawingContext.fillStyle = poolGradient;
        p.beginShape();
        p.ellipse(width / 2, poolY, poolSize * 2, poolSize);
        p.endShape();
      }
    }

    if (state.isHovered) {
      p.fill(255, 255, 255, 80);
      p.textSize(12);
      p.textAlign(p.CENTER, p.TOP);
      p.text(label, width / 2, baseY - 30);
    }
  }, [state, scrollProgress, eyeStateData.bloodFlowSpeed, label]);

  useEffect(() => {
    if (!canvasRef.current) return;

    const sketch = new p5((p) => {
      p.setup = () => {
        const canvas = p.createCanvas(40, 600);
        canvas.canvas.style.display = 'block';
      };

      p.draw = () => {
        drawBloodStain(p, p.millis());
      };

      p.mouseOver = () => {
        setBloodStainState(id, { isHovered: true, isFlowing: true });
      };

      p.mouseOut = () => {
        setBloodStainState(id, { isHovered: false, isFlowing: false });
      };

      p.mouseDragged = () => {
        if (state.isHovered) {
          const rect = canvasRef.current?.getBoundingClientRect();
          if (rect) {
            const y = p.mouseY;
            const progress = Math.min(1, Math.max(0, (y - rect.height * 0.15) / (rect.height * 0.8)));
            setBloodStainState(id, { flowProgress: progress });
          }
        }
      };
    }, canvasRef.current);

    p5Instance.current = sketch;

    return () => {
      sketch.remove();
    };
  }, [drawBloodStain, id, setBloodStainState]);

  const handleMouseEnter = () => {
    setBloodStainState(id, { isHovered: true, isFlowing: true });
  };

  const handleMouseLeave = () => {
    setBloodStainState(id, { isHovered: false, isFlowing: false });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (state.isHovered) {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (rect) {
        const y = e.clientY - rect.top;
        const progress = Math.min(1, Math.max(0, (y - rect.height * 0.15) / (rect.height * 0.8)));
        setBloodStainState(id, { flowProgress: progress });
      }
    }
  };

  return (
    <div 
      className="relative cursor-pointer"
      style={{ 
        position: 'absolute',
        left: `${5 + index * (90 / total)}%`,
        top: '15%',
      }}
    >
      <canvas
        ref={canvasRef}
        width={40}
        height={600}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
      />
    </div>
  );
}

export function BloodStains() {
  const stains = [
    { id: 'interaction', label: 'INTERACTION' },
    { id: 'product', label: 'PRODUCT' },
    { id: 'visual', label: 'VISUAL' },
    { id: 'self-expression', label: 'SELF' },
  ];

  return (
    <div className="relative w-full h-full">
      {stains.map((stain, index) => (
        <BloodStain
          key={stain.id}
          id={stain.id}
          label={stain.label}
          index={index}
          total={stains.length}
        />
      ))}
    </div>
  );
}
