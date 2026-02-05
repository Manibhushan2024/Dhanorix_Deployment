"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search,
    PenTool,
    Code2,
    Rocket,
    TrendingUp,
    Sparkles
} from "lucide-react";

export function ProcessAnimationSection() {
    const [activeStep, setActiveStep] = useState(0);

    const steps = [
        {
            title: "Discovery",
            description: "Deep dive into your vision and market needs.",
            icon: <Search className="w-8 h-8" />,
        },
        {
            title: "Design",
            description: "Crafting intuitive UX and stunning UI.",
            icon: <PenTool className="w-8 h-8" />,
        },
        {
            title: "Build",
            description: "Engineering robust and scalable systems.",
            icon: <Code2 className="w-8 h-8" />,
        },
        {
            title: "Launch",
            description: "Deploying your product to the world.",
            icon: <Rocket className="w-8 h-8" />,
        },
        {
            title: "Scale",
            description: "Continuous optimization and growth.",
            icon: <TrendingUp className="w-8 h-8" />,
        },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveStep((prev) => (prev + 1) % 6); // 0-5 steps (5 is success)
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="py-24 overflow-hidden bg-[#030014] relative">
            <div className="absolute inset-0 bg-[#7042f8]/5 blur-[120px] rounded-full w-[800px] h-[800px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-6xl font-outfit font-bold text-white mb-6">
                            Our Execution{" "}
                            <span className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] bg-clip-text text-transparent">
                                Roadmap
                            </span>
                        </h2>
                        <p className="text-gray-400 text-lg md:text-xl">
                            A sequential journey from initial concept to market-leading success.
                        </p>
                    </motion.div>
                </div>

                <div className="relative flex items-center justify-center min-h-[500px] md:min-h-[600px]">
                    <div className="relative w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full flex items-center justify-center">
                        <div className="absolute inset-0 rounded-full border border-white/10" />

                        {/* Central Success node - only visible at step 5 */}
                        <div className="relative z-20 w-44 h-44 sm:w-64 sm:h-64 rounded-full p-2">
                            <AnimatePresence mode="wait">
                                {activeStep === 5 ? (
                                    <motion.div
                                        key="success"
                                        initial={{ scale: 0, rotate: -45, opacity: 0 }}
                                        animate={{ scale: 1, rotate: 0, opacity: 1 }}
                                        exit={{ scale: 0, opacity: 0 }}
                                        className="w-full h-full rounded-full bg-gradient-to-br from-[#7042f8] to-[#00c6ff] shadow-[0_0_60px_rgba(112,66,248,0.5)] flex flex-col items-center justify-center border-4 border-white/20"
                                    >
                                        <motion.div
                                            animate={{ scale: [1, 1.2, 1] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        >
                                            <Sparkles className="w-12 h-12 text-white mb-2" />
                                        </motion.div>
                                        <span className="text-white font-black text-3xl tracking-tighter">SUCCESS</span>
                                        <span className="text-white/80 text-sm mt-1">Project Complete</span>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="step"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="w-full h-full rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex flex-col items-center justify-center p-8 text-center"
                                    >
                                        <div className="text-[#00c6ff] font-mono text-sm mb-2">STAGE 0{activeStep + 1}</div>
                                        <h3 className="text-white font-bold text-xl sm:text-2xl mb-2">{steps[activeStep].title}</h3>
                                        <p className="text-gray-400 text-xs sm:text-sm">{steps[activeStep].description}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Step items around the ring */}
                        {steps.map((step, index) => {
                            const angle = (index * (360 / steps.length)) - 90;
                            const radius = 150;
                            const desktopRadius = 250;
                            const isActive = activeStep === index;
                            const isPast = activeStep > index || activeStep === 5;

                            return (
                                <div
                                    key={index}
                                    className="absolute"
                                    style={{
                                        transform: `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)`,
                                    }}
                                >
                                    <style jsx>{`
                                        @media (min-width: 640px) {
                                            div {
                                                transform: rotate(${angle}deg) translate(${desktopRadius}px) rotate(-${angle}deg) !important;
                                            }
                                        }
                                    `}</style>
                                    <motion.div
                                        className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center border transition-all duration-500 shadow-lg ${isActive
                                                ? "bg-white border-white scale-125 z-30 text-[#030014] shadow-white/20"
                                                : isPast
                                                    ? "bg-[#7042f8]/40 border-[#7042f8]/50 text-white z-10"
                                                    : "bg-white/5 border-white/10 text-white/30 z-10"
                                            }`}
                                    >
                                        {isActive ? step.icon : React.cloneElement(step.icon as React.ReactElement, { className: "w-6 h-6" })}
                                    </motion.div>
                                </div>
                            );
                        })}

                        {/* Arc connections */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none sm:block hidden overflow-visible">
                            <defs>
                                <linearGradient id="flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#7042f8" />
                                    <stop offset="100%" stopColor="#00c6ff" />
                                </linearGradient>
                            </defs>
                            {steps.map((_, index) => {
                                const startAngle = (index * (360 / steps.length)) - 90;
                                const endAngle = ((index + 1) * (360 / steps.length)) - 90;
                                const r = 250;
                                const cx = 250;
                                const cy = 250;

                                const x1 = cx + r * Math.cos(startAngle * Math.PI / 180);
                                const y1 = cy + r * Math.sin(startAngle * Math.PI / 180);
                                const x2 = cx + r * Math.cos(endAngle * Math.PI / 180);
                                const y2 = cy + r * Math.sin(endAngle * Math.PI / 180);

                                return (
                                    <motion.path
                                        key={index}
                                        d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`}
                                        fill="none"
                                        stroke="url(#flow-grad)"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        initial={{ pathLength: 0, opacity: 0 }}
                                        animate={{
                                            pathLength: activeStep === index ? 1 : (activeStep > index || activeStep === 5) ? 1 : 0,
                                            opacity: (activeStep >= index || activeStep === 5) ? 1 : 0.1
                                        }}
                                        transition={{ duration: 1.5 }}
                                    />
                                );
                            })}
                        </svg>
                    </div>
                </div>
            </div>
        </section>
    );
}
