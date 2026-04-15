import { Suspense, useRef, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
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
 * 放在Suspense内部，当所有资源加载完成后才会渲染
 * 通过gl的渲染信息来确认场景真正渲染完成
 */
function SceneReadyMarker() {
  const { setSceneReady } = useStore()
  const { gl, scene, camera } = useThree()
  const hasRendered = useRef(false)
  const frameCount = useRef(0)
  
  useFrame(() => {
    if (hasRendered.current) return
    
    frameCount.current += 1
    
    // 等待3帧确保场景完全渲染
    if (frameCount.current >= 3) {
      hasRendered.current = true
      setSceneReady(true)
    }
  })
  
  // 组件挂载时强制渲染一次确保初始化
  useEffect(() => {
    gl.render(scene, camera)
  }, [gl, scene, camera])
  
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
        
        {/* 场景就绪标记 - 必须放在最后 */}
        <SceneReadyMarker />
      </Suspense>
      
      {/* 雾效 */}
      <fog attach="fog" args={['#1a1a2e', 50, 150]} />
    </Canvas>
  )
}
