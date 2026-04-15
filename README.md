# 三维虚拟工厂 | Virtual Factory 3D

基于 React Three Fiber 构建的三维虚拟工厂可视化系统。

## How to Run

### Docker 方式（推荐）

```bash
# 构建并启动
docker-compose up --build -d

# 访问应用
# http://localhost:8081
```

### 本地开发

```bash
# 进入前端目录
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问 http://localhost:5173
```

## Services

| 服务 | 端口 | 说明 |
|------|------|------|
| frontend | 8081 | 前端应用 (Nginx) |

## 测试账号

本项目为纯前端应用，无需登录账号。

## 题目内容

使用 React Three Fiber 创建三维虚拟工厂，支持模型加载布局、白天黑夜、雨雪天气、视角巡航、模型动画。

## 项目介绍

### 功能特性

- **模型加载与布局**: 程序化生成工厂设备模型，包括传送带、机械臂、储罐、机床、控制台、仓库货架等
- **昼夜系统**: 支持 24 小时时间模拟，平滑的日出日落过渡，动态天空和光照变化
- **天气系统**: 支持晴天、雨天、雪天三种天气，带粒子效果和地面反馈
- **视角巡航**: 自由视角、预设视角、自动巡航三种模式
- **模型动画**: 传送带运转、机械臂摆动、机床旋转、控制台闪烁等动画效果

### 技术栈

- React 18 + TypeScript
- Three.js + React Three Fiber
- @react-three/drei
- Zustand (状态管理)
- Tailwind CSS
- Vite

### 项目结构

```
frontend/
├── src/
│   ├── components/
│   │   ├── canvas/          # 3D场景组件
│   │   │   ├── Scene.tsx    # 场景主组件
│   │   │   ├── Factory.tsx  # 工厂设备
│   │   │   ├── Weather.tsx  # 天气系统
│   │   │   ├── Lighting.tsx # 光照系统
│   │   │   └── ...
│   │   └── ui/              # UI组件
│   │       ├── ControlPanel.tsx
│   │       └── ...
│   ├── store/               # 状态管理
│   ├── hooks/               # 自定义Hooks
│   ├── utils/               # 工具函数
│   └── types/               # 类型定义
├── Dockerfile
└── package.json
```
