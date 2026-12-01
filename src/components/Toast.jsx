import { createRoot } from 'react-dom/client'
import { CheckCircle2, XCircle, Info, ShoppingCart } from 'lucide-react'

const configs = {
  success: { icon: CheckCircle2, bg: '#173D32', color: '#fff' },
  error:   { icon: XCircle,      bg: '#C0392B', color: '#fff' },
  info:    { icon: Info,          bg: '#2563eb', color: '#fff' },
  cart:    { icon: ShoppingCart,  bg: '#E87945', color: '#fff' },
}

function ToastEl({ message, type }) {
  const cfg = configs[type] || configs.success
  const Icon = cfg.icon
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '10px',
      background: cfg.bg, color: cfg.color,
      padding: '14px 20px', borderRadius: '16px',
      boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
      fontSize: '14px', fontWeight: 500, fontFamily: 'Inter, sans-serif',
      animation: 'toastIn 0.3s cubic-bezier(0.22,1,0.36,1)',
      maxWidth: '340px', lineHeight: 1.4,
    }}>
      <Icon size={18} style={{ flexShrink: 0 }} />
      {message}
      <style>{`@keyframes toastIn{from{opacity:0;transform:translateY(-8px) scale(0.95)}to{opacity:1;transform:translateY(0) scale(1)}}`}</style>
    </div>
  )
}

export function showToast(message, type = 'success', duration = 2800) {
  const wrap = document.createElement('div')
  wrap.style.cssText = 'position:fixed;top:88px;right:20px;z-index:99999;'
  document.body.appendChild(wrap)
  const root = createRoot(wrap)
  root.render(<ToastEl message={message} type={type} />)
  setTimeout(() => { root.unmount(); document.body.removeChild(wrap) }, duration)
}
