import { m } from 'framer-motion'
import { BadgeCheck, ShieldCheck, Sparkles, TimerReset, TrendingUp } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const reasons = [
  { title: 'Luxury-First Design Thinking', icon: Sparkles },
  { title: 'Transparent Project Oversight', icon: ShieldCheck },
  { title: 'Consistent On-Time Delivery', icon: TimerReset },
  { title: 'High Asset Appreciation Focus', icon: TrendingUp },
  { title: 'Trusted Vendor & Tenant Network', icon: BadgeCheck },
]

function WhyChooseUsSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Built for clients who expect quality, consistency, and long-term value."
          description="Every service is designed around premium presentation, reliable operations, and measurable property performance."
          align="center"
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {reasons.map((reason, index) => {
            const Icon = reason.icon

            return (
              <m.div
                key={reason.title}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.08, duration: 0.55 }}
                className="rounded-[28px] border border-black/8 bg-white p-6 text-center shadow-[0_20px_60px_rgba(15,15,15,0.05)] dark:border-white/10 dark:bg-[#111111]"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#d4af37]/12 text-[#d4af37]">
                  <Icon size={24} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-stone-900 dark:text-white">{reason.title}</h3>
              </m.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUsSection
