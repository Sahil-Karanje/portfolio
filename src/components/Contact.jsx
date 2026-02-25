import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const contacts = [
  { label: 'Email', value: 'sahilkaranje58@gmail.com', href: 'mailto:sahilkaranje@email.com', icon: '✉️' },
  { label: 'Phone', value: '+91 90823 87157', href: 'tel:+91XXXXXXXXXX', icon: '📞' },
  { label: 'GitHub', value: 'github.com/Sahil-Karanje', href: 'https://github.com/Sahil-Karanje', icon: '⌨️' },
  { label: 'LinkedIn', value: 'linkedin.com/in/sahil-karanje', href: 'https://linkedin.com/in/sahil-karanje', icon: '💼' },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-accent font-mono text-sm mb-3">// contact</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl">Let's talk</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <p className="text-muted leading-relaxed mb-6 text-lg">
              I'm actively seeking Frontend / React opportunities in Pune and other high-growth
              IT ecosystems. Open to relocating for the right role.
            </p>
            <div className="p-5 rounded-2xl border border-accent/30 bg-surface glow mb-8">
              <div className="flex items-start gap-3">
                <span className="text-2xl">📍</span>
                <div>
                  <div className="font-display font-semibold text-text mb-1">Open to Relocate</div>
                  <div className="text-muted text-sm">
                    Pune & Major IT Hubs — Actively seeking Frontend/React roles
                    in high-growth ecosystems.
                  </div>
                </div>
              </div>
            </div>

            <a
              href="mailto:sahilkaranje@email.com"
              className="inline-block px-8 py-4 rounded-xl font-display font-semibold text-sm"
              style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}
            >
              Send a message →
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="space-y-4"
          >
            {contacts.map((c, i) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-border bg-surface hover:border-accent/30 hover:bg-accent/5 transition-all duration-200 group"
              >
                <span className="text-2xl">{c.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-muted font-mono">{c.label}</div>
                  <div className="text-sm text-text truncate group-hover:text-accent transition-colors">{c.value}</div>
                </div>
                <span className="text-muted group-hover:text-accent transition-colors">↗</span>
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
