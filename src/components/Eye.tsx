import { useEffect, useRef, useCallback } from 'react';
import p5 from 'p5';
import { useEyeState } from '@/hooks/useEyeState';

interface EyeProps {
  width?: number;
  height?: number;
}

export function Eye({ width = 400, height = 250 }: EyeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const p5Instance = useRef<p5 | null>(null);
  const { incrementClick, targetOpenRatio, targetPupilSize, targetBloodSpeed, targetGlitchIntensity } = useEyeState();
  
  const currentOpenRatio = useRef(0);
  const currentPupilSize = useRef(0.3);
  const currentBloodSpeed = useRef(0);
  const currentGlitchIntensity = useRef(0);

  const drawEye = useCallback((p: p5, time: number) => {
    p.clear();
    
    const centerX = width / 2;
    const centerY = height / 2;
    const eyeWidth = width * 0.7;
    const eyeHeight = height * 0.6;

    currentOpenRatio.current += (targetOpenRatio.current - currentOpenRatio.current) * 0.08;
    currentPupilSize.current += (targetPupilSize.current - currentPupilSize.current) * 0.08;
    currentBloodSpeed.current += (targetBloodSpeed.current - currentBloodSpeed.current) * 0.08;
    currentGlitchIntensity.current += (targetGlitchIntensity.current - currentGlitchIntensity.current) * 0.08;

    const openHeight = eyeHeight * (0.3 + currentOpenRatio.current * 0.7);
    const lashThickness = 3;
    const lashLength = 15 + currentOpenRatio.current * 10;

    if (currentOpenRatio.current < 0.01) {
      p.fill(60);
      p.stroke(40);
      p.strokeWeight(2);
      p.beginShape();
      p.ellipse(centerX, centerY, eyeWidth, eyeHeight * 0.9);
      p.endShape();

      for (let i = -3; i <= 3; i++) {
        const x = centerX + i * (eyeWidth / 8);
        const y = centerY - eyeHeight * 0.45;
        p.stroke(40);
        p.strokeWeight(lashThickness);
        p.line(x, y, x, y - lashLength);
      }

      for (let i = -3; i <= 3; i++) {
        const x = centerX + i * (eyeWidth / 8);
        const y = centerY + eyeHeight * 0.45;
        p.stroke(40);
        p.strokeWeight(lashThickness);
        p.line(x, y, x, y + lashLength);
      }
    } else {
      const scleraGradient = p.drawingContext.createRadialGradient(
        centerX, centerY, 0,
        centerX, centerY, eyeWidth / 2
      );
      scleraGradient.addColorStop(0, '#ffffff');
      scleraGradient.addColorStop(0.7, '#f5f5f5');
      scleraGradient.addColorStop(1, '#d0d0d0');
      
      p.drawingContext.fillStyle = scleraGradient;
      p.noStroke();
      p.beginShape();
      p.ellipse(centerX, centerY, eyeWidth, openHeight);
      p.endShape();

      p.stroke(40);
      p.strokeWeight(2);
      p.noFill();
      p.beginShape();
      p.ellipse(centerX, centerY, eyeWidth, openHeight);
      p.endShape();

      for (let i = -4; i <= 4; i++) {
        const x = centerX + i * (eyeWidth / 10);
        const y = centerY - openHeight / 2;
        const angle = (i / 4) * 0.3;
        p.stroke(40);
        p.strokeWeight(lashThickness);
        p.line(x, y, x + Math.sin(angle) * lashLength, y - Math.cos(angle) * lashLength);
      }

      if (currentOpenRatio.current > 0.2) {
        for (let i = -3; i <= 3; i++) {
          const x = centerX + i * (eyeWidth / 8);
          const y = centerY + openHeight / 2;
          const angle = -(i / 3) * 0.2;
          p.stroke(40);
          p.strokeWeight(lashThickness * 0.7);
          p.line(x, y, x + Math.sin(angle) * lashLength * 0.7, y + Math.cos(angle) * lashLength * 0.7);
        }
      }

      const pupilY = centerY;
      const irisRadius = Math.min(eyeWidth, openHeight) * currentPupilSize.current * 0.6;
      const pupilRadius = irisRadius * 0.7;

      const irisGradient = p.drawingContext.createRadialGradient(
        centerX, pupilY, 0,
        centerX, pupilY, irisRadius
      );
      irisGradient.addColorStop(0, '#1a1a1a');
      irisGradient.addColorStop(0.5, '#2d2d2d');
      irisGradient.addColorStop(1, '#404040');

      p.drawingContext.fillStyle = irisGradient;
      p.noStroke();
      p.beginShape();
      p.ellipse(centerX, pupilY, irisRadius * 2, irisRadius * 2);
      p.endShape();

      const pupilGradient = p.drawingContext.createRadialGradient(
        centerX - pupilRadius * 0.2, pupilY - pupilRadius * 0.2, 0,
        centerX, pupilY, pupilRadius
      );
      pupilGradient.addColorStop(0, '#000000');
      pupilGradient.addColorStop(0.8, '#0a0a0a');
      pupilGradient.addColorStop(1, '#1a1a1a');

      p.drawingContext.fillStyle = pupilGradient;
      p.beginShape();
      p.ellipse(centerX, pupilY, pupilRadius * 2, pupilRadius * 2);
      p.endShape();

      const highlightX = centerX - irisRadius * 0.3;
      const highlightY = pupilY - irisRadius * 0.3;
      const highlightRadius = irisRadius * 0.15;

      p.fill(255, 255, 255, 200);
      p.beginShape();
      p.ellipse(highlightX, highlightY, highlightRadius * 2, highlightRadius);
      p.endShape();

      p.fill(255, 255, 255, 100);
      p.beginShape();
      p.ellipse(highlightX + highlightRadius * 0.5, highlightY + highlightRadius * 0.3, highlightRadius * 0.8, highlightRadius * 0.4);
      p.endShape();
    }

    const bleedAmount = currentBloodSpeed.current;
    if (bleedAmount > 0) {
      for (let i = 0; i < 2; i++) {
        const xOffset = (i === 0 ? -1 : 1) * eyeWidth * 0.15;
        p.stroke(139, 0, 0, 100 + bleedAmount * 100);
        p.strokeWeight(3 + bleedAmount * 5);
        p.line(
          centerX + xOffset,
          centerY + openHeight / 2 * 0.8,
          centerX + xOffset + Math.sin(time * 0.001 + i) * bleedAmount * 10,
          height
        );

        if (bleedAmount > 0.3) {
          for (let j = 1; j <= 3; j++) {
            const dropY = height * (0.3 + j * 0.2 + Math.sin(time * 0.002 + i + j) * bleedAmount * 0.1);
            p.fill(255, 34, 34, 150 + bleedAmount * 100);
            p.noStroke();
            p.beginShape();
            p.ellipse(
              centerX + xOffset + Math.sin(time * 0.001 + i + j) * bleedAmount * 15,
              dropY,
              5 + bleedAmount * 5,
              8 + bleedAmount * 8
            );
            p.endShape();
          }
        }
      }
    }

    if (currentGlitchIntensity.current > 0) {
      if (Math.random() < currentGlitchIntensity.current * 0.15) {
        const sliceY = Math.random() * height;
        const sliceHeight = Math.max(10, Math.random() * 40);
        
        if (Math.random() < 0.5) {
          p.drawingContext.globalCompositeOperation = 'screen';
          p.fill(0, 255, 255, 100 * currentGlitchIntensity.current);
          p.noStroke();
          p.rect(0, sliceY, width, sliceHeight);
        } else {
          p.drawingContext.globalCompositeOperation = 'screen';
          p.fill(255, 0, 255, 100 * currentGlitchIntensity.current);
          p.noStroke();
          p.rect(0, sliceY, width, sliceHeight);
        }
        p.drawingContext.globalCompositeOperation = 'source-over';
      }
      
      p.strokeWeight(1);
      for (let i = 0; i < Math.floor(Math.random() * 5 * currentGlitchIntensity.current); i++) {
        const y = Math.random() * height;
        p.stroke(Math.random() < 0.5 ? 0 : 255, Math.random() < 0.5 ? 255 : 0, Math.random() < 0.5 ? 255 : 0, 80);
        p.line(0, y, width, y);
      }
    }
  }, [width, height, targetOpenRatio, targetPupilSize, targetBloodSpeed, targetGlitchIntensity]);

  useEffect(() => {
    if (!canvasRef.current) return;

    const sketch = new p5((p) => {
      p.setup = () => {
        p.createCanvas(width, height);
        p.noStroke();
        p.smooth();
      };

      p.draw = () => {
        drawEye(p, p.millis());
      };

      p.mouseClicked = () => {
        const rect = canvasRef.current?.getBoundingClientRect();
        if (rect) {
          const x = p.mouseX;
          const y = p.mouseY;
          const centerX = width / 2;
          const centerY = height / 2;
          const eyeWidth = width * 0.7;
          const eyeHeight = height * 0.6;
          
          const dist = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
          if (dist < Math.max(eyeWidth, eyeHeight) / 2) {
            incrementClick();
          }
        }
      };
    }, canvasRef.current);

    p5Instance.current = sketch;

    return () => {
      sketch.remove();
    };
  }, [width, height, drawEye, incrementClick]);

  return (
    <div className="relative cursor-pointer" onClick={incrementClick}>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="mx-auto block"
      />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="text-xs text-gray-600 opacity-50 font-mono">
          Click the eye...
        </span>
      </div>
    </div>
  );
}
