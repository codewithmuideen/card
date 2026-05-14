import { ShieldCheck } from 'lucide-react'
import { useModal } from '../../context/ModalContext.jsx'

export default function ValidateCTA() {
  const { open } = useModal()
  return (
    <section className="py-10">
      <div className="container-wide">
        <div className="flex flex-col items-center text-center">
          <div className="relative h-28 w-28 rounded-full bg-gradient-to-br from-brand-100 to-accent-100 grid place-items-center shadow-soft">
            <div className="absolute inset-0 rounded-full border-2 border-brand-300/40 animate-ping" />
            <ShieldCheck className="h-12 w-12 text-brand-700" />
          </div>
          <button onClick={() => open('validate')} className="btn-primary mt-6 !px-8">
            <ShieldCheck className="h-5 w-5" /> Validate
          </button>
        </div>
      </div>
    </section>
  )
}
