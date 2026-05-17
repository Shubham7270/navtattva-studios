import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 40 },
  animate:    { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] },
})

function Orb({ className, style }) {
  return (
    <motion.div
      className={`absolute rounded-full pointer-events-none ${className}`}
      style={{ filter: 'blur(80px)', ...style }}
      animate={{ y: [0, -30, 0], scale: [1, 1.05, 1] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', ...style?.animDelay && { delay: style.animDelay } }}
    />
  )
}

export default function Hero() {
  const scrollTo = (selector) => document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden px-6 z-10">
      {/* Ambient orbs */}
      <Orb
        className="w-[600px] h-[600px] -top-32 -left-32 opacity-35"
        style={{ background: 'radial-gradient(circle, #135029, transparent 70%)' }}
      />
      <Orb
        className="w-[450px] h-[450px] top-1/2 -right-20 opacity-30"
        style={{ background: 'radial-gradient(circle, #4B0082, transparent 70%)', animDelay: 3 }}
      />
      <Orb
        className="w-[380px] h-[380px] -bottom-10 left-1/3 opacity-30"
        style={{ background: 'radial-gradient(circle, #FF7723, transparent 70%)', animDelay: 5 }}
      />
      <Orb
        className="w-[280px] h-[280px] top-1/4 left-1/4 opacity-15"
        style={{ background: 'radial-gradient(circle, #00BCE3, transparent 70%)', animDelay: 2 }}
      />

      {/* Eyebrow */}
      <motion.p
        {...fadeUp(0.3)}
        className="text-[0.65rem] tracking-[0.5em] uppercase text-white/35 mb-8"
      >
        A Creative Universe Is Being Born
      </motion.p>

      {/* Main headline */}
      <motion.h1
        {...fadeUp(0.5)}
        className="font-bold leading-[1.04] tracking-[-0.02em] mb-6"
        style={{ fontSize: 'clamp(3rem,8vw,7.5rem)', fontFamily: "'Space Grotesk', sans-serif" }}
      >
        <span className="block">Crafting Stories,</span>
        <span className="block">
          Brands &{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #FF7723 0%, #EFBF04 50%, #00BCE3 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Digital
          </span>
        </span>
        <span className="block">Experiences</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        {...fadeUp(0.7)}
        className="text-white/40 font-light max-w-lg mx-auto mb-12 leading-relaxed"
        style={{ fontSize: 'clamp(0.95rem,1.8vw,1.15rem)', fontFamily: "'Inter', sans-serif" }}
      >
        Where artistic vision meets purposeful design. We are building something extraordinary for the world.
      </motion.p>

      {/* CTAs */}
      <motion.div
        {...fadeUp(0.9)}
        className="flex gap-4 flex-wrap justify-center"
      >
        <button
          onClick={() => scrollTo('#contact')}
          data-cursor-hover
          className="px-8 py-3.5 font-semibold text-sm tracking-wide rounded text-[#020805] transition-all duration-200 hover:-translate-y-1"
          style={{
            background: 'linear-gradient(135deg, #FF7723, #EFBF04)',
            boxShadow: '0 0 0 rgba(255,119,35,0)',
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.boxShadow = '0 20px 40px rgba(255,119,35,0.3)'}
          onMouseLeave={e => e.currentTarget.style.boxShadow = '0 0 0 rgba(255,119,35,0)'}
        >
          Get Early Access
        </button>

        <button
          onClick={() => scrollTo('#services')}
          data-cursor-hover
          className="px-8 py-3.5 text-sm tracking-wide rounded text-white/60 transition-all duration-200"
          style={{ border: '1px solid rgba(255,255,255,0.12)', background: 'transparent' }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)'; e.currentTarget.style.color = '#fff' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)' }}
        >
          Explore What's Coming
        </button>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        {...fadeUp(1.2)}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[0.55rem] tracking-[0.4em] uppercase text-white/25">Scroll</span>
        <motion.div
          className="w-px h-12"
          style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.25), transparent)' }}
          animate={{ scaleY: [1, 1.3, 1], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
