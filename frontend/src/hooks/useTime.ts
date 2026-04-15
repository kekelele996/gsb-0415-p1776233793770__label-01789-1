import { useEffect, useRef } from 'react'
import { useStore } from '@/store/useStore'

/**
 * 自动时间流逝 Hook
 */
export function useTime() {
  const { timeOfDay, autoTime, timeSpeed, setTimeOfDay } = useStore()
  const lastTimeRef = useRef(Date.now())
  
  useEffect(() => {
    if (!autoTime) return
    
    const interval = setInterval(() => {
      const now = Date.now()
      const delta = (now - lastTimeRef.current) / 1000
      lastTimeRef.current = now
      
      // 每秒钟游戏内时间流逝 timeSpeed 小时
      const newTime = (timeOfDay + delta * timeSpeed * 0.1) % 24
      setTimeOfDay(newTime)
    }, 50)
    
    return () => clearInterval(interval)
  }, [autoTime, timeSpeed, timeOfDay, setTimeOfDay])
  
  return { timeOfDay }
}
