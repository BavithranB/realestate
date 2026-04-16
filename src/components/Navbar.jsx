import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, m } from 'framer-motion'
import ThemeToggle from './ThemeToggle'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Properties', href: '#properties' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-6">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-3 transition-all duration-300 sm:px-6 ${
          scrolled
            ? 'border border-black/10 bg-white/90 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-[#111111]/88'
            : 'bg-transparent'
        }`}
      >
        <a href="#home" className="text-sm font-semibold uppercase tracking-[0.45em] text-[#d4af37]">
          BPM Estates
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-stone-700 transition hover:text-[#d4af37] dark:text-stone-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/80 text-stone-900 backdrop-blur-md lg:hidden dark:border-white/15 dark:bg-white/10 dark:text-white"
            aria-label="Open navigation"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <m.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-auto mt-3 flex max-w-7xl flex-col gap-4 rounded-3xl border border-black/10 bg-white/95 p-5 shadow-xl dark:border-white/10 dark:bg-[#111111]/95 lg:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm uppercase tracking-[0.22em] text-stone-700 dark:text-stone-200"
              >
                {link.label}
              </a>
            ))}
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
