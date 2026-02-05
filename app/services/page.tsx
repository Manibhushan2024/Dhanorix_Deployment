import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export default function ServicesPage() {
    const services = [
        {
            title: "Web Development",
            description:
                "Custom websites and web applications built with modern frameworks like Next.js, React, and Node.js",
            image: "/images/services/web-dev-hero.jpeg",
            href: "/services/web-development",
            features: ["Shopify & WordPress", "PHP & AI Automation", "Responsive Design", "Fast Performance"],
        },
        {
            title: "Mobile App Development",
            description:
                "Native and cross-platform mobile applications for iOS and Android using React Native and Flutter",
            image: "/images/services/mobile-hero.jpg",
            href: "/services/mobile-apps",
            features: ["Cross-Platform", "Native Performance", "Offline Support", "Push Notifications"],
        },
        {
            title: "UI/UX Design",
            description:
                "User-centered design solutions that create intuitive and engaging digital experiences",
            image: "/images/services/uiux-hero.jpg",
            href: "/services/uiux",
            features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
        },
        {
            title: "E-commerce Solutions",
            description:
                "Complete e-commerce platforms with payment integration, inventory management, and analytics",
            image: "/images/services/ecommerce-hero.jpg",
            href: "/services/ecommerce",
            features: ["Payment Gateway", "Inventory System", "Order Management", "Analytics Dashboard"],
        },
        {
            title: "Custom Software Development",
            description:
                "Tailored software solutions including APIs, microservices, and enterprise applications",
            image: "/images/services/custom-software-hero.jpg",
            href: "/services/custom-software",
            features: ["API Development", "Microservices", "Cloud Integration", "Database Design"],
        },
        {
            title: "MSME & Automation",
            description:
                "Digital transformation solutions for small and medium businesses with automation workflows",
            image: "/images/services/msme-hero.jpg",
            href: "/services/msme",
            features: ["ERP Systems", "CRM Integration", "Workflow Automation", "Business Intelligence"],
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
                                    Services
                                </span>
                            </h1>
                            <p className="text-xl text-gray-300 mb-8">
                                Comprehensive digital solutions to transform your business and drive growth
                            </p>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section className="py-20">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {services.map((service, index) => (
                                <Link key={index} href={service.href}>
                                    <Card className="group bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 hover:border-[#7042f8] transition-all duration-300 overflow-hidden h-full hover:-translate-y-2">
                                        {/* Image */}
                                        <div className="relative h-64 w-full overflow-hidden">
                                            <Image
                                                src={service.image}
                                                alt={service.title}
                                                fill
                                                className="object-cover group-hover:scale-110 transition-transform duration-300"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#030014] to-transparent" />
                                        </div>

                                        <CardContent className="p-6">
                                            {/* Title */}
                                            <h3 className="text-2xl font-outfit font-bold text-white mb-3">
                                                {service.title}
                                            </h3>

                                            {/* Description */}
                                            <p className="text-gray-400 mb-4">{service.description}</p>

                                            {/* Features */}
                                            <div className="grid grid-cols-2 gap-2 mb-4">
                                                {service.features.map((feature, idx) => (
                                                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-[#00c6ff]" />
                                                        {feature}
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Learn More Link */}
                                            <div className="flex items-center text-[#00c6ff] font-medium group-hover:gap-2 transition-all">
                                                Learn More
                                                <ArrowRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 bg-white/5">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-3xl mx-auto text-center">
                            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-4">
                                Not Sure Which Service You Need?
                            </h2>
                            <p className="text-gray-300 mb-8">
                                Let&apos;s discuss your project and find the perfect solution for your business
                            </p>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#7042f8] to-[#00c6ff] text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                            >
                                Schedule a Consultation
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
