# 创意作品集网站 - 技术架构文档

## 1. Architecture Design

```mermaid
flowchart LR
    subgraph 前端展示层
        A[主页面 App]
        B[眼睛组件 Eye]
        C[血痕组件 BloodStain]
        D[3D照片墙组件 PhotoWall]
        E[个人介绍组件 About]
        F[效果管理器 EffectsManager]
    end
    subgraph 技术栈
        G[React 18]
        H[Tailwind CSS]
        I[p5.js]
        J[Three.js / React Three Fiber]
        K[Zustand]
    end
    A --> B
    A --> C
    A --> D
    A --> E
    A --> F
    G --> A
    H --> A
    I --> B
    I --> C
    I --> F
    J --> D
    K --> A
```

## 2. Technology Description
- **前端**：React@18 + TypeScript + Tailwind CSS@3 + Vite
- **初始化工具**：vite-init (react-ts 模板)
- **后端**：无 (纯前端项目)
- **3D 引擎**：Three.js + @react-three/fiber + @react-three/drei + @react-three/postprocessing
- **2D 图形**：p5.js (用于眼睛、血痕、故障效果)
- **状态管理**：Zustand
- **动画**：CSS + Framer Motion + requestAnimationFrame

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 主页面 - 包含所有内容的单页应用 |

## 4. 项目结构

```
/workspace
├── src/
│   ├── components/
│   │   ├── Eye.tsx              # 眼睛动画组件
│   │   ├── BloodStain.tsx       # 血痕组件
│   │   ├── PhotoWall.tsx        # 3D照片墙组件
│   │   ├── AboutSection.tsx     # 个人介绍组件
│   │   └── EffectsLayer.tsx     # 特效层（故障、水雾）
│   ├── hooks/
│   │   ├── useEyeState.ts       # 眼睛状态管理
│   │   ├── useScrollProgress.ts # 滚动进度监听
│   │   └── useCustomCursor.ts   # 自定义光标
│   ├── utils/
│   │   ├── bloodUtils.ts        # 血液效果工具
│   │   └── glitchUtils.ts       # 故障效果工具
│   ├── types/
│   │   └── index.ts             # 类型定义
│   ├── store/
│   │   └── usePortfolioStore.ts # Zustand 状态管理
│   ├── App.tsx
│   └── main.tsx
├── public/
│   └── assets/                  # 图片、字体等资源
└── package.json
```

## 5. Data Model

### 5.1 作品数据类型

```typescript
interface PortfolioItem {
  id: string;
  title: string;
  category: 'interaction' | 'product' | 'visual' | 'self-expression';
  description: string;
  thumbnailUrl: string;
  fullImageUrl: string;
  year: number;
  tags: string[];
}

interface AuthorDialog {
  id: string;
  text: string;
  delay: number; // 出现延迟（秒）
  duration: number; // 显示时长（秒）
}
```

### 5.2 眼睛状态类型

```typescript
type EyeState = 
  | 'closed'       // 闭合
  | 'half-open'    // 微睁
  | 'normal-open'  // 普通睁
  | 'wide-open'    // 大睁
  | 'closing';     // 正在闭合

interface EyeStateData {
  openRatio: number;      // 0 到 1，眼睛睁开程度
  pupilSize: number;      // 瞳孔大小
  bloodFlowSpeed: number; // 血液流动速度
  glitchIntensity: number;// 故障效果强度
}
```

## 6. 核心组件设计

### 6.1 Eye 组件
- 使用 p5.js 绘制眼睛
- 使用多层渐变和阴影实现体积感
- 实时计算高光和阴影位置
- 使用 spring 动画平滑过渡状态
- 点击事件触发状态切换

### 6.2 BloodStain 组件
- 使用 p5.js 绘制干涸血痕
- 使用 Perlin 噪声生成自然流淌纹理
- 通过多个半透明叠加层实现厚度感
- 鼠标悬停时触发血液流动动画
- 随滚动进度控制长度

### 6.3 PhotoWall 组件
- 使用 @react-three/fiber 创建 3D 场景
- 透视环绕效果通过相机和平面定位实现
- 作品卡片使用 InstancedMesh 优化性能

### 6.4 EffectsLayer 组件
- 故障效果：CSS 混合模式 + canvas 色移
- 水雾效果：SVG 滤镜 + 噪声纹理 + 透明度动画

## 7. 性能优化策略

- 使用 React.memo 避免不必要重渲染
- 3D 场景用 InstancedMesh 减少 draw call
- p5.js 画布合理使用 offscreen canvas
- 图片懒加载
- 特效在低配置设备上降级

