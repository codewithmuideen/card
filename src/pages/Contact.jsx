import { useState } from 'react'
import { Mail, MapPin, Phone, MessageSquare, Send } from 'lucide-react'
import Spinner from '../components/ui/Spinner.jsx'
import StatusAlert from '../components/ui/StatusAlert.jsx'
import { isEmail, isEmpty } from '../utils/validation.js'
import FAQ from '../components/sections/FAQ.jsx'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errs, setErrs] = useState({})
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(null)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const onSubmit = async (e) => {
    e.preventDefault()
    const er = {}
    if (isEmpty(form.name)) er.name = 'Name is required.'
    if (!isEmail(form.email)) er.email = 'Enter a valid email.'
    if (isEmpty(form.message)) er.message = 'Message is required.'
    setErrs(er)
    if (Object.keys(er).length) return
    setLoading(true); setDone(null)
    await new Promise(r => setTimeout(r, 5000))
    setLoading(false)
    setDone('success')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <>
      <section className="section">
        <div className="container-wide">
          <div className="max-w-3xl">
            <span className="chip"><MessageSquare className="h-3.5 w-3.5" /> Contact</span>
            <h1 className="section-title mt-4">We'd love to hear from you</h1>
            <p className="section-sub">Questions, feedback, or partnership ideas? Drop us a note — our team replies within 24 hours.</p>
          </div>

          <div className="mt-12 grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <form onSubmit={onSubmit} className="card p-6 sm:p-8 space-y-4" noValidate>
                {done === 'success' && <StatusAlert kind="success" title="Message sent" message="Thanks — we'll get back to you shortly." />}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="field-label">Your Name</label>
                    <input value={form.name} onChange={e => set('name', e.target.value)} className={`field-input ${errs.name ? 'border-red-400' : ''}`} placeholder="Jane Doe" />
                    {errs.name && <p className="field-error">{errs.name}</p>}
                  </div>
                  <div>
                    <label className="field-label">Email</label>
                    <input type="email" value={form.email} onChange={e => set('email', e.target.value)} className={`field-input ${errs.email ? 'border-red-400' : ''}`} placeholder="you@example.com" />
                    {errs.email && <p className="field-error">{errs.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="field-label">Message</label>
                  <textarea rows={6} value={form.message} onChange={e => set('message', e.target.value)} className={`field-input resize-y ${errs.message ? 'border-red-400' : ''}`} placeholder="Tell us how we can help…" />
                  {errs.message && <p className="field-error">{errs.message}</p>}
                </div>

                <button disabled={loading} className="btn-primary !py-3.5">
                  {loading ? <><Spinner /> Sending…</> : <><Send className="h-4 w-4" /> Send Message</>}
                </button>
              </form>
            </div>

            <aside className="space-y-4">
              <InfoCard icon={Mail}    title="Email"   value="hello@cardvalidity.com" />
              <InfoCard icon={Phone}   title="Phone"   value="+1 (555) 010-9876" />
              <InfoCard icon={MapPin}  title="Address" value="500 Market Street, Suite 200, San Francisco, CA" />
            </aside>
          </div>
        </div>
      </section>

      <div id="faqs">
        <FAQ />
      </div>
    </>
  )
}

function InfoCard({ icon: Icon, title, value }) {
  return (
    <div className="card p-5 flex items-start gap-3">
      <div className="h-11 w-11 rounded-xl bg-brand-50 text-brand-700 grid place-items-center shrink-0">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-widest text-ink-500">{title}</div>
        <div className="mt-0.5 font-semibold text-ink-900">{value}</div>
      </div>
    </div>
  )
}
