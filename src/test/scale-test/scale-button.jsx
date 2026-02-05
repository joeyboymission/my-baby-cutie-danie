import React, { useState, useEffect } from 'react';
import {
    Settings2,
    RefreshCcw,
    MoveHorizontal,
    Maximize2,
    Zap,
    Ghost,
    Palette,
    Layers
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from "@/components/ui/card";

const ScaleButton = () => {
    const [mode, setMode] = useState('shrink_grow');
    const [count, setCount] = useState(0);
    const [lastClicked, setLastClicked] = useState(null);

    // Reset state when mode changes
    useEffect(() => {
        setCount(0);
        setLastClicked(null);
    }, [mode]);

    const handleButtonClick = (side) => {
        setLastClicked(side);
        setCount(prev => prev + 1);
    };

    const reset = () => {
        setCount(0);
        setLastClicked(null);
    };

    // Behavioral Logic Configurations
    const behaviors = {
        shrink_grow: {
            name: "Shrink x Grow",
            description: "Left shrinks to nothing while Right grows to its limit.",
            icon: <Maximize2 className="w-4 h-4" />,
            getStyles: (c) => ({
                left: { transform: `scale(${Math.max(0.1, 1 - c * 0.15)})`, opacity: Math.max(0, 1 - c * 0.15) },
                right: { transform: `scale(${Math.min(1.8, 1 + c * 0.2)})` }
            })
        },
        color_clash: {
            name: "Fire x Ice",
            description: "One heats up to burning red, the other cools to deep blue.",
            icon: <Palette className="w-4 h-4" />,
            getStyles: (c) => {
                const intensity = Math.min(100, c * 20);
                return {
                    left: { backgroundColor: `hsl(0, ${intensity}%, 50%)`, color: 'white' },
                    right: { backgroundColor: `hsl(200, ${intensity}%, 50%)`, color: 'white' }
                };
            }
        },
        orbit_swap: {
            name: "Position Swap",
            description: "Clicking causes the buttons to physically orbit and switch places.",
            icon: <MoveHorizontal className="w-4 h-4" />,
            getStyles: (c) => {
                const isSwapped = c % 2 !== 0;
                return {
                    left: { transform: `translateX(${isSwapped ? 'calc(100% + 1rem)' : '0'}) rotate(${c * 180}deg)` },
                    right: { transform: `translateX(${isSwapped ? 'calc(-100% - 1rem)' : '0'}) rotate(${c * -180}deg)` }
                };
            }
        },
        ghost_solid: {
            name: "Ghost x Solid",
            description: "One becomes a transparent phantom, the other gains heavy shadows.",
            icon: <Ghost className="w-4 h-4" />,
            getStyles: (c) => ({
                left: { opacity: Math.max(0.1, 1 - c * 0.2), filter: `blur(${c * 1}px)` },
                right: { boxShadow: `0 ${c * 4}px ${c * 8}px rgba(0,0,0,0.4)`, transform: `translateY(${c * -2}px)` }
            })
        },
        chaos_spin: {
            name: "Chaos Spin",
            description: "Increasingly violent rotations for both buttons.",
            icon: <Zap className="w-4 h-4" />,
            getStyles: (c) => ({
                left: { transform: `rotate(${c * 45}deg) scale(${1 + (c % 2) * 0.1})` },
                right: { transform: `rotate(${c * -45}deg) scale(${1 + (c % 2) * 0.1})` }
            })
        }
    };

    const currentStyles = behaviors[mode].getStyles(count);

    return (
        <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4 font-sans text-neutral-800">
            <Card className="w-full max-w-md overflow-hidden bg-white rounded-3xl shadow-xl border-neutral-100">

                {/* Header */}
                <div className="px-6 pt-6 pb-4 border-b border-neutral-50 bg-neutral-50/50">
                    <div className="flex justify-between items-center mb-1">
                        <h1 className="text-xl font-bold tracking-tight">Interaction Lab</h1>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={reset}
                            className="rounded-full hover:bg-neutral-200"
                            title="Reset Interaction"
                        >
                            <RefreshCcw className="w-5 h-5 text-neutral-500" />
                        </Button>
                    </div>
                    <p className="text-xs text-neutral-500 uppercase tracking-widest font-semibold">Paired Behavior Sampling</p>
                </div>

                {/* Stage Area */}
                <div className="h-64 flex items-center justify-center bg-neutral-900 relative overflow-hidden group">
                    {/* Subtle Grid Background */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none"
                        style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

                    <div className="flex gap-4 relative z-10 items-center transition-all duration-500 ease-out">
                        <Button
                            onClick={() => handleButtonClick('left')}
                            style={currentStyles.left}
                            variant="default"
                            className="w-24 h-24 rounded-2xl bg-white text-neutral-900 font-bold shadow-lg transition-all duration-300 active:brightness-90 flex items-center justify-center text-center p-2 text-sm leading-tight select-none cursor-pointer hover:bg-white/90 border-0"
                        >
                            Button A
                        </Button>

                        <Button
                            onClick={() => handleButtonClick('right')}
                            style={currentStyles.right}
                            className="w-24 h-24 rounded-2xl bg-indigo-500 text-white font-bold shadow-lg transition-all duration-300 active:brightness-90 flex items-center justify-center text-center p-2 text-sm leading-tight select-none cursor-pointer hover:bg-indigo-600 border-0"
                        >
                            Button B
                        </Button>
                    </div>

                    <div className="absolute bottom-4 left-4 text-[10px] text-white/30 font-mono">
                        COUNT: {count} | LAST_TARGET: {lastClicked || 'NONE'}
                    </div>
                </div>

                {/* Configuration Section */}
                <CardContent className="p-6 space-y-6">
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-bold text-neutral-600">
                            <Settings2 className="w-4 h-4" />
                            SELECT BEHAVIOR
                        </label>
                        <div className="relative">
                            <select
                                value={mode}
                                onChange={(e) => setMode(e.target.value)}
                                className="w-full p-4 bg-neutral-100 border-none rounded-2xl appearance-none focus:ring-2 focus:ring-indigo-500 font-medium cursor-pointer transition-all outline-none"
                            >
                                {Object.entries(behaviors).map(([key, value]) => (
                                    <option key={key} value={key}>{value.name}</option>
                                ))}
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400">
                                <Layers className="w-5 h-5" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-100 flex gap-4 items-start">
                        <div className="bg-white p-2 rounded-xl shadow-sm text-indigo-500">
                            {behaviors[mode].icon}
                        </div>
                        <div>
                            <h3 className="text-sm font-bold">{behaviors[mode].name}</h3>
                            <p className="text-xs text-neutral-500 leading-relaxed mt-1">
                                {behaviors[mode].description}
                            </p>
                        </div>
                    </div>

                    <div className="pt-2 text-center">
                        <p className="text-[10px] text-neutral-400 font-medium tracking-tighter uppercase">
                            Click either button in the stage to trigger simultaneous reactions
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default ScaleButton;
