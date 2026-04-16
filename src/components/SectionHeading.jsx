import { m } from 'framer-motion'

function SectionHeading({ eyebrow, title, description, align = 'left', invert = false }) {
  const alignment = align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'
  const titleClass = invert ? 'text-white' : 'text-stone-900 dark:text-white'
  const descriptionClass = invert ? 'text-stone-200' : 'text-stone-600 dark:text-stone-300'

  return (
    <m.div
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7 }}
      className={alignment}
    >
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#d4af37]">{eyebrow}</p>
      <h2 className={`text-3xl font-semibold leading-tight sm:text-4xl ${titleClass}`}>
        {title}
      </h2>
      <p className={`mt-4 text-base leading-7 ${descriptionClass}`}>{description}</p>
    </m.div>
  )
}

export default SectionHeading
