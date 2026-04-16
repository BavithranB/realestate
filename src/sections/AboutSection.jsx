import { useEffect, useRef, useState } from 'react'
import { m, useInView } from 'framer-motion'
import { Building2, Trophy, Users } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const icons = [Building2, Users, Trophy]

function Counter({ value, suffix, isVisible }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isVisible) return undefined

    let start = 0
    const step = Math.ceil(value / 40)
    const timer = window.setInterval(() => {
      start += step

      if (start >= value) {
        setCount(value)
        window.clearInterval(timer)
      } else {
        setCount(start)
      }
    }, 35)

    return () => window.clearInterval(timer)
  }, [isVisible, value])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

function AboutSection({ stats }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.35 })

  return (
    <section id="about" ref={ref} className="bg-[#faf8f3] py-24 dark:bg-[#090909]">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <SectionHeading
          eyebrow="About Us"
          title="Curating landmark developments with dependable property care."
          description="We blend refined architecture, disciplined project execution, and white-glove property management to create spaces that retain value and elevate lifestyles."
        />

        <m.div
          whileInView={{ x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1"
        >
          {stats.map((stat, index) => {
            const Icon = icons[index]

            return (
              <div
                key={stat.label}
                className="rounded-[28px] border border-black/8 bg-white p-6 shadow-[0_20px_60px_rgba(15,15,15,0.06)] dark:border-white/10 dark:bg-[#111111]"
              >
                <Icon className="text-[#d4af37]" />
                <p className="mt-5 text-4xl font-semibold text-stone-900 dark:text-white">
                  <Counter value={stat.value} suffix={stat.suffix} isVisible={isInView} />
                </p>
                <p className="mt-2 text-sm uppercase tracking-[0.18em] text-stone-500 dark:text-stone-300">
                  {stat.label}
                </p>
              </div>
            )
          })}
        </m.div>
      </div>
    </section>
  )
}

export default AboutSection
