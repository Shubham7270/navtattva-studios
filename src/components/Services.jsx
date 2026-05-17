import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { SERVICES } from '../data/brand'

function ServiceCard({ service, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor-hover
      className="relative overflow-hidden p-8 transition-colors duration-300"
      style={{
        background: hovered ? '#0a1f10' : '#020805',
        cursor: 'none',
      }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 transition-opacity duration-300 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(19,80,41,0.18), transparent)',
          opacity: hovered ? 1 : 0,
        }}
      />

      <span className="text-[0.55rem] tracking-[0.3em] text-white/20 block mb-5">
        {service.id}
      </span>

      <motion.div
        className="w-1.5 h-1.5 rounded-full mb-5"
        style={{ background: '#FF7723' }}
        animate={{ scale: hovered ? 1.6 : 1 }}
        transition={{ duration: 0.3 }}
      />

      <p
        className="text-[0.95rem] font-medium transition-colors duration-300"
        style={{ color: hovered ? '#fff' : 'rgba(255,255,255,0.7)' }}
      >
        {service.name}
      </p>
    </motion.div>
  )
}

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })

  return (
    <section id="services" className="relative z-10 py-24 px-6" ref={ref}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-16"
      >
        <span className="text-[0.6rem] tracking-[0.5em] uppercase text-white/30 block mb-4">
          What We Do
        </span>
        <h2
          className="font-semibold tracking-tight"
          style={{ fontSize: 'clamp(2rem,4vw,3.2rem)' }}
        >
          Our Craft
        </h2>
      </motion.div>

      {/* Grid */}
      {inView && (
        <div
          className="max-w-5xl mx-auto"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '1px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.05)',
          }}
        >
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
      )}
    </section>
  )
}
