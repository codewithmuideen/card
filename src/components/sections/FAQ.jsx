import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

const faqs = [
  { q: 'How does Card Validity work?',
    a: 'Choose a card type, enter the required details, and we will verify the card balance and status in real-time. The whole flow is encrypted end-to-end.' },
  { q: 'Is my information secure?',
    a: 'Yes. We use 256-bit SSL/TLS encryption and follow PCI DSS Level 1 standards. We never store sensitive card information locally.' },
  { q: 'Which gift cards do you support?',
    a: 'We support 500+ brands including Amazon, Apple, Google Play, Steam, PlayStation, Xbox, Sephora, Nike, Adidas, Visa/Mastercard prepaid, and many more.' },
  { q: 'How fast is the delivery for purchased cards?',
    a: 'Most purchases are delivered to the recipient instantly. In rare cases of additional verification, delivery may take up to a few hours.' },
  { q: 'Can I get a refund if validation fails?',
    a: 'Yes. If a card cannot be validated due to issues on our side, we will refund the validation fee in full. Contact support for assistance.' },
  { q: 'Do you provide customer support?',
    a: 'Absolutely. Our team is available 24/7 via chat and email to help with any questions or concerns you may have.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section bg-white" id="faq">
      <div className="container-wide grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2">
          <span className="chip"><HelpCircle className="h-3.5 w-3.5" /> FAQ</span>
          <h2 className="section-title mt-4">Frequently asked questions</h2>
          <p className="section-sub">Quick answers to the things people ask us most. Can't find what you're looking for? <a href="/contact" className="text-brand-700 font-semibold">Contact us</a>.</p>
        </div>

        <div className="lg:col-span-3 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = i === open
            return (
              <div key={f.q} className={`card overflow-hidden transition-all ${isOpen ? 'shadow-soft border-brand-200' : ''}`}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-semibold text-ink-900">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 text-ink-500 transition-transform ${isOpen ? 'rotate-180 text-brand-700' : ''}`} />
                </button>
                <div className={`grid transition-all duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 text-sm text-ink-600 leading-relaxed">{f.a}</div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
