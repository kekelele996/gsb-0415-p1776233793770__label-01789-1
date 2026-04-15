import { useStore } from '@/store/useStore'
import { formatTime, getTimeOfDay } from '@/utils/helpers'
import { useTime } from '@/hooks/useTime'

/**
 * 时间控制组件
 */
export function TimeControl() {
  const { timeOfDay, autoTime, timeSpeed, setTimeOfDay, setAutoTime, setTimeSpeed, addToast } = useStore()
  
  // 使用时间 Hook
  useTime()
  
  const timeOfDayLabel = {
    dawn: '黎明',
    day: '白天',
    dusk: '黄昏',
    night: '夜晚',
  }[getTimeOfDay(timeOfDay)]
  
  const presetTimes = [
    { time: 6, label: '日出', icon: '🌅' },
    { time: 12, label: '正午', icon: '☀️' },
    { time: 18, label: '日落', icon: '🌇' },
    { time: 0, label: '午夜', icon: '🌙' },
  ]
  
  const handlePresetClick = (time: number) => {
    setTimeOfDay(time)
    setAutoTime(false)
    addToast({
      type: 'info',
      message: `时间已设置为 ${formatTime(time)}`,
      duration: 2000,
    })
  }
  
  const handleAutoTimeToggle = () => {
    setAutoTime(!autoTime)
    addToast({
      type: autoTime ? 'info' : 'success',
      message: autoTime ? '已暂停时间流逝' : '已开启时间流逝',
      duration: 2000,
    })
  }
  
  return (
    <div className="space-y-6">
      {/* 当前时间显示 */}
      <div className="card text-center">
        <div className="text-4xl font-bold text-white mb-1">
          {formatTime(timeOfDay)}
        </div>
        <div className="text-sm text-white/50">{timeOfDayLabel}</div>
      </div>
      
      {/* 时间滑块 */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-medium text-white/80">时间调节</h3>
          <span className="text-sm text-primary">{formatTime(timeOfDay)}</span>
        </div>
        <input
          type="range"
          min="0"
          max="24"
          step="0.1"
          value={timeOfDay}
          onChange={(e) => {
            setTimeOfDay(parseFloat(e.target.value))
            setAutoTime(false)
          }}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-white/40 mt-1">
          <span>00:00</span>
          <span>06:00</span>
          <span>12:00</span>
          <span>18:00</span>
          <span>24:00</span>
        </div>
      </div>
      
      {/* 预设时间 */}
      <div>
        <h3 className="text-sm font-medium text-white/80 mb-3">快速设置</h3>
        <div className="grid grid-cols-4 gap-2">
          {presetTimes.map((preset) => (
            <button
              key={preset.time}
              onClick={() => handlePresetClick(preset.time)}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all text-center"
            >
              <span className="text-xl block">{preset.icon}</span>
              <span className="text-xs text-white/70">{preset.label}</span>
            </button>
          ))}
        </div>
      </div>
      
      {/* 自动时间流逝 */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="text-white font-medium">自动时间流逝</h4>
            <p className="text-xs text-white/50">模拟真实的昼夜变化</p>
          </div>
          <button
            onClick={handleAutoTimeToggle}
            className={`w-12 h-6 rounded-full transition-all ${
              autoTime ? 'bg-primary' : 'bg-white/20'
            }`}
          >
            <div
              className={`w-5 h-5 bg-white rounded-full transition-transform ${
                autoTime ? 'translate-x-6' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
        
        {/* 时间流逝速度 */}
        {autoTime && (
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-white/70">流逝速度</span>
              <span className="text-sm text-primary">{timeSpeed}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="5"
              step="0.5"
              value={timeSpeed}
              onChange={(e) => setTimeSpeed(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
        )}
      </div>
      
      {/* 时间段说明 */}
      <div className="text-xs text-white/40 space-y-1">
        <p>• 05:00-07:00 黎明 - 日出时分</p>
        <p>• 07:00-18:00 白天 - 正常光照</p>
        <p>• 18:00-20:00 黄昏 - 日落时分</p>
        <p>• 20:00-05:00 夜晚 - 工厂灯光亮起</p>
      </div>
    </div>
  )
}
