'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const projects = [
  {
    id: '01',
    title: 'Robust Fitting in Quantum Computers',
    status: 'Ongoing',
    description:
      'Advanced quantum fitting algorithm for optimizing quantum gates with integrated error mitigation techniques for enhanced performance.',
    tags: ['IBM Qiskit', 'Quantum Gates', 'Error Mitigation', 'Python'],
    accent: 'from-purple-500 to-pink-500',
    border: 'hover:border-purple-500/40',
    glow: 'hover:shadow-purple-500/10',
    icon: '⚛',
  },
  {
    id: '02',
    title: 'Heart Disease Prediction',
    status: 'Completed',
    description:
      'Classification model achieving 85% accuracy in predicting heart disease risk. Applied data preprocessing, feature selection, and K-Fold Cross-Validation.',
    tags: ['Scikit-learn', 'K-Fold CV', 'Feature Engineering', 'Python'],
    accent: 'from-cyan-500 to-blue-500',
    border: 'hover:border-cyan-500/40',
    glow: 'hover:shadow-cyan-500/10',
    icon: '🫀',
  },
  {
    id: '03',
    title: 'ATM Machine Simulation',
    status: 'Completed',
    description:
      'Console-based ATM system with balance enquiry, withdrawal, deposit, and mini-statement features. Built with OOP principles and HashMap-backed transaction history.',
    tags: ['Java', 'OOP', 'HashMap', 'Interface Design'],
    accent: 'from-emerald-500 to-teal-500',
    border: 'hover:border-emerald-500/40',
    glow: 'hover:shadow-emerald-500/10',
    icon: '🏧',
  },
  {
    id: '04',
    title: 'Predictive Stock Market Analytics',
    status: 'Completed',
    description:
      'Stock market prediction model using historical data. Implemented Linear Regression, LSTMs, and Random Forest ensemble for enhanced accuracy.',
    tags: ['TensorFlow', 'LSTM', 'Random Forest', 'Pandas'],
    accent: 'from-orange-500 to-amber-500',
    border: 'hover:border-orange-500/40',
    glow: 'hover:shadow-orange-500/10',
    icon: '📈',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-16 md:py-24 lg:py-28 px-6 md:px-12">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-cyan-400 text-xs tracking-[0.4em] uppercase mb-3"
        >
          Work
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 md:mb-4"
        >
          Featured{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Projects
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="text-white/40 text-sm md:text-base mb-10 md:mb-16 max-w-lg"
        >
          A selection of research projects, simulations, and ML systems built from
          ground up.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className={`group relative p-5 md:p-7 rounded-2xl bg-white/[0.03] border border-white/[0.07] ${p.border} backdrop-blur-sm transition-all duration-500 hover:shadow-2xl ${p.glow} overflow-hidden`}
            >
              {/* Gradient accent top bar */}
              <div
                className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${p.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{p.icon}</span>
                  <span className="text-white/20 text-xs font-mono">{p.id}</span>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    p.status === 'Ongoing'
                      ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  }`}
                >
                  {p.status}
                </span>
              </div>

              <h3
                className={`text-xl font-bold text-white mb-3 group-hover:bg-gradient-to-r group-hover:${p.accent} group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300`}
              >
                {p.title}
              </h3>

              <p className="text-white/50 text-sm leading-relaxed mb-6">
                {p.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-white/5 border border-white/[0.06] text-white/40 text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
