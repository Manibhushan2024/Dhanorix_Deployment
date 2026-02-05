"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Calendar, User, ArrowRight, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function BlogPage() {
    const posts = [
        {
            title: "Scaling MSMEs: The Power of Digital Transformation",
            excerpt: "How small businesses can leverage enterprise-grade technology to compete in the global market.",
            date: "Feb 01, 2026",
            author: "Manibhushan Kumar",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
            category: "Transformation"
        },
        {
            title: "Why Next.js is the Future of Modern Web Apps",
            excerpt: "Exploring the performance and SEO benefits that make Next.js the top choice for 2026.",
            date: "Jan 28, 2026",
            author: "Engineering Team",
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
            category: "Technology"
        },
        {
            title: "The Impact of AI on Regional eCommerce",
            excerpt: "Bridging the gap between tier-2 cities and global trade through intelligent automation.",
            date: "Jan 20, 2026",
            author: "Dhanoryx R&D",
            image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
            category: "AI & Data"
        }
    ];

    return (
        <div className="min-h-screen bg-[#030014] text-white">
            <Navbar />

            <main className="pt-32 pb-20">
                <section className="container mx-auto px-4 mb-20 text-center">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-5xl md:text-7xl font-outfit font-bold mb-6"
                    >
                        Insights & <span className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] bg-clip-text text-transparent">Innovations</span>
                    </motion.h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Deep dives into technology, business growth, and the future of digital products.
                    </p>
                </section>

                <section className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {posts.map((post, index) => (
                            <motion.article
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-[#7042f8]/50 transition-all flex flex-col"
                            >
                                <div className="relative h-56 overflow-hidden">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 left-4 bg-[#7042f8]/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                        {post.category}
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                                        <span className="flex items-center gap-1"><User className="w-3 h-3" /> {post.author}</span>
                                    </div>
                                    <h3 className="text-xl font-bold mb-3 group-hover:text-[#00c6ff] transition-colors">{post.title}</h3>
                                    <p className="text-gray-400 text-sm mb-6 flex-grow">{post.excerpt}</p>
                                    <Link
                                        href={`/blog/${post.title.toLowerCase().replace(/ /g, '-')}`}
                                        className="flex items-center text-sm font-bold text-white group-hover:text-[#00c6ff] transition-colors"
                                    >
                                        Read Article <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
