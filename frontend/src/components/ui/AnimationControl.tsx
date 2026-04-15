import { useStore } from '@/store/useStore'
import { FACTORY_EQUIPMENT } from '@/utils/constants'

/**
 * 动画控制组件
 */
export function AnimationControl() {
  const {
    animationsEnabled,
    animationSpeed,
    setAnimationsEnabled,
    setAnimationSpeed,
    addToast,
  } = useStore()
  
  const handleToggleAnimations = () => {
    setAnimationsEnabled(!animationsEnabled)
    addToast({
      type: animationsEnabled ? 'info' : 'success',
      message: animationsEnabled ? '已暂停所有动画' : '已启动所有动画',
      duration: 2000,
    })
  }
  
  // 统计有动画的设备
  const animatedEquipment = FACTORY_EQUIPMENT.filter((e) => e.animationType)
  
  const animationTypes = {
    rotate: { label: '旋转', icon: '🔄' },
    oscillate: { label: '摆动', icon: '↔️' },
    translate: { label: '平移', icon: '➡️' },
    pulse: { label: '脉冲', icon: '💫' },
    'conveyor-belt': { label: '传送', icon: '📦' },
  }
  
  return (
    <div className="space-y-6">
      {/* 动画总开关 */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-white font-medium">设备动画</h4>
            <p className="text-xs text-white/50">控制所有设备动画效果</p>
          </div>
          <button
            onClick={handleToggleAnimations}
            className={`w-12 h-6 rounded-full transition-all ${
              animationsEnabled ? 'bg-primary' : 'bg-white/20'
            }`}
          >
            <div
              className={`w-5 h-5 bg-white rounded-full transition-transform ${
                animationsEnabled ? 'translate-x-6' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
      </div>
      
      {/* 动画速度 */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-medium text-white/80">动画速度</h3>
          <span className="text-sm text-primary">{animationSpeed}x</span>
        </div>
        <input
          type="range"
          min="0.1"
          max="3"
          step="0.1"
          value={animationSpeed}
          onChange={(e) => setAnimationSpeed(parseFloat(e.target.value))}
          className="w-full"
          disabled={!animationsEnabled}
        />
        <div className="flex justify-between text-xs text-white/40 mt-1">
          <span>慢速</span>
          <span>正常</span>
          <span>快速</span>
        </div>
      </div>
      
      {/* 速度预设 */}
      <div>
        <h3 className="text-sm font-medium text-white/80 mb-3">速度预设</h3>
        <div className="grid grid-cols-4 gap-2">
          {[0.5, 1, 1.5, 2].map((speed) => (
            <button
              key={speed}
              onClick={() => setAnimationSpeed(speed)}
              disabled={!animationsEnabled}
              className={`p-2 rounded-lg transition-all ${
                animationSpeed === speed
                  ? 'bg-primary text-white'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 disabled:opacity-50'
              }`}
            >
              {speed}x
            </button>
          ))}
        </div>
      </div>
      
      {/* 动画设备列表 */}
      <div>
        <h3 className="text-sm font-medium text-white/80 mb-3">
          动画设备 ({animatedEquipment.length})
        </h3>
        <div className="space-y-2 max-h-[200px] overflow-y-auto">
          {animatedEquipment.map((equipment) => {
            const animType = animationTypes[equipment.animationType!]
            return (
              <div
                key={equipment.id}
                className="p-3 rounded-lg bg-white/5 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{animType?.icon}</span>
                  <div>
                    <div className="text-sm text-white">{equipment.name}</div>
                    <div className="text-xs text-white/50">{animType?.label}</div>
                  </div>
                </div>
                <div
                  className={`w-2 h-2 rounded-full ${
                    animationsEnabled ? 'bg-secondary animate-pulse' : 'bg-white/30'
                  }`}
                />
              </div>
            )
          })}
        </div>
      </div>
      
      {/* 动画说明 */}
      <div className="text-xs text-white/40 space-y-1">
        <p>• 传送带: 货物沿传送带移动</p>
        <p>• 机械臂: 模拟装配动作</p>
        <p>• 机床: 主轴旋转</p>
        <p>• 控制台: 屏幕闪烁效果</p>
      </div>
    </div>
  )
}
