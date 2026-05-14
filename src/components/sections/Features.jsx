import { Zap, Globe, Headphones, Wallet, Award, Layers } from 'lucide-react'

const features = [
  { icon: Zap,      title: 'Instant Delivery',  desc: 'Cards delivered to inboxes within seconds of purchase confirmation.' },
  { icon: Globe,    title: '500+ Global Brands', desc: 'From Amazon to Xbox — every major retailer and entertainment service.' },
  { icon: Headphones, title: '24/7 Support',     desc: 'A real human is one click away, every hour of every day.' },
  { icon: Wallet,   title: 'Flexible Amounts',   desc: 'Pick from preset values or set custom amounts for any occasion.' },
  { icon: Award,    title: 'Verified Quality',   desc: 'Every card is sourced directly from authorized partners only.' },
  { icon: Layers,   title: 'Seamless Validation', desc: 'Real-time balance checks, validity, and redemption guidance.' },
]

export default function Features() {
  return (
    <section className="section bg-mesh-light" id="features">
      <div className="container-wide">
        <div className="max-w-3xl">
          <span className="chip">Why Card Validity</span>
          <h2 className="section-title mt-4">Built for the modern gifter</h2>
          <p className="section-sub">A premium platform designed to be fast, beautiful, and effortlessly safe — for buying and verifying gift cards.</p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="relative card p-6 overflow-hidden group hover:-translate-y-1 transition-all duration-300">
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br from-brand-100 to-accent-100 opacity-60 group-hover:scale-110 transition-transform" />
              <div className="relative">
                <div className="h-12 w-12 rounded-xl bg-white border border-ink-100 grid place-items-center text-brand-700 shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display font-bold text-lg text-ink-900">{title}</h3>
                <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
