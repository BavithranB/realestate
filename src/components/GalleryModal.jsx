import { AnimatePresence, m } from 'framer-motion'
import { X } from 'lucide-react'

function GalleryModal({ image, onClose }) {
  return (
    <AnimatePresence>
      {image && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <m.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ duration: 0.35 }}
            className="relative w-full max-w-5xl overflow-hidden rounded-[28px] bg-white dark:bg-[#111111]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white"
              aria-label="Close gallery preview"
            >
              <X size={18} />
            </button>
            <img src={image.image} alt={image.title} className="max-h-[80vh] w-full object-cover" />
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-stone-900 dark:text-white">{image.title}</h3>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}

export default GalleryModal
