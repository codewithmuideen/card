import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, ShieldCheck, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="mt-20 bg-ink-950 text-ink-200">
      <div className="container-wide py-16 grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <img src="/images/card_favicon.png" alt="" className="h-10 w-10" />
            <div>
              <div className="font-display font-extrabold text-xl text-white">Card Validity</div>
              <div className="text-xs text-ink-400">Secure gift card platform</div>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-ink-300 max-w-md">
            The easiest, safest way to verify and purchase digital gift cards. Trusted by
            millions, protected by bank-grade encryption.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="h-9 w-9 grid place-items-center rounded-lg bg-ink-900 hover:bg-brand-700 transition">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Company</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/about" className="hover:text-brand-300">About</Link></li>
            <li><Link to="/about#careers" className="hover:text-brand-300">Careers</Link></li>
            <li><Link to="/about#press" className="hover:text-brand-300">Press</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Support</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/contact" className="hover:text-brand-300">Help Center</Link></li>
            <li><Link to="/contact" className="hover:text-brand-300">Contact Us</Link></li>
            <li><Link to="/contact#faqs" className="hover:text-brand-300">FAQs</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Legal</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/legal/privacy" className="hover:text-brand-300">Privacy Policy</Link></li>
            <li><Link to="/legal/terms" className="hover:text-brand-300">Terms of Service</Link></li>
            <li><Link to="/legal/cookies" className="hover:text-brand-300">Cookie Policy</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-900">
        <div className="container-wide py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-400">
          <div>© {new Date().getFullYear()} Card Validity. All rights reserved.</div>
          <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand-400" /> PCI DSS Level 1 · 256-bit SSL</div>
        </div>
      </div>
    </footer>
  )
}
