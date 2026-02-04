import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

const PALETTE = [
  "#F9EFE3",
  "#E9A8A6",
  "#F7C8D0",
  "#C84C44",
  "#D1AFA3",
  "#E8D6A4",
];

const TYPE_OPTIONS = [
  { value: "heart", label: "♥", className: "text-xl" },
  { value: "star", label: "★", className: "text-xl" },
  { value: "circle", label: "●", className: "text-xl" },
  { value: "emoji", label: "✨", className: "text-xl" },
  { value: "text", label: "TEXT", className: "text-xs font-bold" },
];

const formatValue = (value, decimals = 2) => {
  const fixed = Number(value).toFixed(decimals);
  return fixed.replace(/\.0+$/, "").replace(/(\.\d*[1-9])0+$/, "$1");
};

export default function ParticleBack() {
  const canvasRef = React.useRef(null);
  const particlesRef = React.useRef([]);
  const mouseRef = React.useRef({ x: -1000, y: -1000, active: false });
  const animationRef = React.useRef(null);
  const configRef = React.useRef({
    type: "heart",
    spawnRate: 5,
    minSize: 10,
    gravity: 0,
    drift: 0,
    speedMult: 1,
    friction: 0.99,
    fade: true,
    jitter: false,
    vortex: false,
    interaction: "none",
    lifeSpan: 400,
    char: "A",
  });

  const [activeTab, setActiveTab] = React.useState("shape");
  const [config, setConfig] = React.useState({
    type: "heart",
    spawnRate: 5,
    minSize: 10,
    gravity: 0,
    drift: 0,
    speedMult: 1,
    friction: 0.99,
    fade: true,
    jitter: false,
    vortex: false,
    interaction: "none",
    lifeSpan: 400,
    char: "A",
  });

  React.useEffect(() => {
    configRef.current = config;
  }, [config]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    class Particle {
      constructor(x, y, isBurst = false) {
        const current = configRef.current;
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;

        this.x = typeof x === "number" ? x : Math.random() * canvasWidth;

        if (typeof y === "number") {
          this.y = y;
        } else if (Math.abs(current.gravity) > 0.05) {
          this.y = current.gravity > 0 ? -20 : canvasHeight + 20;
        } else {
          this.y = Math.random() * canvasHeight;
        }

        const angle = Math.random() * Math.PI * 2;
        const force = isBurst ? Math.random() * 8 + 2 : Math.random() * 2 + 1;

        this.vx = Math.cos(angle) * force * current.speedMult;
        this.vy = Math.sin(angle) * force * current.speedMult;

        this.size = Math.random() * current.minSize + 5;
        this.baseSize = this.size;
        this.color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
        this.opacity = 1;
        this.age = 0;
        this.maxAge = Math.random() * current.lifeSpan + 100;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 0.1;
        this.type = current.type;
        this.char = current.char || "A";
      }

      update() {
        const current = configRef.current;
        this.vx *= current.friction;
        this.vy *= current.friction;
        this.vy += parseFloat(current.gravity);
        this.vx += parseFloat(current.drift);

        if (current.jitter) {
          this.vx += (Math.random() - 0.5) * 0.5;
          this.vy += (Math.random() - 0.5) * 0.5;
        }

        if (current.vortex) {
          const dx = this.x - canvas.width / 2;
          const dy = this.y - canvas.height / 2;
          const force = 0.001;
          this.vx -= dy * force;
          this.vy += dx * force;
        }

        if (current.interaction !== "none" && mouseRef.current.active) {
          const dx = mouseRef.current.x - this.x;
          const dy = mouseRef.current.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 300) {
            const force = (300 - dist) / 5000;
            const angle = Math.atan2(dy, dx);
            const mult = current.interaction === "attract" ? 1 : -2;
            this.vx += Math.cos(angle) * force * mult;
            this.vy += Math.sin(angle) * force * mult;
          }
        }

        this.x += this.vx;
        this.y += this.vy;
        this.rotation += this.rotSpeed;
        this.age += 1;

        if (current.fade) {
          this.opacity = 1 - this.age / this.maxAge;
        }

        this.size =
          this.baseSize * (0.5 + Math.sin(this.age * 0.1) * 0.2 + 0.5);
      }

      drawStar(cx, cy, spikes, outerRadius, innerRadius) {
        let rot = (Math.PI / 2) * 3;
        let x = cx;
        let y = cy;
        const step = Math.PI / spikes;

        ctx.beginPath();
        ctx.moveTo(cx, cy - outerRadius);
        for (let i = 0; i < spikes; i += 1) {
          x = cx + Math.cos(rot) * outerRadius;
          y = cy + Math.sin(rot) * outerRadius;
          ctx.lineTo(x, y);
          rot += step;

          x = cx + Math.cos(rot) * innerRadius;
          y = cy + Math.sin(rot) * innerRadius;
          ctx.lineTo(x, y);
          rot += step;
        }
        ctx.lineTo(cx, cy - outerRadius);
        ctx.closePath();
        ctx.fill();
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = Math.max(0, this.opacity);
        ctx.fillStyle = this.color;

        const s = this.size;

        switch (this.type) {
          case "circle":
            ctx.beginPath();
            ctx.arc(0, 0, s / 2, 0, Math.PI * 2);
            ctx.fill();
            break;
          case "heart":
            ctx.beginPath();
            ctx.moveTo(0, s / 4);
            ctx.bezierCurveTo(0, 0, -s / 2, 0, -s / 2, s / 4);
            ctx.bezierCurveTo(-s / 2, s / 2, 0, s * 0.75, 0, s);
            ctx.bezierCurveTo(0, s * 0.75, s / 2, s / 2, s / 2, s / 4);
            ctx.bezierCurveTo(s / 2, 0, 0, 0, 0, s / 4);
            ctx.fill();
            break;
          case "star":
            this.drawStar(0, 0, 5, s / 2, s / 4);
            break;
          case "emoji":
            ctx.font = `${s}px serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(this.char || "✨", 0, 0);
            break;
          case "text":
            ctx.font = `bold ${s}px sans-serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(this.char || "A", 0, 0);
            break;
          default:
            break;
        }
        ctx.restore();
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (Math.random() * 10 < configRef.current.spawnRate) {
        particlesRef.current.push(new Particle());
      }

      for (let i = particlesRef.current.length - 1; i >= 0; i -= 1) {
        const particle = particlesRef.current[i];
        particle.update();
        particle.draw();

        if (particle.age > particle.maxAge || particle.opacity <= 0) {
          particlesRef.current.splice(i, 1);
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    const handleMouseDown = (event) => {
      if (event.target.closest(".glass-panel")) return;
      mouseRef.current.active = true;
      mouseRef.current.x = event.clientX;
      mouseRef.current.y = event.clientY;
      for (let i = 0; i < 15; i += 1) {
        particlesRef.current.push(
          new Particle(event.clientX, event.clientY, true)
        );
      }
    };

    const handleMouseMove = (event) => {
      mouseRef.current.x = event.clientX;
      mouseRef.current.y = event.clientY;
      if (mouseRef.current.active) {
        for (let i = 0; i < 2; i += 1) {
          particlesRef.current.push(
            new Particle(event.clientX, event.clientY, true)
          );
        }
      }
    };

    const handleMouseUp = () => {
      mouseRef.current.active = false;
    };

    const handleTouchStart = (event) => {
      if (event.target.closest(".glass-panel")) return;
      const touch = event.touches[0];
      mouseRef.current.active = true;
      mouseRef.current.x = touch.clientX;
      mouseRef.current.y = touch.clientY;
      for (let i = 0; i < 10; i += 1) {
        particlesRef.current.push(
          new Particle(touch.clientX, touch.clientY, true)
        );
      }
    };

    const handleTouchMove = (event) => {
      const touch = event.touches[0];
      mouseRef.current.x = touch.clientX;
      mouseRef.current.y = touch.clientY;
    };

    const handleTouchEnd = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd);

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const updateConfig = (key, value) => {
    setConfig((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleClear = () => {
    particlesRef.current = [];
  };

  return (
    <div
      className="particle-root min-h-screen overflow-hidden bg-[#F9EFE3] text-[#444]"
      style={{
        "--soft-cream": "#F9EFE3",
        "--rose-blush": "#E9A8A6",
        "--light-pink": "#F7C8D0",
        "--soft-red": "#C84C44",
        "--warm-nude": "#D1AFA3",
        "--soft-gold": "#E8D6A4",
      }}
    >
      <style>{`
        .particle-root {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        #canvas-container {
          position: fixed;
          inset: 0;
          z-index: 0;
        }

        .glass-panel {
          background: rgba(249, 239, 227, 0.85);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(209, 175, 163, 0.3);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.05);
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: var(--warm-nude);
          border-radius: 10px;
        }
      `}</style>

      <div id="canvas-container">
        <canvas ref={canvasRef} />
      </div>

      <div className="fixed left-6 top-6 z-10">
        <h1 className="text-2xl font-bold tracking-tight text-[#C84C44]">
          Ethereal <span className="font-light text-[#D1AFA3]">Studio</span>
        </h1>
        <p className="text-xs text-gray-500">Interactive Particle Engine</p>
      </div>

      <Card className="glass-panel fixed bottom-6 right-6 top-6 z-20 flex w-80 flex-col overflow-hidden rounded-3xl border-transparent p-6 shadow-none">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Controls</h2>
          <Button
            variant="secondary"
            className="h-auto rounded bg-white px-2 py-1 text-xs shadow hover:bg-gray-50"
            onClick={handleClear}
          >
            Clear All
          </Button>
        </div>

        <div className="mb-4 flex gap-1 rounded-xl bg-white/50 p-1">
          {["shape", "physics", "behavior"].map((tab) => (
            <Button
              key={tab}
              type="button"
              variant="ghost"
              onClick={() => setActiveTab(tab)}
              className={`flex-1 rounded-lg py-1 text-xs transition ${
                activeTab === tab
                  ? "bg-[#C84C44] text-white"
                  : "text-gray-600 hover:bg-white/40"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Button>
          ))}
        </div>

        <div className="custom-scrollbar flex-1 space-y-6 overflow-y-auto pr-2">
          {activeTab === "shape" && (
            <section className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase text-gray-400">
                  Particle Type
                </label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {TYPE_OPTIONS.map((option) => (
                    <Button
                      key={option.value}
                      variant="outline"
                      type="button"
                      onClick={() => updateConfig("type", option.value)}
                      className={`h-10 rounded-lg border text-[#C84C44] hover:border-[#C84C44] ${
                        option.className
                      } ${
                        config.type === option.value
                          ? "border-[#C84C44] bg-white"
                          : "bg-transparent"
                      }`}
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
              </div>

              {(config.type === "text" || config.type === "emoji") && (
                <div>
                  <label className="text-xs font-medium">Text/Emoji Value</label>
                  <input
                    type="text"
                    maxLength={5}
                    value={config.char}
                    onChange={(event) => updateConfig("char", event.target.value)}
                    className="mt-1 w-full rounded-lg border p-2 text-center font-bold"
                  />
                </div>
              )}

              <div>
                <label className="flex justify-between text-xs font-medium">
                  Spawn Rate <span>{config.spawnRate}</span>
                </label>
                <Slider
                  min={1}
                  max={20}
                  step={1}
                  value={[config.spawnRate]}
                  onValueChange={(value) =>
                    updateConfig("spawnRate", Number(value[0]))
                  }
                  className="mt-2 w-full [&_[data-slot=slider-track]]:bg-gray-200 [&_[data-slot=slider-range]]:bg-[#C84C44] [&_[data-slot=slider-thumb]]:border-white [&_[data-slot=slider-thumb]]:bg-[#C84C44]"
                />
              </div>

              <div>
                <label className="flex justify-between text-xs font-medium">
                  Min Size <span>{config.minSize}</span>
                </label>
                <Slider
                  min={2}
                  max={50}
                  step={1}
                  value={[config.minSize]}
                  onValueChange={(value) =>
                    updateConfig("minSize", Number(value[0]))
                  }
                  className="mt-2 w-full [&_[data-slot=slider-track]]:bg-gray-200 [&_[data-slot=slider-range]]:bg-[#C84C44] [&_[data-slot=slider-thumb]]:border-white [&_[data-slot=slider-thumb]]:bg-[#C84C44]"
                />
              </div>
            </section>
          )}

          {activeTab === "physics" && (
            <section className="space-y-4">
              <div>
                <label className="flex justify-between text-xs font-medium">
                  Gravity <span>{formatValue(config.gravity)}</span>
                </label>
                <Slider
                  min={-0.5}
                  max={0.5}
                  step={0.01}
                  value={[config.gravity]}
                  onValueChange={(value) =>
                    updateConfig("gravity", Number(value[0]))
                  }
                  className="mt-2 w-full [&_[data-slot=slider-track]]:bg-gray-200 [&_[data-slot=slider-range]]:bg-[#C84C44] [&_[data-slot=slider-thumb]]:border-white [&_[data-slot=slider-thumb]]:bg-[#C84C44]"
                />
              </div>
              <div>
                <label className="flex justify-between text-xs font-medium">
                  Drift (Wind) <span>{formatValue(config.drift)}</span>
                </label>
                <Slider
                  min={-1}
                  max={1}
                  step={0.05}
                  value={[config.drift]}
                  onValueChange={(value) =>
                    updateConfig("drift", Number(value[0]))
                  }
                  className="mt-2 w-full [&_[data-slot=slider-track]]:bg-gray-200 [&_[data-slot=slider-range]]:bg-[#C84C44] [&_[data-slot=slider-thumb]]:border-white [&_[data-slot=slider-thumb]]:bg-[#C84C44]"
                />
              </div>
              <div>
                <label className="flex justify-between text-xs font-medium">
                  Speed Multiplier <span>{formatValue(config.speedMult)}</span>
                </label>
                <Slider
                  min={0.1}
                  max={5}
                  step={0.1}
                  value={[config.speedMult]}
                  onValueChange={(value) =>
                    updateConfig("speedMult", Number(value[0]))
                  }
                  className="mt-2 w-full [&_[data-slot=slider-track]]:bg-gray-200 [&_[data-slot=slider-range]]:bg-[#C84C44] [&_[data-slot=slider-thumb]]:border-white [&_[data-slot=slider-thumb]]:bg-[#C84C44]"
                />
              </div>
              <div>
                <label className="flex justify-between text-xs font-medium">
                  Friction <span>{formatValue(config.friction, 3)}</span>
                </label>
                <Slider
                  min={0.8}
                  max={1}
                  step={0.005}
                  value={[config.friction]}
                  onValueChange={(value) =>
                    updateConfig("friction", Number(value[0]))
                  }
                  className="mt-2 w-full [&_[data-slot=slider-track]]:bg-gray-200 [&_[data-slot=slider-range]]:bg-[#C84C44] [&_[data-slot=slider-thumb]]:border-white [&_[data-slot=slider-thumb]]:bg-[#C84C44]"
                />
              </div>
            </section>
          )}

          {activeTab === "behavior" && (
            <section className="space-y-4">
              <div className="flex items-center justify-between rounded-lg bg-white/40 p-2">
                <span className="text-xs font-medium">Alpha Decay (Fade)</span>
                <input
                  type="checkbox"
                  checked={config.fade}
                  onChange={(event) => updateConfig("fade", event.target.checked)}
                  className="h-4 w-4 accent-[#C84C44]"
                />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-white/40 p-2">
                <span className="text-xs font-medium">Jitter (Wander)</span>
                <input
                  type="checkbox"
                  checked={config.jitter}
                  onChange={(event) =>
                    updateConfig("jitter", event.target.checked)
                  }
                  className="h-4 w-4 accent-[#C84C44]"
                />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-white/40 p-2">
                <span className="text-xs font-medium">Vortex Mode</span>
                <input
                  type="checkbox"
                  checked={config.vortex}
                  onChange={(event) =>
                    updateConfig("vortex", event.target.checked)
                  }
                  className="h-4 w-4 accent-[#C84C44]"
                />
              </div>

              <div>
                <label className="text-xs font-medium">Interaction Mode</label>
                <select
                  value={config.interaction}
                  onChange={(event) =>
                    updateConfig("interaction", event.target.value)
                  }
                  className="mt-1 w-full rounded-lg border bg-white p-2 text-xs"
                >
                  <option value="none">None</option>
                  <option value="attract">Attract to Mouse</option>
                  <option value="repel">Repel from Mouse</option>
                </select>
              </div>

              <div>
                <label className="flex justify-between text-xs font-medium">
                  Life Span <span>{config.lifeSpan}</span>
                </label>
                <Slider
                  min={50}
                  max={1000}
                  step={1}
                  value={[config.lifeSpan]}
                  onValueChange={(value) =>
                    updateConfig("lifeSpan", Number(value[0]))
                  }
                  className="mt-2 w-full [&_[data-slot=slider-track]]:bg-gray-200 [&_[data-slot=slider-range]]:bg-[#C84C44] [&_[data-slot=slider-thumb]]:border-white [&_[data-slot=slider-thumb]]:bg-[#C84C44]"
                />
              </div>
            </section>
          )}
        </div>

        <div className="mt-6 border-t border-gray-100 pt-4">
          <div className="flex justify-center gap-2">
            {PALETTE.map((color) => (
              <div
                key={color}
                className="h-4 w-4 rounded-full"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <p className="mt-2 text-center text-[10px] text-gray-400">
            Click or Drag on Canvas to Burst
          </p>
        </div>
      </Card>
    </div>
  );
}
