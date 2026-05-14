import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Lock, CheckCircle2, X, Star, CreditCard } from 'lucide-react'
import { findCardBySlug, giftCards } from '../data/giftCards.js'
import {
  isEmail, isEmpty, isCardNumber, isCVV, isExpiry,
  formatCardNumber, formatExpiry, isNumber,
} from '../utils/validation.js'
import { submitForm } from '../utils/api.js'
import Spinner from '../components/ui/Spinner.jsx'
import StatusAlert from '../components/ui/StatusAlert.jsx'

const initial = {
  cardholder: '',
  card_number: '',
  expiry: '',
  cvv: '',
  billing_address: '',
  city: '',
  zip: '',
  email: '',
  amount: '',
}

const TAX_RATE = 0.08

export default function Checkout() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const product = findCardBySlug(slug) || giftCards[0]
  const [form, setForm] = useState({ ...initial, amount: String(product.starting) })
  const [errs, setErrs] = useState({})
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(null)

  useEffect(() => {
    setForm(f => ({ ...f, amount: String(product.starting) }))
  }, [product.starting])

  const subtotal = Number(form.amount) || 0
  const tax = +(subtotal * TAX_RATE).toFixed(2)
  const total = +(subtotal + tax).toFixed(2)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const validate = () => {
    const e = {}
    if (isEmpty(form.cardholder)) e.cardholder = 'Cardholder name is required.'
    if (!isCardNumber(form.card_number)) e.card_number = 'Enter a valid card number.'
    if (!isExpiry(form.expiry)) e.expiry = 'Enter a valid future expiry (MM/YY).'
    if (!isCVV(form.cvv)) e.cvv = 'CVV must be 3 or 4 digits.'
    if (isEmpty(form.billing_address)) e.billing_address = 'Billing address is required.'
    if (isEmpty(form.city)) e.city = 'City is required.'
    if (isEmpty(form.zip)) e.zip = 'ZIP code is required.'
    if (isEmpty(form.email) || !isEmail(form.email)) e.email = 'Enter a valid email.'
    if (!isNumber(form.amount)) e.amount = 'Amount must be greater than 0.'
    setErrs(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true); setDone(null)
    const res = await submitForm('/buy-card.php', {
      card_type: product.name, ...form, subtotal, tax, total,
    })
    setLoading(false)
    setDone(res.ok ? 'success' : 'error')
  }

  return (
    <section className="bg-ink-50/60 min-h-screen">
      <div className="bg-white border-b border-ink-100">
        <div className="container-wide py-6 flex items-center justify-between">
          <Link to="/buy-cards" className="inline-flex items-center gap-2 text-brand-700 font-semibold hover:text-brand-800">
            <ArrowLeft className="h-4 w-4" /> Back to Shop
          </Link>
        </div>
        <div className="container-wide pb-6">
          <h1 className="font-display font-extrabold text-3xl text-brand-700">Checkout</h1>
        </div>
      </div>

      <div className="container-wide py-10 grid lg:grid-cols-3 gap-8">
        <form onSubmit={onSubmit} className="lg:col-span-2 card p-6 sm:p-8" noValidate>
          <h2 className="font-display font-extrabold text-2xl text-ink-900">Payment Information</h2>

          {done === 'error' && <div className="mt-4"><StatusAlert kind="error" title="Submission failed" message="Network problem, try again later." /></div>}
          {done === 'success' && <div className="mt-4"><StatusAlert kind="success" title="Order received" message="Check your email for confirmation." /></div>}

          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="field-label">Cardholder Name</label>
              <input type="text" value={form.cardholder} onChange={e => set('cardholder', e.target.value)}
                className={`field-input ${errs.cardholder ? 'border-red-400' : ''}`} placeholder="John Doe" />
              {errs.cardholder && <p className="field-error">{errs.cardholder}</p>}
            </div>

            <div className="sm:col-span-2">
              <label className="field-label">Card Number</label>
              <input inputMode="numeric" value={form.card_number} onChange={e => set('card_number', formatCardNumber(e.target.value))}
                className={`field-input tracking-wider ${errs.card_number ? 'border-red-400' : ''}`} placeholder="1234 5678 9012 3456" maxLength={23} />
              {errs.card_number && <p className="field-error">{errs.card_number}</p>}
            </div>

            <div>
              <label className="field-label">Expiry Date</label>
              <input inputMode="numeric" value={form.expiry} onChange={e => set('expiry', formatExpiry(e.target.value))}
                className={`field-input ${errs.expiry ? 'border-red-400' : ''}`} placeholder="MM/YY" maxLength={5} />
              {errs.expiry && <p className="field-error">{errs.expiry}</p>}
            </div>
            <div>
              <label className="field-label">CVV</label>
              <input inputMode="numeric" value={form.cvv} onChange={e => set('cvv', e.target.value.replace(/\D/g,'').slice(0,4))}
                className={`field-input ${errs.cvv ? 'border-red-400' : ''}`} placeholder="123" />
              {errs.cvv && <p className="field-error">{errs.cvv}</p>}
            </div>

            <div className="sm:col-span-2">
              <label className="field-label">Billing Address</label>
              <input type="text" value={form.billing_address} onChange={e => set('billing_address', e.target.value)}
                className={`field-input ${errs.billing_address ? 'border-red-400' : ''}`} placeholder="123 Main Street" />
              {errs.billing_address && <p className="field-error">{errs.billing_address}</p>}
            </div>

            <div>
              <label className="field-label">City</label>
              <input type="text" value={form.city} onChange={e => set('city', e.target.value)}
                className={`field-input ${errs.city ? 'border-red-400' : ''}`} placeholder="New York" />
              {errs.city && <p className="field-error">{errs.city}</p>}
            </div>
            <div>
              <label className="field-label">Zip Code</label>
              <input type="text" value={form.zip} onChange={e => set('zip', e.target.value)}
                className={`field-input ${errs.zip ? 'border-red-400' : ''}`} placeholder="10001" />
              {errs.zip && <p className="field-error">{errs.zip}</p>}
            </div>

            <div className="sm:col-span-2">
              <label className="field-label">Email (for receipt)</label>
              <input type="email" value={form.email} onChange={e => set('email', e.target.value)}
                className={`field-input ${errs.email ? 'border-red-400' : ''}`} placeholder="you@example.com" />
              {errs.email && <p className="field-error">{errs.email}</p>}
            </div>

            <div className="sm:col-span-2">
              <label className="field-label">Amount</label>
              <input type="number" min="1" value={form.amount} onChange={e => set('amount', e.target.value)}
                className={`field-input ${errs.amount ? 'border-red-400' : ''}`} />
              {errs.amount && <p className="field-error">{errs.amount}</p>}
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full !py-4 text-base mt-6 bg-gradient-to-r from-brand-600 to-cyan-600">
            {loading ? <><Spinner /> Processing securely…</> : <><CreditCard className="h-5 w-5" /> Complete Purchase · ${total.toFixed(2)}</>}
          </button>

          <div className="mt-3 flex items-center justify-center gap-2 text-xs text-ink-500">
            <Lock className="h-3.5 w-3.5" /> Your payment information is secure and encrypted
          </div>
        </form>

        <aside className="card p-6 sm:p-8 h-fit">
          <h3 className="font-display font-extrabold text-xl text-ink-900">Order Summary</h3>
          <div className="mt-4 rounded-xl border border-ink-100 p-5">
            <div className="flex items-start justify-between">
              <div className={`h-12 w-14 rounded-lg bg-gradient-to-br ${product.color} grid place-items-center text-white`}>
                <CreditCard className="h-5 w-5" />
              </div>
              <button onClick={() => navigate('/buy-cards')} className="text-ink-400 hover:text-ink-700" aria-label="Remove">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3 font-display font-extrabold text-ink-900">{product.name} Gift Card</div>
            <div className="flex items-center gap-1 text-xs text-ink-500 mt-1">
              <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold text-ink-700">{product.rating}</span>
              <span>({product.reviews} reviews)</span>
            </div>
            <p className="mt-2 text-sm text-ink-600">A perfect gift for any {product.name} fan</p>
          </div>

          <div className="mt-5 space-y-2 text-sm">
            <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
            <Row label="Tax (8%)" value={`$${tax.toFixed(2)}`} />
            <div className="border-t border-ink-100 pt-3 flex items-center justify-between">
              <div className="font-semibold text-ink-900">Total</div>
              <div className="font-display font-extrabold text-2xl text-brand-700">${total.toFixed(2)}</div>
            </div>
          </div>

          <div className="mt-5 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-800 flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 mt-0.5" />
            <div>
              <div className="font-semibold">Secure Payment</div>
              <div className="text-emerald-700/90">Your payment is protected by industry-leading security standards.</div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-ink-600">{label}</span>
      <span className="font-semibold text-ink-900">{value}</span>
    </div>
  )
}
