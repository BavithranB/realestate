import { m } from 'framer-motion'
import { BriefcaseBusiness, Building, HardHat, KeyRound } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const services = [
  {
    title: 'Property Development',
    description: 'From concept to completion, we shape high-value residential and commercial developments.',
    icon: Building,
  },
  {
    title: 'Property Management',
    description: 'Premium maintenance, tenant coordination, and asset performance management for owners.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Rental & Leasing',
    description: 'Positioning properties for the right audience with tailored leasing strategy and support.',
    icon: KeyRound,
  },
  {
    title: 'Construction Services',
    description: 'Structured execution, trusted supervision, and quality craftsmanship at every stage.',
    icon: HardHat,
  },
]

function ServicesSection() {
  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Our Services"
          title="Comprehensive expertise for every stage of the property lifecycle."
          description="Designed for investors, homeowners, and developers who expect elevated service, strategic thinking, and reliable delivery."
          align="center"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <m.article
                key={service.title}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.08, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.01 }}
                className="group rounded-[28px] border border-black/8 bg-[#faf8f3] p-7 shadow-[0_20px_60px_rgba(15,15,15,0.05)] transition hover:shadow-[0_25px_70px_rgba(212,175,55,0.18)] dark:border-white/10 dark:bg-[#0d0d0d]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d4af37]/12 text-[#d4af37] transition group-hover:bg-[#d4af37] group-hover:text-black">
                  <Icon size={24} />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-stone-900 dark:text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-stone-600 dark:text-stone-300">
                  {service.description}
                </p>
              </m.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
