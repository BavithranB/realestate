import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'

function TestimonialCarousel({ testimonials }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % testimonials.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [testimonials.length])

  const activeTestimonial = testimonials[index]

  return (
    <div className="relative overflow-hidden rounded-[32px] border border-black/8 bg-white p-8 shadow-[0_24px_80px_rgba(15,15,15,0.08)] dark:border-white/10 dark:bg-[#111111] sm:p-12">
      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={activeTestimonial.id}
          initial={{ x: 40 }}
          animate={{ x: 0 }}
          exit={{ x: -40 }}
          transition={{ duration: 0.55 }}
          className="grid gap-8 md:grid-cols-[auto_1fr]"
        >
          <img
            src={activeTestimonial.image}
            alt={activeTestimonial.name}
            loading="lazy"
            className="h-24 w-24 rounded-full object-cover ring-4 ring-[#d4af37]/25"
          />
          <div>
            <p className="text-xl leading-8 text-stone-700 dark:text-stone-200 sm:text-2xl">
              "{activeTestimonial.quote}"
            </p>
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-stone-900 dark:text-white">
                {activeTestimonial.name}
              </h3>
              <p className="text-sm uppercase tracking-[0.2em] text-[#d4af37]">{activeTestimonial.role}</p>
            </div>
          </div>
        </m.div>
      </AnimatePresence>

      <div className="mt-8 flex gap-3">
        {testimonials.map((item, itemIndex) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIndex(itemIndex)}
            className={`h-2.5 rounded-full transition-all ${
              itemIndex === index ? 'w-12 bg-[#d4af37]' : 'w-2.5 bg-stone-300 dark:bg-stone-700'
            }`}
            aria-label={`Show testimonial ${itemIndex + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default TestimonialCarousel
