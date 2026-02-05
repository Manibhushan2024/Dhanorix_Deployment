"use client";

import { Check } from "lucide-react";

export function WhyChooseUsSection() {
    const reasons = [
        {
            title: "Agile & Rapid Delivery",
            description:
                "Sprint-based development with continuous feedback and iteration",
        },
        {
            title: "Custom-First Architecture",
            description:
                "Tailored solutions designed specifically for your business needs",
        },
        {
            title: "Scalable & Future-Proof",
            description:
                "Built to grow with your business using modern, maintainable code",
        },
        {
            title: "Innovation with AI + Automation",
            description:
                "Leveraging cutting-edge technology to give you a competitive edge",
        },
    ];

    return (
        <section className="py-20 bg-white/5">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-outfit font-bold text-white mb-4">
                            Why Choose{" "}
                            <span className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] bg-clip-text text-transparent">
                                Dhanoryx
                            </span>
                        </h2>
                        <p className="text-gray-400 text-lg">
                            We deliver excellence through proven methodologies
                        </p>
                    </div>

                    {/* Reasons Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {reasons.map((reason, index) => (
                            <div
                                key={index}
                                className="flex gap-4 p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/10 hover:border-[#7042f8] transition-all duration-300"
                            >
                                {/* Check Icon */}
                                <div className="flex-shrink-0">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#7042f8] to-[#00c6ff] flex items-center justify-center">
                                        <Check className="w-5 h-5 text-white" />
                                    </div>
                                </div>

                                {/* Content */}
                                <div>
                                    <h3 className="text-lg font-outfit font-semibold text-white mb-2">
                                        {reason.title}
                                    </h3>
                                    <p className="text-gray-400 text-sm">{reason.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
