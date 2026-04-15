import { create } from 'zustand'
import { WeatherType, CruiseMode, ToastMessage } from '@/types'

interface StoreState {
  // 天气状态
  weather: WeatherType
  weatherIntensity: number
  setWeather: (weather: WeatherType) => void
  setWeatherIntensity: (intensity: number) => void
  
  // 时间状态
  timeOfDay: number
  autoTime: boolean
  timeSpeed: number
  setTimeOfDay: (time: number) => void
  setAutoTime: (auto: boolean) => void
  setTimeSpeed: (speed: number) => void
  
  // 相机状态
  cruiseMode: CruiseMode
  currentWaypointIndex: number
  setCruiseMode: (mode: CruiseMode) => void
  setCurrentWaypointIndex: (index: number) => void
  
  // 动画状态
  animationsEnabled: boolean
  animationSpeed: number
  setAnimationsEnabled: (enabled: boolean) => void
  setAnimationSpeed: (speed: number) => void
  
  // UI状态
  showStats: boolean
  showGrid: boolean
  controlPanelOpen: boolean
  setShowStats: (show: boolean) => void
  setShowGrid: (show: boolean) => void
  setControlPanelOpen: (open: boolean) => void
  
  // 加载状态
  isLoading: boolean
  loadingProgress: number
  sceneReady: boolean
  welcomeShown: boolean
  setIsLoading: (loading: boolean) => void
  setLoadingProgress: (progress: number) => void
  setSceneReady: (ready: boolean) => void
  setWelcomeShown: (shown: boolean) => void
  
  // Toast消息
  toasts: ToastMessage[]
  addToast: (toast: Omit<ToastMessage, 'id'>) => void
  removeToast: (id: string) => void
}

export const useStore = create<StoreState>((set) => ({
  // 天气状态
  weather: 'clear',
  weatherIntensity: 0.5,
  setWeather: (weather) => set({ weather }),
  setWeatherIntensity: (weatherIntensity) => set({ weatherIntensity }),
  
  // 时间状态
  timeOfDay: 12,
  autoTime: false,
  timeSpeed: 1,
  setTimeOfDay: (timeOfDay) => set({ timeOfDay }),
  setAutoTime: (autoTime) => set({ autoTime }),
  setTimeSpeed: (timeSpeed) => set({ timeSpeed }),
  
  // 相机状态
  cruiseMode: 'free',
  currentWaypointIndex: 0,
  setCruiseMode: (cruiseMode) => set({ cruiseMode }),
  setCurrentWaypointIndex: (currentWaypointIndex) => set({ currentWaypointIndex }),
  
  // 动画状态
  animationsEnabled: true,
  animationSpeed: 1,
  setAnimationsEnabled: (animationsEnabled) => set({ animationsEnabled }),
  setAnimationSpeed: (animationSpeed) => set({ animationSpeed }),
  
  // UI状态
  showStats: false,
  showGrid: true,
  controlPanelOpen: true,
  setShowStats: (showStats) => set({ showStats }),
  setShowGrid: (showGrid) => set({ showGrid }),
  setControlPanelOpen: (controlPanelOpen) => set({ controlPanelOpen }),
  
  // 加载状态
  isLoading: true,
  loadingProgress: 0,
  sceneReady: false,
  welcomeShown: false,
  setIsLoading: (isLoading) => set({ isLoading }),
  setLoadingProgress: (loadingProgress) => set({ loadingProgress }),
  setSceneReady: (sceneReady) => set({ sceneReady }),
  setWelcomeShown: (welcomeShown) => set({ welcomeShown }),
  
  // Toast消息
  toasts: [],
  addToast: (toast) => set((state) => ({
    toasts: [...state.toasts, { ...toast, id: Date.now().toString() }]
  })),
  removeToast: (id) => set((state) => ({
    toasts: state.toasts.filter((t) => t.id !== id)
  })),
}))
