import { m } from 'framer-motion'

function Button({ children, href, variant = 'primary', className = '' }) {
  const baseClass =
    'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-[0.2em] uppercase transition-all duration-300'

  const variants = {
    primary:
      'bg-[#d4af37] text-black shadow-[0_15px_40px_rgba(212,175,55,0.35)] hover:-translate-y-0.5 hover:bg-[#e6c766]',
    secondary:
      'border border-white/25 bg-white/10 text-white backdrop-blur-md hover:border-[#d4af37] hover:text-[#d4af37] dark:border-white/20 dark:bg-white/5',
    light:
      'border border-black/10 bg-black text-white hover:bg-[#d4af37] hover:text-black dark:border-white/10',
  }

  return (
    <m.a
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      href={href}
      className={`${baseClass} ${variants[variant]} ${className}`}
    >
      {children}
    </m.a>
  )
}

export default Button
