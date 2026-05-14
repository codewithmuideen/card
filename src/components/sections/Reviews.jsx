import { Star, Quote } from 'lucide-react'

const reviews = [
  { name: 'Sophia Brown',     stars: 4, text: 'Love the variety. Sent gift cards to all my friends this year!' },
  { name: 'Nicholas Davis',   stars: 5, text: 'The best platform for sending digital gifts. Fast and reliable!' },
  { name: 'Victoria Smith',   stars: 5, text: 'Incredible experience! Everything is so simple and straightforward.' },
  { name: 'Brandon Miller',   stars: 4, text: 'Great platform with a wide selection of brands. Highly recommended!' },
  { name: 'Olivia Garcia',    stars: 5, text: 'Finally found a trustworthy site for gift cards. Love it!' },
  { name: 'Kevin Wilson',     stars: 5, text: 'Excellent service and fast delivery. Will be back for more!' },
  { name: 'Michelle Rodriguez', stars: 5, text: 'This is the easiest way to send gifts. Absolutely love it!' },
  { name: 'Daniel Thompson',  stars: 4, text: 'Clean interface, fair prices and quick redemption.' },
]

function Avatar({ name }) {
  const letter = name.charAt(0)
  return (
    <div className="h-11 w-11 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-white grid place-items-center font-display font-bold">
      {letter}
    </div>
  )
}

export default function Reviews() {
  return (
    <section className="section bg-white">
      <div className="container-wide">
        <div className="text-center mx-auto max-w-3xl">
          <span className="chip">Customer Reviews</span>
          <h2 className="section-title mt-4">Loved by millions worldwide</h2>
          <p className="section-sub mx-auto">See what our happy customers have to say about their experience.</p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((r) => (
            <div key={r.name} className="card p-6 relative hover:-translate-y-1 transition">
              <Quote className="absolute right-5 top-5 h-7 w-7 text-brand-100" />
              <div className="flex items-center gap-3">
                <Avatar name={r.name} />
                <div>
                  <div className="font-semibold text-ink-900">{r.name}</div>
                  <div className="flex items-center gap-0.5 mt-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-3.5 w-3.5 ${i < r.stars ? 'fill-yellow-400 text-yellow-400' : 'text-ink-200'}`} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm text-ink-600 leading-relaxed">"{r.text}"</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto text-center">
          <div>
            <div className="font-display font-extrabold text-3xl gradient-text">50K+</div>
            <div className="text-sm text-ink-500 mt-1">Happy Customers</div>
          </div>
          <div>
            <div className="font-display font-extrabold text-3xl gradient-text">4.8 ★</div>
            <div className="text-sm text-ink-500 mt-1">Average Rating</div>
          </div>
          <div>
            <div className="font-display font-extrabold text-3xl gradient-text">100%</div>
            <div className="text-sm text-ink-500 mt-1">Secure & Verified</div>
          </div>
        </div>
      </div>
    </section>
  )
}
