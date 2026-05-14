import Hero from '../components/sections/Hero.jsx'
import Security from '../components/sections/Security.jsx'
import Features from '../components/sections/Features.jsx'
import Reviews from '../components/sections/Reviews.jsx'
import SpecialOffer from '../components/sections/SpecialOffer.jsx'
import FAQ from '../components/sections/FAQ.jsx'
import ValidateCTA from '../components/sections/ValidateCTA.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <Security />
      <ValidateCTA />
      <Features />
      <Reviews />
      <SpecialOffer />
      <FAQ />
    </>
  )
}
