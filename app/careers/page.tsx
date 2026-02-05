"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import {
    Briefcase,
    MapPin,
    Clock,
    ArrowRight,
    Zap,
    Code2,
    Palette,
    Globe2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CareersPage() {
    const jobs = [
        {
            title: "Senior Full Stack Engineer",
            department: "Engineering",
            location: "Remote / Delhi",
            type: "Full-time",
            icon: <Code2 className="w-6 h-6 text-[#7042f8]" />,
            description: "Lead the development of scalable enterprise platforms using Next.js, Node.js, and Cloud-native architectures."
        },
        {
            title: "AI Automation Specialist",
            department: "R&D",
            location: "Remote",
            type: "Contract",
            icon: <Zap className="w-6 h-6 text-[#00c6ff]" />,
            description: "Design and implement LLM-based automation workflows and custom AI agents for MSME clients."
        },
        {
            title: "Product Designer (UI/UX)",
            department: "Design",
            location: "Remote / Bihar",
            type: "Full-time",
            icon: <Palette className="w-6 h-6 text-[#f472b6]" />,
            description: "Create stunning, conversion-focused digital experiences for global brands and local startups."
        },
        {
            title: "Business Growth Manager",
            department: "Sales",
            location: "New Delhi",
            type: "Full-time",
            icon: <Globe2 className="w-6 h-6 text-[#00c6ff]" />,
            description: "Drive digital transformation adoption among MSMEs and manage strategic client partnerships."
        }
    ];

    return (
        <div className="min-h-screen bg-[#030014] text-white">
            <Navbar />

            <main className="pt-32 pb-20">
                {/* Hero */}
                <section className="container mx-auto px-4 mb-20">
                    <div className="max-w-4xl mx-auto text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-7xl font-outfit font-bold mb-6"
                        >
                            Build the <span className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] bg-clip-text text-transparent">Future</span> with Us
                        </motion.h1>
                        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
                            Join a team of visionaries dedicated to bridging the digital divide and engineering world-class products.
                        </p>
                    </div>
                </section>

                {/* Job Listings */}
                <section className="container mx-auto px-4">
                    <div className="max-w-5xl mx-auto grid gap-6">
                        {jobs.map((job, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#7042f8]/50 transition-all hover:bg-white/[0.07] flex flex-col md:flex-row md:items-center justify-between gap-6"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="p-3 rounded-xl bg-[#030014] border border-white/10 group-hover:border-[#7042f8]/30 transition-colors">
                                        {job.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2 group-hover:text-[#00c6ff] transition-colors">{job.title}</h3>
                                        <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-3">
                                            <span className="flex items-center gap-1">
                                                <Briefcase className="w-4 h-4" /> {job.department}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <MapPin className="w-4 h-4" /> {job.location}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Clock className="w-4 h-4" /> {job.type}
                                            </span>
                                        </div>
                                        <p className="text-gray-400 text-sm max-w-xl">
                                            {job.description}
                                        </p>
                                    </div>
                                </div>
                                <Button asChild variant="outline" className="border-white/10 text-white hover:bg-[#7042f8] hover:border-[#7042f8] group/btn">
                                    <Link href="/contact" className="flex items-center">
                                        Apply Now
                                        <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                    </Link>
                                </Button>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Why Join Us */}
                <section className="container mx-auto px-4 mt-32">
                    <div className="bg-gradient-to-br from-[#7042f8]/10 to-[#00c6ff]/10 rounded-3xl p-8 md:p-16 border border-white/10 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold mb-8 font-outfit">Why Dhanoryx?</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="space-y-4">
                                <div className="text-2xl font-bold text-[#7042f8]">Impact</div>
                                <p className="text-gray-400">Work on projects that drive regional development and global innovation.</p>
                            </div>
                            <div className="space-y-4">
                                <div className="text-2xl font-bold text-[#00c6ff]">Ownership</div>
                                <p className="text-gray-400">We value your vision. Lead projects from ideation to deployment.</p>
                            </div>
                            <div className="space-y-4">
                                <div className="text-2xl font-bold text-[#f472b6]">Growth</div>
                                <p className="text-gray-400">Continuous learning budget and mentorship from industry veterans.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
