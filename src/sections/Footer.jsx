import { Building2, Globe, Mail } from 'lucide-react'

function Footer() {
  return (
    <footer className="border-t border-black/8 bg-white py-8 dark:border-white/10 dark:bg-[#050505]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d4af37]">BPM Estates</p>
          <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
            Luxury builders and property management specialists.
          </p>
        </div>

        <div className="flex items-center gap-5 text-sm text-stone-600 dark:text-stone-300">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#properties">Properties</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="flex items-center gap-3">
          {[Globe, Building2, Mail].map((Icon, index) => (
            <a
              key={index}
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-stone-700 transition hover:border-[#d4af37] hover:text-[#d4af37] dark:border-white/10 dark:text-stone-200"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
      <p className="mt-6 text-center text-xs uppercase tracking-[0.25em] text-stone-400">
        Copyright 2026 BPM Estates. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer
