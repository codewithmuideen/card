import { useEffect, useMemo, useState } from 'react'
import Modal from '../ui/Modal.jsx'
import Spinner from '../ui/Spinner.jsx'
import StatusAlert from '../ui/StatusAlert.jsx'
import { useModal } from '../../context/ModalContext.jsx'
import { cardSchemas, cardTypeNames } from '../../data/cardFields.js'
import { validateField as validateCardField, cardSpecs, describeSpec } from '../../data/cardSpecs.js'
import {
  isEmpty, isNumber, isCardNumber, isExpiry, isCVV,
  isRetailCardNumber, isPin, isRedemptionCode,
  formatCardNumber, formatExpiry, formatDigits, formatCode,
} from '../../utils/validation.js'
import { submitForm } from '../../utils/api.js'
import { ShieldCheck, Lock, Hand, CheckCircle2 } from 'lucide-react'

const initial = {
  card_type: '',
  amount: '',
  currency: '',
  redemption_code: '',
  card_pin: '',
  card_number: '',
  expiry: '',
  cvv: '',
}

export default function ValidateCardModal() {
  const { openModal, close } = useModal()
  const isOpen = openModal === 'validate'

  const [form, setForm] = useState(initial)
  const [errs, setErrs] = useState({})
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(null) // 'success' | 'error'

  const schema = useMemo(() => cardSchemas[form.card_type] || null, [form.card_type])

  useEffect(() => {
    if (!isOpen) {
      // Reset on close
      setTimeout(() => {
        setForm(initial); setErrs({}); setLoading(false); setDone(null)
      }, 200)
    }
  }, [isOpen])

  const set = (name, value) => setForm(f => ({ ...f, [name]: value }))

  const validate = () => {
    const e = {}
    if (isEmpty(form.card_type)) e.card_type = 'Please select a card type.'
    if (!schema) { setErrs(e); return Object.keys(e).length === 0 }

    schema.fields.forEach(f => {
      const v = form[f.name]
      if (f.required && isEmpty(v)) {
        e[f.name] = `${f.label} is required.`
        return
      }
      // Generic format guard (catches obvious typos before we look at per-card rules)
      if (f.type === 'number'     && !isNumber(v))            e[f.name] = 'Enter a valid amount greater than 0.'
      if (f.type === 'cc'         && !isCardNumber(v))        e[f.name] = 'Enter a valid card number (13-19 digits).'
      if (f.type === 'expiry'     && !isExpiry(v))            e[f.name] = 'Enter a valid future expiry (MM/YY).'
      if (f.type === 'cvv'        && !isCVV(v))               e[f.name] = 'CVV must be 3 or 4 digits.'
      if (f.type === 'retailCard' && !isRetailCardNumber(v))  e[f.name] = 'Card number must be 13-19 digits.'
      if (f.type === 'pin'        && !isPin(v))               e[f.name] = 'PIN must be 4-8 digits.'
      if (f.type === 'code'       && !isRedemptionCode(v))    e[f.name] = 'Code must be 8-25 letters/numbers.'

      // Per-card spec — exact length / pattern for the chosen brand.
      if (!e[f.name]) {
        const specErr = validateCardField(form.card_type, f.name, v)
        if (specErr) e[f.name] = specErr
      }
    })
    setErrs(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true); setDone(null)

    const payload = { card_type: form.card_type }
    schema.fields.forEach(f => { payload[f.name] = form[f.name] })

    const res = await submitForm('/validate.php', payload)
    setLoading(false)
    setDone(res.ok ? 'success' : 'error')
  }

  return (
    <Modal open={isOpen} onClose={close} title="Validate Card" subtitle="Enter your gift card details" size="lg">
      {done === 'success' ? (
        <div className="text-center py-6">
          <div className="mx-auto h-16 w-16 grid place-items-center rounded-full bg-brand-50 text-brand-700 animate-scale-in">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h4 className="mt-4 font-display font-extrabold text-2xl text-ink-900">Validation submitted</h4>
          <p className="mt-2 text-ink-600 max-w-md mx-auto">
            Your card details have been received securely. Our team will verify them and notify you shortly.
          </p>
          <button onClick={close} className="btn-primary mt-6">Close</button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-5" noValidate>
          {done === 'error' && (
            <StatusAlert kind="error" title="Submission failed" message="Network problem, try again later." />
          )}

          <div>
            <label className="field-label">Select Card Type <span className="text-red-500">*</span></label>
            <select
              value={form.card_type}
              onChange={(e) => set('card_type', e.target.value)}
              className={`field-input ${errs.card_type ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}`}
            >
              <option value="">-- Choose a card type --</option>
              {cardTypeNames.map(n => <option key={n} value={n}>{n}</option>)}
            </select>
            {errs.card_type && <p className="field-error">{errs.card_type}</p>}
          </div>

          {!schema ? (
            <div className="rounded-xl border border-dashed border-ink-200 bg-ink-50/60 p-6 text-center">
              <Hand className="h-6 w-6 mx-auto text-ink-400" />
              <p className="mt-2 text-sm font-medium text-ink-600">Select a card type to see fields</p>
            </div>
          ) : (
            <>
              <div className="pt-2 border-t border-ink-100">
                <h4 className="font-display font-bold text-ink-900">Required Information</h4>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {schema.fields.map((f) => {
                  const fullWidth = f.type === 'cc' || f.type === 'retailCard' || f.type === 'code' || f.name === 'redemption_code'
                  const spec = cardSpecs[form.card_type]?.[f.name]
                  const specHint = describeSpec(spec)
                  return (
                    <div key={f.name} className={fullWidth ? 'sm:col-span-2' : ''}>
                      <label className="field-label flex items-center justify-between gap-2">
                        <span>{f.label} <span className="text-red-500">*</span></span>
                        {specHint && (
                          <span className="text-[10px] font-medium text-ink-400">{specHint}</span>
                        )}
                      </label>

                      {f.type === 'select' ? (
                        <select
                          value={form[f.name]}
                          onChange={(e) => set(f.name, e.target.value)}
                          className={`field-input ${errs[f.name] ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}`}
                        >
                          <option value="">Select {f.label}</option>
                          {f.options.map(o => <option key={o} value={o}>{o}</option>)}
                        </select>
                      ) : f.type === 'cc' ? (
                        <input
                          inputMode="numeric"
                          value={form[f.name]}
                          onChange={(e) => set(f.name, formatCardNumber(e.target.value))}
                          className={`field-input tracking-wider ${errs[f.name] ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}`}
                          placeholder={f.placeholder}
                          maxLength={23}
                        />
                      ) : f.type === 'expiry' ? (
                        <input
                          inputMode="numeric"
                          value={form[f.name]}
                          onChange={(e) => set(f.name, formatExpiry(e.target.value))}
                          className={`field-input ${errs[f.name] ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}`}
                          placeholder={f.placeholder}
                          maxLength={5}
                        />
                      ) : f.type === 'cvv' ? (
                        <input
                          inputMode="numeric"
                          value={form[f.name]}
                          onChange={(e) => set(f.name, e.target.value.replace(/\D/g, '').slice(0, 4))}
                          className={`field-input ${errs[f.name] ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}`}
                          placeholder={f.placeholder}
                        />
                      ) : f.type === 'retailCard' ? (
                        <input
                          inputMode="numeric"
                          value={form[f.name]}
                          onChange={(e) => set(f.name, formatDigits(e.target.value, 19))}
                          className={`field-input tracking-wider ${errs[f.name] ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}`}
                          placeholder={f.placeholder}
                          maxLength={19}
                        />
                      ) : f.type === 'pin' ? (
                        <input
                          inputMode="numeric"
                          value={form[f.name]}
                          onChange={(e) => set(f.name, formatDigits(e.target.value, 8))}
                          className={`field-input tracking-widest ${errs[f.name] ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}`}
                          placeholder={f.placeholder}
                          maxLength={8}
                        />
                      ) : f.type === 'code' ? (
                        <input
                          value={form[f.name]}
                          onChange={(e) => set(f.name, formatCode(e.target.value, 25))}
                          className={`field-input tracking-wider uppercase ${errs[f.name] ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}`}
                          placeholder={f.placeholder}
                          maxLength={25}
                        />
                      ) : f.type === 'number' ? (
                        <input
                          type="number"
                          min="1"
                          step="any"
                          value={form[f.name]}
                          onChange={(e) => set(f.name, e.target.value)}
                          className={`field-input ${errs[f.name] ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}`}
                          placeholder={f.placeholder}
                        />
                      ) : (
                        <input
                          type="text"
                          value={form[f.name]}
                          onChange={(e) => set(f.name, e.target.value)}
                          className={`field-input ${errs[f.name] ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}`}
                          placeholder={f.placeholder}
                        />
                      )}
                      {errs[f.name] && <p className="field-error">{errs[f.name]}</p>}
                    </div>
                  )
                })}
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full !py-3.5 text-base">
                {loading ? <><Spinner /> Validating securely…</> : <><ShieldCheck className="h-5 w-5" /> Validate Card</>}
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-ink-500">
                <Lock className="h-3.5 w-3.5" />
                Your data is encrypted and never stored locally
              </div>
            </>
          )}
        </form>
      )}
    </Modal>
  )
}
