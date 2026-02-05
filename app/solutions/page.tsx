import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Lightbulb, Zap, BarChart, Settings } from "lucide-react";

export default function SolutionsPage() {
    const solutions = [
        {
            title: "FinTech Solutions",
            description: "Secure, scalable financial platforms including wallet systems, payment gateways, and banking automation.",
            icon: <Zap className="w-8 h-8 text-[#7042f8]" />,
            image: "/images/industries/fintech.jpg",
            features: ["PCI Compliance", "Real-time Processing", "Fraud Detection", "API Integration"],
        },
        {
            title: "HealthTech Platforms",
            description: "Patient management systems, telemedicine portals, and secure healthcare data solutions.",
            icon: <Lightbulb className="w-8 h-8 text-[#00c6ff]" />,
            image: "/images/industries/healthcare.jpg",
            features: ["Data Privacy", "Electronic Records", "Appointment Sync", "Remote Monitoring"],
        },
        {
            title: "EdTech Portals",
            description: "Learning management systems, live classrooms, and student performance tracking.",
            icon: <BarChart className="w-8 h-8 text-[#f472b6]" />,
            image: "/images/industries/education.jpg",
            features: ["LMS Core", "Video Streaming", "Assessment Tools", "Analytics"],
        },
        {
            title: "E-commerce & Retail",
            description: "Multi-vendor marketplaces, inventory management, and omnichannel retail solutions.",
            icon: <Settings className="w-8 h-8 text-[#ff8a00]" />,
            image: "/images/industries/retail.jpg",
            features: ["Marketplace Logic", "POS Integration", "Logistics Sync", "Customer CRM"],
        },
    ];

    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-20">
                {/* Hero Section */}
                <section className="py-20 bg-gradient-to-b from-white to-gray-50 dark:from-[#030014] dark:to-[#030014]/50 transition-colors duration-300">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-5xl md:text-6xl font-outfit font-bold text-gray-900 dark:text-white mb-6">
                            Industry{" "}
                            <span className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] bg-clip-text text-transparent">
                                Solutions
                            </span>
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                            Vertical-specific expert systems designed to solve complex business challenges with modern technology.
                        </p>
                    </div>
                </section>

                {/* Solutions Grid */}
                <section className="py-20 bg-white dark:bg-transparent transition-colors duration-300">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                            {solutions.map((solution, index) => (
                                <Card key={index} className="group overflow-hidden bg-white dark:bg-white/5 border-gray-200 dark:border-white/10 hover:border-[#7042f8] transition-all duration-300 hover:-translate-y-2">
                                    <div className="relative h-64 w-full">
                                        <Image
                                            src={solution.image}
                                            alt={solution.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#030014] to-transparent opacity-60" />
                                    </div>
                                    <CardContent className="p-8">
                                        <div className="flex items-center gap-4 mb-4">
                                            {solution.icon}
                                            <h3 className="text-2xl font-outfit font-bold text-gray-900 dark:text-white">
                                                {solution.title}
                                            </h3>
                                        </div>
                                        <p className="text-gray-600 dark:text-gray-400 mb-6">
                                            {solution.description}
                                        </p>
                                        <div className="grid grid-cols-2 gap-3 mb-8">
                                            {solution.features.map((feature, idx) => (
                                                <div key={idx} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-[#7042f8]" />
                                                    {feature}
                                                </div>
                                            ))}
                                        </div>
                                        <Link
                                            href="/contact"
                                            className="inline-flex items-center text-[#7042f8] dark:text-[#00c6ff] font-semibold hover:gap-2 transition-all"
                                        >
                                            Request a Demo <ArrowRight className="w-5 h-5 ml-1" />
                                        </Link>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
