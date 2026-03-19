'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const skillGroups = [
  {
    category: 'Programming',
    color: 'cyan',
    skills: ['Python', 'C++', 'C', 'Java'],
  },
  {
    category: 'Machine Learning',
    color: 'purple',
    skills: ['Scikit-learn', 'TensorFlow', 'LSTMs', 'Random Forest'],
  },
  {
    category: 'Quantum Computing',
    color: 'pink',
    skills: ['IBM Qiskit', 'TensorFlow Quantum', 'Quantum Gates', 'Error Mitigation'],
  },
  {
    category: 'Data Science',
    color: 'blue',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'SQL', 'R'],
  },
  {
    category: 'Cloud & Dev Tools',
    color: 'emerald',
    skills: ['Google Colab', 'Jupyter Notebook', 'GitHub'],
  },
  {
    category: 'Soft Skills',
    color: 'orange',
    skills: ['Leadership', 'Problem-Solving', 'Communication', 'Innovation'],
  },
]

const colorMap: Record<string, string> = {
  cyan: 'border-cyan-500/30 text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 hover:border-cyan-400/50',
  purple: 'border-purple-500/30 text-purple-300 bg-purple-500/10 hover:bg-purple-500/20 hover:border-purple-400/50',
  pink: 'border-pink-500/30 text-pink-300 bg-pink-500/10 hover:bg-pink-500/20 hover:border-pink-400/50',
  blue: 'border-blue-500/30 text-blue-300 bg-blue-500/10 hover:bg-blue-500/20 hover:border-blue-400/50',
  emerald: 'border-emerald-500/30 text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 hover:border-emerald-400/50',
  orange: 'border-orange-500/30 text-orange-300 bg-orange-500/10 hover:bg-orange-500/20 hover:border-orange-400/50',
}

const headColor: Record<string, string> = {
  cyan: 'text-cyan-400',
  purple: 'text-purple-400',
  pink: 'text-pink-400',
  blue: 'text-blue-400',
  emerald: 'text-emerald-400',
  orange: 'text-orange-400',
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="py-16 md:py-24 lg:py-28 px-6 md:px-12">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-cyan-400 text-xs tracking-[0.4em] uppercase mb-3"
        >
          Skills
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-10 md:mb-16"
        >
          Tech{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Arsenal
          </span>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: gi * 0.1 }}
              className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/10 transition-colors"
            >
              <p className={`text-xs tracking-widest uppercase font-semibold mb-4 ${headColor[group.color]}`}>
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3 py-1.5 rounded-full border text-xs font-medium transition-all duration-200 cursor-default ${colorMap[group.color]}`}
                  >
                    {skill}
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
