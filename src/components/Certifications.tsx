'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const certs = [
  {
    title: 'Mathematical Foundation for Data Science & ML',
    issuer: 'IIIT Raipur',
    icon: '🧮',
    color: 'cyan',
  },
  {
    title: 'Data Science and Analytics',
    issuer: 'HP Life',
    icon: '📊',
    color: 'blue',
  },
  {
    title: 'Course on Quantum Computing',
    issuer: 'C-DAC & IIT Roorkee',
    icon: '⚛',
    color: 'purple',
  },
  {
    title: 'Code2Create 6.0 Hackathon',
    issuer: 'VIT Vellore (2025)',
    icon: '🏆',
    color: 'yellow',
  },
  {
    title: 'Workshop on AIML with Data Science',
    issuer: 'Ethical Edufabrica, IISC Bangalore',
    icon: '🤖',
    color: 'pink',
  },
  {
    title: 'Programming in Java — Elite + Gold',
    issuer: 'IIT Kharagpur (NPTEL)',
    icon: '☕',
    color: 'orange',
  },
]

const borderMap: Record<string, string> = {
  cyan: 'hover:border-cyan-500/40 hover:shadow-cyan-500/10',
  blue: 'hover:border-blue-500/40 hover:shadow-blue-500/10',
  purple: 'hover:border-purple-500/40 hover:shadow-purple-500/10',
  yellow: 'hover:border-yellow-500/40 hover:shadow-yellow-500/10',
  pink: 'hover:border-pink-500/40 hover:shadow-pink-500/10',
  orange: 'hover:border-orange-500/40 hover:shadow-orange-500/10',
}

const textMap: Record<string, string> = {
  cyan: 'text-cyan-400',
  blue: 'text-blue-400',
  purple: 'text-purple-400',
  yellow: 'text-yellow-400',
  pink: 'text-pink-400',
  orange: 'text-orange-400',
}

export default function Certifications() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="certifications" className="py-16 md:py-24 lg:py-28 px-6 md:px-12">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-cyan-400 text-xs tracking-[0.4em] uppercase mb-3"
        >
          Achievements
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 md:mb-16"
        >
          Certifications &{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Recognitions
          </span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group flex gap-4 items-start p-5 rounded-xl bg-white/[0.03] border border-white/[0.07] ${borderMap[cert.color]} transition-all duration-300 hover:shadow-lg cursor-default`}
            >
              <span className="text-2xl mt-0.5 flex-shrink-0">{cert.icon}</span>
              <div>
                <p className="text-white/90 text-sm font-medium leading-snug">
                  {cert.title}
                </p>
                <p className={`text-xs mt-1.5 font-medium ${textMap[cert.color]}`}>
                  {cert.issuer}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Extra achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-8 flex flex-col sm:flex-row gap-4"
        >
          <div className="flex-1 p-5 rounded-xl bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20">
            <p className="text-yellow-400 text-xs tracking-widest uppercase mb-1">Academic</p>
            <p className="text-white font-semibold">98th Percentile — JEE</p>
            <p className="text-white/40 text-xs mt-1">Demonstrating strong analytical and problem-solving skills</p>
          </div>
          <div className="flex-1 p-5 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
            <p className="text-cyan-400 text-xs tracking-widest uppercase mb-1">Leadership</p>
            <p className="text-white font-semibold">Student Council Member</p>
            <p className="text-white/40 text-xs mt-1">Recognized for leadership, communication, and team coordination</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
