import { m } from 'framer-motion'

function Loader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050505] text-white">
      <m.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-5"
      >
        <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#d4af37]/35">
          <m.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2.8, ease: 'linear' }}
            className="absolute inset-2 rounded-full border border-dashed border-[#d4af37]"
          />
          <span className="text-xl font-semibold tracking-[0.4em] text-[#d4af37]">BPM</span>
        </div>
        <p className="text-xs uppercase tracking-[0.55em] text-stone-300">Preparing Premium Spaces</p>
      </m.div>
    </div>
  )
}

export default Loader
