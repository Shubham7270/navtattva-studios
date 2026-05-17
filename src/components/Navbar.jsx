import { motion } from 'framer-motion'

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-12 py-5"
      style={{
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        background: 'rgba(2,8,5,0.3)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <span
        className="text-xs tracking-[0.3em] uppercase text-white/50 font-light"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        Navtattva Studios
      </span>

      <span
        className="text-[0.6rem] tracking-[0.2em] uppercase px-4 py-1.5 rounded-full"
        style={{
          background: 'rgba(255,119,35,0.12)',
          color: '#FF7723',
          border: '1px solid rgba(255,119,35,0.25)',
          fontFamily: "'Space Grotesk', sans-serif",
        }}
      >
        Coming Soon
      </span>
    </motion.nav>
  )
}
