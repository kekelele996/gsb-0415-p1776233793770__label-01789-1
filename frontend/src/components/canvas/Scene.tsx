import { Suspense, useEffect } from 'react'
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
 * 场景加载完成通知组件
 */
function SceneLoadedNotifier() {
  const { setSceneReady } = useStore()
  
  useEffect(() => {
    // 所有Suspense内容加载完成后调用
    setSceneReady(true)
  }, [setSceneReady])
  
  return null
}

/**
 * 3D场景主组件
 */
export function Scene() {
  const { showStats, setIsLoading, loadingProgress } = useStore()
  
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
      onCreated={(state) => {
        // 等待进度条走满且场景完成首帧渲染后再隐藏加载页
        const checkProgress = setInterval(() => {
          const { loadingProgress, sceneReady } = useStore.getState()
          if (loadingProgress >= 100 && sceneReady) {
            clearInterval(checkProgress)
            // 强制渲染一帧确保画面完整
            state.gl.render(state.scene, state.camera)
            // 再延迟300ms确保用户看到完整的进度条动画
            setTimeout(() => setIsLoading(false), 300)
          }
        }, 50)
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
        
        {/* 场景加载完成通知 */}
        <SceneLoadedNotifier />
      </Suspense>
      
      {/* 雾效 */}
      <fog attach="fog" args={['#1a1a2e', 50, 150]} />
    </Canvas>
  )
}
