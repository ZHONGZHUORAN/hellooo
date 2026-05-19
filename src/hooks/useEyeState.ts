import { useEffect, useRef } from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export function useEyeState() {
  const { eyeState, eyeStateData, incrementClick, clickCount } = usePortfolioStore();
  const targetOpenRatio = useRef(eyeStateData.openRatio);
  const targetPupilSize = useRef(eyeStateData.pupilSize);
  const targetBloodSpeed = useRef(eyeStateData.bloodFlowSpeed);
  const targetGlitchIntensity = useRef(eyeStateData.glitchIntensity);

  useEffect(() => {
    targetOpenRatio.current = eyeStateData.openRatio;
    targetPupilSize.current = eyeStateData.pupilSize;
    targetBloodSpeed.current = eyeStateData.bloodFlowSpeed;
    targetGlitchIntensity.current = eyeStateData.glitchIntensity;
  }, [eyeStateData]);

  return {
    eyeState,
    eyeStateData,
    clickCount,
    incrementClick,
    targetOpenRatio,
    targetPupilSize,
    targetBloodSpeed,
    targetGlitchIntensity,
  };
}
