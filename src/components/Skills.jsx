import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const skillCategories = [
  {
    label: 'Frontend',
    color: '0,212,255',
    skills: ['React.js', 'JavaScript ES6+', 'Hooks', 'Context API', 'Tailwind CSS'],
  },
  {
    label: 'State & Performance',
    color: '124,58,237',
    skills: ['Memoization', 'Render Optimization', 'Component Reusability', 'Controlled Components', 'React.memo / useMemo / useCallback'],
  },
  {
    label: 'Backend Understanding',
    color: '34,197,94',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'],
  },
  {
    label: 'Real-Time Systems',
    color: '251,146,60',
    skills: ['WebSockets', 'Socket.io', 'Message Sync Logic', 'Connection Management'],
  },
  {
    label: 'Deployment & Tools',
    color: '236,72,153',
    skills: ['Git', 'GitHub', 'Vercel', 'Render', 'Postman'],
  },
]

function SkillCard({ skill, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.4 }}
      whileHover={{ scale: 1.05, y: -2 }}
      className="px-4 py-2.5 rounded-lg border text-sm font-mono cursor-default transition-all duration-200"
      style={{
        borderColor: `rgba(${color},0.25)`,
        background: `rgba(${color},0.05)`,
        color: `rgba(${color},0.9)`,
      }}
    >
      {skill}
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-accent font-mono text-sm mb-3">// skills</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl">
            What I work with
          </h2>
        </motion.div>

        <div className="space-y-10">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: ci * 0.1, duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: `rgb(${cat.color})` }}
                />
                <span className="text-muted text-sm font-mono">{cat.label}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {cat.skills.map((skill, si) => (
                  <SkillCard
                    key={skill}
                    skill={skill}
                    color={cat.color}
                    delay={inView ? ci * 0.05 + si * 0.04 : 0}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
