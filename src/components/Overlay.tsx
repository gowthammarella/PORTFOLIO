'use client'

import { MotionValue, motion, useTransform } from 'framer-motion'

interface Props {
  scrollYProgress: MotionValue<number>
}

function FadeSection({
  children,
  start,
  peak,
  end,
  align = 'center',
  scrollYProgress,
}: {
  children: React.ReactNode
  start: number
  peak: number
  end: number
  align?: 'left' | 'center' | 'right'
  scrollYProgress: MotionValue<number>
}) {
  const opacity = useTransform(
    scrollYProgress,
    [start, peak, end - 0.05, end],
    [0, 1, 1, 0]
  )
  const y = useTransform(scrollYProgress, [start, peak], [30, 0])

  const alignClass =
    align === 'left'
      ? 'items-start text-left px-6 md:px-16 lg:px-20'
      : align === 'right'
      ? 'items-end text-right px-6 md:px-16 lg:px-20'
      : 'items-center text-center px-6'

  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute inset-0 flex flex-col justify-center ${alignClass} z-10 pointer-events-none`}
    >
      {children}
    </motion.div>
  )
}

export default function Overlay({ scrollYProgress }: Props) {
  return (
    <>
      {/* Section 1 — 0–22%: Hero intro */}
      <FadeSection
        scrollYProgress={scrollYProgress}
        start={0}
        peak={0.04}
        end={0.22}
        align="center"
      >
        <p className="text-cyan-400 text-xs md:text-sm tracking-[0.3em] uppercase mb-2 md:mb-3 font-light">
          Welcome
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
          Gowtham Royal
          <br />
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Vikramadithya
          </span>
        </h1>
        <p className="mt-3 md:mt-4 text-white/60 text-sm md:text-xl font-light tracking-wide max-w-xs sm:max-w-none">
          ML Engineer · Quantum Computing · Data Science
        </p>
        <div className="mt-5 md:mt-8 flex flex-wrap gap-2 md:gap-3 justify-center">
          <span className="px-3 md:px-4 py-1.5 rounded-full border border-cyan-500/40 text-cyan-400 text-xs tracking-widest">
            B.Tech CSE (AI&amp;DS)
          </span>
          <span className="px-3 md:px-4 py-1.5 rounded-full border border-purple-500/40 text-purple-400 text-xs tracking-widest">
            CGPA 9.25
          </span>
        </div>
      </FadeSection>

      {/* Section 2 — 28–52%: tagline */}
      <FadeSection
        scrollYProgress={scrollYProgress}
        start={0.26}
        peak={0.32}
        end={0.52}
        align="left"
      >
        <p className="text-cyan-400 text-xs tracking-[0.4em] uppercase mb-3 md:mb-4">
          Philosophy
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-[85vw] md:max-w-lg">
          I build{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            intelligent
          </span>
          <br />
          systems.
        </h2>
        <p className="mt-3 md:mt-4 text-white/50 text-xs md:text-lg max-w-[75vw] sm:max-w-sm font-light">
          From preprocessing pipelines to quantum gate optimisation — crafting
          solutions that scale.
        </p>
      </FadeSection>

      {/* Section 3 — 58–82%: approach */}
      <FadeSection
        scrollYProgress={scrollYProgress}
        start={0.56}
        peak={0.62}
        end={0.82}
        align="right"
      >
        <p className="text-purple-400 text-xs tracking-[0.4em] uppercase mb-3 md:mb-4">
          Approach
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-[85vw] md:max-w-lg">
          Bridging design
          <br />
          and{' '}
          <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            engineering.
          </span>
        </h2>
        <p className="mt-3 md:mt-4 text-white/50 text-xs md:text-lg max-w-[75vw] sm:max-w-sm font-light">
          Where algorithms meet innovation — 98th percentile JEE, quantum
          researcher, full-stack builder.
        </p>
      </FadeSection>

      {/* Scroll hint */}
      <motion.div
        style={{
          opacity: useTransform(scrollYProgress, [0, 0.08], [1, 0]),
        }}
        className="absolute bottom-10 md:bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-white/30 text-xs tracking-widest uppercase">
          Scroll
        </span>
        <div className="w-px h-8 md:h-12 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
      </motion.div>
    </>
  )
}
