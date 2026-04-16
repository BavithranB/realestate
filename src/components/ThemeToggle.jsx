import { Moon, SunMedium } from 'lucide-react'
import { m } from 'framer-motion'

function ThemeToggle({ theme, onToggle }) {
  return (
    <m.button
      whileTap={{ scale: 0.95 }}
      onClick={onToggle}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/80 text-stone-900 backdrop-blur-md transition hover:border-[#d4af37] hover:text-[#d4af37] dark:border-white/15 dark:bg-white/10 dark:text-white"
      aria-label="Toggle theme"
      type="button"
    >
      {theme === 'dark' ? <SunMedium size={18} /> : <Moon size={18} />}
    </m.button>
  )
}

export default ThemeToggle
