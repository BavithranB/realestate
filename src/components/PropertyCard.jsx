import { m } from 'framer-motion'
import { MapPin } from 'lucide-react'

function PropertyCard({ property }) {
  return (
    <m.article
      layout
      whileHover={{ y: -8 }}
      className="overflow-hidden rounded-[28px] border border-black/8 bg-white shadow-[0_20px_60px_rgba(15,15,15,0.08)] transition dark:border-white/10 dark:bg-[#111111]"
    >
      <div className="group relative overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          loading="lazy"
          className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
        />
        <span className="absolute left-5 top-5 rounded-full bg-[#d4af37] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-black">
          {property.tag === 'sale' ? 'For Sale' : 'For Rent'}
        </span>
      </div>
      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-stone-900 dark:text-white">{property.title}</h3>
            <p className="mt-2 flex items-center gap-2 text-sm text-stone-500 dark:text-stone-300">
              <MapPin size={16} className="text-[#d4af37]" />
              {property.location}
            </p>
          </div>
          <span className="text-lg font-semibold text-[#d4af37]">{property.price}</span>
        </div>
      </div>
    </m.article>
  )
}

export default PropertyCard
