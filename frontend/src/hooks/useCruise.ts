import { useEffect, useRef, useCallback } from 'react'
import { useStore } from '@/store/useStore'
import { CRUISE_WAYPOINTS } from '@/utils/constants'
import * as THREE from 'three'

interface CruiseState {
  isTransitioning: boolean
  startPosition: THREE.Vector3
  startTarget: THREE.Vector3
  endPosition: THREE.Vector3
  endTarget: THREE.Vector3
  progress: number
  duration: number
}

/**
 * 相机巡航 Hook
 */
export function useCruise(
  cameraRef: React.RefObject<THREE.Camera>,
  controlsRef: React.RefObject<any>
) {
  const { cruiseMode, currentWaypointIndex, setCurrentWaypointIndex, addToast } = useStore()
  const cruiseStateRef = useRef<CruiseState>({
    isTransitioning: false,
    startPosition: new THREE.Vector3(),
    startTarget: new THREE.Vector3(),
    endPosition: new THREE.Vector3(),
    endTarget: new THREE.Vector3(),
    progress: 0,
    duration: 3,
  })
  const animationFrameRef = useRef<number>()
  
  // 移动到指定路径点
  const moveToWaypoint = useCallback((index: number) => {
    if (!cameraRef.current || !controlsRef.current) return
    
    const waypoint = CRUISE_WAYPOINTS[index]
    const state = cruiseStateRef.current
    
    state.startPosition.copy(cameraRef.current.position)
    state.startTarget.copy(controlsRef.current.target)
    state.endPosition.set(...waypoint.position)
    state.endTarget.set(...waypoint.target)
    state.progress = 0
    state.duration = waypoint.duration
    state.isTransitioning = true
    
    addToast({
      type: 'info',
      message: `正在前往: ${waypoint.name}`,
      duration: 2000,
    })
  }, [cameraRef, controlsRef, addToast])
  
  // 动画循环
  useEffect(() => {
    if (cruiseMode === 'free') {
      cruiseStateRef.current.isTransitioning = false
      return
    }
    
    let lastTime = Date.now()
    
    const animate = () => {
      const now = Date.now()
      const delta = (now - lastTime) / 1000
      lastTime = now
      
      const state = cruiseStateRef.current
      
      if (state.isTransitioning && cameraRef.current && controlsRef.current) {
        state.progress += delta / state.duration
        
        if (state.progress >= 1) {
          state.progress = 1
          state.isTransitioning = false
          
          // 自动模式下继续到下一个点
          if (cruiseMode === 'auto') {
            const nextIndex = (currentWaypointIndex + 1) % CRUISE_WAYPOINTS.length
            setCurrentWaypointIndex(nextIndex)
            setTimeout(() => moveToWaypoint(nextIndex), 1000)
          }
        }
        
        // 使用缓动函数
        const t = easeInOutCubic(state.progress)
        
        // 插值相机位置
        cameraRef.current.position.lerpVectors(
          state.startPosition,
          state.endPosition,
          t
        )
        
        // 插值目标点
        controlsRef.current.target.lerpVectors(
          state.startTarget,
          state.endTarget,
          t
        )
        
        controlsRef.current.update()
      }
      
      animationFrameRef.current = requestAnimationFrame(animate)
    }
    
    animate()
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [cruiseMode, currentWaypointIndex, cameraRef, controlsRef, moveToWaypoint, setCurrentWaypointIndex])
  
  // 开始巡航
  const startCruise = useCallback(() => {
    moveToWaypoint(currentWaypointIndex)
  }, [currentWaypointIndex, moveToWaypoint])
  
  // 跳转到指定路径点
  const goToWaypoint = useCallback((index: number) => {
    setCurrentWaypointIndex(index)
    moveToWaypoint(index)
  }, [setCurrentWaypointIndex, moveToWaypoint])
  
  return {
    startCruise,
    goToWaypoint,
    waypoints: CRUISE_WAYPOINTS,
    isTransitioning: cruiseStateRef.current.isTransitioning,
  }
}

// 缓动函数
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}
