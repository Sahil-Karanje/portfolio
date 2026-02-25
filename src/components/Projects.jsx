import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'

function ChatMockup() {
  return (
    <div className="relative rounded-2xl border border-border bg-surface overflow-hidden p-4 font-mono text-xs">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4 pb-3 border-b border-border">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-accent2 flex items-center justify-center text-white text-xs font-bold">
          SK
        </div>
        <div>
          <div className="text-text text-xs font-semibold">Dev Chat</div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-muted text-[10px]">2 online</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="space-y-3">
        {[
          { from: 'other', text: 'WebSocket connected ✓', time: '10:24' },
          { from: 'self', text: 'JWT token refreshed silently.', time: '10:24' },
          { from: 'other', text: 'Message synced to DB →', time: '10:25' },
          { from: 'self', text: 'Optimized render ⚡ 12ms', time: '10:25' },
        ].map((msg, i) => (
          <div key={i} className={`flex ${msg.from === 'self' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`px-3 py-2 rounded-xl max-w-[80%] ${
                msg.from === 'self'
                  ? 'bg-gradient-to-r from-accent/20 to-accent2/20 border border-accent/20 text-accent'
                  : 'bg-border text-muted'
              }`}
            >
              <div>{msg.text}</div>
              <div className="text-[9px] opacity-50 mt-0.5">{msg.time}</div>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        <div className="flex items-center gap-1 pl-1">
          {[0, 0.2, 0.4].map((d, i) => (
            <motion.span
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-muted"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1, delay: d }}
            />
          ))}
        </div>
      </div>

      {/* Glow overlay */}
      <div className="absolute inset-0 pointer-events-none rounded-2xl"
        style={{ boxShadow: 'inset 0 0 40px rgba(0,212,255,0.03)' }}
      />
    </div>
  )
}

const techStack = ['React', 'Node.js', 'Socket.io', 'JWT', 'MongoDB', 'Vercel', 'Render']

const features = [
  { label: 'WebSocket Architecture', desc: 'Persistent bi-directional connection with reconnection logic' },
  { label: 'JWT Auth Flow', desc: 'Silent refresh token rotation with axios interceptors' },
  { label: 'Optimized Rendering', desc: 'React.memo + useCallback prevents unnecessary re-renders' },
  { label: 'Date Grouping Logic', desc: 'shouldShowDate pattern groups messages by conversation date' },
  { label: 'Own/Sender Handling', desc: 'Message alignment and styling based on sender identity' },
  { label: 'Deployed on Vercel + Render', desc: 'Frontend on edge CDN, backend on scalable cloud service' },
]

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-accent font-mono text-sm mb-3">// featured project</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl">
            What I've shipped
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="grid md:grid-cols-2 gap-12 items-start"
        >
          {/* Left - Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse-slow" />
              <span className="text-muted text-xs font-mono">live in production</span>
            </div>
            <h3 className="font-display font-bold text-3xl mb-3">Real-Time Chat Application</h3>
            <p className="text-muted leading-relaxed mb-6">
              A production-ready messaging platform built with WebSockets and React.
              Features real-time message delivery, JWT-based authentication with silent token refresh,
              and careful render optimization throughout the component tree.
            </p>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-2 mb-8">
              {techStack.map((t) => (
                <span key={t} className="px-3 py-1 rounded-full text-xs font-mono border border-border text-muted bg-surface">
                  {t}
                </span>
              ))}
            </div>

            {/* Feature grid */}
            <div className="grid grid-cols-1 gap-3 mb-8">
              {features.map((f) => (
                <div key={f.label} className="flex gap-3 p-3 rounded-lg bg-surface border border-border hover:border-accent/20 transition-colors">
                  <span className="text-accent mt-0.5 shrink-0">→</span>
                  <div>
                    <div className="text-sm font-semibold text-text">{f.label}</div>
                    <div className="text-xs text-muted mt-0.5">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <a
                href="https://chatapp-swart-delta.vercel.app/chat"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl text-sm font-display font-semibold"
                style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}
              >
                Live Demo ↗
              </a>
              <a
                href="https://github.com/Sahil-Karanje/chat-frontend"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl text-sm font-display font-semibold border border-border text-muted hover:text-text transition-colors"
              >
                GitHub Repository
              </a>
              <Link
                to="/projects/chat-app"
                className="px-6 py-3 rounded-xl text-sm font-display font-semibold border border-accent/30 text-accent hover:bg-accent/10 transition-colors"
              >
                Deep Dive →
              </Link>
            </div>
          </div>

          {/* Right - Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
            animate-float
            className="animate-float"
          >
            <ChatMockup />
            <div className="mt-4 p-4 rounded-xl border border-border bg-surface font-mono text-xs">
              <div className="text-muted mb-2">// architecture snapshot</div>
              <div className="space-y-1">
                <div><span className="text-accent">client</span> ←→ <span className="text-accent2">socket.io</span> ←→ <span className="text-green-400">express</span></div>
                <div className="text-muted">         ↕ JWT verify   ↕ mongoose</div>
                <div><span className="text-accent">vercel</span> {'  '}                  <span className="text-accent2">render.com</span>    <span className="text-green-400">mongodb atlas</span></div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
