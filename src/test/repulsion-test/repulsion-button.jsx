import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

const BUTTONS = [
  {
    type: "standard",
    tag: "Standard",
    label: "Push Away",
    className: "bg-white text-black shadow-xl",
  },
  {
    type: "vortex",
    tag: "Vortex",
    label: "Spiral Out",
    className: "border border-cyan-500/30 text-cyan-400",
  },
  {
    type: "shrink",
    tag: "Shrink",
    label: "Size Evasion",
    className: "bg-neutral-900 text-neutral-400 border border-white/5",
  },
  {
    type: "ghost",
    tag: "Ghost",
    label: "Fade Away",
    className: "bg-indigo-600 text-white shadow-lg",
  },
  {
    type: "panic",
    tag: "Panic",
    label: "Vibrate",
    className: "bg-red-500/10 border border-red-500/50 text-red-500",
  },
  {
    type: "attract",
    tag: "Attract",
    label: "Magnetic",
    className: "bg-cyan-950 text-cyan-400 border border-cyan-400/20",
  },
];

export default function RepulsionButton() {
  const [repulsionRadius, setRepulsionRadius] = React.useState(180);
  const [strengthValue, setStrengthValue] = React.useState(10);
  const cursorRingRef = React.useRef(null);
  const buttonRefs = React.useRef(new Map());
  const mouseRef = React.useRef({ x: -2000, y: -2000 });

  const repulsionStrength = strengthValue / 10;

  React.useEffect(() => {
    const ring = cursorRingRef.current;
    if (!ring) return;

    ring.style.width = `${repulsionRadius * 2}px`;
    ring.style.height = `${repulsionRadius * 2}px`;
  }, [repulsionRadius]);

  React.useEffect(() => {
    const ring = cursorRingRef.current;

    const resetButtons = () => {
      buttonRefs.current.forEach((btn) => {
        btn.style.transform = "translate(0, 0) scale(1) rotate(0deg)";
        btn.style.opacity = "1";
        btn.style.filter = "blur(0px)";
      });
    };

    const handleInteraction = (x, y) => {
      mouseRef.current = { x, y };

      if (ring) {
        ring.style.left = `${x}px`;
        ring.style.top = `${y}px`;
      }

      buttonRefs.current.forEach((btn) => {
        const type = btn.getAttribute("data-type");
        const rect = btn.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = x - centerX;
        const dy = y - centerY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < repulsionRadius) {
          const angle = Math.atan2(dy, dx);
          const proximity = (repulsionRadius - distance) / repulsionRadius;
          let moveX = 0;
          let moveY = 0;
          let scale = 1;
          let opacity = 1;
          let rotate = 0;
          let blur = 0;

          switch (type) {
            case "standard":
              moveX =
                Math.cos(angle + Math.PI) *
                proximity *
                100 *
                repulsionStrength;
              moveY =
                Math.sin(angle + Math.PI) *
                proximity *
                100 *
                repulsionStrength;
              break;
            case "vortex":
              {
                const spiralAngle =
                  angle + Math.PI + proximity * (Math.PI / 2);
                moveX =
                  Math.cos(spiralAngle) *
                  proximity *
                  120 *
                  repulsionStrength;
                moveY =
                  Math.sin(spiralAngle) *
                  proximity *
                  120 *
                  repulsionStrength;
                rotate = proximity * 45 * repulsionStrength;
              }
              break;
            case "shrink":
              moveX =
                Math.cos(angle + Math.PI) *
                proximity *
                40 *
                repulsionStrength;
              moveY =
                Math.sin(angle + Math.PI) *
                proximity *
                40 *
                repulsionStrength;
              scale = Math.max(0.05, 1 - proximity * 0.8 * repulsionStrength);
              break;
            case "ghost":
              moveX =
                Math.cos(angle + Math.PI) *
                proximity *
                60 *
                repulsionStrength;
              moveY =
                Math.sin(angle + Math.PI) *
                proximity *
                60 *
                repulsionStrength;
              opacity = Math.max(0, 1 - proximity * 0.9 * repulsionStrength);
              blur = proximity * 4 * repulsionStrength;
              break;
            case "panic":
              moveX =
                Math.cos(angle + Math.PI) *
                  proximity *
                  50 *
                  repulsionStrength +
                (Math.random() - 0.5) *
                  20 *
                  proximity *
                  repulsionStrength;
              moveY =
                Math.sin(angle + Math.PI) *
                  proximity *
                  50 *
                  repulsionStrength +
                (Math.random() - 0.5) *
                  20 *
                  proximity *
                  repulsionStrength;
              rotate = (Math.random() - 0.5) * 15 * proximity * repulsionStrength;
              break;
            case "attract":
              moveX = Math.cos(angle) * proximity * 80 * repulsionStrength;
              moveY = Math.sin(angle) * proximity * 80 * repulsionStrength;
              scale = 1 + proximity * 0.2 * repulsionStrength;
              break;
            default:
              break;
          }

          btn.style.transform = `translate(${moveX}px, ${moveY}px) scale(${scale}) rotate(${rotate}deg)`;
          btn.style.opacity = `${opacity}`;
          btn.style.filter = `blur(${blur}px)`;
        } else {
          btn.style.transform = "translate(0, 0) scale(1) rotate(0deg)";
          btn.style.opacity = "1";
          btn.style.filter = "blur(0px)";
        }
      });
    };

    const handleMouseMove = (event) =>
      handleInteraction(event.clientX, event.clientY);

    const handleTouchMove = (event) => {
      if (event.touches.length > 0) {
        handleInteraction(event.touches[0].clientX, event.touches[0].clientY);
      }
    };

    const handleMouseLeave = () => {
      resetButtons();
      if (ring) {
        ring.style.opacity = "0";
      }
    };

    const handleMouseEnter = () => {
      if (ring) {
        ring.style.opacity = "1";
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [repulsionRadius, repulsionStrength]);

  return (
    <div className="repulsion-root min-h-screen cursor-none overflow-hidden bg-[#030303] text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;600;800&display=swap');

        .repulsion-root {
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #ffffff;
        }

        .avoid-btn {
          transition: transform 0.15s cubic-bezier(0.2, 0.8, 0.2, 1),
            opacity 0.2s ease,
            filter 0.2s ease;
          will-change: transform, opacity, filter;
          user-select: none;
        }

        .glass {
          background: rgba(255, 255, 255, 0.02);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .cursor-ring {
          position: fixed;
          top: 0;
          left: 0;
          width: 100px;
          height: 100px;
          border: 1px solid rgba(34, 211, 238, 0.3);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          transform: translate(-50%, -50%);
          transition: width 0.2s, height 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 1;
        }

        .cursor-ring::after {
          content: "";
          width: 4px;
          height: 4px;
          background: #22d3ee;
          border-radius: 50%;
        }

        .noise {
          pointer-events: none;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0.03;
          z-index: 100;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        }

        .btn-tag {
          position: absolute;
          top: -10px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 8px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          padding: 2px 6px;
          border-radius: 4px;
          background: #22d3ee;
          color: black;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .avoid-btn:hover .btn-tag {
          opacity: 1;
        }
      `}</style>

      <div className="noise" />
      <div ref={cursorRingRef} className="cursor-ring" />

      <header className="relative z-10 flex items-center justify-between p-8">
        <div>
          <h1 className="text-xl font-extrabold uppercase tracking-tighter text-cyan-400">
            Repulsion Behaviors
          </h1>
          <p className="text-[10px] uppercase tracking-[0.2em] opacity-40">
            Dynamic Physics Interaction Lab
          </p>
        </div>
        <div className="hidden text-right md:block">
          <span className="text-[10px] uppercase tracking-widest text-neutral-500">
            Active Matrix: Ready
          </span>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 flex-col gap-8 px-8 pb-8">
        <Card className="glass relative grid flex-1 grid-cols-2 items-center justify-items-center gap-12 overflow-hidden rounded-[2.5rem] p-12 md:grid-cols-3">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "radial-gradient(#fff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          {BUTTONS.map((button) => (
            <Button
              key={button.type}
              size="lg"
              data-type={button.type}
              className={`avoid-btn relative h-auto w-40 rounded-2xl px-8 py-5 font-bold ${button.className}`}
              ref={(node) => {
                if (node) {
                  buttonRefs.current.set(button.type, node);
                } else {
                  buttonRefs.current.delete(button.type);
                }
              }}
            >
              <span className="btn-tag">{button.tag}</span>
              {button.label}
            </Button>
          ))}
        </Card>

        <Card className="glass flex flex-col items-center justify-between gap-12 rounded-[2rem] border-white/10 p-8 md:flex-row">
          <div className="shrink-0 md:max-w-xs">
            <h2 className="mb-1 text-sm font-bold uppercase tracking-widest text-white/90">
              Global Parameters
            </h2>
            <p className="text-xs leading-relaxed text-neutral-500">
              Tune the <span className="text-cyan-400">detection area</span> and{" "}
              <span className="text-cyan-400">force multiplier</span> of the
              engine.
            </p>
          </div>

          <div className="grid w-full flex-1 grid-cols-1 gap-8 md:grid-cols-2">
            <div className="flex flex-col gap-3">
              <div className="flex items-end justify-between">
                <label className="text-[10px] font-bold uppercase tracking-widest text-cyan-500">
                  Repulsion Threshold
                </label>
                <span className="font-mono text-xl font-light text-white">
                  {repulsionRadius}
                  <span className="ml-1 text-xs text-neutral-500">px</span>
                </span>
              </div>
              <Slider
                min={60}
                max={450}
                value={[repulsionRadius]}
                onValueChange={(value) => setRepulsionRadius(value[0])}
                className="w-full [&_[data-slot=slider-track]]:bg-white/10 [&_[data-slot=slider-range]]:bg-cyan-400 [&_[data-slot=slider-thumb]]:border-cyan-400"
              />
              <div className="flex justify-between text-[8px] font-bold uppercase tracking-tighter text-neutral-600">
                <span>Narrow Area</span>
                <span>Wide Area</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-end justify-between">
                <label className="text-[10px] font-bold uppercase tracking-widest text-cyan-500">
                  Repulsion Strength
                </label>
                <span className="font-mono text-xl font-light text-white">
                  {repulsionStrength.toFixed(1)}
                  <span className="ml-1 text-xs text-neutral-500">x</span>
                </span>
              </div>
              <Slider
                min={1}
                max={30}
                value={[strengthValue]}
                onValueChange={(value) => setStrengthValue(value[0])}
                className="w-full [&_[data-slot=slider-track]]:bg-white/10 [&_[data-slot=slider-range]]:bg-cyan-400 [&_[data-slot=slider-thumb]]:border-cyan-400"
              />
              <div className="flex justify-between text-[8px] font-bold uppercase tracking-tighter text-neutral-600">
                <span>Subtle</span>
                <span>Extreme</span>
              </div>
            </div>
          </div>

          <div className="hidden shrink-0 flex-col items-end text-right lg:flex">
            <div className="mb-1 text-[10px] text-neutral-500">ENGINE_STATUS</div>
            <div className="rounded bg-cyan-400/10 px-2 py-1 font-mono text-[10px] text-cyan-900">
              PHYSICS_SYNCED
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
