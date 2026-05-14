import { Award, Users, Target, Sparkles, ShieldCheck } from 'lucide-react'

const stats = [
  { value: '2M+', label: 'Happy Customers' },
  { value: '500+', label: 'Premium Brands' },
  { value: '99.9%', label: 'Uptime' },
  { value: '24/7', label: 'Support' },
]

const values = [
  { icon: ShieldCheck, title: 'Security First', desc: 'Every decision we make weighs the safety of our customers first.' },
  { icon: Sparkles,    title: 'Delightful Experience', desc: 'Beautiful, simple, and lightning-fast — by design.' },
  { icon: Users,       title: 'Customer Obsession', desc: 'We exist to serve our customers. Period.' },
  { icon: Target,      title: 'Relentless Quality', desc: 'We obsess over the smallest details to deliver the best.' },
]

export default function About() {
  return (
    <section className="section">
      <div className="container-wide">
        <div className="max-w-3xl">
          <span className="chip"><Award className="h-3.5 w-3.5" /> About Card Validity</span>
          <h1 className="section-title mt-4">A modern way to gift, validated.</h1>
          <p className="section-sub">We're building the most trusted, beautiful, and easy-to-use platform for digital gift cards — because gifting should feel as good as receiving.</p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map(s => (
            <div key={s.label} className="card p-6 text-center">
              <div className="font-display font-extrabold text-3xl gradient-text">{s.value}</div>
              <div className="text-sm text-ink-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-2">
            <h2 className="font-display font-extrabold text-3xl text-ink-900">Our Values</h2>
            <p className="mt-3 text-ink-600">The principles guiding every product decision we make.</p>
          </div>
          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-5">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card p-6">
                <div className="h-11 w-11 rounded-xl bg-brand-50 text-brand-700 grid place-items-center"><Icon className="h-5 w-5" /></div>
                <h3 className="mt-4 font-display font-bold text-lg">{title}</h3>
                <p className="text-sm text-ink-600 mt-1">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="careers" className="mt-20 card p-8 sm:p-10">
          <h2 className="font-display font-extrabold text-2xl text-ink-900">Careers</h2>
          <p className="mt-3 text-ink-600 max-w-2xl">We're growing fast and looking for thoughtful, kind, talented people to join us. If you love beautiful products and care about doing things the right way, we'd love to hear from you.</p>
        </div>

        <div id="press" className="mt-8 card p-8 sm:p-10">
          <h2 className="font-display font-extrabold text-2xl text-ink-900">Press</h2>
          <p className="mt-3 text-ink-600 max-w-2xl">For press inquiries, brand assets, and media kits, please reach out via our contact page.</p>
        </div>
      </div>
    </section>
  )
}
