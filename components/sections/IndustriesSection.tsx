"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

export function IndustriesSection() {
    const industries = [
        {
            name: "Retail",
            icon: "/images/industries/retail.png",
            description: "E-commerce & POS solutions",
        },
        {
            name: "Fintech",
            icon: "/images/industries/fintech.jpg",
            description: "Payment & banking systems",
        },
        {
            name: "Healthcare",
            icon: "/images/industries/fintech.jpg",
            description: "Patient management & telemedicine",
        },
        {
            name: "Manufacturing",
            icon: "/images/industries/manufacturing.jpg",
            description: "IoT & automation",
        },
        {
            name: "Logistics",
            icon: "/images/industries/logistics.jpg",
            description: "Supply chain & tracking",
        },
        {
            name: "Education",
            icon: "/images/industries/education.jpg",
            description: "Learning management systems",
        },
    ];

    return (
        <section className="py-20 bg-white/5">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl md:text-5xl font-outfit font-bold text-white mb-4">
                        Industries We{" "}
                        <span className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] bg-clip-text text-transparent">
                            Serve
                        </span>
                    </h2>
                    <p className="text-gray-400 text-lg">
                        Delivering specialized solutions across diverse sectors
                    </p>
                </div>

                {/* Industries Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {industries.map((industry, index) => (
                        <Card
                            key={index}
                            className="group bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 hover:border-[#00c6ff] transition-all duration-300 hover:-translate-y-2"
                        >
                            <CardContent className="p-6 flex flex-col items-center text-center">
                                {/* Icon */}
                                <div className="relative w-16 h-16 mb-4 group-hover:scale-110 transition-transform duration-300">
                                    <Image
                                        src={industry.icon}
                                        alt={industry.name}
                                        fill
                                        className="object-contain"
                                    />
                                </div>

                                {/* Name */}
                                <h3 className="text-lg font-outfit font-semibold text-white mb-2">
                                    {industry.name}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-400 text-xs">{industry.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
