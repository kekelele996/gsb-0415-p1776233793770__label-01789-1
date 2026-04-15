import { useState } from 'react'
import { useStore } from '@/store/useStore'
import { WeatherControl } from './WeatherControl'
import { TimeControl } from './TimeControl'
import { CameraControl } from './CameraControl'
import { AnimationControl } from './AnimationControl'
import { SettingsControl } from './SettingsControl'

type TabType = 'weather' | 'time' | 'camera' | 'animation' | 'settings'

/**
 * 控制面板主组件
 */
export function ControlPanel() {
  const { controlPanelOpen, setControlPanelOpen } = useStore()
  const [activeTab, setActiveTab] = useState<TabType>('weather')
  
  const tabs: { id: TabType; label: string; icon: string }[] = [
    { id: 'weather', label: '天气', icon: '🌤️' },
    { id: 'time', label: '时间', icon: '🕐' },
    { id: 'camera', label: '视角', icon: '📷' },
    { id: 'animation', label: '动画', icon: '⚙️' },
    { id: 'settings', label: '设置', icon: '🔧' },
  ]
  
  return (
    <>
      {/* 展开/收起按钮 */}
      <button
        onClick={() => setControlPanelOpen(!controlPanelOpen)}
        className={`fixed top-4 z-40 btn btn-ghost transition-all duration-300 ${
          controlPanelOpen ? 'right-[336px]' : 'right-4'
        }`}
      >
        {controlPanelOpen ? '→' : '←'} 控制面板
      </button>
      
      {/* 面板主体 */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-bg-dark/95 backdrop-blur-xl border-l border-white/10 z-30 transition-transform duration-300 ${
          controlPanelOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* 标题 */}
        <div className="p-4 border-b border-white/10">
          <h2 className="text-lg font-bold text-white">场景控制</h2>
          <p className="text-sm text-white/50">调整场景参数</p>
        </div>
        
        {/* 标签页 */}
        <div className="flex border-b border-white/10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-3 text-center transition-all ${
                activeTab === tab.id
                  ? 'text-primary border-b-2 border-primary bg-primary/10'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="text-lg">{tab.icon}</span>
            </button>
          ))}
        </div>
        
        {/* 内容区域 */}
        <div className="p-4 overflow-y-auto h-[calc(100%-140px)]">
          {activeTab === 'weather' && <WeatherControl />}
          {activeTab === 'time' && <TimeControl />}
          {activeTab === 'camera' && <CameraControl />}
          {activeTab === 'animation' && <AnimationControl />}
          {activeTab === 'settings' && <SettingsControl />}
        </div>
      </div>
    </>
  )
}
