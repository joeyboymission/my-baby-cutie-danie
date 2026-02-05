import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

const LABELS = {
  speed: [
    { max: 5, label: "Intense" },
    { max: 11, label: "Flowing" },
    { max: Infinity, label: "Serene" },
  ],
  spread: [
    { max: 49, label: "Tight" },
    { max: 99, label: "Wide" },
    { max: Infinity, label: "Immense" },
  ],
  blur: [
    { max: 29, label: "Sharp" },
    { max: 89, label: "Smooth" },
    { max: Infinity, label: "Vapor" },
  ],
  glass: [
    { max: 14, label: "Clear" },
    { max: 49, label: "Frosted" },
    { max: Infinity, label: "Heavy" },
  ],
};

const DEFAULTS = {
  speed: 10,
  spread: 80,
  blur: 60,
  glass: 40,
};

const getLabel = (type, value) =>
  LABELS[type].find((entry) => value <= entry.max)?.label ?? "";

export default function GradientBack() {
  const [speed, setSpeed] = React.useState(DEFAULTS.speed);
  const [spread, setSpread] = React.useState(DEFAULTS.spread);
  const [blur, setBlur] = React.useState(DEFAULTS.blur);
  const [glass, setGlass] = React.useState(DEFAULTS.glass);

  const rootStyle = {
    "--soft-cream": "#F9EFE3",
    "--rose-blush": "#E9A8A6",
    "--light-pink": "#F7C8D0",
    "--soft-red": "#C84C44",
    "--warm-nude": "#D1AFA3",
    "--soft-gold": "#E8D6A4",
    "--blob-speed": `${speed}s`,
    "--blob-spread": `${spread}vw`,
    "--blob-blur": `${blur}px`,
    "--glass-blur": `${glass}px`,
  };

  const handleReset = () => {
    setSpeed(DEFAULTS.speed);
    setSpread(DEFAULTS.spread);
    setBlur(DEFAULTS.blur);
    setGlass(DEFAULTS.glass);
  };

  return (
    <div className="gradient-root min-h-screen bg-[var(--soft-cream)] text-[#442222]">
      <style>{`
        .gradient-root {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial,
            sans-serif;
        }

        .bg-canvas {
          position: fixed;
          inset: 0;
          z-index: -1;
          overflow: hidden;
          background: var(--soft-cream);
        }

        .blob-container {
          position: absolute;
          width: 100%;
          height: 100%;
          filter: blur(var(--blob-blur));
        }

        .blob {
          position: absolute;
          border-radius: 50%;
          mix-blend-mode: multiply;
          width: var(--blob-spread);
          height: var(--blob-spread);
          animation: fluid-motion var(--blob-speed) infinite ease-in-out;
          opacity: 0.7;
        }

        .blob-1 {
          background: var(--rose-blush);
          top: -20%;
          left: -10%;
          animation-delay: 0s;
        }

        .blob-2 {
          background: var(--light-pink);
          bottom: -20%;
          right: -10%;
          animation-delay: -2s;
          width: calc(var(--blob-spread) * 1.2);
          height: calc(var(--blob-spread) * 1.2);
        }

        .blob-3 {
          background: var(--soft-red);
          top: 20%;
          left: 30%;
          opacity: 0.4;
          animation-delay: -4s;
          width: calc(var(--blob-spread) * 0.8);
          height: calc(var(--blob-spread) * 0.8);
        }

        .blob-4 {
          background: var(--soft-gold);
          bottom: 10%;
          left: 10%;
          animation-delay: -6s;
        }

        @keyframes fluid-motion {
          0%,
          100% {
            transform: translate(0, 0) scale(1) rotate(0deg);
          }
          33% {
            transform: translate(20%, 15%) scale(1.1) rotate(120deg);
          }
          66% {
            transform: translate(-10%, 30%) scale(0.9) rotate(240deg);
          }
        }

        .glass-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 40px;
          padding: 80px 20px;
          width: 100%;
        }

        .glass-card {
          width: 100%;
          max-width: 440px;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(var(--glass-blur)) saturate(180%) contrast(110%);
          -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(180%) contrast(110%);
          border-radius: 48px;
          border: 1px solid rgba(255, 255, 255, 0.4);
          box-shadow: 0 30px 60px -12px rgba(0, 0, 0, 0.1),
            inset 0 0 0 1px rgba(255, 255, 255, 0.2);
          padding: 40px;
          position: relative;
          overflow: hidden;
        }

        .glass-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0) 50%);
          pointer-events: none;
        }

        .label-text {
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          opacity: 0.6;
          margin-bottom: 8px;
          display: block;
        }

        .placeholder-rect {
          background: rgba(0, 0, 0, 0.04);
          border-radius: 12px;
        }

        .slider-group {
          margin-bottom: 24px;
        }

        .value-badge {
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          background: rgba(0, 0, 0, 0.05);
          padding: 2px 6px;
          border-radius: 6px;
          margin-left: 6px;
          font-weight: 700;
        }
      `}</style>

      <div className="bg-canvas" style={rootStyle}>
        <div className="blob-container">
          <div className="blob blob-1" />
          <div className="blob blob-2" />
          <div className="blob blob-3" />
          <div className="blob blob-4" />
        </div>
      </div>

      <main className="glass-container" style={rootStyle}>
        <Card className="glass-card border-transparent bg-white/20 p-0 text-[#442222] shadow-none">
          <div className="px-10 pb-10 pt-10">
            <span className="label-text">Visual Preview</span>
            <div className="placeholder-rect mb-4 h-8 w-3/4" />
            <div className="placeholder-rect mb-8 h-4 w-1/2 opacity-50" />

            <div className="mb-8 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[32px] border border-white/30 bg-white/20">
              <div className="h-24 w-24 rounded-full border border-white/40 bg-white/10 shadow-xl backdrop-blur-md" />
            </div>

            <div className="flex gap-4">
              <Button
                variant="ghost"
                className="h-12 flex-1 rounded-2xl bg-black/5 text-sm font-semibold text-[#8a332d] opacity-50"
              >
                Secondary
              </Button>
              <Button
                className="h-12 flex-1 rounded-2xl border border-[rgba(200,76,68,0.1)] bg-[rgba(200,76,68,0.15)] text-sm font-semibold text-[#8a332d]"
              >
                Primary Action
              </Button>
            </div>
          </div>
        </Card>

        <Card className="glass-card border-transparent bg-white/20 p-0 text-[#442222] shadow-none">
          <div className="px-10 pb-10 pt-10">
            <span className="label-text">Liquid Configurations</span>

            <div className="slider-group">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Flow Speed</label>
                <div className="flex items-center text-[10px]">
                  <span className="opacity-60">{getLabel("speed", speed)}</span>
                  <span className="value-badge">{speed}s</span>
                </div>
              </div>
              <Slider
                min={2}
                max={25}
                step={1}
                value={[speed]}
                onValueChange={(value) => setSpeed(value[0])}
                className="mt-3 w-full [&_[data-slot=slider-track]]:bg-black/10 [&_[data-slot=slider-range]]:bg-[#C84C44] [&_[data-slot=slider-thumb]]:border-white [&_[data-slot=slider-thumb]]:bg-[#C84C44]"
              />
            </div>

            <div className="slider-group">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Blob Spread</label>
                <div className="flex items-center text-[10px]">
                  <span className="opacity-60">{getLabel("spread", spread)}</span>
                  <span className="value-badge">{spread}vw</span>
                </div>
              </div>
              <Slider
                min={20}
                max={150}
                step={1}
                value={[spread]}
                onValueChange={(value) => setSpread(value[0])}
                className="mt-3 w-full [&_[data-slot=slider-track]]:bg-black/10 [&_[data-slot=slider-range]]:bg-[#C84C44] [&_[data-slot=slider-thumb]]:border-white [&_[data-slot=slider-thumb]]:bg-[#C84C44]"
              />
            </div>

            <div className="slider-group">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Color Variation (Blur)</label>
                <div className="flex items-center text-[10px]">
                  <span className="opacity-60">{getLabel("blur", blur)}</span>
                  <span className="value-badge">{blur}px</span>
                </div>
              </div>
              <Slider
                min={0}
                max={200}
                step={1}
                value={[blur]}
                onValueChange={(value) => setBlur(value[0])}
                className="mt-3 w-full [&_[data-slot=slider-track]]:bg-black/10 [&_[data-slot=slider-range]]:bg-[#C84C44] [&_[data-slot=slider-thumb]]:border-white [&_[data-slot=slider-thumb]]:bg-[#C84C44]"
              />
            </div>

            <div className="slider-group">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Glass Refraction</label>
                <div className="flex items-center text-[10px]">
                  <span className="opacity-60">{getLabel("glass", glass)}</span>
                  <span className="value-badge">{glass}px</span>
                </div>
              </div>
              <Slider
                min={0}
                max={100}
                step={1}
                value={[glass]}
                onValueChange={(value) => setGlass(value[0])}
                className="mt-3 w-full [&_[data-slot=slider-track]]:bg-black/10 [&_[data-slot=slider-range]]:bg-[#C84C44] [&_[data-slot=slider-thumb]]:border-white [&_[data-slot=slider-thumb]]:bg-[#C84C44]"
              />
            </div>

            <Button
              variant="ghost"
              className="w-full text-xs font-semibold opacity-40 transition-opacity hover:opacity-100"
              onClick={handleReset}
            >
              RESET TO DEFAULTS
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
}
