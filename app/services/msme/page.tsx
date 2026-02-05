import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";

export default function MSMEPage() {
    const solutions = [
        "ERP System Implementation",
        "CRM Integration",
        "Inventory Management",
        "Workflow Automation",
        "Business Intelligence",
        "Accounting Software",
        "HR Management Systems",
        "Supply Chain Optimization",
    ];

    const benefits = [
        "Reduce Manual Work by 70%",
        "Improve Efficiency",
        "Real-Time Insights",
        "Cost-Effective Solutions",
    ];

    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-20">
                {/* Hero Section */}
                <section className="relative py-20 overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/services/msme-hero.jpg"
                            alt="MSME & Automation"
                            fill
                            className="object-cover opacity-30"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#030014]/80 via-[#030014]/90 to-[#030014]" />
                    </div>

                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="max-w-4xl mx-auto text-center">
                            <h1 className="text-5xl md:text-6xl font-outfit font-bold text-white mb-6">
                                MSME &{" "}
                                <span className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] bg-clip-text text-transparent">
                                    Automation
                                </span>
                            </h1>
                            <p className="text-xl text-gray-300 mb-8">
                                Digital transformation solutions for small and medium businesses with automation workflows
                            </p>
                            <Button
                                asChild
                                size="lg"
                                className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] hover:opacity-90"
                            >
                                <Link href="/contact">
                                    Transform Your Business
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>

                {/* Solutions Section */}
                <section className="py-20 bg-white/5">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-5xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-12 text-center">
                                MSME Solutions
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {solutions.map((solution, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all"
                                    >
                                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-[#7042f8] to-[#00c6ff] flex items-center justify-center">
                                            <Check className="w-4 h-4 text-white" />
                                        </div>
                                        <span className="text-gray-300">{solution}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Benefits Section */}
                <section className="py-20">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-5xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-12 text-center">
                                Why Automate?
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {benefits.map((benefit, index) => (
                                    <div
                                        key={index}
                                        className="bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 hover:border-[#7042f8] transition-all"
                                    >
                                        <h3 className="text-xl font-outfit font-semibold text-white">
                                            {benefit}
                                        </h3>
                                    </div>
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
                                Ready to Automate Your Business?
                            </h2>
                            <p className="text-lg text-white/90 mb-8">
                                Let&apos;s streamline your operations and boost productivity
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
