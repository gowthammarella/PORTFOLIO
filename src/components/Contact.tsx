'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const contactLinks = [
  {
    label: 'Email',
    value: 'btds23083@joyuniversity.edu.in',
    href: 'mailto:btds23083@joyuniversity.edu.in',
    icon: '✉',
    color: 'cyan',
  },
  {
    label: 'Phone',
    value: '+91 9160454653',
    href: 'tel:+919160454653',
    icon: '☎',
    color: 'blue',
  },
  {
    label: 'LinkedIn',
    value: 'gowtham-vikramaditya-marella',
    href: 'https://linkedin.com/in/gowtham-vikramaditya-marella',
    icon: 'in',
    color: 'purple',
  },
  {
    label: 'GitHub',
    value: 'gowthammarella',
    href: 'https://github.com/gowthammarella',
    icon: '⌥',
    color: 'emerald',
  },
]

const hoverMap: Record<string, string> = {
  cyan: 'hover:border-cyan-500/40 hover:bg-cyan-500/5',
  blue: 'hover:border-blue-500/40 hover:bg-blue-500/5',
  purple: 'hover:border-purple-500/40 hover:bg-purple-500/5',
  emerald: 'hover:border-emerald-500/40 hover:bg-emerald-500/5',
}

const iconMap: Record<string, string> = {
  cyan: 'text-cyan-400',
  blue: 'text-blue-400',
  purple: 'text-purple-400',
  emerald: 'text-emerald-400',
}

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="py-16 md:py-24 lg:py-28 px-6 md:px-12">
      <div className="max-w-4xl mx-auto" ref={ref}>
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-20"
        >
          <p className="text-cyan-400 text-xs tracking-[0.4em] uppercase mb-4">
            Let&apos;s Connect
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 md:mb-5">
            Have an idea?
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Let&apos;s build it.
            </span>
          </h2>
          <p className="text-white/40 text-base max-w-md mx-auto">
            Whether it&apos;s ML research, a quantum project, or something entirely new — I&apos;m
            open to collaborations and opportunities.
          </p>
          <motion.a
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3 }}
            href="mailto:btds23083@joyuniversity.edu.in"
            className="mt-6 md:mt-8 inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-medium text-sm md:text-base hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20"
          >
            <span>✉</span> Send me a message
          </motion.a>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid sm:grid-cols-2 gap-4">
          {contactLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
              className={`flex items-center gap-4 p-5 rounded-xl bg-white/[0.03] border border-white/[0.07] transition-all duration-300 group ${hoverMap[link.color]}`}
            >
              <span className={`text-xl w-8 text-center ${iconMap[link.color]}`}>
                {link.icon}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-white/40 text-xs tracking-widest uppercase">
                  {link.label}
                </p>
                <p className="text-white/80 group-hover:text-white text-xs md:text-sm font-medium mt-0.5 transition-colors truncate">
                  {link.value}
                </p>
              </div>
              <span className="ml-auto text-white/20 group-hover:text-white/60 transition-colors">→</span>
            </motion.a>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-12 md:mt-20 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-white/20 text-xs text-center sm:text-left"
        >
          <p>© 2025 Gowtham Royal Vikramadithya. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with{' '}
            <span className="text-red-400">♥</span>{' '}
            using Next.js &amp; Framer Motion
          </p>
        </motion.div>
      </div>
    </section>
  )
}
