import { useEffect, useRef } from 'react'

interface Star {
  x: number
  y: number
  size: number
  baseAlpha: number
  currentAlpha: number
  twinkleSpeed: number
  phase: number
  color: string
  hasSpikes: boolean
  spikeSize: number
}

interface ShootingStar {
  x: number
  y: number
  length: number
  speed: number
  angle: number
  opacity: number
  maxOpacity: number
  color: string
  tailWidth: number
}

const STAR_COLORS = [
  'rgba(255, 255, 255, ',   // Pure white
  'rgba(233, 213, 255, ',   // Pale lilac/violet
  'rgba(216, 180, 254, ',   // Soft purple
  'rgba(199, 210, 254, ',   // Soft celestial indigo
  'rgba(224, 231, 255, ',   // Ice blue
  'rgba(254, 240, 138, '    // Golden starlight
]

export default function StarryBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let isVisible = true
    let width = 0
    let height = 0
    let dpr = 1

    let stars: Star[] = []
    let shootingStars: ShootingStar[] = []
    let nextShootingStarTime = Date.now() + 1000 + Math.random() * 2000

    // Mouse coordinates for subtle parallax & interactive glow
    let mouseX = -1000
    let mouseY = -1000
    let targetParallaxX = 0
    let targetParallaxY = 0
    let currentParallaxX = 0
    let currentParallaxY = 0

    const initStars = () => {
      // Density based on area: roughly 1 star per 3200 sq pixels
      const count = Math.min(260, Math.max(90, Math.floor((width * height) / 3600)))
      stars = []

      for (let i = 0; i < count; i++) {
        const sizeRand = Math.random()
        // Most stars are tiny (0.6 - 1.4px), some medium (1.4 - 2.0px), a few bright focal stars (2.0 - 2.8px)
        let size: number
        let hasSpikes = false
        let spikeSize = 0

        if (sizeRand > 0.94) {
          size = 2.0 + Math.random() * 1.0
          hasSpikes = Math.random() > 0.3
          spikeSize = size * (2.8 + Math.random() * 2)
        } else if (sizeRand > 0.75) {
          size = 1.3 + Math.random() * 0.7
        } else {
          size = 0.6 + Math.random() * 0.7
        }

        const color = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)]
        const baseAlpha = 0.2 + Math.random() * 0.6
        const twinkleSpeed = 0.0015 + Math.random() * 0.0035

        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size,
          baseAlpha,
          currentAlpha: baseAlpha,
          twinkleSpeed,
          phase: Math.random() * Math.PI * 2,
          color,
          hasSpikes,
          spikeSize
        })
      }
    }

    const spawnShootingStar = () => {
      // Choose angle: ~25 to 45 degrees downward
      const angle = (Math.PI / 180) * (25 + Math.random() * 30)
      const length = 90 + Math.random() * 90
      const speed = 10 + Math.random() * 7

      // Start either near top edge or top left/right
      const startFromTop = Math.random() > 0.3
      const x = startFromTop
        ? Math.random() * (width * 0.8)
        : Math.random() * 100
      const y = startFromTop
        ? Math.random() * 80
        : Math.random() * (height * 0.4)

      shootingStars.push({
        x,
        y,
        length,
        speed,
        angle,
        opacity: 0,
        maxOpacity: 0.85 + Math.random() * 0.15,
        color: Math.random() > 0.4 ? 'rgba(216, 180, 254, ' : 'rgba(255, 255, 255, ',
        tailWidth: 1.2 + Math.random() * 1.2
      })
    }

    const handleResize = () => {
      const rect = container.getBoundingClientRect()
      width = Math.floor(rect.width)
      height = Math.floor(rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      initStars()
    }

    handleResize()

    const resizeObserver = new ResizeObserver(() => {
      handleResize()
    })
    resizeObserver.observe(container)

    // Track intersection to stop loop when not visible
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting
          if (isVisible) {
            lastTime = performance.now()
          }
        })
      },
      { threshold: 0.05 }
    )
    intersectionObserver.observe(container)

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      mouseX = e.clientX - rect.left
      mouseY = e.clientY - rect.top

      // Subtle parallax target (-12px to +12px)
      targetParallaxX = ((mouseX / width) - 0.5) * 16
      targetParallaxY = ((mouseY / height) - 0.5) * 16
    }

    const handleMouseLeave = () => {
      mouseX = -1000
      mouseY = -1000
      targetParallaxX = 0
      targetParallaxY = 0
    }

    container.addEventListener('mousemove', handleMouseMove)
    container.addEventListener('mouseleave', handleMouseLeave)

    let lastTime = performance.now()

    const render = (time: number) => {
      animationFrameId = requestAnimationFrame(render)

      if (!isVisible) return

      const delta = Math.min(time - lastTime, 64)
      lastTime = time

      // Smooth parallax transition
      currentParallaxX += (targetParallaxX - currentParallaxX) * 0.05
      currentParallaxY += (targetParallaxY - currentParallaxY) * 0.05

      ctx.save()
      ctx.scale(dpr, dpr)
      ctx.clearRect(0, 0, width, height)

      // Draw celestial background stars
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i]
        star.phase += star.twinkleSpeed * delta

        // Twinkle between 0.15 and 1.0
        const twinkleFactor = (Math.sin(star.phase) + 1) / 2
        let alpha = star.baseAlpha + (1 - star.baseAlpha) * twinkleFactor * 0.8

        // Subtle interactive proximity glow when cursor is near
        const dx = (star.x + currentParallaxX * 0.5) - mouseX
        const dy = (star.y + currentParallaxY * 0.5) - mouseY
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 120) {
          const proximityBoost = (1 - dist / 120) * 0.5
          alpha = Math.min(1, alpha + proximityBoost)
        }

        const renderX = star.x + currentParallaxX * (0.3 + (star.size / 3) * 0.4)
        const renderY = star.y + currentParallaxY * (0.3 + (star.size / 3) * 0.4)

        // Draw star halo/glow for brighter stars
        if (star.size > 1.6 && alpha > 0.5) {
          const glowGrad = ctx.createRadialGradient(
            renderX,
            renderY,
            0,
            renderX,
            renderY,
            star.size * 3.5
          )
          glowGrad.addColorStop(0, `${star.color}${alpha * 0.6})`)
          glowGrad.addColorStop(1, `${star.color}0)`)
          ctx.fillStyle = glowGrad
          ctx.beginPath()
          ctx.arc(renderX, renderY, star.size * 3.5, 0, Math.PI * 2)
          ctx.fill()
        }

        // Draw star core
        ctx.fillStyle = `${star.color}${alpha})`
        ctx.beginPath()
        ctx.arc(renderX, renderY, star.size, 0, Math.PI * 2)
        ctx.fill()

        // 4-point diffraction spike for prominent stars when sparkling
        if (star.hasSpikes && alpha > 0.65) {
          const spikeLen = star.spikeSize * ((alpha - 0.65) / 0.35)
          ctx.strokeStyle = `${star.color}${alpha * 0.5})`
          ctx.lineWidth = 0.75
          ctx.beginPath()
          // Horizontal spike
          ctx.moveTo(renderX - spikeLen, renderY)
          ctx.lineTo(renderX + spikeLen, renderY)
          // Vertical spike
          ctx.moveTo(renderX, renderY - spikeLen)
          ctx.lineTo(renderX, renderY + spikeLen)
          ctx.stroke()
        }
      }

      // Check shooting star spawn
      const now = Date.now()
      if (now > nextShootingStarTime) {
        spawnShootingStar()
        nextShootingStarTime = now + 2400 + Math.random() * 3200
      }

      // Draw and update shooting stars
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i]

        ss.x += Math.cos(ss.angle) * ss.speed * (delta / 16)
        ss.y += Math.sin(ss.angle) * ss.speed * (delta / 16)

        // Fade in rapidly, then fade out
        if (ss.opacity < ss.maxOpacity && ss.x < width * 0.5) {
          ss.opacity = Math.min(ss.maxOpacity, ss.opacity + 0.08)
        } else {
          ss.opacity -= 0.015
        }

        if (ss.opacity <= 0 || ss.x > width + 100 || ss.y > height + 100) {
          shootingStars.splice(i, 1)
          continue
        }

        const tailX = ss.x - Math.cos(ss.angle) * ss.length
        const tailY = ss.y - Math.sin(ss.angle) * ss.length

        const gradient = ctx.createLinearGradient(tailX, tailY, ss.x, ss.y)
        gradient.addColorStop(0, `${ss.color}0)`)
        gradient.addColorStop(0.7, `${ss.color}${ss.opacity * 0.4})`)
        gradient.addColorStop(1, `rgba(255, 255, 255, ${ss.opacity})`)

        ctx.strokeStyle = gradient
        ctx.lineWidth = ss.tailWidth
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(tailX, tailY)
        ctx.lineTo(ss.x, ss.y)
        ctx.stroke()

        // Bright point at head
        ctx.fillStyle = `rgba(255, 255, 255, ${ss.opacity})`
        ctx.beginPath()
        ctx.arc(ss.x, ss.y, 1.4, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.restore()
    }

    animationFrameId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(animationFrameId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      container.removeEventListener('mousemove', handleMouseMove)
      container.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Deep Violet / Indigo Cosmic Space Gradient Base */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-[#12072b] to-slate-950" />

      {/* Cosmic Nebula Cloud Layer 1: Core Violet Glow (Center-Top) */}
      <div
        className="absolute -top-[15%] left-1/2 -translate-x-1/2 w-[900px] h-[550px] rounded-full opacity-45 blur-[120px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(147, 51, 234, 0.45) 0%, rgba(109, 40, 217, 0.25) 45%, transparent 75%)'
        }}
      />

      {/* Cosmic Nebula Cloud Layer 2: Fuchsia / Magenta Stellar Cloud (Bottom-Right) */}
      <div
        className="absolute bottom-[-10%] right-[-5%] w-[650px] h-[450px] rounded-full opacity-35 blur-[110px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(192, 38, 211, 0.35) 0%, rgba(147, 51, 234, 0.15) 50%, transparent 75%)'
        }}
      />

      {/* Cosmic Nebula Cloud Layer 3: Deep Indigo / Cyan Stardust (Bottom-Left) */}
      <div
        className="absolute top-[35%] -left-[10%] w-[600px] h-[450px] rounded-full opacity-30 blur-[100px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(99, 102, 241, 0.35) 0%, rgba(79, 70, 229, 0.15) 50%, transparent 70%)'
        }}
      />

      {/* Starfield Canvas (Stars, Twinkles & Shooting Stars) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      {/* Top subtle cosmic horizon border */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      {/* Bottom subtle cosmic horizon border */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />

      {/* Smooth vignette to ensure seamless blending with neighboring dark sections */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950 opacity-60" />
    </div>
  )
}
