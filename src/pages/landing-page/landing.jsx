import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"

import cuteLookingGif from "@/assets/cute-looking.gif"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"

import "./landing.css"

export default function Landing() {
  const noButtonRef = useRef(null)
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const animationRef = useRef(null)
  const navigate = useNavigate();

  const [isMobile, setIsMobile] = useState(false)
  const [scaleLevel, setScaleLevel] = useState(0)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const config = {
      type: "heart",
      spawnRate: 5,
      minSize: 10,
      gravity: 0,
      drift: 0,
      speedMult: 1,
      friction: 0.99,
      fade: true,
      interaction: "none",
      lifeSpan: 400,
    }

    const palette = [
      "#F9EFE3",
      "#E9A8A6",
      "#F7C8D0",
      "#C84C44",
      "#D1AFA3",
      "#E8D6A4",
    ]

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resize()
    window.addEventListener("resize", resize)

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height

        const angle = Math.random() * Math.PI * 2
        const force = Math.random() * 2 + 1

        this.vx = Math.cos(angle) * force * config.speedMult
        this.vy = Math.sin(angle) * force * config.speedMult

        this.size = Math.random() * config.minSize + 5
        this.baseSize = this.size
        this.color = palette[Math.floor(Math.random() * palette.length)]
        this.opacity = 1
        this.age = 0
        this.maxAge = Math.random() * config.lifeSpan + 100
        this.rotation = Math.random() * Math.PI * 2
        this.rotSpeed = (Math.random() - 0.5) * 0.1
      }

      update() {
        this.vx *= config.friction
        this.vy *= config.friction
        this.vy += config.gravity
        this.vx += config.drift

        this.x += this.vx
        this.y += this.vy
        this.rotation += this.rotSpeed
        this.age += 1

        if (config.fade) {
          this.opacity = 1 - this.age / this.maxAge
        }

        this.size =
          this.baseSize * (0.5 + Math.sin(this.age * 0.1) * 0.2 + 0.5)
      }

      draw() {
        ctx.save()
        ctx.translate(this.x, this.y)
        ctx.rotate(this.rotation)
        ctx.globalAlpha = Math.max(0, this.opacity)
        ctx.fillStyle = this.color

        const s = this.size

        ctx.beginPath()
        ctx.moveTo(0, s / 4)
        ctx.bezierCurveTo(0, 0, -s / 2, 0, -s / 2, s / 4)
        ctx.bezierCurveTo(-s / 2, s / 2, 0, s * 0.75, 0, s)
        ctx.bezierCurveTo(0, s * 0.75, s / 2, s / 2, s / 2, s / 4)
        ctx.bezierCurveTo(s / 2, 0, 0, 0, 0, s / 4)
        ctx.fill()

        ctx.restore()
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (Math.random() * 10 < config.spawnRate) {
        particlesRef.current.push(new Particle())
      }

      for (let i = particlesRef.current.length - 1; i >= 0; i -= 1) {
        const particle = particlesRef.current[i]
        particle.update()
        particle.draw()

        if (particle.age > particle.maxAge || particle.opacity <= 0) {
          particlesRef.current.splice(i, 1)
        }
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener("resize", resize)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const mouseRef = useRef({ x: -1000, y: -1000 })
  const buttonOffset = useRef({ x: 0, y: 0 })

  useEffect(() => {
    let animationFrameId

    const lerp = (start, end, factor) => {
      return start + (end - start) * factor
    }

    const animateRepulsion = () => {
      // Disable repulsion logic on mobile
      if (isMobile) {
        if (noButtonRef.current) {
          noButtonRef.current.style.transform = ""
        }
        return
      }

      const btn = noButtonRef.current
      if (!btn) return

      const rect = btn.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const mouseX = mouseRef.current.x
      const mouseY = mouseRef.current.y

      const dx = mouseX - centerX
      const dy = mouseY - centerY
      const distance = Math.sqrt(dx * dx + dy * dy)

      // Configurations for Repulsion
      const repulsionRadius = 140
      const repulsionStrength = 8
      const jumpMultiplier = 4

      let targetX = 0
      let targetY = 0

      if (distance < repulsionRadius) {
        const angle = Math.atan2(dy, dx)
        const proximity = (repulsionRadius - distance) / repulsionRadius

        // Calculate force
        // Base force
        let force = proximity * repulsionStrength * 50 // Base multiplier for pixels

        // Jump Multiplier application:
        // As proximity increases, the jump multiplier kicks in non-linearly
        const jumpFactor = 1 + (proximity * jumpMultiplier)

        force *= jumpFactor

        // Move AWAY from mouse (angle + PI)
        targetX = Math.cos(angle + Math.PI) * force
        targetY = Math.sin(angle + Math.PI) * force
      }

      const smoothness = 0.1

      buttonOffset.current.x = lerp(buttonOffset.current.x, targetX, smoothness)
      buttonOffset.current.y = lerp(buttonOffset.current.y, targetY, smoothness)

      btn.style.transform = `translate(${buttonOffset.current.x}px, ${buttonOffset.current.y}px)`

      animationFrameId = requestAnimationFrame(animateRepulsion)
    }

    animateRepulsion()

    return () => {
      cancelAnimationFrame(animationFrameId)
    }
  }, [isMobile])

  const handleNoInteraction = () => {
    if (isMobile) {
      setScaleLevel(prev => prev + 1)
    }
  }

  // Calculate mobile styles based on scaleLevel
  const getMobileStyles = () => {
    if (!isMobile) return { noBtn: {}, yesBtn: {} }

    // Logic from scale-button.jsx "Shrink x Grow"
    const c = scaleLevel

    return {
      noBtn: {
        transform: `scale(${Math.max(0.1, 1 - c * 0.15)})`,
        opacity: Math.max(0, 1 - c * 0.15),
        transition: "all 0.3s ease-out"
      },
      yesBtn: {
        transform: `scale(${Math.min(1.8, 1 + c * 0.2)})`,
        transition: "all 0.3s ease-out"
      }
    }
  }

  const mobileStyles = getMobileStyles()

  return (
    <div className="landing-root">
      <div className="landing-bg">
        <div className="landing-blob-container">
          <div className="landing-blob landing-blob-1" />
          <div className="landing-blob landing-blob-2" />
          <div className="landing-blob landing-blob-3" />
          <div className="landing-blob landing-blob-4" />
        </div>
      </div>

      <div className="landing-particles" aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>

      <div className="landing-content">
        <Card className="landing-card border-transparent bg-transparent shadow-none">
          <CardHeader className="landing-card-header">
            <p className="landing-card-title">
              My dear, sweet Loopie, will you be my Valentine?
            </p>
          </CardHeader>
          <CardContent className="landing-card-content">
            <div className="landing-media">
              <img
                src={cuteLookingGif}
                alt="Cute character asking to be your valentine"
                className="landing-gif"
              />
            </div>
          </CardContent>
          <CardFooter className="landing-card-footer">
            <div
              className="landing-no-button"
              ref={noButtonRef}
              onClick={handleNoInteraction}
              style={mobileStyles.noBtn}
            >
              <Button variant="secondary" className="landing-button-secondary">
                NO, Ayoko nga
              </Button>
            </div>
            <Button
              className="landing-button-primary"
              onClick={() => navigate("/happy")}
              style={mobileStyles.yesBtn}
            >
              Absolutely, YES!
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}