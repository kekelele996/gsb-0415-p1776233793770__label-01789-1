import { useEffect } from 'react'
import { useStore } from '@/store/useStore'
import { ToastMessage } from '@/types'

/**
 * Toast 消息容器
 */
export function ToastContainer() {
  const { toasts } = useStore()
  
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>
  )
}

/**
 * 单个 Toast 消息
 */
function ToastItem({ toast }: { toast: ToastMessage }) {
  const { removeToast } = useStore()
  
  useEffect(() => {
    const duration = toast.duration || 3000
    const timer = setTimeout(() => {
      removeToast(toast.id)
    }, duration)
    
    return () => clearTimeout(timer)
  }, [toast.id, toast.duration, removeToast])
  
  const bgColor = {
    success: 'bg-secondary',
    error: 'bg-error',
    warning: 'bg-warning',
    info: 'bg-primary',
  }[toast.type]
  
  const icon = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
  }[toast.type]
  
  return (
    <div
      className={`${bgColor} px-4 py-3 rounded-lg shadow-card flex items-center gap-3 min-w-[200px] max-w-[320px] toast-enter`}
    >
      <span className="text-white text-lg">{icon}</span>
      <span className="text-white text-sm flex-1">{toast.message}</span>
      <button
        onClick={() => removeToast(toast.id)}
        className="text-white/70 hover:text-white transition-colors"
      >
        ✕
      </button>
    </div>
  )
}
