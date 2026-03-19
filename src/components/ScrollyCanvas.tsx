'use client'

import { useEffect, useRef } from 'react'
import { useScroll, useMotionValueEvent } from 'framer-motion'
import Overlay from './Overlay'

const TOTAL_FRAMES = 40
const PAD = 3

function frameSrc(i: number) {
  return `/sequence/ezgif-frame-${String(i).padStart(PAD, '0')}.png`
}

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const currentFrameRef = useRef(0)
  const rafRef = useRef<number | null>(null)

  const { scrollYProgress } = useScroll({ target: containerRef })

  // Draw frame on canvas with cover-fit logic
  function drawFrame(index: number) {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const img = imagesRef.current[index]
    if (!img?.complete || img.naturalWidth === 0) return

    const cw = canvas.width
    const ch = canvas.height
    const iw = img.naturalWidth
    const ih = img.naturalHeight
    const scale = Math.max(cw / iw, ch / ih)
    const x = (cw - iw * scale) / 2
    const y = (ch - ih * scale) / 2

    ctx.clearRect(0, 0, cw, ch)
    ctx.drawImage(img, x, y, iw * scale, ih * scale)
  }

  // Preload all images
  useEffect(() => {
    const imgs: HTMLImageElement[] = []
    let loaded = 0

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new window.Image()
      img.src = frameSrc(i)
      img.onload = () => {
        loaded++
        // Draw first frame once it loads
        if (i === 1) drawFrame(0)
        // Once all loaded, re-draw current frame
        if (loaded === TOTAL_FRAMES) drawFrame(currentFrameRef.current)
      }
      imgs.push(img)
    }
    imagesRef.current = imgs

    // ResizeObserver to keep canvas crisp
    const canvas = canvasRef.current
    if (!canvas) return
    const observer = new ResizeObserver(() => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      drawFrame(currentFrameRef.current)
    })
    observer.observe(canvas)

    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const raw = Math.round(latest * (TOTAL_FRAMES - 1))
    const idx = Math.min(Math.max(raw, 0), TOTAL_FRAMES - 1)
    if (idx === currentFrameRef.current) return
    currentFrameRef.current = idx
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => drawFrame(idx))
  })

  return (
    <div ref={containerRef} className="relative" style={{ height: '500vh' }}>
      {/* Sticky viewport — use dvh so iOS Safari doesn't cut off under address bar */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#121212]">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ display: 'block' }}
        />
        {/* Overlay text sections */}
        <Overlay scrollYProgress={scrollYProgress} />

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0d0d0d] to-transparent pointer-events-none z-20" />
      </div>
    </div>
  )
}
