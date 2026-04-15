import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Stats, Preload } from '@react-three/drei'
import { useStore } from '@/store/useStore'
import { Ground } from './Ground'
import { Sky, Stars } from './Sky'
import { Lighting } from './Lighting'
import { Weather } from './Weather'
import { Factory } from './Factory'
import { CameraController } from './CameraController'

/**
 * 3D场景主组件
 */
export function Scene() {
  const { showStats, setIsLoading } = useStore()
  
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
      onCreated={() => {
        // 场景创建完成后设置加载状态
        setTimeout(() => setIsLoading(false), 500)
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
      </Suspense>
      
      {/* 雾效 */}
      <fog attach="fog" args={['#1a1a2e', 50, 150]} />
    </Canvas>
  )
}
