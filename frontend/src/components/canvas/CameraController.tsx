import { useRef, useEffect, useCallback } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { useStore } from '@/store/useStore'
import { CRUISE_WAYPOINTS } from '@/utils/constants'

/**
 * 相机控制器组件
 */
export function CameraController() {
  const controlsRef = useRef<any>(null)
  const { camera } = useThree()
  const {
    cruiseMode,
    currentWaypointIndex,
    setCurrentWaypointIndex,
    addToast,
  } = useStore()
  
  // 巡航状态
  const cruiseState = useRef({
    isTransitioning: false,
    startPosition: new THREE.Vector3(),
    startTarget: new THREE.Vector3(),
    endPosition: new THREE.Vector3(),
    endTarget: new THREE.Vector3(),
    progress: 0,
    duration: 3,
    waitTime: 0,
  })
  
  // 移动到指定路径点
  const moveToWaypoint = useCallback((index: number) => {
    if (!controlsRef.current) return
    
    const waypoint = CRUISE_WAYPOINTS[index]
    const state = cruiseState.current
    
    state.startPosition.copy(camera.position)
    state.startTarget.copy(controlsRef.current.target)
    state.endPosition.set(...waypoint.position)
    state.endTarget.set(...waypoint.target)
    state.progress = 0
    state.duration = waypoint.duration
    state.isTransitioning = true
    state.waitTime = 0
    
    addToast({
      type: 'info',
      message: `前往: ${waypoint.name}`,
      duration: 2000,
    })
  }, [camera, addToast])
  
  // 开始巡航时移动到第一个点
  useEffect(() => {
    if (cruiseMode === 'auto' || cruiseMode === 'preset') {
      moveToWaypoint(currentWaypointIndex)
    }
  }, [cruiseMode])
  
  // 动画更新
  useFrame((_, delta) => {
    if (cruiseMode === 'free' || !controlsRef.current) return
    
    const state = cruiseState.current
    
    if (state.isTransitioning) {
      state.progress += delta / state.duration
      
      if (state.progress >= 1) {
        state.progress = 1
        state.isTransitioning = false
        
        // 设置最终位置
        camera.position.copy(state.endPosition)
        controlsRef.current.target.copy(state.endTarget)
        controlsRef.current.update()
        
        // 自动模式下等待后继续
        if (cruiseMode === 'auto') {
          state.waitTime = 2 // 等待2秒
        }
      } else {
        // 使用缓动函数插值
        const t = easeInOutCubic(state.progress)
        
        camera.position.lerpVectors(state.startPosition, state.endPosition, t)
        controlsRef.current.target.lerpVectors(state.startTarget, state.endTarget, t)
        controlsRef.current.update()
      }
    } else if (cruiseMode === 'auto' && state.waitTime > 0) {
      state.waitTime -= delta
      
      if (state.waitTime <= 0) {
        // 移动到下一个点
        const nextIndex = (currentWaypointIndex + 1) % CRUISE_WAYPOINTS.length
        setCurrentWaypointIndex(nextIndex)
        moveToWaypoint(nextIndex)
      }
    }
  })
  
  // 手动切换路径点
  useEffect(() => {
    if (cruiseMode === 'preset') {
      moveToWaypoint(currentWaypointIndex)
    }
  }, [currentWaypointIndex, cruiseMode, moveToWaypoint])
  
  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={cruiseMode === 'free'}
      enableZoom={cruiseMode === 'free'}
      enableRotate={cruiseMode === 'free'}
      minDistance={5}
      maxDistance={100}
      maxPolarAngle={Math.PI / 2 - 0.1}
      target={[0, 2, 0]}
      // 阻尼效果
      enableDamping
      dampingFactor={0.05}
    />
  )
}

// 缓动函数
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}
