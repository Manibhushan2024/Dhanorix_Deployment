"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Star, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

export default function CaseStudiesPage() {
    const caseStudies = [
        {
            title: "E-commerce Platform Transformation",
            client: "Modern Retail Co.",
            category: "Enterprise E-commerce",
            description: "Complete redesign and development of a multi-vendor platform with 10x performance improvement and seamless checkout experience.",
            image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1200",
            results: ["300% increase in sales", "10x faster load times", "50% lower bounce rate"],
            tags: ["Next.js-14", "Stripe API", "PostgreSQL"],
            highlight: "Performance MVP"
        },
        {
            title: "FinTech Mobile Security Layer",
            client: "Global Pay",
            category: "FinTech",
            description: "Implementing biometric authentication and real-time fraud detection for a mobile banking application serving millions.",
            image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200",
            results: ["99.9% Fraud Prevention", "100K+ Secure Active Users", "PCI DSS Level 1"],
            tags: ["React Native", "Web3 Security", "Firebase"],
            highlight: "Security First"
        },
        {
            title: "Healthcare Management System",
            client: "Wellness Hospital Group",
            category: "HealthTech",
            description: "A centralized cloud system for patient records, telemedicine, and automated billing for 50+ hospital branches.",
            image: "https://images.unsplash.com/photo-1576091160550-2173599211d0?auto=format&fit=crop&q=80&w=1200",
            results: ["5000+ patients managed", "80% admin time saved", "Zero Record Breach"],
            tags: ["Node.js", "Docker", "AWS S3"],
            highlight: "Regional Impact"
        }
    ];

    return (
        <div className="min-h-screen bg-[#030014] text-white">
            <Navbar />

            <main className="pt-32 pb-20">
                <section className="container mx-auto px-4 mb-20">
                    <div className="max-w-4xl mx-auto text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-7xl font-outfit font-bold mb-6"
                        >
                            Our <span className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] bg-clip-text text-transparent">Success</span> Stories
                        </motion.h1>
                        <p className="text-gray-400 text-lg md:text-xl">
                            A showcase of digital transformation, engineering excellence, and measurable business growth.
                        </p>
                    </div>
                </section>

                <section className="container mx-auto px-4">
                    <div className="max-w-7xl mx-auto space-y-24">
                        {caseStudies.map((study, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                                className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 items-center`}
                            >
                                {/* Media side */}
                                <div className="w-full lg:w-1/2 group relative">
                                    <div className="absolute -inset-4 bg-gradient-to-r from-[#7042f8]/20 to-[#00c6ff]/20 rounded-[40px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="relative rounded-[32px] overflow-hidden border border-white/10 aspect-video">
                                        <Image
                                            src={study.image}
                                            alt={study.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute top-6 left-6">
                                            <span className="bg-white/90 backdrop-blur-md text-[#030014] px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2">
                                                <Star className="w-4 h-4 fill-current" /> {study.highlight}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Content side */}
                                <div className="w-full lg:w-1/2 space-y-6">
                                    <div className="space-y-2">
                                        <span className="text-[#00c6ff] font-mono tracking-widest uppercase text-sm">{study.category}</span>
                                        <h2 className="text-3xl md:text-4xl font-bold font-outfit">{study.title}</h2>
                                    </div>

                                    <p className="text-gray-400 text-lg leading-relaxed">{study.description}</p>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        {study.results.map((result, i) => (
                                            <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                                                <div className="text-[#7042f8] font-bold text-lg">{result.split(' ')[0]}</div>
                                                <div className="text-gray-500 text-xs uppercase font-bold">{result.split(' ').slice(1).join(' ')}</div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex flex-wrap gap-2 pt-4">
                                        {study.tags.map((tag, i) => (
                                            <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-500">{tag}</span>
                                        ))}
                                    </div>

                                    <div className="pt-6">
                                        <Link
                                            href="/contact"
                                            className="inline-flex items-center text-[#00c6ff] font-bold group"
                                        >
                                            View Full Case Study
                                            <ExternalLink className="ml-2 w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
