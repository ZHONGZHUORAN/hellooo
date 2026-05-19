export type EyeState = 
  | 'closed'       // 闭合
  | 'half-open'    // 微睁
  | 'normal-open'  // 普通睁
  | 'wide-open'    // 大睁
  | 'closing';     // 正在闭合

export interface EyeStateData {
  openRatio: number;      // 0 到 1，眼睛睁开程度
  pupilSize: number;      // 瞳孔大小
  bloodFlowSpeed: number; // 血液流动速度
  glitchIntensity: number;// 故障效果强度
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'interaction' | 'product' | 'visual' | 'self-expression';
  description: string;
  thumbnailUrl: string;
  fullImageUrl: string;
  year: number;
  tags: string[];
}

export interface AuthorDialog {
  id: string;
  text: string;
  delay: number; // 出现延迟（秒）
  duration: number; // 显示时长（秒）
}

export interface BloodStainState {
  isFlowing: boolean;
  flowProgress: number;
  isHovered: boolean;
}

export interface EffectsState {
  glitchActive: boolean;
  waterFogActive: boolean;
  waterFogOpacity: number;
}
