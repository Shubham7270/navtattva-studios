import { SOCIALS } from '../data/brand'

export default function Footer() {
  return (
    <footer
      className="relative z-10 px-8 py-8 flex flex-wrap items-center justify-between gap-4"
      style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
    >
      <span className="text-[0.7rem] tracking-[0.25em] uppercase text-white/30">
        Navtattva Studios
      </span>

      <div className="flex gap-6">
        {SOCIALS.map((s) => (
          <a
            key={s.label}
            href={s.href}
            data-cursor-hover
            className="text-[0.6rem] tracking-[0.2em] uppercase text-white/20 no-underline transition-colors duration-200 hover:text-white/50"
            style={{ cursor: 'none' }}
          >
            {s.label}
          </a>
        ))}
      </div>

      <span className="text-[0.6rem] text-white/20 tracking-wide">
        © 2025 Navtattva Studios. All rights reserved.
      </span>
    </footer>
  )
}
