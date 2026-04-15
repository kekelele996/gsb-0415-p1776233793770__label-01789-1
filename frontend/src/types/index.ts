// 天气类型
export type WeatherType = 'clear' | 'rain' | 'snow'

// 时间段
export type TimeOfDay = 'dawn' | 'day' | 'dusk' | 'night'

// 巡航模式
export type CruiseMode = 'free' | 'auto' | 'preset'

// 巡航路径点
export interface CruiseWaypoint {
  position: [number, number, number]
  target: [number, number, number]
  duration: number
  name: string
}

// 工厂设备配置
export interface FactoryEquipment {
  id: string
  name: string
  type: EquipmentType
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  animationType?: AnimationType
  animationSpeed?: number
}

// 设备类型
export type EquipmentType = 
  | 'conveyor'      // 传送带
  | 'robot-arm'     // 机械臂
  | 'tank'          // 储罐
  | 'machine'       // 机床
  | 'forklift'      // 叉车
  | 'pipe'          // 管道
  | 'control-panel' // 控制台
  | 'warehouse'     // 仓库货架

// 动画类型
export type AnimationType = 
  | 'rotate'        // 旋转
  | 'oscillate'     // 摆动
  | 'translate'     // 平移
  | 'pulse'         // 脉冲
  | 'conveyor-belt' // 传送带运动

// 场景状态
export interface SceneState {
  // 天气
  weather: WeatherType
  weatherIntensity: number
  
  // 时间
  timeOfDay: number // 0-24
  autoTime: boolean
  timeSpeed: number
  
  // 相机
  cruiseMode: CruiseMode
  currentWaypointIndex: number
  
  // 动画
  animationsEnabled: boolean
  animationSpeed: number
  
  // UI
  showStats: boolean
  showGrid: boolean
}

// Toast 消息
export interface ToastMessage {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  message: string
  duration?: number
}

// 光照配置
export interface LightingConfig {
  ambientIntensity: number
  ambientColor: string
  sunIntensity: number
  sunColor: string
  sunPosition: [number, number, number]
}

// 天气粒子配置
export interface WeatherParticleConfig {
  count: number
  size: number
  speed: number
  opacity: number
  color: string
}
