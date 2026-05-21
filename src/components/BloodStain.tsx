import { useEffect, useRef, useCallback, useState } from 'react';
import p5 from 'p5';
import { usePortfolioStore } from '@/store/usePortfolioStore';

interface BloodStainProps {
  id: string;
  label: string;
  index: number;
}

export function BloodStain({ id, label, index }: BloodStainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const p5Instance = useRef<p5 | null>(null);
  const { bloodStains, setBloodStainState, scrollProgress, eyeStateData } = usePortfolioStore();
  const [isDragging, setIsDragging] = useState(false);
  
  const state = bloodStains[id];
  const currentFlowProgress = useRef(0);

  const drawBloodStain = useCallback((p: p5, time: number) => {
    p.background(0, 0);
    
    const width = canvasRef.current?.width || 30;
    const height = canvasRef.current?.height || window.innerHeight;
    
    const baseY = 50;
    const maxLength = height - 100;
    
    const scrollLength = maxLength * Math.min(scrollProgress, 1);
    
    currentFlowProgress.current += (state.flowProgress - currentFlowProgress.current) * 0.1;
    const flowLength = maxLength * currentFlowProgress.current;
    const finalLength = Math.max(scrollLength, flowLength);
    
    const flowSpeed = eyeStateData.bloodFlowSpeed + (state.isFlowing ? 0.8 : 0) + (isDragging ? 1 : 0);

    p.noStroke();
    
    for (let layer = 0; layer < 3; layer++) {
      const layerOffset = layer * 1.5;
      const layerOpacity = 0.7 - layer * 0.2;
      
      if (!state.isFlowing && !state.isHovered && !isDragging) {
        for (let y = baseY; y < baseY + finalLength; y += 4) {
          const noise = Math.sin(y * 0.02 + layer * 50) * 2 + Math.sin(y * 0.05 + layer * 100) * 1.5;
          const widthVar = 3 + Math.sin(y * 0.03) * 1.5;
          
          p.fill(100, 0, 0, 50 * layerOpacity);
          p.beginShape();
          p.ellipse(
            width / 2 + noise + layerOffset,
            y,
            widthVar + layer,
            6 + layer * 1.5
          );
          p.endShape();
        }
        
        for (let y = baseY + finalLength - 40; y < baseY + finalLength; y += 2) {
          const spread = Math.sin(y * 0.1) * 12;
          p.fill(60, 0, 0, 25);
          p.beginShape();
          p.ellipse(
            width / 2 + spread,
            y,
            15 + Math.sin(y * 0.05) * 8,
            4
          );
          p.endShape();
        }
      } else {
        for (let y = baseY; y < baseY + finalLength; y += 2) {
          const flowOffset = Math.sin(time * 0.002 * flowSpeed + y * 0.05) * 2.5;
          const widthVar = 5 + Math.sin(time * 0.003 * flowSpeed + y * 0.02) * 2;
          const alpha = Math.max(80, Math.min(180, 100 + Math.sin(time * 0.002 + y * 0.03) * 40));
          
          p.fill(220, 20, 20, alpha * layerOpacity);
          p.beginShape();
          p.ellipse(
            width / 2 + flowOffset + layerOffset,
            y,
            widthVar + layer,
            8 + layer * 1.5
          );
          p.endShape();
        }

        if (flowSpeed > 0.3) {
          for (let i = 0; i < Math.floor(flowSpeed * 3); i++) {
            const dropY = baseY + Math.sin(time * 0.005 * (i + 1) + i) * 40 + (time * 0.12 * flowSpeed * (i + 1)) % (finalLength - 40);
            const dropSize = 3 + flowSpeed * 3;
            p.fill(255, 50, 50, 160);
            p.beginShape();
            p.ellipse(
              width / 2 + Math.sin(time * 0.003 + i) * 4,
              dropY,
              dropSize,
              dropSize * 1.4
            );
            p.endShape();
          }
        }

        const poolY = baseY + finalLength;
        const poolSize = 25 + Math.sin(time * 0.002) * 4;
        const poolGradient = (p as unknown as { drawingContext: CanvasRenderingContext2D }).drawingContext.createRadialGradient(
          width / 2, poolY, 0,
          width / 2, poolY, poolSize
        );
        poolGradient.addColorStop(0, 'rgba(220, 20, 20, 0.5)');
        poolGradient.addColorStop(0.5, 'rgba(100, 0, 0, 0.3)');
        poolGradient.addColorStop(1, 'rgba(60, 0, 0, 0.05)');
        
        (p as unknown as { drawingContext: CanvasRenderingContext2D }).drawingContext.fillStyle = poolGradient;
        p.beginShape();
        p.ellipse(width / 2, poolY, poolSize * 2, poolSize);
        p.endShape();
      }
    }

    if (state.isHovered || isDragging) {
      p.fill(200, 200, 200, 70);
      p.textSize(10);
      p.textAlign(p.CENTER, p.TOP);
      p.text(label, width / 2, baseY - 25);
    }
  }, [state, scrollProgress, eyeStateData.bloodFlowSpeed, label, isDragging]);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvasHeight = window.innerHeight;
    canvasRef.current.height = canvasHeight;

    const sketch = new p5((p) => {
      p.setup = () => {
        const canvas = p.createCanvas(30, canvasHeight);
        canvas.canvas.style.display = 'block';
        p.background(0, 0);
      };

      p.draw = () => {
        drawBloodStain(p, p.millis());
      };

      p.mouseOver = () => {
        setBloodStainState(id, { isHovered: true, isFlowing: true });
      };

      p.mouseOut = () => {
        setBloodStainState(id, { isHovered: false, isFlowing: false });
        setIsDragging(false);
      };

      p.mousePressed = () => {
        setIsDragging(true);
      };

      p.mouseDragged = () => {
        if (isDragging) {
          const rect = canvasRef.current?.getBoundingClientRect();
          if (rect) {
            const y = p.mouseY;
            const progress = Math.min(1, Math.max(0, (y - 50) / (canvasHeight - 100)));
            setBloodStainState(id, { flowProgress: progress });
          }
        }
      };

      p.mouseReleased = () => {
        setIsDragging(false);
      };
    }, canvasRef.current);

    p5Instance.current = sketch;

    return () => {
      sketch.remove();
    };
  }, [drawBloodStain, id, setBloodStainState]);

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isDragging) {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (rect) {
        const y = e.clientY - rect.top;
        const progress = Math.min(1, Math.max(0, (y - 50) / (rect.height - 100)));
        setBloodStainState(id, { flowProgress: progress });
      }
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div 
      className="fixed cursor-pointer z-30"
      style={{ 
        left: `${25 + index * 16.67}%`,
        top: '35%',
        transform: 'translateX(-50%)',
      }}
    >
      <canvas
        ref={canvasRef}
        width={30}
        height={window.innerHeight}
        onMouseEnter={() => setBloodStainState(id, { isHovered: true, isFlowing: true })}
        onMouseLeave={() => {
          setBloodStainState(id, { isHovered: false, isFlowing: false });
          setIsDragging(false);
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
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
    <div className="fixed inset-0 pointer-events-none z-30">
      {stains.map((stain, index) => (
        <BloodStain
          key={stain.id}
          id={stain.id}
          label={stain.label}
          index={index}
        />
      ))}
    </div>
  );
}
