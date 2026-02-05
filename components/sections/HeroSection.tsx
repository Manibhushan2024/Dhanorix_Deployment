"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/hero-3d-orb.png"
                    alt="Hero Background"
                    fill
                    className="object-cover opacity-60"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#030014]/50 via-[#030014]/70 to-[#030014]" />
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-20">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Main Heading */}
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-outfit font-bold text-white mb-6 leading-tight tracking-tight">
                        Build Digital Products{" "}
                        <span className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] bg-clip-text text-transparent">
                            That Scale
                        </span>
                    </h1>

                    {/* Accent Subheading */}
                    <p className="text-xl sm:text-2xl font-outfit text-[#00c6ff] mb-4 tracking-wide">
                        Web. Mobile. MSME Systems.
                    </p>

                    {/* Description */}
                    <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Dhanoryx designs and engineers fast, secure, conversion-focused
                        products — from idea to launch and long-term support.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Button
                            asChild
                            size="lg"
                            className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] hover:opacity-90 transition-all hover:scale-105 text-base px-8"
                        >
                            <Link href="/contact">
                                Start Your Digital Shift
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="border-2 border-[#7042f8] text-white hover:bg-[#7042f8]/10 text-base px-8"
                        >
                            <Link href="/services">View Services</Link>
                        </Button>
                    </div>

                    {/* Floating Stats */}
                    <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
                        {[
                            { value: "150+", label: "Projects" },
                            { value: "15+", label: "Countries" },
                            { value: "98%", label: "Retention" },
                            { value: "8+", label: "Years" },
                        ].map((stat, index) => (
                            <div
                                key={index}
                                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all"
                            >
                                <div className="text-3xl font-bold bg-gradient-to-r from-[#7042f8] to-[#00c6ff] bg-clip-text text-transparent">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
                    <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-bounce" />
                </div>
            </div>
        </section>
    );
}
