import { motion } from 'framer-motion'
import { useCallback, useEffect, useRef } from 'react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

function AnimatedBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let t = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const orbs = [
      { x: 0.2, y: 0.3, r: 300, color: '0,212,255', speed: 0.0003 },
      { x: 0.8, y: 0.6, r: 250, color: '124,58,237', speed: 0.0004 },
      { x: 0.5, y: 0.8, r: 200, color: '0,212,255', speed: 0.0002 },
    ]

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      orbs.forEach((orb, i) => {
        const x = (orb.x + Math.sin(t * orb.speed * 1000 + i) * 0.08) * canvas.width
        const y = (orb.y + Math.cos(t * orb.speed * 1000 + i * 2) * 0.06) * canvas.height
        const grad = ctx.createRadialGradient(x, y, 0, x, y, orb.r)
        grad.addColorStop(0, `rgba(${orb.color},0.12)`)
        grad.addColorStop(1, `rgba(${orb.color},0)`)
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(x, y, orb.r, 0, Math.PI * 2)
        ctx.fill()
      })
      t += 16
      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.8 }}
    />
  )
}

export default function Hero() {
  const scrollTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <section id='hero' className="relative min-h-screen flex items-center overflow-hidden">
      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,212,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
      <AnimatedBackground />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16">
        <motion.div {...fadeUp(0.1)} className="mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/5 text-accent text-xs font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-slow" />
            Available for work · Open to Relocate – Pune & Major IT Hubs
          </span>
        </motion.div>

        <motion.h1
          {...fadeUp(0.2)}
          className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-6 max-w-4xl"
        >
          Hi, I'm Sahil —{' '}
          <span className="text-gradient">a Frontend Engineer</span>{' '}
          Building Real-Time, High-Performance Web Applications.
        </motion.h1>

        <motion.p
          {...fadeUp(0.35)}
          className="text-muted text-lg md:text-xl max-w-2xl mb-10 leading-relaxed font-body"
        >
          React Developer with backend knowledge, focused on optimized rendering,
          scalable UI architecture, and real-time communication systems.
        </motion.p>

        <motion.div {...fadeUp(0.5)} className="flex flex-wrap gap-4 mb-16">
          <a
            href="mailto:sahilkaranje@example.com"
            className="relative px-7 py-3.5 rounded-xl font-display font-semibold text-sm overflow-hidden group"
            style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}
          >
            <span className="relative z-10">Hire Me</span>
            <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-200" />
          </a>

          <a
            href="https://chatapp-swart-delta.vercel.app/chat"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 rounded-xl font-display font-semibold text-sm border border-accent/40 text-accent hover:bg-accent/10 transition-all duration-200"
          >
            View Live Project ↗
          </a>

          <a
            href="/Sahil_Karanje_React_Developer_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 rounded-xl font-display font-semibold text-sm border border-border text-muted hover:text-text hover:border-border/80 transition-all duration-200"
          >
            View Resume
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          {...fadeUp(0.65)}
          className="flex flex-wrap gap-8 border-t border-border pt-8"
        >
          {[
            { value: '1+', label: 'Year Experience' },
            { value: 'React', label: 'Primary Stack' },
            { value: 'WS', label: 'Real-Time Systems' },
            { value: '8.74', label: 'CGPA' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-display font-bold text-2xl text-gradient">{stat.value}</div>
              <div className="text-muted text-xs font-mono mt-0.5">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={() => scrollTo('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted text-xs font-mono hover:text-accent transition-colors"
      >
        scroll
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-accent"
        >
          ↓
        </motion.span>
      </motion.button>
    </section>
  )
}
