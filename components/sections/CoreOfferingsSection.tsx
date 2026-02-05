"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export function CoreOfferingsSection() {
    const offerings = [
        {
            title: "Digital Services",
            description:
                "End-to-end web and mobile development with modern tech stacks",
            icon: "/images/icons/digital-services.png",
            href: "/services/digital-services",
        },
        {
            title: "Product Engineering",
            description:
                "Custom software solutions built for scale and performance",
            icon: "/images/icons/product-engineering.png",
            href: "/services/product-engineering",
        },
        {
            title: "AI & Deep Tech",
            description:
                "Machine learning, computer vision, and intelligent automation",
            icon: "/images/icons/ai-deeptech.png",
            href: "/services/ai-deeptech",
        },
        {
            title: "MSME & Automation",
            description:
                "Digital transformation solutions for small and medium businesses",
            icon: "/images/icons/msme-automation.png",
            href: "/services/msme-automation",
        },
    ];

    return (
        <section className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl md:text-5xl font-outfit font-bold text-white mb-4">
                        Core{" "}
                        <span className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] bg-clip-text text-transparent">
                            Offerings
                        </span>
                    </h2>
                    <p className="text-gray-400 text-lg">
                        Comprehensive digital solutions to transform your business
                    </p>
                </div>

                {/* Offerings Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {offerings.map((offering, index) => (
                        <Link key={index} href={offering.href}>
                            <Card className="group bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 hover:border-[#7042f8] transition-all duration-300 h-full hover:-translate-y-2">
                                <CardContent className="p-6 flex flex-col items-center text-center h-full">
                                    {/* Icon */}
                                    <div className="relative w-24 h-24 mb-6 group-hover:scale-110 transition-transform duration-300">
                                        <Image
                                            src={offering.icon}
                                            alt={offering.title}
                                            fill
                                            className="object-contain"
                                        />
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-xl font-outfit font-semibold text-white mb-3">
                                        {offering.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-gray-400 text-sm mb-4 flex-grow">
                                        {offering.description}
                                    </p>

                                    {/* Learn More Link */}
                                    <div className="flex items-center text-[#00c6ff] text-sm font-medium group-hover:gap-2 transition-all">
                                        Learn More
                                        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
