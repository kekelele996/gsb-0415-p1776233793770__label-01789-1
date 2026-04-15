import { useStore } from '@/store/useStore'
import { CRUISE_WAYPOINTS } from '@/utils/constants'
import { CruiseMode } from '@/types'

/**
 * 相机控制组件
 */
export function CameraControl() {
  const {
    cruiseMode,
    currentWaypointIndex,
    setCruiseMode,
    setCurrentWaypointIndex,
    addToast,
  } = useStore()
  
  const modeOptions: { mode: CruiseMode; label: string; icon: string; description: string }[] = [
    { mode: 'free', label: '自由视角', icon: '🖱️', description: '鼠标自由控制相机' },
    { mode: 'preset', label: '预设视角', icon: '📍', description: '选择预设观察点' },
    { mode: 'auto', label: '自动巡航', icon: '🔄', description: '自动循环浏览场景' },
  ]
  
  const handleModeChange = (mode: CruiseMode) => {
    setCruiseMode(mode)
    const option = modeOptions.find((o) => o.mode === mode)
    addToast({
      type: 'success',
      message: `已切换为: ${option?.label}`,
      duration: 2000,
    })
  }
  
  const handleWaypointClick = (index: number) => {
    setCurrentWaypointIndex(index)
    if (cruiseMode === 'free') {
      setCruiseMode('preset')
    }
  }
  
  return (
    <div className="space-y-6">
      {/* 视角模式选择 */}
      <div>
        <h3 className="text-sm font-medium text-white/80 mb-3">视角模式</h3>
        <div className="space-y-2">
          {modeOptions.map((option) => (
            <button
              key={option.mode}
              onClick={() => handleModeChange(option.mode)}
              className={`w-full p-3 rounded-lg transition-all flex items-center gap-3 ${
                cruiseMode === option.mode
                  ? 'bg-primary text-white shadow-glow'
                  : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              <span className="text-2xl">{option.icon}</span>
              <div className="text-left">
                <div className="font-medium">{option.label}</div>
                <div className="text-xs opacity-70">{option.description}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
      
      {/* 预设视角列表 */}
      <div>
        <h3 className="text-sm font-medium text-white/80 mb-3">预设观察点</h3>
        <div className="space-y-2 max-h-[300px] overflow-y-auto">
          {CRUISE_WAYPOINTS.map((waypoint, index) => (
            <button
              key={index}
              onClick={() => handleWaypointClick(index)}
              className={`w-full p-3 rounded-lg transition-all flex items-center justify-between ${
                currentWaypointIndex === index && cruiseMode !== 'free'
                  ? 'bg-primary/20 border border-primary text-white'
                  : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs">
                  {index + 1}
                </span>
                <span>{waypoint.name}</span>
              </div>
              {currentWaypointIndex === index && cruiseMode !== 'free' && (
                <span className="text-primary text-sm">当前</span>
              )}
            </button>
          ))}
        </div>
      </div>
      
      {/* 巡航状态 */}
      {cruiseMode === 'auto' && (
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-secondary rounded-full animate-pulse" />
            <div>
              <div className="text-white font-medium">自动巡航中</div>
              <div className="text-xs text-white/50">
                当前: {CRUISE_WAYPOINTS[currentWaypointIndex].name}
              </div>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{
                  width: `${((currentWaypointIndex + 1) / CRUISE_WAYPOINTS.length) * 100}%`,
                }}
              />
            </div>
            <span className="text-xs text-white/50">
              {currentWaypointIndex + 1}/{CRUISE_WAYPOINTS.length}
            </span>
          </div>
        </div>
      )}
      
      {/* 操作提示 */}
      <div className="text-xs text-white/40 space-y-1">
        {cruiseMode === 'free' && (
          <>
            <p>• 左键拖动: 旋转视角</p>
            <p>• 右键拖动: 平移视角</p>
            <p>• 滚轮: 缩放视角</p>
          </>
        )}
        {cruiseMode === 'preset' && (
          <p>• 点击预设观察点切换视角</p>
        )}
        {cruiseMode === 'auto' && (
          <p>• 相机将自动循环浏览所有观察点</p>
        )}
      </div>
    </div>
  )
}
