import { Link } from 'react-router-dom'
import { ShieldCheck, ArrowRight, Sparkles, BadgeCheck, Star } from 'lucide-react'
import { useModal } from '../../context/ModalContext.jsx'

export default function Hero() {
  const { open } = useModal()

  return (
    <section
      className="relative isolate overflow-hidden text-white"
      style={{
        background:
          'radial-gradient(1200px 600px at 15% 10%, rgba(16,185,129,0.35), transparent 55%),' +
          'radial-gradient(900px 500px at 85% 30%, rgba(20,184,166,0.32), transparent 55%),' +
          'linear-gradient(180deg, #03251f 0%, #0a3d33 55%, #0c6e57 100%)',
      }}
    >
      {/* Decorative ambient blobs + dotted grid */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-brand-400/30 blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-accent-500/25 blur-3xl animate-pulse-slow" style={{ animationDelay: '1.2s' }} />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <div className="container-wide pt-8 sm:pt-12 lg:pt-14 pb-12 sm:pb-16 lg:pb-20 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center relative">
        {/* LEFT */}
        <div className="lg:col-span-6 animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white">
            <Sparkles className="h-3.5 w-3.5 text-brand-300" /> Instant Delivery
          </span>
          <h1 className="mt-4 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
            The Perfect Gift, <br />
            <span className="bg-gradient-to-r from-brand-300 via-accent-300 to-brand-200 bg-clip-text text-transparent">Every Time</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white/75 max-w-xl leading-relaxed">
            Send perfect digital gift cards in seconds. Choose from
            <span className="text-brand-300 font-semibold"> 500+ premium brands </span>
            and make someone's day unforgettable.
          </p>

          <div className="mt-5 sm:mt-6 flex flex-wrap gap-3">
            <button onClick={() => open('validate')} className="btn-primary !px-6 !py-3 text-base shadow-premium">
              <ShieldCheck className="h-5 w-5" /> Validate Card
            </button>
            <Link to="/buy-cards" className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold border border-white/25 bg-white/5 hover:bg-white/10 text-white transition-all">
              Buy Card <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-3 max-w-md gap-4 sm:gap-6">
            <Stat value="500+" label="Top Brands" />
            <Stat value="2M+"  label="Happy Users" />
            <Stat value={<span className="inline-flex items-center">4.9<Star className="ml-1 h-5 w-5 sm:h-6 sm:w-6 fill-brand-300 text-brand-300" /></span>} label="Rating" />
          </div>
        </div>

        {/* RIGHT — overlapping floating cards */}
        <div className="lg:col-span-6 relative">
          <CardStack />
        </div>
      </div>
    </section>
  )
}

function Stat({ value, label }) {
  return (
    <div>
      <div className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl bg-gradient-to-r from-brand-300 to-accent-300 bg-clip-text text-transparent leading-none">
        {value}
      </div>
      <div className="text-xs sm:text-sm text-white/65 mt-1.5 sm:mt-2">{label}</div>
    </div>
  )
}

function CardStack() {
  // Four real-debit-card-sized cards, cascading bottom-left → top-right.
  // Each subsequent card is shifted up & right by a consistent step so they overlap evenly.
  const cards = [
    { label: 'BASIC',     amount: '$10',  tagline: 'Walmart · Target · eBay',     gradient: 'from-indigo-500 via-violet-500 to-purple-600', rotate: '-14deg', delay: '0.75s', floatDelay: '0.4s' },
    { label: 'INSTANT',   amount: '$25',  tagline: 'Starbucks · iTunes · Xbox',  gradient: 'from-sky-500 via-cyan-500 to-blue-600',       rotate: '-5deg',  delay: '0.50s', floatDelay: '0.0s' },
    { label: 'GIFT CARD', amount: '$50',  tagline: 'Amazon · Netflix · Spotify',  gradient: 'from-emerald-500 via-teal-500 to-emerald-600', rotate: '4deg',   delay: '0.25s', floatDelay: '1.0s', featured: true },
    { label: 'PREMIUM',   amount: '$100', tagline: 'Apple · Steam · PlayStation', gradient: 'from-fuchsia-500 via-pink-500 to-rose-500',   rotate: '13deg',  delay: '0.00s', floatDelay: '2.0s' },
  ]

  return (
    <div className="relative mx-auto w-full max-w-[520px] h-[340px] xs:h-[380px] sm:h-[420px] lg:h-[460px]">
      {/* Decorative rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-72 sm:h-80 lg:h-96 w-72 sm:w-80 lg:w-96 rounded-full border-2 border-brand-300/15 animate-spin-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-56 sm:h-64 lg:h-72 w-56 sm:w-64 lg:w-72 rounded-full border border-brand-300/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-48 w-48 rounded-full bg-brand-400/10 blur-2xl" />

      {cards.map((c, i) => (
        <FloatingCard
          key={c.label}
          {...c}
          // Cascade shift: each card moves 12% right and 16% up from the previous one.
          stepX={i * 12}
          stepY={i * 16}
          z={10 + i * 10}
        />
      ))}

      {/* Floating accent dots */}
      <span className="absolute top-6 left-4 h-2 w-2 rounded-full bg-brand-300 animate-pulse" />
      <span className="absolute bottom-8 right-6 h-2 w-2 rounded-full bg-accent-300 animate-pulse" style={{ animationDelay: '0.7s' }} />
      <span className="absolute top-1/2 right-0 h-1.5 w-1.5 rounded-full bg-brand-200 animate-pulse" style={{ animationDelay: '1.3s' }} />
      <span className="absolute bottom-1/3 left-2 h-1.5 w-1.5 rounded-full bg-fuchsia-300 animate-pulse" style={{ animationDelay: '1.8s' }} />
    </div>
  )
}

function FloatingCard({
  label, tagline, amount, gradient = '',
  stepX = 0, stepY = 0, rotate = '0deg', z = 10,
  delay = '0s', floatDelay = '0s', featured = false,
}) {
  // All cards share the SAME size: w-64/72/80 with credit-card 16:10 aspect ratio.
  return (
    <div
      className="group absolute will-change-transform animate-card-in"
      style={{
        '--tw-rotate': rotate,
        transform: `rotate(${rotate})`,
        zIndex: z,
        animationDelay: delay,
        left: `${stepX}%`,
        bottom: `${stepY}%`,
      }}
    >
      <div
        className={`relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br ${gradient}
          w-48 xs:w-52 sm:w-60 lg:w-72 aspect-[16/10]
          shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)]
          transition-shadow duration-500 ease-out
          group-hover:shadow-[0_50px_90px_-20px_rgba(0,0,0,0.7)]
          animate-float-slow`}
        style={{ animationDelay: floatDelay }}
      >
        {/* top sheen */}
        <div className="pointer-events-none absolute -inset-x-1 -top-1 h-20 bg-gradient-to-b from-white/25 to-transparent rounded-t-2xl" />
        {/* hover shimmer sweep */}
        <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"
             style={{ background: 'linear-gradient(120deg, transparent 35%, rgba(255,255,255,0.35) 50%, transparent 65%)' }} />

        <div className="absolute inset-0 p-4 sm:p-5 lg:p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[9px] sm:text-[11px] uppercase tracking-[0.22em] text-white/85 font-semibold">{label}</span>
            {featured && (
              <span className="rounded-full bg-white/15 backdrop-blur-md px-2 py-0.5 text-[8px] sm:text-[9px] font-bold uppercase tracking-wider border border-white/15">
                Featured
              </span>
            )}
          </div>

          <div>
            <div className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight drop-shadow-sm leading-none">
              {amount}
            </div>
            <div className="mt-1.5 sm:mt-2 text-[10px] xs:text-xs sm:text-sm text-white/90 leading-snug">
              {tagline}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-white/90">
              <BadgeCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Verified
            </div>
            <div className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            </div>
          </div>
        </div>

        {/* embossed corner orb */}
        <div className="pointer-events-none absolute -bottom-6 -right-6 h-20 w-20 rounded-full bg-white/10 blur-xl" />
      </div>
    </div>
  )
}
