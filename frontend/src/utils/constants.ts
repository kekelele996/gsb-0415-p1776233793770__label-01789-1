import { CruiseWaypoint, FactoryEquipment, LightingConfig } from '@/types'

// 巡航路径预设
export const CRUISE_WAYPOINTS: CruiseWaypoint[] = [
  {
    name: '全景俯瞰',
    position: [50, 40, 50],
    target: [0, 0, 0],
    duration: 3,
  },
  {
    name: '生产线入口',
    position: [30, 8, 20],
    target: [0, 2, 0],
    duration: 3,
  },
  {
    name: '机械臂区域',
    position: [-10, 6, 15],
    target: [-15, 3, 0],
    duration: 3,
  },
  {
    name: '传送带视角',
    position: [5, 4, 8],
    target: [10, 1, 0],
    duration: 3,
  },
  {
    name: '储罐区域',
    position: [-25, 10, -10],
    target: [-20, 5, -15],
    duration: 3,
  },
  {
    name: '控制室',
    position: [20, 5, -15],
    target: [15, 3, -20],
    duration: 3,
  },
]

// 工厂设备布局
export const FACTORY_EQUIPMENT: FactoryEquipment[] = [
  // 传送带
  {
    id: 'conveyor-1',
    name: '主传送带',
    type: 'conveyor',
    position: [0, 0.5, 0],
    rotation: [0, 0, 0],
    scale: [1, 1, 1],
    animationType: 'conveyor-belt',
    animationSpeed: 1,
  },
  {
    id: 'conveyor-2',
    name: '分支传送带',
    type: 'conveyor',
    position: [15, 0.5, 5],
    rotation: [0, Math.PI / 4, 0],
    scale: [0.8, 1, 0.8],
    animationType: 'conveyor-belt',
    animationSpeed: 0.8,
  },
  // 机械臂
  {
    id: 'robot-arm-1',
    name: '装配机械臂A',
    type: 'robot-arm',
    position: [-15, 0, 0],
    rotation: [0, 0, 0],
    scale: [1, 1, 1],
    animationType: 'oscillate',
    animationSpeed: 1,
  },
  {
    id: 'robot-arm-2',
    name: '装配机械臂B',
    type: 'robot-arm',
    position: [-15, 0, 8],
    rotation: [0, 0, 0],
    scale: [1, 1, 1],
    animationType: 'oscillate',
    animationSpeed: 1.2,
  },
  // 储罐
  {
    id: 'tank-1',
    name: '原料储罐A',
    type: 'tank',
    position: [-20, 0, -15],
    rotation: [0, 0, 0],
    scale: [1, 1, 1],
  },
  {
    id: 'tank-2',
    name: '原料储罐B',
    type: 'tank',
    position: [-25, 0, -15],
    rotation: [0, 0, 0],
    scale: [1.2, 1.2, 1.2],
  },
  // 机床
  {
    id: 'machine-1',
    name: 'CNC机床',
    type: 'machine',
    position: [10, 0, -10],
    rotation: [0, Math.PI / 2, 0],
    scale: [1, 1, 1],
    animationType: 'rotate',
    animationSpeed: 2,
  },
  // 控制台
  {
    id: 'control-panel-1',
    name: '主控制台',
    type: 'control-panel',
    position: [15, 0, -20],
    rotation: [0, Math.PI, 0],
    scale: [1, 1, 1],
    animationType: 'pulse',
    animationSpeed: 0.5,
  },
  // 仓库货架
  {
    id: 'warehouse-1',
    name: '成品仓库',
    type: 'warehouse',
    position: [25, 0, 10],
    rotation: [0, 0, 0],
    scale: [1, 1, 1],
  },
]

// 不同时间段的光照配置
export const LIGHTING_CONFIGS: Record<string, LightingConfig> = {
  night: {
    ambientIntensity: 0.15,
    ambientColor: '#1a2a4a',      // 深蓝色夜间环境光
    sunIntensity: 0,
    sunColor: '#000000',
    sunPosition: [-100, -50, 0],
  },
  dawn: {
    ambientIntensity: 0.3,
    ambientColor: '#ffd4a3',      // 暖橙色晨光
    sunIntensity: 0.5,
    sunColor: '#ff8c42',
    sunPosition: [-80, 20, 50],
  },
  day: {
    ambientIntensity: 0.6,
    ambientColor: '#ffffff',
    sunIntensity: 1.5,
    sunColor: '#fffaf0',
    sunPosition: [50, 100, 50],
  },
  dusk: {
    ambientIntensity: 0.3,
    ambientColor: '#ffb088',      // 暖橙色黄昏
    sunIntensity: 0.4,
    sunColor: '#ff6b35',
    sunPosition: [80, 15, -50],
  },
}

// 天气粒子配置
export const WEATHER_CONFIGS = {
  rain: {
    count: 3000,
    size: 0.1,
    speed: 15,
    opacity: 0.6,
    color: '#aaccff',
  },
  snow: {
    count: 1500,
    size: 0.15,
    speed: 2,
    opacity: 0.8,
    color: '#ffffff',
  },
}

// 地面尺寸
export const GROUND_SIZE = 100

// 天空盒颜色
export const SKY_COLORS = {
  night: { top: '#0a0a1a', bottom: '#0d1020' },      // 深蓝黑色夜空
  dawn: { top: '#1a3a5c', bottom: '#ff9966' },       // 上深蓝下橙红
  day: { top: '#87ceeb', bottom: '#e0f6ff' },        // 晴朗蓝天
  dusk: { top: '#2c3e50', bottom: '#e74c3c' },       // 上深蓝下红橙
}
