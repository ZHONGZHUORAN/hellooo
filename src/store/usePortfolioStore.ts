import { create } from 'zustand';
import type { EyeState, EyeStateData, EffectsState, BloodStainState } from '@/types';

interface PortfolioStore {
  // 眼睛状态
  eyeState: EyeState;
  eyeStateData: EyeStateData;
  clickCount: number;
  setEyeState: (state: EyeState) => void;
  incrementClick: () => void;
  updateEyeStateData: (data: Partial<EyeStateData>) => void;
  
  // 滚动进度
  scrollProgress: number;
  setScrollProgress: (progress: number) => void;
  
  // 特效状态
  effects: EffectsState;
  setEffects: (effects: Partial<EffectsState>) => void;
  
  // 血痕状态
  bloodStains: Record<string, BloodStainState>;
  setBloodStainState: (id: string, state: Partial<BloodStainState>) => void;
  
  // 自定义光标
  cursorType: 'hand' | 'knife';
  setCursorType: (type: 'hand' | 'knife') => void;
  
  // 重置状态
  resetAll: () => void;
}

const initialEyeStateData: EyeStateData = {
  openRatio: 0.7,
  pupilSize: 0.5,
  bloodFlowSpeed: 0.8,
  glitchIntensity: 0,
};

const initialEffects: EffectsState = {
  glitchActive: false,
  waterFogActive: false,
  waterFogOpacity: 0,
};

export const usePortfolioStore = create<PortfolioStore>((set, get) => ({
  eyeState: 'closed',
  eyeStateData: initialEyeStateData,
  clickCount: 0,
  scrollProgress: 0,
  effects: initialEffects,
  cursorType: 'hand',
  bloodStains: {
    interaction: { isFlowing: false, flowProgress: 0, isHovered: false },
    product: { isFlowing: false, flowProgress: 0, isHovered: false },
    visual: { isFlowing: false, flowProgress: 0, isHovered: false },
    'self-expression': { isFlowing: false, flowProgress: 0, isHovered: false },
  },

  setEyeState: (state) => set({ eyeState: state }),
  
  incrementClick: () => {
    const { clickCount, setEyeState, setEffects, setCursorType, updateEyeStateData } = get();
    const newCount = clickCount + 1;
    set({ clickCount: newCount });
    
    if (newCount <= 3) {
      setEyeState('half-open');
      updateEyeStateData({
        openRatio: newCount * 0.15,
        pupilSize: 0.3 + newCount * 0.05,
        bloodFlowSpeed: newCount * 0.1,
        glitchIntensity: newCount * 0.15,
      });
      setEffects({ glitchActive: newCount >= 2 });
    } else if (newCount === 4) {
      setEyeState('normal-open');
      updateEyeStateData({
        openRatio: 0.6,
        pupilSize: 0.5,
        bloodFlowSpeed: 0.5,
        glitchIntensity: 0.5,
      });
      setEffects({ glitchActive: true });
      setCursorType('knife');
    } else if (newCount >= 5 && newCount <= 6) {
      setEyeState('wide-open');
      updateEyeStateData({
        openRatio: 1,
        pupilSize: 0.8,
        bloodFlowSpeed: 1,
        glitchIntensity: 0.8,
      });
      setEffects({ glitchActive: true });
    } else {
      setEyeState('closing');
      setEffects({ 
        glitchActive: false, 
        waterFogActive: true, 
        waterFogOpacity: 0.8 
      });
      updateEyeStateData({
        openRatio: 0,
        pupilSize: 0.3,
        bloodFlowSpeed: 0,
        glitchIntensity: 0,
      });
      
      setTimeout(() => {
        set({ clickCount: 0, eyeState: 'closed' });
      }, 2000);
      
      setTimeout(() => {
        set((state) => ({
          effects: { ...state.effects, waterFogActive: false, waterFogOpacity: 0 }
        }));
      }, 120000);
    }
  },

  updateEyeStateData: (data) => {
    set((state) => ({
      eyeStateData: { ...state.eyeStateData, ...data },
    }));
  },

  setScrollProgress: (progress) => set({ scrollProgress: progress }),
  
  setEffects: (effects) => {
    set((state) => ({
      effects: { ...state.effects, ...effects },
    }));
  },
  
  setBloodStainState: (id, state) => {
    set((store) => ({
      bloodStains: {
        ...store.bloodStains,
        [id]: { ...store.bloodStains[id], ...state },
      },
    }));
  },
  
  setCursorType: (type) => set({ cursorType: type }),
  
  resetAll: () => {
    set({
      eyeState: 'closed',
      eyeStateData: initialEyeStateData,
      clickCount: 0,
      scrollProgress: 0,
      effects: initialEffects,
      cursorType: 'hand',
      bloodStains: {
        interaction: { isFlowing: false, flowProgress: 0, isHovered: false },
        product: { isFlowing: false, flowProgress: 0, isHovered: false },
        visual: { isFlowing: false, flowProgress: 0, isHovered: false },
        'self-expression': { isFlowing: false, flowProgress: 0, isHovered: false },
      },
    });
  },
}));
