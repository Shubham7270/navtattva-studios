import { useEffect, useRef } from 'react'

const PARTICLE_COLORS = [
  'rgba(255,119,35,',
  'rgba(0,188,227,',
  'rgba(239,191,4,',
  'rgba(64,224,208,',
  'rgba(75,0,130,',
  'rgba(19,80,41,',
]

function createParticle(W, H) {
  return {
    x:   Math.random() * W,
    y:   Math.random() * H,
    r:   Math.random() * 1.5 + 0.3,
    vx:  (Math.random() - 0.5) * 0.25,
    vy:  (Math.random() - 0.5) * 0.25,
    c:   PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
    a:   Math.random() * 0.4 + 0.1,
  }
}

export default function Particles({ count = 70 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let W = canvas.width  = window.innerWidth
    let H = canvas.height = window.innerHeight
    let particles = Array.from({ length: count }, () => createParticle(W, H))
    let rafId

    const resize = () => {
      W = canvas.width  = window.innerWidth
      H = canvas.height = window.innerHeight
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = W
        if (p.x > W) p.x = 0
        if (p.y < 0) p.y = H
        if (p.y > H) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.c + p.a + ')'
        ctx.fill()
      }
      rafId = requestAnimationFrame(draw)
    }

    window.addEventListener('resize', resize)
    rafId = requestAnimationFrame(draw)

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(rafId)
    }
  }, [count])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  )
}
