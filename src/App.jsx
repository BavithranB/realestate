import { useEffect, useState } from 'react'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import ServicesSection from './sections/ServicesSection'
import FeaturedPropertiesSection from './sections/FeaturedPropertiesSection'
import WhyChooseUsSection from './sections/WhyChooseUsSection'
import TestimonialsSection from './sections/TestimonialsSection'
import GallerySection from './sections/GallerySection'
import ContactSection from './sections/ContactSection'
import Footer from './sections/Footer'
import { galleryImages, heroSlides, siteStats, testimonials } from './data/siteData'

function App() {
  const [theme, setTheme] = useState(() => window.localStorage.getItem('estate-theme') || 'dark')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false)
    }, 1600)

    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    window.localStorage.setItem('estate-theme', theme)
  }, [theme])

  if (isLoading) {
    return <Loader />
  }

  return (
    <div className="bg-white text-stone-900 transition-colors duration-500 dark:bg-[#050505] dark:text-white">
      <Navbar theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main className="overflow-hidden">
        <HeroSection slides={heroSlides} />
        <AboutSection stats={siteStats} />
        <ServicesSection />
        <FeaturedPropertiesSection />
        <WhyChooseUsSection />
        <TestimonialsSection testimonials={testimonials} />
        <GallerySection images={galleryImages} />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

export default App
