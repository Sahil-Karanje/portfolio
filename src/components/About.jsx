import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const highlights = [
  { icon: '⚡', text: '1 year hands-on experience building production-grade applications' },
  { icon: '💬', text: 'Built a real-time chat app with WebSocket architecture and JWT auth' },
  { icon: '🎯', text: 'Deep understanding of React rendering lifecycle & optimization patterns' },
  { icon: '🔐', text: 'JWT authentication & secure refresh token handling' },
  { icon: '🧩', text: 'Clean, reusable component architecture with memoization strategies' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <p className="text-accent font-mono text-sm mb-3">// about me</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl mb-6 leading-tight">
              Building systems that{' '}
              <span className="text-gradient">scale and respond</span> in real-time.
            </h2>
            <p className="text-muted leading-relaxed mb-6">
              I'm a frontend engineer with a genuine interest in how systems communicate.
              My work centers on React — specifically in making UI fast, predictable,
              and maintainable at scale.
            </p>
            <p className="text-muted leading-relaxed">
              Beyond the UI layer, I understand the backend mechanics that power the
              experiences I build. From WebSocket handshakes to JWT refresh flows,
              I engineer complete, cohesive solutions.
            </p>
          </div>

          {/* Right */}
          <div className="space-y-4">
            {highlights.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
                className="flex gap-4 p-4 rounded-xl border border-border bg-surface hover:border-accent/30 transition-colors duration-300"
              >
                <span className="text-xl shrink-0">{item.icon}</span>
                <p className="text-sm text-muted leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
