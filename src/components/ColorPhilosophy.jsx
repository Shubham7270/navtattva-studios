import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionReveal from './SectionReveal'
import { PALETTE } from '../data/brand'

function ColorBlob({ item, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center gap-3"
    >
      <motion.div
        data-cursor-hover
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        animate={{
          scale: hovered ? 1.12 : 1,
          boxShadow: hovered
            ? `0 0 50px ${item.hex}99`
            : `0 0 28px ${item.hex}44`,
        }}
        transition={{ duration: 0.3 }}
        style={{
          width:  item.size,
          height: item.size,
          borderRadius: '50%',
          background: `radial-gradient(circle at 35% 35%, ${item.hex}, ${item.hex}88)`,
          cursor: 'none',
        }}
      />
      <span className="text-[0.55rem] tracking-[0.2em] uppercase text-white/25">
        {item.name}
      </span>
    </motion.div>
  )
}

export default function ColorPhilosophy() {
  return (
    <section className="relative z-10 py-32 px-6 text-center">
      <SectionReveal>
        <span className="text-[0.6rem] tracking-[0.5em] uppercase text-white/30 block mb-4">
          Visual Identity
        </span>
        <h2
          className="font-semibold tracking-tight mb-16"
          style={{ fontSize: 'clamp(2rem,4vw,3.2rem)' }}
        >
          A Palette of Emotions
        </h2>
      </SectionReveal>

      <div className="flex flex-wrap gap-8 justify-center items-end max-w-3xl mx-auto">
        {PALETTE.map((item, i) => (
          <ColorBlob key={item.name} item={item} index={i} />
        ))}
      </div>
    </section>
  )
}
