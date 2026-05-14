import { useState } from 'react'
import Modal from '../ui/Modal.jsx'
import Spinner from '../ui/Spinner.jsx'
import StatusAlert from '../ui/StatusAlert.jsx'
import { useModal } from '../../context/ModalContext.jsx'
import { isEmail, isEmpty } from '../../utils/validation.js'
import { Eye, EyeOff, UserPlus, Mail, Lock } from 'lucide-react'

export default function SignUpModal() {
  const { openModal, open, close } = useModal()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errs, setErrs] = useState({})
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [serverErr, setServerErr] = useState('')

  const isOpen = openModal === 'signup'

  const handleClose = () => {
    setForm({ email: '', password: '' })
    setErrs({}); setServerErr(''); setLoading(false)
    close()
  }

  const validate = () => {
    const e = {}
    if (isEmpty(form.email)) e.email = 'Email is required.'
    else if (!isEmail(form.email)) e.email = 'Please enter a valid email address.'
    if (isEmpty(form.password)) e.password = 'Password is required.'
    else if (form.password.length < 8) e.password = 'Password must be at least 8 characters.'
    setErrs(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = async (ev) => {
    ev.preventDefault()
    setServerErr('')
    if (!validate()) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 5000))
    setLoading(false)
    setServerErr('Network problem, try again later.')
  }

  return (
    <Modal open={isOpen} onClose={handleClose} title="Create Account" subtitle="Get started in seconds. No credit card required.">
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        {serverErr && <StatusAlert kind="error" title="Connection Error" message={serverErr} />}

        <div>
          <label className="field-label">Email</label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
            <input
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
              className={`field-input pl-10 ${errs.email ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}`}
              placeholder="you@example.com"
            />
          </div>
          {errs.email && <p className="field-error">{errs.email}</p>}
        </div>

        <div>
          <label className="field-label">Password</label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
            <input
              type={showPw ? 'text' : 'password'}
              autoComplete="new-password"
              value={form.password}
              onChange={(e) => setForm(f => ({ ...f, password: e.target.value }))}
              className={`field-input pl-10 pr-10 ${errs.password ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}`}
              placeholder="Create a password (min 8 characters)"
            />
            <button type="button" onClick={() => setShowPw(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-800">
              {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errs.password && <p className="field-error">{errs.password}</p>}
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full !py-3.5 text-base">
          {loading ? <><Spinner /> Creating account…</> : <><UserPlus className="h-4 w-4" /> Create Account</>}
        </button>

        <p className="text-center text-sm text-ink-500">
          Already have an account?{' '}
          <button type="button" onClick={() => open('signin')} className="font-semibold text-brand-700 hover:text-brand-800">Sign In</button>
        </p>
      </form>
    </Modal>
  )
}
