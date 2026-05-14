import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

export default function Modal({ open, onClose, title, subtitle, children, size = 'md' }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose?.()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-3xl',
  }

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="absolute inset-0 bg-ink-950/60 backdrop-blur-md" onClick={onClose} />
      <div className={`relative w-full ${sizes[size]} animate-scale-in`}>
        <div className="bg-white rounded-2xl shadow-premium border border-ink-100 max-h-[90vh] flex flex-col overflow-hidden">
          <div className="flex items-start justify-between p-5 sm:p-6 border-b border-ink-100">
            <div>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-ink-900">{title}</h3>
              {subtitle && <p className="mt-1 text-sm text-ink-500">{subtitle}</p>}
            </div>
            <button
              onClick={onClose}
              className="h-9 w-9 grid place-items-center rounded-lg text-ink-500 hover:text-ink-900 hover:bg-ink-50 transition"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="overflow-y-auto scrollbar-thin p-5 sm:p-6">{children}</div>
        </div>
      </div>
    </div>,
    document.body
  )
}
