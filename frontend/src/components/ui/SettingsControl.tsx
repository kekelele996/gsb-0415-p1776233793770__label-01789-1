import { useStore } from '@/store/useStore'

/**
 * 设置控制组件
 */
export function SettingsControl() {
  const {
    showStats,
    showGrid,
    setShowStats,
    setShowGrid,
    addToast,
  } = useStore()
  
  const settings = [
    {
      id: 'stats',
      label: '性能统计',
      description: '显示 FPS 和渲染信息',
      value: showStats,
      onChange: () => {
        setShowStats(!showStats)
        addToast({
          type: 'info',
          message: showStats ? '已隐藏性能统计' : '已显示性能统计',
          duration: 2000,
        })
      },
    },
    {
      id: 'grid',
      label: '地面网格',
      description: '显示地面参考网格',
      value: showGrid,
      onChange: () => {
        setShowGrid(!showGrid)
        addToast({
          type: 'info',
          message: showGrid ? '已隐藏地面网格' : '已显示地面网格',
          duration: 2000,
        })
      },
    },
  ]
  
  return (
    <div className="space-y-6">
      {/* 显示设置 */}
      <div>
        <h3 className="text-sm font-medium text-white/80 mb-3">显示设置</h3>
        <div className="space-y-3">
          {settings.map((setting) => (
            <div
              key={setting.id}
              className="card flex items-center justify-between"
            >
              <div>
                <h4 className="text-white font-medium">{setting.label}</h4>
                <p className="text-xs text-white/50">{setting.description}</p>
              </div>
              <button
                onClick={setting.onChange}
                className={`w-12 h-6 rounded-full transition-all ${
                  setting.value ? 'bg-primary' : 'bg-white/20'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    setting.value ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>
      
      {/* 快捷键说明 */}
      <div>
        <h3 className="text-sm font-medium text-white/80 mb-3">操作说明</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 rounded bg-white/5">
            <span className="text-sm text-white/70">旋转视角</span>
            <span className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded">鼠标左键</span>
          </div>
          <div className="flex items-center justify-between p-2 rounded bg-white/5">
            <span className="text-sm text-white/70">平移视角</span>
            <span className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded">鼠标右键</span>
          </div>
          <div className="flex items-center justify-between p-2 rounded bg-white/5">
            <span className="text-sm text-white/70">缩放视角</span>
            <span className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded">滚轮</span>
          </div>
        </div>
      </div>
      
      {/* 关于 */}
      <div className="card">
        <h4 className="text-white font-medium mb-2">关于</h4>
        <div className="text-sm text-white/50 space-y-1">
          <p>三维虚拟工厂 v1.0.0</p>
          <p>基于 React Three Fiber 构建</p>
        </div>
        <div className="mt-3 pt-3 border-t border-white/10">
          <div className="flex flex-wrap gap-2">
            <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">React</span>
            <span className="text-xs bg-secondary/20 text-secondary px-2 py-1 rounded">Three.js</span>
            <span className="text-xs bg-warning/20 text-warning px-2 py-1 rounded">TypeScript</span>
          </div>
        </div>
      </div>
      
      {/* 重置按钮 */}
      <button
        onClick={() => {
          setShowStats(false)
          setShowGrid(true)
          addToast({
            type: 'success',
            message: '设置已重置',
            duration: 2000,
          })
        }}
        className="w-full btn btn-ghost"
      >
        重置所有设置
      </button>
    </div>
  )
}
