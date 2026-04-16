import { useEffect, useState } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import Button from '../components/Button'

function HeroSection({ slides }) {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length)
    }, 4500)

    return () => window.clearInterval(timer)
  }, [slides.length])

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <m.img
          key={slides[activeSlide]}
          src={slides[activeSlide]}
          alt="Luxury building"
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1.08 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 z-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      <div className="absolute inset-0 z-0 bg-black/70" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.22),transparent_34%)]" />

      <div className="luxury-grid relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-4 pt-32 pb-16 sm:px-6">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.4em] text-[#d4af37]">
            Builders & Property Management Company
          </p>
          <h1 className="text-5xl font-semibold leading-tight text-white sm:text-7xl">
            Building Dreams. Managing Excellence.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-200">
            Trusted Builders & Property Experts delivering premium development, leasing, and management experiences for modern investors and homeowners.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="#properties">View Properties</Button>
            <Button href="#contact" variant="secondary">
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
