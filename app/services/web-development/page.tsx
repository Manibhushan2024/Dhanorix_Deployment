import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Check } from "lucide-react";

export default function WebDevelopmentPage() {
    const features = [
        "Responsive & Mobile-First Design",
        "SEO Optimized Architecture",
        "Shopify & E-commerce Development",
        "WordPress & CMS Solutions",
        "PHP & Custom Backend Systems",
        "AI Automation & LLM Integration",
        "Fast Loading Performance",
        "Scalable & Maintainable Code",
        "Modern Frameworks (Next.js, React)",
        "Progressive Web Apps (PWA)",
        "API Integration & Backend",
    ];

    const techStack = [
        "Next.js", "React", "TypeScript", "Node.js",
        "PHP", "Shopify", "WordPress", "Python (AI)",
        "Tailwind CSS", "PostgreSQL", "MongoDB", "AWS"
    ];

    const process = [
        { step: "01", title: "Discovery", desc: "Understanding your business goals and requirements" },
        { step: "02", title: "Design", desc: "Creating wireframes and visual designs" },
        { step: "03", title: "Development", desc: "Building with modern tech stack" },
        { step: "04", title: "Testing", desc: "Quality assurance and bug fixes" },
        { step: "05", title: "Launch", desc: "Deployment and go-live support" },
    ];

    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-20">
                {/* Hero Section */}
                <section className="relative py-20 overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/services/web-dev-hero.jpeg"
                            alt="Web Development"
                            fill
                            className="object-cover opacity-30"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#030014]/80 via-[#030014]/90 to-[#030014]" />
                    </div>

                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="max-w-4xl mx-auto text-center">
                            <h1 className="text-5xl md:text-6xl font-outfit font-bold text-white mb-6">
                                Web{" "}
                                <span className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] bg-clip-text text-transparent">
                                    Development
                                </span>
                            </h1>
                            <p className="text-xl text-gray-300 mb-8">
                                Custom websites and web applications that drive results and scale with your business
                            </p>
                            <Button
                                asChild
                                size="lg"
                                className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] hover:opacity-90"
                            >
                                <Link href="/contact">
                                    Start Your Project
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-20 bg-white/5">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-5xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-12 text-center">
                                What We Deliver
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
                <section className="py-20">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-4xl mx-auto text-center">
                            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-8">
                                Our Tech Stack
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

                {/* Process Section */}
                <section className="py-20 bg-white/5">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-5xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-12 text-center">
                                Our Process
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                                {process.map((item, index) => (
                                    <Card key={index} className="bg-white/5 border-white/10 hover:border-[#7042f8] transition-all">
                                        <CardContent className="p-6 text-center">
                                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#7042f8] to-[#00c6ff] flex items-center justify-center text-white font-bold mb-4 mx-auto">
                                                {item.step}
                                            </div>
                                            <h3 className="text-lg font-outfit font-semibold text-white mb-2">
                                                {item.title}
                                            </h3>
                                            <p className="text-sm text-gray-400">{item.desc}</p>
                                        </CardContent>
                                    </Card>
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
                                Ready to Build Your Website?
                            </h2>
                            <p className="text-lg text-white/90 mb-8">
                                Let&apos;s discuss your project and create something amazing together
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
