import { useState, useEffect, useRef } from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"
import { useNavigate } from "react-router-dom"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import letMeThink from "@/assets/let-me-think.jpg"
import "./date.css"

export default function DatePage() {
  const [date, setDate] = useState()
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const animationRef = useRef(null)
  const navigate = useNavigate();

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
    <div className="date-root">
      <div className="date-bg">
        <div className="date-blob-container">
          <div className="date-blob date-blob-1" />
          <div className="date-blob date-blob-2" />
          <div className="date-blob date-blob-3" />
          <div className="date-blob date-blob-4" />
        </div>
      </div>

      <div className="date-particles" aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>

      <div className="date-content">
        <div className="date-card">
          <div className="date-header">
            <h1 className="date-title">
              When are you free to celebrate together?
            </h1>
          </div>

          <div className="date-gif-container">
            <img
              src={letMeThink}
              alt="Thinking cat"
              className="date-gif"
            />
          </div>

          <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-[240px] justify-start text-left font-normal bg-white/50 border-white/60 hover:bg-white/80",
                  !date && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={date}
                onSelect={(newDate) => {
                  setDate(newDate)
                  setIsCalendarOpen(false)
                }}
                initialFocus
              />
            </PopoverContent>
          </Popover>

          <Button
            className="date-action-button"
            onClick={() => {
              if (date) {
                localStorage.setItem("datePicked", date.toISOString())
                localStorage.setItem("isResponded", "true")
                navigate("/summary")
              } else {
                alert("Please select a date first!")
              }
            }}
          >
            Done!
          </Button>
        </div>
      </div>
    </div>
  )
}