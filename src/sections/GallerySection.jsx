import { useState } from 'react'
import { m } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import GalleryModal from '../components/GalleryModal'

function GallerySection({ images }) {
  const [selectedImage, setSelectedImage] = useState(null)

  return (
    <section id="gallery" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Project Gallery"
          title="A visual showcase of contemporary spaces and elevated finishes."
          description="Explore our development and management portfolio through a responsive masonry-inspired gallery with an immersive preview experience."
          align="center"
        />

        <div className="mt-14 grid auto-rows-[220px] gap-5 md:grid-cols-3">
          {images.map((item, index) => (
            <m.button
              key={item.id}
              type="button"
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.08, duration: 0.55 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelectedImage(item)}
              className={`group relative overflow-hidden rounded-[28px] ${item.height}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-left">
                <p className="text-lg font-semibold text-white">{item.title}</p>
              </div>
            </m.button>
          ))}
        </div>
      </div>

      <GalleryModal image={selectedImage} onClose={() => setSelectedImage(null)} />
    </section>
  )
}

export default GallerySection
