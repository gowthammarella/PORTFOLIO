import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import Certifications from '@/components/Certifications'
import Contact from '@/components/Contact'

// Dynamically import the canvas component to avoid SSR issues
const ScrollyCanvas = dynamic(() => import('@/components/ScrollyCanvas'), {
  ssr: false,
  loading: () => (
    <div
      style={{ height: '500vh' }}
      className="bg-[#121212]"
    />
  ),
})

export default function Home() {
  return (
    <main className="bg-[#0d0d0d] min-h-screen">
      <Navbar />

      {/* Scrollytelling hero sequence */}
      <ScrollyCanvas />

      {/* Content sections */}
      <div className="relative z-10">
        {/* Subtle section divider gradient */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <About />

        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        </div>

        <Skills />

        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        </div>

        <Projects />

        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        </div>

        <Certifications />

        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        </div>

        <Contact />
      </div>
    </main>
  )
}
