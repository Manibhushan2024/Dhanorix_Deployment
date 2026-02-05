"use client";

import Image from "next/image";

export function ProcessTimelineSection() {
    const steps = [
        {
            number: "01",
            title: "Discovery",
            description: "Understanding your vision, goals, and requirements",
            image: "/images/process/discovery.jpg",
        },
        {
            number: "02",
            title: "Design",
            description: "Creating intuitive, user-centered experiences",
            image: "/images/process/design.jpg",
        },
        {
            number: "03",
            title: "Build",
            description: "Developing robust, scalable solutions",
            image: "/images/process/build.jpg",
        },
        {
            number: "04",
            title: "Launch",
            description: "Deploying with confidence and precision",
            image: "/images/process/launch.jpg",
        },
        {
            number: "05",
            title: "Scale",
            description: "Growing and optimizing for success",
            image: "/images/process/scale.jpg",
        },
    ];

    return (
        <section className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl md:text-5xl font-outfit font-bold text-white mb-4">
                        Our{" "}
                        <span className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] bg-clip-text text-transparent">
                            Process
                        </span>
                    </h2>
                    <p className="text-gray-400 text-lg">
                        A proven methodology from concept to deployment
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Connection Line */}
                    <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#7042f8] via-[#00c6ff] to-[#7042f8] -translate-y-1/2" />

                    {/* Steps */}
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
                        {steps.map((step, index) => (
                            <div key={index} className="relative">
                                {/* Card */}
                                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-[#7042f8] transition-all duration-300 hover:-translate-y-2">
                                    {/* Number Badge */}
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#7042f8] to-[#00c6ff] flex items-center justify-center text-white font-bold mb-4 mx-auto">
                                        {step.number}
                                    </div>

                                    {/* Image */}
                                    <div className="relative w-full h-32 mb-4 rounded-lg overflow-hidden">
                                        <Image
                                            src={step.image}
                                            alt={step.title}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-xl font-outfit font-semibold text-white mb-2 text-center">
                                        {step.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-gray-400 text-sm text-center">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
