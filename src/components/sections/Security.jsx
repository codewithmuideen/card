import { ShieldCheck, Lock, EyeOff, BadgeCheck, Activity, Database } from 'lucide-react'

const items = [
  { icon: ShieldCheck, title: 'Bank-Level Encryption', desc: 'Your data is protected with 256-bit SSL/TLS encryption end-to-end.' },
  { icon: Lock,        title: 'Secure Transactions', desc: 'PCI DSS Level 1 compliant payment processing for every order.' },
  { icon: EyeOff,      title: 'Privacy First',         desc: 'We never store or share your personal information with third parties.' },
  { icon: BadgeCheck,  title: 'Verified & Trusted',    desc: 'Industry-leading security certifications, audits, and reviews.' },
  { icon: Activity,    title: 'Real-time Monitoring',  desc: 'Advanced fraud detection systems guarding every interaction.' },
  { icon: Database,    title: 'Zero Data Breach',      desc: 'A perfect security track record since the company was founded.' },
]

export default function Security() {
  return (
    <section className="section bg-white" id="security">
      <div className="container-wide">
        <div className="text-center mx-auto max-w-3xl">
          <span className="chip"><ShieldCheck className="h-3.5 w-3.5" /> Trust & Safety</span>
          <h2 className="section-title mt-4">Your Security is Our Priority</h2>
          <p className="section-sub mx-auto">
            We employ industry-leading security measures to protect your data and ensure safe transactions, every single time.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card p-6 group hover:-translate-y-1 hover:shadow-premium transition-all duration-300 border-ink-100/80">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 grid place-items-center text-white shadow-glow group-hover:scale-105 transition">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display font-bold text-lg text-ink-900">{title}</h3>
              <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl p-8 sm:p-10 text-white bg-gradient-to-r from-brand-700 via-brand-600 to-accent-600 shadow-premium relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, white, transparent 40%), radial-gradient(circle at 80% 70%, white, transparent 40%)' }} />
          <div className="relative max-w-3xl mx-auto text-center">
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl">Our Security Commitment</h3>
            <p className="mt-3 text-white/90">
              We invest continuously in state-of-the-art security infrastructure to ensure your
              transactions are completely safe and your data remains private.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
