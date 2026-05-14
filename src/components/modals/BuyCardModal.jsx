import { useEffect, useState } from 'react'
import Modal from '../ui/Modal.jsx'
import Spinner from '../ui/Spinner.jsx'
import StatusAlert from '../ui/StatusAlert.jsx'
import { useModal } from '../../context/ModalContext.jsx'
import { isEmpty, isEmail, isNumber } from '../../utils/validation.js'
import { submitForm } from '../../utils/api.js'
import { CheckCircle2, Gift, Lock, ShoppingBag } from 'lucide-react'

const initial = {
  card_type: '',
  amount: '',
  currency: 'USD',
  quantity: 1,
  recipient_email: '',
  buyer_name: '',
}

const AMOUNTS = [25, 50, 100, 200, 500]

export default function BuyCardModal() {
  const { openModal, close, buyCard } = useModal()
  const isOpen = openModal === 'buy'

  const [form, setForm] = useState(initial)
  const [errs, setErrs] = useState({})
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(null)

  useEffect(() => {
    if (isOpen && buyCard) {
      setForm({ ...initial, card_type: buyCard.name, amount: String(buyCard.starting) })
    }
    if (!isOpen) {
      setTimeout(() => { setForm(initial); setErrs({}); setLoading(false); setDone(null) }, 200)
    }
  }, [isOpen, buyCard])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const validate = () => {
    const e = {}
    if (isEmpty(form.card_type)) e.card_type = 'Card type is required.'
    if (!isNumber(form.amount)) e.amount = 'Choose or enter a valid amount.'
    if (isEmpty(form.currency)) e.currency = 'Currency is required.'
    if (!Number(form.quantity) || Number(form.quantity) < 1) e.quantity = 'Quantity must be at least 1.'
    if (isEmpty(form.recipient_email)) e.recipient_email = 'Recipient email is required.'
    else if (!isEmail(form.recipient_email)) e.recipient_email = 'Enter a valid email.'
    if (isEmpty(form.buyer_name)) e.buyer_name = 'Your name is required.'
    setErrs(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true); setDone(null)
    const res = await submitForm('/buy-card.php', form)
    setLoading(false)
    setDone(res.ok ? 'success' : 'error')
  }

  const total = (Number(form.amount) || 0) * (Number(form.quantity) || 1)

  return (
    <Modal open={isOpen} onClose={close} title="Buy Gift Card" subtitle={buyCard ? `${buyCard.name} · digital delivery` : 'Choose your card and amount'} size="lg">
      {done === 'success' ? (
        <div className="text-center py-6">
          <div className="mx-auto h-16 w-16 grid place-items-center rounded-full bg-brand-50 text-brand-700">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h4 className="mt-4 font-display font-extrabold text-2xl text-ink-900">Order received</h4>
          <p className="mt-2 text-ink-600 max-w-md mx-auto">
            Your gift card request has been placed. We've emailed a confirmation to <b>{form.recipient_email}</b>.
          </p>
          <button onClick={close} className="btn-primary mt-6">Done</button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-5" noValidate>
          {done === 'error' && <StatusAlert kind="error" title="Submission failed" message="Network problem, try again later." />}

          {buyCard && (
            <div className={`rounded-2xl p-5 text-white bg-gradient-to-br ${buyCard.color} shadow-soft flex items-center justify-between`}>
              <div>
                <div className="text-xs/4 uppercase tracking-widest opacity-80">Gift Card</div>
                <div className="font-display font-extrabold text-2xl mt-1">{buyCard.name}</div>
                <div className="text-sm opacity-90 mt-1">Starting at ${buyCard.starting}</div>
              </div>
              <Gift className="h-10 w-10 opacity-90" />
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
            <div className={buyCard ? 'sm:col-span-2' : ''}>
              <label className="field-label">Card Type <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={form.card_type}
                onChange={(e) => set('card_type', e.target.value)}
                className={`field-input ${errs.card_type ? 'border-red-400' : ''}`}
                placeholder="e.g. Amazon, Apple, Steam"
                readOnly={!!buyCard}
              />
              {errs.card_type && <p className="field-error">{errs.card_type}</p>}
            </div>

            <div className="sm:col-span-2">
              <label className="field-label">Amount <span className="text-red-500">*</span></label>
              <div className="flex flex-wrap gap-2 mb-2">
                {AMOUNTS.map(a => (
                  <button
                    type="button"
                    key={a}
                    onClick={() => set('amount', String(a))}
                    className={`px-3.5 py-2 rounded-lg text-sm font-semibold border transition ${
                      String(form.amount) === String(a)
                        ? 'bg-brand-600 text-white border-brand-600'
                        : 'bg-white text-ink-700 border-ink-200 hover:border-brand-400'
                    }`}
                  >
                    ${a}
                  </button>
                ))}
              </div>
              <input
                type="number"
                min="1"
                value={form.amount}
                onChange={(e) => set('amount', e.target.value)}
                className={`field-input ${errs.amount ? 'border-red-400' : ''}`}
                placeholder="Or enter a custom amount"
              />
              {errs.amount && <p className="field-error">{errs.amount}</p>}
            </div>

            <div>
              <label className="field-label">Currency <span className="text-red-500">*</span></label>
              <select
                value={form.currency}
                onChange={(e) => set('currency', e.target.value)}
                className={`field-input ${errs.currency ? 'border-red-400' : ''}`}
              >
                {['USD','EUR','GBP','CAD','AUD'].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {errs.currency && <p className="field-error">{errs.currency}</p>}
            </div>

            <div>
              <label className="field-label">Quantity <span className="text-red-500">*</span></label>
              <input
                type="number"
                min="1"
                value={form.quantity}
                onChange={(e) => set('quantity', e.target.value)}
                className={`field-input ${errs.quantity ? 'border-red-400' : ''}`}
              />
              {errs.quantity && <p className="field-error">{errs.quantity}</p>}
            </div>

            <div className="sm:col-span-2">
              <label className="field-label">Your Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={form.buyer_name}
                onChange={(e) => set('buyer_name', e.target.value)}
                className={`field-input ${errs.buyer_name ? 'border-red-400' : ''}`}
                placeholder="Full name"
              />
              {errs.buyer_name && <p className="field-error">{errs.buyer_name}</p>}
            </div>

            <div className="sm:col-span-2">
              <label className="field-label">Recipient Email <span className="text-red-500">*</span></label>
              <input
                type="email"
                value={form.recipient_email}
                onChange={(e) => set('recipient_email', e.target.value)}
                className={`field-input ${errs.recipient_email ? 'border-red-400' : ''}`}
                placeholder="recipient@example.com"
              />
              {errs.recipient_email && <p className="field-error">{errs.recipient_email}</p>}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-ink-50 px-4 py-3">
            <div className="text-sm text-ink-600">Order total</div>
            <div className="font-display font-extrabold text-2xl text-brand-700">${total.toFixed(2)}</div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full !py-3.5 text-base">
            {loading ? <><Spinner /> Processing order…</> : <><ShoppingBag className="h-5 w-5" /> Confirm Purchase</>}
          </button>

          <div className="flex items-center justify-center gap-2 text-xs text-ink-500">
            <Lock className="h-3.5 w-3.5" />
            Secure checkout · 256-bit SSL · PCI DSS compliant
          </div>
        </form>
      )}
    </Modal>
  )
}
