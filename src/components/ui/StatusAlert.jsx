import { CheckCircle2, AlertTriangle } from 'lucide-react'

export default function StatusAlert({ kind = 'success', title, message }) {
  if (kind === 'success') {
    return (
      <div className="rounded-xl border border-brand-200 bg-brand-50 text-brand-800 p-4 flex items-start gap-3 animate-fade-up">
        <CheckCircle2 className="h-5 w-5 mt-0.5 shrink-0" />
        <div>
          <div className="font-semibold">{title || 'Success'}</div>
          {message && <div className="text-sm text-brand-700/90 mt-0.5">{message}</div>}
        </div>
      </div>
    )
  }
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 text-red-800 p-4 flex items-start gap-3 animate-fade-up">
      <AlertTriangle className="h-5 w-5 mt-0.5 shrink-0" />
      <div>
        <div className="font-semibold">{title || 'Error'}</div>
        {message && <div className="text-sm text-red-700/90 mt-0.5">{message}</div>}
      </div>
    </div>
  )
}
