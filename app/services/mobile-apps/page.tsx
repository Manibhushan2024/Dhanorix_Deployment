import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Check } from "lucide-react";

export default function MobileAppsPage() {
    const features = [
        "Cross-Platform Development",
        "Native Performance",
        "Offline-First Architecture",
        "Push Notifications",
        "In-App Purchases",
        "Real-Time Sync",
        "Biometric Authentication",
        "App Store Optimization",
    ];

    const techStack = [
        "React Native", "Flutter", "Swift", "Kotlin",
        "Firebase", "GraphQL", "Redux", "TypeScript"
    ];

    const platforms = [
        { name: "iOS", desc: "Native iOS apps with Swift or cross-platform" },
        { name: "Android", desc: "Native Android apps with Kotlin or cross-platform" },
        { name: "Cross-Platform", desc: "Single codebase for both iOS and Android" },
    ];

    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-20">
                {/* Hero Section */}
                <section className="relative py-20 overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/services/mobile-hero.jpg"
                            alt="Mobile App Development"
                            fill
                            className="object-cover opacity-30"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#030014]/80 via-[#030014]/90 to-[#030014]" />
                    </div>

                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="max-w-4xl mx-auto text-center">
                            <h1 className="text-5xl md:text-6xl font-outfit font-bold text-white mb-6">
                                Mobile App{" "}
                                <span className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] bg-clip-text text-transparent">
                                    Development
                                </span>
                            </h1>
                            <p className="text-xl text-gray-300 mb-8">
                                Native and cross-platform mobile applications that deliver exceptional user experiences
                            </p>
                            <Button
                                asChild
                                size="lg"
                                className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] hover:opacity-90"
                            >
                                <Link href="/contact">
                                    Build Your App
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>

                {/* Platforms Section */}
                <section className="py-20 bg-white/5">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-5xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-12 text-center">
                                Platforms We Support
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {platforms.map((platform, index) => (
                                    <Card key={index} className="bg-white/5 border-white/10 hover:border-[#00c6ff] transition-all">
                                        <CardContent className="p-6 text-center">
                                            <h3 className="text-2xl font-outfit font-bold text-white mb-3">
                                                {platform.name}
                                            </h3>
                                            <p className="text-gray-400">{platform.desc}</p>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-20">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-5xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-12 text-center">
                                Features We Build
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {features.map((feature, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all"
                                    >
                                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-[#7042f8] to-[#00c6ff] flex items-center justify-center">
                                            <Check className="w-4 h-4 text-white" />
                                        </div>
                                        <span className="text-gray-300">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Tech Stack Section */}
                <section className="py-20 bg-white/5">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-4xl mx-auto text-center">
                            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-8">
                                Technologies We Use
                            </h2>
                            <div className="flex flex-wrap gap-3 justify-center">
                                {techStack.map((tech, index) => (
                                    <span
                                        key={index}
                                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-gray-300 hover:border-[#7042f8] transition-all"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-3xl mx-auto text-center bg-gradient-to-r from-[#7042f8] to-[#00c6ff] rounded-2xl p-12">
                            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-4">
                                Ready to Launch Your Mobile App?
                            </h2>
                            <p className="text-lg text-white/90 mb-8">
                                Let&apos;s turn your app idea into reality with our expert development team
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
