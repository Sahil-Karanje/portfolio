import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const education = [
  {
    degree: 'Bachelor of Computer Applications',
    institution: 'University',
    year: '2024',
    detail: 'CGPA: 8.74',
    icon: '🎓',
    highlight: true,
  },
]

const certifications = [
  {
    name: 'MERN Stack Training',
    issuer: 'Certification Authority',
    year: '2024',
    icon: '⚙️',
    imgUrl: 'https://raw.githubusercontent.com/Sahil-Karanje/Certificates/master/MERN%20stack%20certificate/MERN%20training%20certificate.jpg',
    color: '0,212,255',
  },
  {
    name: 'IBM Data Analytics',
    issuer: 'IBM / IT Vedant',
    year: '2023',
    icon: '📊',
    imgUrl: null,
    pdfUrl: 'https://github.com/Sahil-Karanje/Certificates/blob/master/IBM%20data%20analytics/IBM%20DA0101EN%20Certificate%20_%20IT%20Vedant.pdf',
    color: '124,58,237',
  },
]

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="education" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-accent font-mono text-sm mb-3">// education</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl">Credentials</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Degree */}
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="p-6 rounded-2xl border border-accent/30 bg-surface glow"
            >
              <div className="text-3xl mb-4">{edu.icon}</div>
              <div className="font-mono text-xs text-accent mb-1">{edu.year}</div>
              <h3 className="font-display font-bold text-lg mb-1">{edu.degree}</h3>
              <p className="text-muted text-sm mb-3">{edu.institution}</p>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-mono border border-accent/30 text-accent bg-accent/5">
                {edu.detail}
              </span>
            </motion.div>
          ))}

          {/* Certifications */}
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
              className="p-6 rounded-2xl border border-border bg-surface hover:border-accent/20 transition-colors overflow-hidden"
            >
              <div className="text-3xl mb-4">{cert.icon}</div>
              <div className="font-mono text-xs text-muted mb-1">{cert.year}</div>
              <h3 className="font-display font-bold text-lg mb-1">{cert.name}</h3>
              <p className="text-muted text-sm mb-4">{cert.issuer}</p>

              {cert.imgUrl && (
                <a
                  href={cert.imgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mb-4 rounded-lg overflow-hidden border border-border"
                >
                  <img
                    src={cert.imgUrl}
                    alt={cert.name}
                    className="w-full h-32 object-cover object-top hover:scale-105 transition-transform duration-300"
                    onError={(e) => { e.target.style.display = 'none' }}
                  />
                </a>
              )}

              <a
                href={cert.imgUrl || cert.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors"
                style={{
                  borderColor: `rgba(${cert.color},0.3)`,
                  color: `rgba(${cert.color},0.9)`,
                  background: `rgba(${cert.color},0.05)`,
                }}
              >
                View Certificate ↗
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
