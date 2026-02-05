import { useEffect, useRef } from "react"
import { useNavigate } from "react-router-dom"
import JSConfetti from "js-confetti"

import bigHugGif from "@/assets/big-hug-cat.gif"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"

import "./happy.css"

export default function Happy() {
  const navigate = useNavigate()
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const animationRef = useRef(null)
  const confettiRef = useRef(null)

  // Confetti Effect on Mount
  useEffect(() => {
    const jsConfetti = new JSConfetti()
    confettiRef.current = jsConfetti

    jsConfetti.addConfetti({
      emojis: ["🩷", "💖", "✨"],
      emojiSize: 50,
      confettiNumber: 100,
    })

    // Optional: Add another burst after a short delay for sustained celebration
    setTimeout(() => {
      jsConfetti.addConfetti({
        emojis: ["🩷", "💖", "✨"],
        emojiSize: 40,
        confettiNumber: 60,
      })
    }, 500)

    return () => {
      // Cleanup if needed, though js-confetti handles itself mostly
    }
  }, [])

  // Particle System (Reused from Landing)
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

  return (
    <div className="happy-root">
      <div className="happy-bg">
        <div className="happy-blob-container">
          <div className="happy-blob happy-blob-1" />
          <div className="happy-blob happy-blob-2" />
          <div className="happy-blob happy-blob-3" />
          <div className="happy-blob happy-blob-4" />
        </div>
      </div>

      <div className="happy-particles" aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>

      <div className="happy-content">
        <Card className="happy-card border-transparent bg-transparent shadow-none">
          <CardHeader className="happy-card-header">
            <p className="happy-card-title">
              Yaay! I’m so happy! I love you so much, Loopie. I can't wait for our
              Valentine’s Day date! 💖
            </p>
          </CardHeader>
          <CardContent className="happy-card-content">
            <div className="happy-media">
              <img
                src={bigHugGif}
                alt="Big hug cat"
                className="happy-gif"
              />
            </div>
          </CardContent>
          <CardFooter className="happy-card-footer">
            <Button
              className="happy-button-primary"
              onClick={() => navigate("/date")}
            >
              Let's Go!
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}