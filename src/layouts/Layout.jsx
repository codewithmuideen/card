import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import CookieConsent from '../components/CookieConsent.jsx'
import ValidateCardModal from '../components/modals/ValidateCardModal.jsx'
import BuyCardModal from '../components/modals/BuyCardModal.jsx'
import SignInModal from '../components/modals/SignInModal.jsx'
import SignUpModal from '../components/modals/SignUpModal.jsx'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' in window ? 'auto' : 'auto' }) }, [pathname])

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CookieConsent />
      <ValidateCardModal />
      <BuyCardModal />
      <SignInModal />
      <SignUpModal />
    </div>
  )
}
