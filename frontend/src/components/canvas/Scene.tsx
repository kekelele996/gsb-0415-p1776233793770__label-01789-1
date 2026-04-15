import { Suspense, useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { Stats, Preload } from '@react-three/drei'
import { useStore } from '@/store/useStore'
import { Ground } from './Ground'
import { Sky, Stars } from './Sky'
import { Lighting } from './Lighting'
import { Weather } from './Weather'
import { Factory } from './Factory'
import { CameraController } from './CameraController'

/**
 * 场景就绪检测器
 */
function SceneReadyDetector() {
  const { setSceneReady } = useStore()
  const { scene } = useThree()
  
  useEffect(() => {
    // 等待一帧渲染完成后标记场景就绪
    const timer = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setSceneReady(true)
      })
    })
    
    return () => cancelAnimationFrame(timer)
  }, [scene, setSceneReady])
  
  return null
}

/**
 * 3D场景主组件
 */
export function Scene() {
  const { showStats } = useStore()
  
  return (
    <Canvas
      shadows
      camera={{
        position: [30, 20, 30],
        fov: 60,
        near: 0.1,
        far: 1000,
      }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      }}
    >
      {/* 性能统计 */}
      {showStats && <Stats />}
      
      {/* 场景内容 */}
      <Suspense fallback={null}>
        {/* 天空 */}
        <Sky />
        <Stars />
        
        {/* 光照 */}
        <Lighting />
        
        {/* 天气效果 */}
        <Weather />
        
        {/* 地面 */}
        <Ground />
        
        {/* 工厂 */}
        <Factory />
        
        {/* 相机控制 */}
        <CameraController />
        
        {/* 预加载 */}
        <Preload all />
        
        {/* 场景就绪检测 */}
        <SceneReadyDetector />
      </Suspense>
      
      {/* 雾效 */}
      <fog attach="fog" args={['#1a1a2e', 50, 150]} />
    </Canvas>
  )
}
