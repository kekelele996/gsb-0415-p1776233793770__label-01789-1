import { TimeOfDay, LightingConfig } from '@/types'
import { LIGHTING_CONFIGS, SKY_COLORS } from './constants'

/**
 * 根据时间(0-24)获取时间段
 */
export function getTimeOfDay(time: number): TimeOfDay {
  if (time >= 5 && time < 7) return 'dawn'
  if (time >= 7 && time < 18) return 'day'
  if (time >= 18 && time < 20) return 'dusk'
  return 'night'
}

/**
 * 线性插值
 */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

/**
 * 颜色插值
 */
export function lerpColor(color1: string, color2: string, t: number): string {
  const c1 = hexToRgb(color1)
  const c2 = hexToRgb(color2)
  
  if (!c1 || !c2) return color1
  
  const r = Math.round(lerp(c1.r, c2.r, t))
  const g = Math.round(lerp(c1.g, c2.g, t))
  const b = Math.round(lerp(c1.b, c2.b, t))
  
  return rgbToHex(r, g, b)
}

/**
 * 十六进制转RGB
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null
}

/**
 * RGB转十六进制
 */
export function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('')
}

/**
 * 根据时间获取插值后的光照配置
 */
export function getInterpolatedLighting(time: number): LightingConfig {
  const timeOfDay = getTimeOfDay(time)
  const config = LIGHTING_CONFIGS[timeOfDay]
  
  let progress = 0
  let nextConfig: LightingConfig = config
  
  if (timeOfDay === 'dawn') {
    // 5-7点：黎明到白天
    progress = (time - 5) / 2
    nextConfig = LIGHTING_CONFIGS.day
  } else if (timeOfDay === 'day') {
    // 7-18点：白天保持，只在最后1小时过渡
    if (time < 17) {
      progress = 0
      nextConfig = config
    } else {
      progress = (time - 17) / 1
      nextConfig = LIGHTING_CONFIGS.dusk
    }
  } else if (timeOfDay === 'dusk') {
    // 18-20点：黄昏到夜晚
    progress = (time - 18) / 2
    nextConfig = LIGHTING_CONFIGS.night
  } else {
    // 夜晚：保持，只在最后1小时过渡到黎明
    if (time >= 20 || time < 4) {
      progress = 0
      nextConfig = config
    } else {
      progress = (time - 4) / 1
      nextConfig = LIGHTING_CONFIGS.dawn
    }
  }
  
  return {
    ambientIntensity: lerp(config.ambientIntensity, nextConfig.ambientIntensity, progress),
    ambientColor: lerpColor(config.ambientColor, nextConfig.ambientColor, progress),
    sunIntensity: lerp(config.sunIntensity, nextConfig.sunIntensity, progress),
    sunColor: lerpColor(config.sunColor, nextConfig.sunColor, progress),
    sunPosition: [
      lerp(config.sunPosition[0], nextConfig.sunPosition[0], progress),
      lerp(config.sunPosition[1], nextConfig.sunPosition[1], progress),
      lerp(config.sunPosition[2], nextConfig.sunPosition[2], progress),
    ],
  }
}

/**
 * 获取天空渐变颜色
 */
export function getSkyColors(time: number): { top: string; bottom: string } {
  const timeOfDay = getTimeOfDay(time)
  const colors = SKY_COLORS[timeOfDay]
  
  let progress = 0
  let nextColors = colors
  
  if (timeOfDay === 'dawn') {
    // 5-7点：黎明到白天
    progress = (time - 5) / 2
    nextColors = SKY_COLORS.day
  } else if (timeOfDay === 'day') {
    // 7-18点：白天保持蓝天，只在最后1小时(17-18)开始过渡到黄昏
    if (time < 17) {
      progress = 0 // 保持白天颜色
      nextColors = colors
    } else {
      progress = (time - 17) / 1 // 17-18点过渡
      nextColors = SKY_COLORS.dusk
    }
  } else if (timeOfDay === 'dusk') {
    // 18-20点：黄昏到夜晚
    progress = (time - 18) / 2
    nextColors = SKY_COLORS.night
  } else {
    // 夜晚：20-5点保持夜空，只在最后1小时(4-5)开始过渡到黎明
    if (time >= 20 || time < 4) {
      progress = 0
      nextColors = colors
    } else {
      progress = (time - 4) / 1 // 4-5点过渡
      nextColors = SKY_COLORS.dawn
    }
  }
  
  return {
    top: lerpColor(colors.top, nextColors.top, progress),
    bottom: lerpColor(colors.bottom, nextColors.bottom, progress),
  }
}

/**
 * 格式化时间显示
 */
export function formatTime(time: number): string {
  const hours = Math.floor(time)
  const minutes = Math.floor((time - hours) * 60)
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`
}

/**
 * 生成唯一ID
 */
export function generateId(): string {
  return Math.random().toString(36).substring(2, 9)
}

/**
 * 平滑阻尼
 */
export function smoothDamp(
  current: number,
  target: number,
  velocity: { value: number },
  smoothTime: number,
  deltaTime: number
): number {
  const omega = 2 / smoothTime
  const x = omega * deltaTime
  const exp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x)
  const change = current - target
  const temp = (velocity.value + omega * change) * deltaTime
  velocity.value = (velocity.value - omega * temp) * exp
  return target + (change + temp) * exp
}

/**
 * 钳制值在范围内
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

/**
 * 角度转弧度
 */
export function degToRad(degrees: number): number {
  return degrees * (Math.PI / 180)
}

/**
 * 弧度转角度
 */
export function radToDeg(radians: number): number {
  return radians * (180 / Math.PI)
}
