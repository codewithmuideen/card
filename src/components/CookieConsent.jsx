import { useEffect, useState } from 'react'
import { Cookie, X } from 'lucide-react'

export default function CookieConsent() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const accepted = localStorage.getItem('cookieAccepted')
    if (!accepted) {
      const t = setTimeout(() => setShow(true), 800)
      return () => clearTimeout(t)
    }
  }, [])

  const accept = () => {
    localStorage.setItem('cookieAccepted', 'true')
    setShow(false)
  }

  if (!show) return null

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-50 max-w-md animate-fade-up">
      <div className="card p-5 sm:p-6 border-brand-100 shadow-premium">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-50 text-brand-700 grid place-items-center">
            <Cookie className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h4 className="font-display font-bold text-ink-900">We value your privacy</h4>
            <p className="mt-1.5 text-sm text-ink-600">
              We use cookies to enhance your browsing experience and analyze our traffic. By clicking
              "Accept", you consent to our use of cookies.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={accept} className="btn-primary !py-2.5 !px-5 text-sm">Accept Cookies</button>
              <button onClick={() => setShow(false)} className="btn-ghost !py-2.5 !px-5 text-sm">Decline</button>
            </div>
          </div>
          <button onClick={() => setShow(false)} className="text-ink-400 hover:text-ink-700 transition" aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
