import { Mail, MapPin, Phone } from 'lucide-react'
import { m } from 'framer-motion'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'

function ContactSection() {
  return (
    <section id="contact" className="bg-[#050505] py-24 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Contact Us"
            title="Let’s discuss your next development, acquisition, or management need."
            description="This form is UI-only and ready to connect to your preferred workflow later. For now, it presents a polished, production-ready frontend experience."
            invert
          />

          <div className="mt-10 space-y-5">
            {[
              { icon: MapPin, label: 'DLF Cyber City, Gurugram, Haryana' },
              { icon: Phone, label: '+91 98765 43210' },
              { icon: Mail, label: 'hello@bpmestates.in' },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d4af37]/15 text-[#d4af37]">
                    <Icon size={20} />
                  </div>
                  <span className="text-stone-200">{item.label}</span>
                </div>
              )
            })}
          </div>
        </div>

        <m.div
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="grid gap-6"
        >
          <form className="grid gap-4 rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:grid-cols-2 sm:p-8">
            <input className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4 outline-none" placeholder="Full Name" />
            <input className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4 outline-none" placeholder="Email Address" />
            <input className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4 outline-none sm:col-span-2" placeholder="City (e.g., Mumbai / Bengaluru)" />
            <textarea
              rows="6"
              className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4 outline-none sm:col-span-2"
              placeholder="Tell us about your project (development, management, leasing)"
            />
            <div className="sm:col-span-2">
              <Button href="#contact">Send Inquiry</Button>
            </div>
          </form>

          <div className="overflow-hidden rounded-[32px] border border-white/10">
            <div className="flex min-h-[260px] items-center justify-center bg-[linear-gradient(135deg,#1a1a1a,#303030)] p-8 text-center text-stone-300">
              Map Placeholder
            </div>
          </div>
        </m.div>
      </div>
    </section>
  )
}

export default ContactSection
