import { useMemo, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import PropertyCard from '../components/PropertyCard'
import properties from '../data/properties.json'

const filters = [
  { label: 'All', value: 'all' },
  { label: 'Sale', value: 'sale' },
  { label: 'Rent', value: 'rent' },
]

function FeaturedPropertiesSection() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredProperties = useMemo(() => {
    if (activeFilter === 'all') return properties
    return properties.filter((property) => property.tag === activeFilter)
  }, [activeFilter])

  return (
    <section id="properties" className="bg-[#faf8f3] py-24 dark:bg-[#090909]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured Properties"
            title="A curated portfolio of elegant residences and income-generating assets."
            description="Browse handpicked opportunities available for sale and rental, presented with premium visuals and clear categorization."
          />
          <div className="flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                className={`rounded-full px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] transition ${
                  activeFilter === filter.value
                    ? 'bg-[#d4af37] text-black'
                    : 'border border-black/10 bg-white text-stone-700 dark:border-white/10 dark:bg-[#111111] dark:text-stone-200'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <m.div layout className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence>
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </AnimatePresence>
        </m.div>
      </div>
    </section>
  )
}

export default FeaturedPropertiesSection
