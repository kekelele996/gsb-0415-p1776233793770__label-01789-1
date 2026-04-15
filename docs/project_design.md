# 三维虚拟工厂项目设计文档

## 系统架构

```mermaid
flowchart TD
    subgraph Frontend["前端应用 (React + Three.js)"]
        App[App.tsx] --> Scene[Scene组件]
        Scene --> Factory[工厂场景]
        Scene --> Environment[环境系统]
        Scene --> Camera[相机控制]
        
        Factory --> Models[模型加载器]
        Factory --> Layout[布局管理]
        Factory --> Animation[动画系统]
        
        Environment --> Lighting[光照系统]
        Environment --> Weather[天气系统]
        Environment --> DayNight[昼夜循环]
        
        Weather --> Rain[雨天效果]
        Weather --> Snow[雪天效果]
        
        Camera --> OrbitControl[轨道控制]
        Camera --> CruiseMode[巡航模式]
        
        subgraph UI["UI控制面板"]
            Controls[控制面板]
            Controls --> WeatherCtrl[天气控制]
            Controls --> TimeCtrl[时间控制]
            Controls --> CameraCtrl[视角控制]
            Controls --> AnimCtrl[动画控制]
        end
    end
    
    subgraph Assets["静态资源"]
        GLTFModels[GLTF模型]
        Textures[纹理贴图]
        HDRIs[环境贴图]
    end
    
    Assets --> Models
```

## 功能模块说明

### 1. 模型加载与布局
- 支持 GLTF/GLB 格式模型加载
- 可配置的工厂设备布局系统
- 模型实例化优化

### 2. 昼夜系统
- 平滑的日出日落过渡
- 动态天空盒变化
- 光照强度和颜色随时间变化

### 3. 天气系统
- 雨天：粒子系统模拟雨滴 + 地面涟漪效果
- 雪天：粒子系统模拟雪花 + 积雪效果
- 晴天：正常光照

### 4. 视角巡航
- 预设巡航路径
- 平滑相机过渡
- 自动/手动切换

### 5. 模型动画
- 设备运转动画
- 传送带动画
- 机械臂动画

## UI/UX 规范

### 色彩系统
```css
--primary-color: #1890ff;      /* 主色调 - 科技蓝 */
--secondary-color: #52c41a;    /* 辅助色 - 运行绿 */
--warning-color: #faad14;      /* 警告色 */
--error-color: #ff4d4f;        /* 错误色 */
--bg-dark: #141414;            /* 深色背景 */
--bg-card: rgba(255,255,255,0.1); /* 卡片背景 */
--text-primary: #ffffff;       /* 主文字 */
--text-secondary: #8c8c8c;     /* 次要文字 */
```

### 布局规范
- 控制面板：固定右侧，宽度 320px
- 间距单位：8px 基准
- 圆角：8px (小) / 12px (中) / 16px (大)
- 阴影：0 4px 12px rgba(0,0,0,0.3)

### 交互规范
- 按钮 Hover：亮度提升 10%
- 切换动画：300ms ease-in-out
- Loading 状态：骨架屏 + 进度条
- 操作反馈：Toast 提示

## 技术栈

| 类别 | 技术选型 |
|------|----------|
| 框架 | React 18 + TypeScript |
| 3D引擎 | Three.js + React Three Fiber |
| 3D工具 | @react-three/drei |
| 后处理 | @react-three/postprocessing |
| 状态管理 | Zustand |
| 样式 | Tailwind CSS |
| 构建工具 | Vite |

## 项目结构

```
frontend/
├── src/
│   ├── components/          # React组件
│   │   ├── canvas/          # 3D场景组件
│   │   │   ├── Factory.tsx
│   │   │   ├── Environment.tsx
│   │   │   ├── Weather.tsx
│   │   │   ├── DayNight.tsx
│   │   │   └── CameraController.tsx
│   │   └── ui/              # UI组件
│   │       ├── ControlPanel.tsx
│   │       ├── WeatherControl.tsx
│   │       ├── TimeControl.tsx
│   │       └── CameraControl.tsx
│   ├── hooks/               # 自定义Hooks
│   ├── store/               # Zustand状态
│   ├── utils/               # 工具函数
│   ├── types/               # TypeScript类型
│   ├── assets/              # 静态资源
│   ├── App.tsx
│   └── main.tsx
├── public/
│   └── models/              # 3D模型文件
├── Dockerfile
├── package.json
└── vite.config.ts
```
