import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export default function WorkPage() {
    const caseStudies = [
        {
            title: "E-commerce Platform Transformation",
            client: "Retail Company",
            category: "E-commerce",
            description:
                "Complete redesign and development of a multi-vendor e-commerce platform with 10x performance improvement",
            image: "/images/case-studies/case-study-1-hero.jpeg",
            results: ["300% increase in sales", "10x faster load times", "50% lower bounce rate"],
            tags: ["Next.js", "React", "Node.js", "PostgreSQL"],
        },
        {
            title: "Mobile Banking App",
            client: "Fintech Startup",
            category: "Mobile App",
            description:
                "Native mobile banking application with biometric authentication and real-time transaction processing",
            image: "/images/case-studies/case-study-2-hero.jpeg",
            results: ["100K+ downloads", "4.8★ rating", "Zero security incidents"],
            tags: ["React Native", "Firebase", "Stripe", "AWS"],
        },
        {
            title: "Healthcare Management System",
            client: "Medical Group",
            category: "Custom Software",
            description:
                "Enterprise healthcare management system with patient records, appointment scheduling, and telemedicine",
            image: "/images/case-studies/case-study-3-hero.jpg",
            results: ["5000+ patients managed", "80% admin time saved", "HIPAA compliant"],
            tags: ["Python", "Django", "PostgreSQL", "Docker"],
        },
    ];

    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-20">
                {/* Hero Section */}
                <section className="py-20 bg-gradient-to-b from-[#030014] to-[#030014]/50">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-4xl mx-auto text-center">
                            <h1 className="text-5xl md:text-6xl font-outfit font-bold text-white mb-6">
                                Our{" "}
                                <span className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] bg-clip-text text-transparent">
                                    Work
                                </span>
                            </h1>
                            <p className="text-xl text-gray-300 mb-8">
                                Real projects, real results. See how we&apos;ve helped businesses transform digitally.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Case Studies Grid */}
                <section className="py-20">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                            {caseStudies.map((study, index) => (
                                <Card
                                    key={index}
                                    className="group bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 hover:border-[#7042f8] transition-all duration-300 overflow-hidden hover:-translate-y-2"
                                >
                                    {/* Image */}
                                    <div className="relative h-64 w-full overflow-hidden">
                                        <Image
                                            src={study.image}
                                            alt={study.title}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-300"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#030014] to-transparent" />

                                        {/* Category Badge */}
                                        <div className="absolute top-4 left-4">
                                            <span className="px-3 py-1 bg-gradient-to-r from-[#7042f8] to-[#00c6ff] text-white text-sm font-semibold rounded-full">
                                                {study.category}
                                            </span>
                                        </div>
                                    </div>

                                    <CardContent className="p-6">
                                        {/* Client */}
                                        <p className="text-sm text-[#00c6ff] mb-2">{study.client}</p>

                                        {/* Title */}
                                        <h3 className="text-2xl font-outfit font-bold text-white mb-3">
                                            {study.title}
                                        </h3>

                                        {/* Description */}
                                        <p className="text-gray-400 mb-4">{study.description}</p>

                                        {/* Results */}
                                        <div className="mb-4">
                                            <p className="text-sm font-semibold text-white mb-2">Key Results:</p>
                                            <ul className="space-y-1">
                                                {study.results.map((result, idx) => (
                                                    <li key={idx} className="text-sm text-gray-300 flex items-center gap-2">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-[#00c6ff]" />
                                                        {result}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Tags */}
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {study.tags.map((tag, idx) => (
                                                <span
                                                    key={idx}
                                                    className="px-2 py-1 bg-white/5 border border-white/10 rounded text-xs text-gray-400"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        {/* View Case Study Link */}
                                        <div className="flex items-center text-[#00c6ff] font-medium group-hover:gap-2 transition-all">
                                            View Case Study
                                            <ArrowRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 bg-white/5">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-3xl mx-auto text-center">
                            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-4">
                                Ready to Start Your Project?
                            </h2>
                            <p className="text-gray-300 mb-8">
                                Let&apos;s create something amazing together
                            </p>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#7042f8] to-[#00c6ff] text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                            >
                                Get in Touch
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
