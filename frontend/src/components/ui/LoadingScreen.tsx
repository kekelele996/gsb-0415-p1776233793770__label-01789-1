import { useStore } from '@/store/useStore'

/**
 * 加载屏幕
 */
export function LoadingScreen() {
  const { isLoading, loadingProgress } = useStore()
  
  if (!isLoading) return null
  
  return (
    <div className="fixed inset-0 z-50 bg-bg-dark flex flex-col items-center justify-center">
      {/* Logo */}
      <div className="mb-8">
        <svg
          width="120"
          height="120"
          viewBox="0 0 100 100"
          className="animate-pulse"
        >
          <rect x="10" y="40" width="30" height="50" fill="#1890ff" rx="2" />
          <rect x="15" y="50" width="8" height="8" fill="#fff" opacity="0.8" />
          <rect x="27" y="50" width="8" height="8" fill="#fff" opacity="0.8" />
          <rect x="15" y="65" width="8" height="8" fill="#fff" opacity="0.8" />
          <rect x="27" y="65" width="8" height="8" fill="#fff" opacity="0.8" />
          <rect x="50" y="30" width="40" height="60" fill="#52c41a" rx="2" />
          <rect x="55" y="40" width="10" height="10" fill="#fff" opacity="0.8" />
          <rect x="70" y="40" width="10" height="10" fill="#fff" opacity="0.8" />
          <rect x="55" y="55" width="10" height="10" fill="#fff" opacity="0.8" />
          <rect x="70" y="55" width="10" height="10" fill="#fff" opacity="0.8" />
          <rect x="62" y="75" width="16" height="15" fill="#141414" />
          <rect x="20" y="10" width="10" height="30" fill="#8c8c8c" />
          <ellipse cx="25" cy="10" rx="8" ry="5" fill="#d9d9d9" opacity="0.6" />
        </svg>
      </div>
      
      {/* 标题 */}
      <h1 className="text-2xl font-bold text-white mb-2">三维虚拟工厂</h1>
      <p className="text-white/60 mb-8">Virtual Factory 3D</p>
      
      {/* 加载动画 */}
      <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-300"
          style={{ width: `${loadingProgress}%` }}
        />
      </div>
      
      {/* 加载提示 */}
      <p className="text-white/40 text-sm mt-4">正在加载场景资源...</p>
      
      {/* 加载动画点 */}
      <div className="flex gap-2 mt-4">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 bg-primary rounded-full animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  )
}
