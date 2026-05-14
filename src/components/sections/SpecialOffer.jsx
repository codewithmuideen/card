import { Link } from 'react-router-dom'
import { PartyPopper, ArrowRight } from 'lucide-react'

export default function SpecialOffer() {
  return (
    <section className="section">
      <div className="container-wide">
        <div className="rounded-3xl p-8 sm:p-12 text-white bg-gradient-to-br from-brand-600 via-brand-500 to-accent-500 shadow-premium relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 10% 20%, white, transparent 35%), radial-gradient(circle at 90% 80%, white, transparent 35%)' }} />
          <div className="relative max-w-2xl">
            <div className="inline-flex items-center gap-2 chip !bg-white/15 !text-white !border-white/20">
              <PartyPopper className="h-3.5 w-3.5" /> Special Offer
            </div>
            <h3 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl">Get 10% bonus on your first gift card purchase</h3>
            <p className="mt-3 text-white/85 max-w-xl">Sign up today and we'll add an instant 10% bonus to your very first gift card order. Limited-time welcome perk.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/buy-cards" className="btn-dark !bg-white !text-brand-700 hover:!bg-brand-50 !px-6">
                Claim Your Bonus <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
