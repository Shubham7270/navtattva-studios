import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionReveal from './SectionReveal'
import { CONTACT } from '../data/brand'

function ContactCard({ icon, type, value, href, accentColor, borderAccent, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.a
      href={href}
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor-hover
      className="flex items-center gap-6 rounded-lg no-underline text-inherit transition-all duration-300"
      style={{
        padding: '1.75rem 2rem',
        border: hovered ? `1px solid rgba(255,255,255,0.14)` : '1px solid rgba(255,255,255,0.05)',
        background: hovered ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.015)',
        transform: hovered ? 'translateX(6px)' : 'translateX(0)',
        cursor: 'none',
      }}
    >
      {/* Icon */}
      <div
        className="w-12 h-12 rounded flex items-center justify-center text-lg flex-shrink-0 transition-all duration-300"
        style={{
          background: hovered ? `${accentColor}22` : `${accentColor}11`,
          border: `1px solid ${accentColor}${hovered ? '44' : '22'}`,
          color: accentColor,
        }}
      >
        {icon}
      </div>

      {/* Meta */}
      <div className="flex flex-col gap-1">
        <span className="text-[0.55rem] tracking-[0.35em] uppercase text-white/30">
          {type}
        </span>
        <span
          className="text-[1rem] font-normal transition-colors duration-300"
          style={{ color: hovered ? '#fff' : 'rgba(255,255,255,0.75)' }}
        >
          {value}
        </span>
      </div>

      {/* Arrow */}
      <span
        className="ml-auto text-lg transition-all duration-300"
        style={{
          color: hovered ? '#FF7723' : 'rgba(255,255,255,0.15)',
          transform: hovered ? 'translateX(4px)' : 'translateX(0)',
        }}
      >
        →
      </span>
    </motion.a>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 py-32 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <SectionReveal className="text-center mb-16">
          <span className="text-[0.6rem] tracking-[0.5em] uppercase text-white/30 block mb-4">
            Connect With Us
          </span>
          <h2
            className="font-semibold tracking-tight mb-4"
            style={{ fontSize: 'clamp(2rem,4vw,3.2rem)' }}
          >
            Let's Create Together
          </h2>
          <p
            className="text-white/35 font-light leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Reach out before we launch. We'd love to hear from you.
          </p>
        </SectionReveal>

        {/* Cards */}
        <div className="flex flex-col gap-4">
          <ContactCard
            href={`mailto:${CONTACT.email}`}
            icon="✉"
            type="Email"
            value={CONTACT.email}
            accentColor="#00BCE3"
            index={0}
          />
          <ContactCard
            href={`tel:${CONTACT.phoneRaw}`}
            icon="✆"
            type="Phone"
            value={CONTACT.phone}
            accentColor="#FF7723"
            index={1}
          />
        </div>
      </div>
    </section>
  )
}
