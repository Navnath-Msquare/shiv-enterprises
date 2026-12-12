import { useEffect, useRef } from 'react'

/**
 * Lightweight GPU-friendly canvas rendering glowing golden-red grinding sparks.
 * Automatically disables animation if user prefers reduced motion.
 */
export function SparkCanvas({ density = 38 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = canvas.getContext('2d')
    let animationId
    let width = 0
    let height = 0

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      width = parent.clientWidth
      height = parent.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const createSpark = (initial = false) => {
      const fromRight = Math.random() > 0.35
      return {
        x: initial ? Math.random() * width : fromRight ? width * (0.55 + Math.random() * 0.45) : Math.random() * width,
        y: initial ? Math.random() * height : height * (0.2 + Math.random() * 0.6),
        vx: -(1.2 + Math.random() * 3.4),
        vy: (Math.random() - 0.35) * 2.2,
        life: initial ? Math.random() * 120 : 0,
        maxLife: 70 + Math.random() * 90,
        size: 1 + Math.random() * 2.1,
        hue: Math.random() > 0.3 ? 32 + Math.random() * 18 : 4 + Math.random() * 10,
      }
    }

    const sparks = Array.from({ length: density }, () => createSpark(true))

    const tick = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i]
        const prevX = s.x
        const prevY = s.y

        s.x += s.vx
        s.y += s.vy
        s.vy += 0.032 // slight gravity arc
        s.life += 1

        const progress = s.life / s.maxLife
        const alpha = Math.sin(progress * Math.PI) * 0.85

        if (alpha > 0.02) {
          ctx.beginPath()
          ctx.moveTo(prevX, prevY)
          ctx.lineTo(s.x - s.vx * 2.2, s.y - s.vy * 2.2)
          ctx.strokeStyle = `hsla(${s.hue}, 96%, 62%, ${alpha})`
          ctx.lineWidth = s.size
          ctx.lineCap = 'round'
          ctx.stroke()

          ctx.beginPath()
          ctx.arc(s.x, s.y, s.size * 0.75, 0, Math.PI * 2)
          ctx.fillStyle = `hsla(${s.hue + 10}, 100%, 78%, ${alpha})`
          ctx.fill()
        }

        if (s.life >= s.maxLife || s.x < -20 || s.y > height + 20) {
          sparks[i] = createSpark(false)
        }
      }

      animationId = requestAnimationFrame(tick)
    }

    animationId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [density])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full z-10"
      aria-hidden="true"
    />
  )
}
