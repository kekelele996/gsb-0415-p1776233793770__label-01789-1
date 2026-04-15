import { useEffect } from 'react'
import { Scene } from '@/components/canvas/Scene'
import { ControlPanel } from '@/components/ui/ControlPanel'
import { LoadingScreen } from '@/components/ui/LoadingScreen'
import { ToastContainer } from '@/components/ui/Toast'
import { useStore } from '@/store/useStore'

/**
 * 应用主组件
 */
function App() {
  const { 
    setLoadingProgress, 
    setIsLoading, 
    sceneReady, 
    loadingProgress, 
    welcomeShown, 
    setWelcomeShown, 
    addToast 
  } = useStore()
  
  // 模拟加载进度
  useEffect(() => {
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 15
      if (progress >= 100) {
        progress = 100
        clearInterval(interval)
      }
      setLoadingProgress(progress)
    }, 100)
    
    return () => clearInterval(interval)
  }, [setLoadingProgress])
  
  // 等待进度条和场景都就绪后再隐藏加载页并显示欢迎
  useEffect(() => {
    if (loadingProgress >= 100 && sceneReady && !welcomeShown) {
      setIsLoading(false)
      setWelcomeShown(true)
      addToast({
        type: 'success',
        message: '场景加载完成，欢迎来到虚拟工厂！',
        duration: 3000,
      })
    }
  }, [loadingProgress, sceneReady, welcomeShown, setIsLoading, setWelcomeShown, addToast])
  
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
