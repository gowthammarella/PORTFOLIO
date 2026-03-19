'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const stats = [
  { value: '9.25', label: 'CGPA', sub: 'out of 10.0' },
  { value: '98th', label: 'JEE Percentile', sub: 'All India' },
  { value: '5+', label: 'Projects', sub: 'ML & Quantum' },
  { value: '6', label: 'Certifications', sub: 'IIT, IIIT & more' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="relative py-16 md:py-28 lg:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
      >
        {/* Section label */}
        <p className="text-cyan-400 text-xs tracking-[0.4em] uppercase mb-4">About</p>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          {/* Left: Text */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5 md:mb-6"
            >
              Turning data into{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                decisions.
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-white/60 text-base md:text-lg leading-relaxed mb-4"
            >
              I&apos;m Gowtham Royal Vikramadithya — a B.Tech CSE (AI&amp;DS) student at Joy
              University, currently in Semester 5 with a 9.25 CGPA. I specialize in
              machine learning, data science, and quantum computing.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-white/60 text-base md:text-lg leading-relaxed mb-8"
            >
              From building classification models that predict heart disease risk with
              85% accuracy, to developing quantum fitting algorithms that optimize gate
              performance — I thrive at the intersection of cutting-edge research and
              practical engineering.
            </motion.p>

            {/* Contact links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              <a
                href="mailto:btds23083@joyuniversity.edu.in"
                className="flex items-center gap-2 px-3 py-2 rounded-full border border-white/10 text-white/60 hover:text-white hover:border-cyan-500/50 text-xs md:text-sm transition-all max-w-full overflow-hidden"
              >
                <span className="flex-shrink-0">✉</span>
                <span className="truncate">btds23083@joyuniversity.edu.in</span>
              </a>
              <a
                href="https://linkedin.com/in/gowtham-vikramaditya-marella"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-white/60 hover:text-white hover:border-purple-500/50 text-sm transition-all"
              >
                <span>in</span> LinkedIn
              </a>
              <a
                href="https://github.com/gowthammarella"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-white/60 hover:text-white hover:border-white/30 text-sm transition-all"
              >
                <span>⌥</span> GitHub
              </a>
            </motion.div>
          </div>

          {/* Right: Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
                className="group p-6 rounded-2xl bg-white/[0.03] border border-white/[0.07] hover:border-cyan-500/30 hover:bg-white/[0.06] transition-all duration-300"
              >
                <p className="text-4xl font-bold bg-gradient-to-br from-white to-white/60 bg-clip-text text-transparent">
                  {s.value}
                </p>
                <p className="text-white/80 text-sm font-medium mt-1">{s.label}</p>
                <p className="text-white/30 text-xs mt-0.5">{s.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
