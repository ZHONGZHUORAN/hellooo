import { useEffect, useRef, useCallback, useMemo } from 'react';
import p5 from 'p5';
import { useEyeState } from '@/hooks/useEyeState';

interface EyeProps {
  width?: number;
  height?: number;
}

export function Eye({ width = 300, height = 200 }: EyeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const p5Instance = useRef<p5 | null>(null);
  const { incrementClick, targetOpenRatio, targetPupilSize, targetBloodSpeed, targetGlitchIntensity } = useEyeState();
  
  const currentOpenRatio = useRef(0);
  const currentPupilSize = useRef(0.3);
  const currentBloodSpeed = useRef(0);
  const currentGlitchIntensity = useRef(0);

  const drawEye = useCallback((p: p5, time: number) => {
    p.background(0, 0);
    
    const centerX = width / 2;
    const centerY = height / 2;
    const eyeWidth = width * 0.8;
    const eyeHeight = height * 0.7;

    currentOpenRatio.current += (targetOpenRatio.current - currentOpenRatio.current) * 0.08;
    currentPupilSize.current += (targetPupilSize.current - currentPupilSize.current) * 0.08;
    currentBloodSpeed.current += (targetBloodSpeed.current - currentBloodSpeed.current) * 0.08;
    currentGlitchIntensity.current += (targetGlitchIntensity.current - currentGlitchIntensity.current) * 0.08;

    const openHeight = eyeHeight * (0.15 + currentOpenRatio.current * 0.85);

    p.noStroke();
    
    const scleraGradient = (p as unknown as { drawingContext: CanvasRenderingContext2D }).drawingContext.createRadialGradient(
      centerX, centerY, 0,
      centerX, centerY, eyeWidth / 2
    );
    scleraGradient.addColorStop(0, '#ffffff');
    scleraGradient.addColorStop(0.7, '#f0f0f0');
    scleraGradient.addColorStop(1, '#d0d0d0');
    
    (p as unknown as { drawingContext: CanvasRenderingContext2D }).drawingContext.fillStyle = scleraGradient;
    p.beginShape();
    p.ellipse(centerX, centerY, eyeWidth, openHeight);
    p.endShape();

    p.stroke(40);
    p.strokeWeight(2);
    p.noFill();
    p.beginShape();
    p.ellipse(centerX, centerY, eyeWidth, openHeight);
    p.endShape();

    if (currentOpenRatio.current < 0.01) {
      p.fill(50);
      p.noStroke();
      p.beginShape();
      p.ellipse(centerX, centerY, eyeWidth * 0.6, 8);
      p.endShape();
    } else {
      const irisRadius = Math.min(eyeWidth, openHeight) * currentPupilSize.current * 0.55;
      const pupilRadius = irisRadius * 0.75;

      const irisGradient = (p as unknown as { drawingContext: CanvasRenderingContext2D }).drawingContext.createRadialGradient(
        centerX, centerY, 0,
        centerX, centerY, irisRadius
      );
      irisGradient.addColorStop(0, '#1a1a1a');
      irisGradient.addColorStop(0.4, '#2d2d2d');
      irisGradient.addColorStop(1, '#4a4a4a');

      (p as unknown as { drawingContext: CanvasRenderingContext2D }).drawingContext.fillStyle = irisGradient;
      p.noStroke();
      p.beginShape();
      p.ellipse(centerX, centerY, irisRadius * 2, irisRadius * 2);
      p.endShape();

      const pupilGradient = (p as unknown as { drawingContext: CanvasRenderingContext2D }).drawingContext.createRadialGradient(
        centerX - pupilRadius * 0.2, centerY - pupilRadius * 0.2, 0,
        centerX, centerY, pupilRadius
      );
      pupilGradient.addColorStop(0, '#000000');
      pupilGradient.addColorStop(0.8, '#050505');
      pupilGradient.addColorStop(1, '#151515');

      (p as unknown as { drawingContext: CanvasRenderingContext2D }).drawingContext.fillStyle = pupilGradient;
      p.beginShape();
      p.ellipse(centerX, centerY, pupilRadius * 2, pupilRadius * 2);
      p.endShape();

      const highlightX = centerX - irisRadius * 0.35;
      const highlightY = centerY - irisRadius * 0.35;
      const highlightRadius = irisRadius * 0.12;

      p.fill(255, 255, 255, 180);
      p.beginShape();
      p.ellipse(highlightX, highlightY, highlightRadius * 2, highlightRadius);
      p.endShape();

      p.fill(255, 255, 255, 80);
      p.beginShape();
      p.ellipse(highlightX + highlightRadius * 0.4, highlightY + highlightRadius * 0.3, highlightRadius * 0.6, highlightRadius * 0.3);
      p.endShape();
    }

    const bleedAmount = Math.max(currentBloodSpeed.current, 0.3);
    for (let i = 0; i < 4; i++) {
      const xOffset = (i - 1.5) * (eyeWidth * 0.18);
      const bleedY = centerY + openHeight / 2 * 0.7;
      
      p.stroke(139, 0, 0, 80 + bleedAmount * 70);
      p.strokeWeight(2 + bleedAmount * 3);
      p.line(
        centerX + xOffset,
        bleedY,
        centerX + xOffset + Math.sin(time * 0.001 + i) * bleedAmount * 8,
        height + 100
      );

      if (bleedAmount > 0.4) {
        for (let j = 1; j <= 4; j++) {
          const dropY = bleedY + j * 80 + Math.sin(time * 0.002 + i + j) * bleedAmount * 20;
          p.fill(200, 20, 20, 120 + bleedAmount * 80);
          p.noStroke();
          p.beginShape();
          p.ellipse(
            centerX + xOffset + Math.sin(time * 0.0015 + i + j) * bleedAmount * 10,
            dropY,
            4 + bleedAmount * 4,
            6 + bleedAmount * 6
          );
          p.endShape();
        }
      }
    }

    if (currentGlitchIntensity.current > 0) {
      if (Math.random() < currentGlitchIntensity.current * 0.12) {
        const sliceY = Math.random() * height;
        const sliceHeight = Math.max(8, Math.random() * 30);
        
        (p as unknown as { drawingContext: CanvasRenderingContext2D }).drawingContext.globalCompositeOperation = 'screen';
        if (Math.random() < 0.5) {
          p.fill(0, 255, 255, 80 * currentGlitchIntensity.current);
        } else {
          p.fill(255, 0, 255, 80 * currentGlitchIntensity.current);
        }
        p.noStroke();
        p.rect(0, sliceY, width, sliceHeight);
        (p as unknown as { drawingContext: CanvasRenderingContext2D }).drawingContext.globalCompositeOperation = 'source-over';
      }
      
      p.strokeWeight(1);
      for (let i = 0; i < Math.floor(Math.random() * 4 * currentGlitchIntensity.current); i++) {
        const y = Math.random() * height;
        p.stroke(Math.random() < 0.5 ? 0 : 255, Math.random() < 0.5 ? 255 : 0, Math.random() < 0.5 ? 255 : 0, 60);
        p.line(0, y, width, y);
      }
    }
  }, [width, height, targetOpenRatio, targetPupilSize, targetBloodSpeed, targetGlitchIntensity]);

  useEffect(() => {
    if (!canvasRef.current) return;

    const sketch = new p5((p) => {
      p.setup = () => {
        const canvas = p.createCanvas(width, height + 100);
        canvas.canvas.style.display = 'block';
        p.background(0, 0);
      };

      p.draw = () => {
        drawEye(p, p.millis());
      };

      p.mouseClicked = () => {
        incrementClick();
      };
    }, canvasRef.current);

    p5Instance.current = sketch;

    return () => {
      sketch.remove();
    };
  }, [width, height, drawEye, incrementClick]);

  const containerStyle = useMemo(() => ({
    width: `${width}px`,
    height: `${height + 100}px`,
    cursor: 'pointer',
  }), [width, height]);

  return (
    <div style={containerStyle}>
      <canvas
        ref={canvasRef}
        width={width}
        height={height + 100}
        onClick={incrementClick}
      />
    </div>
  );
}
