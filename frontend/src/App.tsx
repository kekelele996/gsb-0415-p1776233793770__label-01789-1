import { useEffect, useRef } from 'react'
import { Scene } from '@/components/canvas/Scene'
import { ControlPanel } from '@/components/ui/ControlPanel'
import { LoadingScreen } from '@/components/ui/LoadingScreen'
import { ToastContainer } from '@/components/ui/Toast'
import { useStore } from '@/store/useStore'

/**
 * 应用主组件
 */
function App() {
  const { setLoadingProgress, sceneReady, welcomeShown, setWelcomeShown, addToast, isLoading } = useStore()
  const welcomeToastFired = useRef(false)
  
  // 真实加载进度，等待场景就绪后走满
  useEffect(() => {
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 5
      if (progress >= 95 && !sceneReady) {
        progress = 95
      } else if (sceneReady && progress < 100) {
        progress = 100
        clearInterval(interval)
      }
      setLoadingProgress(progress)
    }, 80)
    
    return () => clearInterval(interval)
  }, [setLoadingProgress, sceneReady])
  
  // 场景就绪且加载页完全消失后显示欢迎提示，绝对只显示一次
  useEffect(() => {
    if (sceneReady && !isLoading && !welcomeShown && !welcomeToastFired.current) {
      welcomeToastFired.current = true
      setTimeout(() => {
        addToast({
          type: 'success',
          message: '场景加载完成，欢迎来到虚拟工厂！',
          duration: 3000,
        })
        setWelcomeShown(true)
      }, 500)
    }
  }, [sceneReady, isLoading, welcomeShown, addToast, setWelcomeShown])
  
  return (
    <div className="w-full h-full relative">
      {/* 加载屏幕 */}
      <LoadingScreen />
      
      {/* 3D 场景 */}
      <Scene />
      
      {/* 控制面板 */}
      <ControlPanel />
      
      {/* Toast 消息 */}
      <ToastContainer />
      
      {/* 底部信息栏 */}
      <div className="fixed bottom-4 left-4 z-20">
        <div className="glass rounded-lg px-4 py-2 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
            <span className="text-sm text-white/70">系统运行中</span>
          </div>
          <div className="w-px h-4 bg-white/20" />
          <span className="text-sm text-white/50">三维虚拟工厂 v1.0</span>
        </div>
      </div>
    </div>
  )
}

export default App
