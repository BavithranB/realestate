import { MessageCircleMore } from 'lucide-react'
import { m } from 'framer-motion'

function FloatingWhatsApp() {
  return (
    <m.a
      href="#contact"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_20px_40px_rgba(37,211,102,0.35)]"
      aria-label="Open contact section"
    >
      <MessageCircleMore size={24} />
    </m.a>
  )
}

export default FloatingWhatsApp
