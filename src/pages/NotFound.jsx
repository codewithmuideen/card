import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-wide text-center py-20">
        <div className="font-display font-extrabold text-7xl sm:text-9xl gradient-text">404</div>
        <h1 className="mt-4 font-display font-extrabold text-3xl text-ink-900">Page not found</h1>
        <p className="mt-3 text-ink-600 max-w-md mx-auto">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn-primary mt-8"><Home className="h-4 w-4" /> Back home</Link>
      </div>
    </section>
  )
}
