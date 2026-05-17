import { motion } from 'framer-motion'
import { SERVICES } from '../data/brand'

const ITEMS = [...SERVICES, ...SERVICES, ...SERVICES]

export default function MarqueeStrip() {
  return (
    <div
      className="relative z-10 py-4 overflow-hidden"
      style={{
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        background: 'rgba(255,255,255,0.02)',
      }}
    >
      <motion.div
        className="flex gap-0 whitespace-nowrap"
        animate={{ x: ['0%', '-33.333%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        style={{ willChange: 'transform' }}
      >
        {ITEMS.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center flex-shrink-0 text-[0.65rem] tracking-[0.25em] uppercase text-white/30 px-8"
          >
            <span style={{ color: '#FF7723', marginRight: '2rem' }}>✦</span>
            {item.name}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
