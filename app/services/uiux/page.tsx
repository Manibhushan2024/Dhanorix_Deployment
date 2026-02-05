import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { ArrowRight } from "lucide-react";

export default function UIUXPage() {
    const services = [
        "User Research & Analysis",
        "Wireframing & Prototyping",
        "Visual Design & Branding",
        "Design System Creation",
        "Usability Testing",
        "Interaction Design",
        "Mobile App Design",
        "Web Application Design",
    ];

    const tools = [
        "Figma", "Adobe XD", "Sketch", "InVision",
        "Principle", "Framer", "Miro", "Maze"
    ];

    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-20">
                {/* Hero Section */}
                <section className="relative py-20 overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/services/uiux-hero.jpg"
                            alt="UI/UX Design"
                            fill
                            className="object-cover opacity-30"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#030014]/80 via-[#030014]/90 to-[#030014]" />
                    </div>

                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="max-w-4xl mx-auto text-center">
                            <h1 className="text-5xl md:text-6xl font-outfit font-bold text-white mb-6">
                                UI/UX{" "}
                                <span className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] bg-clip-text text-transparent">
                                    Design
                                </span>
                            </h1>
                            <p className="text-xl text-gray-300 mb-8">
                                User-centered design solutions that create intuitive and engaging digital experiences
                            </p>
                            <Button
                                asChild
                                size="lg"
                                className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] hover:opacity-90"
                            >
                                <Link href="/contact">
                                    Start Your Design
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>

                {/* Services Section */}
                <section className="py-20 bg-white/5">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-5xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-12 text-center">
                                Design Services
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {services.map((service, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all"
                                    >
                                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-[#7042f8] to-[#00c6ff] flex items-center justify-center">
                                            <Check className="w-4 h-4 text-white" />
                                        </div>
                                        <span className="text-gray-300">{service}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Tools Section */}
                <section className="py-20">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-4xl mx-auto text-center">
                            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-8">
                                Design Tools
                            </h2>
                            <div className="flex flex-wrap gap-3 justify-center">
                                {tools.map((tool, index) => (
                                    <span
                                        key={index}
                                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-gray-300 hover:border-[#7042f8] transition-all"
                                    >
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 bg-white/5">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-3xl mx-auto text-center bg-gradient-to-r from-[#7042f8] to-[#00c6ff] rounded-2xl p-12">
                            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-4">
                                Ready to Improve Your User Experience?
                            </h2>
                            <p className="text-lg text-white/90 mb-8">
                                Let&apos;s create designs that your users will love
                            </p>
                            <Button
                                asChild
                                size="lg"
                                className="bg-white text-[#7042f8] hover:bg-white/90"
                            >
                                <Link href="/contact">
                                    Get Started
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
