import { useState, useEffect, useRef } from "react"
import { useNavigate } from "react-router-dom"
import { format } from "date-fns"
import { Button } from "@/components/ui/button"
import letMeThink from "@/assets/let-me-think.jpg"
import "./summary.css"
import sadCat from "@/assets/sad-cat-1.gif"

export default function SummaryPage() {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const animationRef = useRef(null)

  const [isResponded, setIsResponded] = useState(false)
  const [datePicked, setDatePicked] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const storedResponded = localStorage.getItem("isResponded")
    const storedDate = localStorage.getItem("datePicked")

    if (storedResponded && storedDate) {
      setIsResponded(true)
      setDatePicked(new Date(storedDate))
    }
  }, [])

  // Particle System
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const config = {
      spawnRate: 5,
      minSize: 10,
      gravity: 0,
      drift: 0,
      speedMult: 1,
      friction: 0.99,
      fade: true,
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

        // Heart shape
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

  return (
    <div className="summary-root">
      <div className="summary-bg">
        <div className="summary-blob-container">
          <div className="summary-blob summary-blob-1" />
          <div className="summary-blob summary-blob-2" />
          <div className="summary-blob summary-blob-3" />
          <div className="summary-blob summary-blob-4" />
        </div>
      </div>

      <div className="summary-particles" aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>

      <div className="summary-content">
        <div className="summary-card">
          {isResponded && datePicked ? (
            <div className="summary-success-container">
              <h1 className="summary-title">Yay! Thank you, my dear.</h1>
              <p className="summary-subtitle">
                I’m already counting down the days until{" "}
                <span className="summary-highlight-date">
                  {format(datePicked, "MMMM do, yyyy")}
                </span>
                !
              </p>
              <div className="summary-gif-container">
                {/* Placeholder for now using the same image or a new one if available */}
                <img
                  src={letMeThink}
                  alt="Happy Cat"
                  className="summary-gif"
                />
              </div>
              <p className="summary-footer-message">
                See you then! 🥰
              </p>
              <p className="summary-love-note">
                “I love you my cutie baby Danie!”
              </p>
            </div>
          ) : (
            <div className="summary-easter-egg-container">
              <h1 className="summary-title">Oh no...</h1>
              <p className="summary-subtitle">
                It seems you haven't picked a date yet.
              </p>
              <img src={sadCat} alt="Sad Cat" className="summary-sad-cat size-64" />
              <p className="summary-subtext">Go pick a date my love</p>
              <Button
                className="summary-action-button"
                onClick={() => navigate("/date")}
              >
                Go back
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}