import { useStore } from '@/store/useStore'
import { WeatherType } from '@/types'

/**
 * 天气控制组件
 */
export function WeatherControl() {
  const { weather, weatherIntensity, setWeather, setWeatherIntensity, addToast } = useStore()
  
  const weatherOptions: { type: WeatherType; label: string; icon: string; description: string }[] = [
    { type: 'clear', label: '晴天', icon: '☀️', description: '万里无云的好天气' },
    { type: 'rain', label: '雨天', icon: '🌧️', description: '淅淅沥沥的雨水' },
    { type: 'snow', label: '雪天', icon: '❄️', description: '纷纷扬扬的雪花' },
  ]
  
  const handleWeatherChange = (type: WeatherType) => {
    setWeather(type)
    const option = weatherOptions.find((o) => o.type === type)
    addToast({
      type: 'success',
      message: `天气已切换为: ${option?.label}`,
      duration: 2000,
    })
  }
  
  return (
    <div className="space-y-6">
      {/* 天气类型选择 */}
      <div>
        <h3 className="text-sm font-medium text-white/80 mb-3">天气类型</h3>
        <div className="grid grid-cols-3 gap-2">
          {weatherOptions.map((option) => (
            <button
              key={option.type}
              onClick={() => handleWeatherChange(option.type)}
              className={`p-3 rounded-lg transition-all ${
                weather === option.type
                  ? 'bg-primary text-white shadow-glow'
                  : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              <span className="text-2xl block mb-1">{option.icon}</span>
              <span className="text-xs">{option.label}</span>
            </button>
          ))}
        </div>
      </div>
      
      {/* 天气强度 */}
      {weather !== 'clear' && (
        <div>
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-sm font-medium text-white/80">天气强度</h3>
            <span className="text-sm text-primary">{Math.round(weatherIntensity * 100)}%</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="1"
            step="0.1"
            value={weatherIntensity}
            onChange={(e) => setWeatherIntensity(parseFloat(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-white/40 mt-1">
            <span>微弱</span>
            <span>中等</span>
            <span>强烈</span>
          </div>
        </div>
      )}
      
      {/* 天气说明 */}
      <div className="card">
        <div className="flex items-start gap-3">
          <span className="text-3xl">
            {weatherOptions.find((o) => o.type === weather)?.icon}
          </span>
          <div>
            <h4 className="text-white font-medium">
              {weatherOptions.find((o) => o.type === weather)?.label}
            </h4>
            <p className="text-sm text-white/50 mt-1">
              {weatherOptions.find((o) => o.type === weather)?.description}
            </p>
          </div>
        </div>
      </div>
      
      {/* 天气效果说明 */}
      <div className="text-xs text-white/40 space-y-1">
        <p>• 天气会影响场景光照和氛围</p>
        <p>• 雨天会产生地面涟漪效果</p>
        <p>• 雪天会产生地面积雪效果</p>
      </div>
    </div>
  )
}
