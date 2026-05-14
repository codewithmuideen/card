import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, ShieldCheck, LogIn, UserPlus } from 'lucide-react'
import { useModal } from '../context/ModalContext.jsx'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { action: 'validate', label: 'Validate Card' },
  { to: '/buy-cards', label: 'Buy Cards' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { open: openModal } = useModal()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleValidate = () => {
    setOpen(false)
    openModal('validate')
  }

  return (
    <header className={`sticky top-0 z-40 transition-all ${scrolled ? 'bg-white/90 backdrop-blur-xl border-b border-ink-100 shadow-sm' : 'bg-white/70 backdrop-blur-md'}`}>
      <div className="container-wide flex items-center justify-between h-16 lg:h-20">
        <Link to="/" className="flex items-center gap-2.5" aria-label="Card Validity Home">
          <img src="/images/card_favicon.png" alt="" className="h-9 w-9 object-contain" />
          <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight">
            <span className="text-brand-700">Card</span>
            <span className="text-ink-900"> Validity</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map(l =>
            l.action === 'validate' ? (
              <button
                key={l.label}
                onClick={handleValidate}
                className="px-4 py-2 rounded-lg text-sm font-semibold text-ink-700 hover:text-brand-700 hover:bg-brand-50 transition"
              >
                {l.label}
              </button>
            ) : (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-semibold transition ${isActive ? 'text-brand-700 bg-brand-50' : 'text-ink-700 hover:text-brand-700 hover:bg-brand-50'}`
                }
              >
                {l.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <button onClick={handleValidate} className="btn-secondary !py-2 !px-4 text-sm">
            <ShieldCheck className="h-4 w-4" />
            Validate
          </button>
          <button onClick={() => openModal('signin')} className="btn-primary !py-2 !px-4 text-sm">
            <LogIn className="h-4 w-4" />
            Sign In
          </button>
        </div>

        <button
          className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-lg border border-ink-200 text-ink-800 hover:bg-ink-50 transition"
          onClick={() => setOpen(v => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${open ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="container-wide pb-5 pt-2 flex flex-col gap-1">
          {links.map(l =>
            l.action === 'validate' ? (
              <button
                key={l.label}
                onClick={handleValidate}
                className="text-left px-4 py-3 rounded-xl text-base font-semibold text-ink-800 hover:bg-ink-50"
              >
                {l.label}
              </button>
            ) : (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-base font-semibold transition ${isActive ? 'text-brand-700 bg-brand-50' : 'text-ink-800 hover:bg-ink-50'}`
                }
              >
                {l.label}
              </NavLink>
            )
          )}
          <div className="grid grid-cols-2 gap-2 mt-2">
            <button onClick={() => { setOpen(false); openModal('signin') }} className="btn-secondary">
              <LogIn className="h-4 w-4" /> Sign In
            </button>
            <button onClick={() => { setOpen(false); openModal('signup') }} className="btn-primary">
              <UserPlus className="h-4 w-4" /> Sign Up
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
