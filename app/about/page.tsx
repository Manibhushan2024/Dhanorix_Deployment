import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Users, Target, Zap, Award, Linkedin } from "lucide-react";

export default function AboutPage() {
    const values = [
        {
            icon: "/images/about/value-agile.jpg",
            title: "Agile & Rapid",
            description: "Sprint-based development with continuous feedback and iteration",
        },
        {
            icon: "/images/about/value-custom.jpg",
            title: "Custom-First",
            description: "Tailored solutions designed specifically for your business needs",
        },
        {
            icon: "/images/about/value-scalable.jpg",
            title: "Scalable",
            description: "Built to grow with your business using modern, maintainable code",
        },
        {
            icon: "/images/about/value-innovation.jpg",
            title: "Innovation",
            description: "Leveraging cutting-edge technology to give you a competitive edge",
        },
    ];

    const stats = [
        { value: "150+", label: "Projects Delivered" },
        { value: "15+", label: "Countries Served" },
        { value: "98%", label: "Client Retention" },
        { value: "8+", label: "Years Experience" },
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
                                About{" "}
                                <span className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] bg-clip-text text-transparent">
                                    Dhanoryx
                                </span>
                            </h1>
                            <p className="text-xl text-gray-300 mb-8">
                                We&apos;re a team of passionate developers, designers, and strategists building digital products that scale
                            </p>
                        </div>
                    </div>
                </section>

                {/* Mission Section */}
                <section className="py-20">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                            {/* Image */}
                            <div className="relative h-96 rounded-2xl overflow-hidden">
                                <Image
                                    src="/images/about/mission.jpg"
                                    alt="Our Mission"
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Content */}
                            <div>
                                <h2 className="text-4xl font-outfit font-bold text-white mb-6">
                                    Our Mission
                                </h2>
                                <p className="text-gray-300 text-lg mb-6">
                                    Founded by <span className="text-white font-bold">Manibhushan Kumar</span>, Dhanoryx is dedicated to bridging the digital divide. Our mission is to empower businesses with technology that drives growth, efficiency, and innovation.
                                </p>
                                <p className="text-gray-300 text-lg mb-6">
                                    While we serve clients globally, we have a special focus on developing digital infrastructure in regional hubs like <span className="text-[#00c6ff] font-bold">843118</span> (Gaighat, Muzaffarpur), bringing enterprise-grade technology to every corner.
                                </p>
                                <div className="flex items-center gap-4 mb-6">
                                    <Target className="w-8 h-8 text-[#00c6ff]" />
                                    <p className="text-white font-semibold">
                                        Transforming ideas into exceptional digital experiences
                                    </p>
                                </div>
                                <Button asChild variant="outline" className="border-white/10 text-white hover:bg-white/5">
                                    <a href="https://linkedin.com/in/manibhushan-kumar-ab76831a0" target="_blank" rel="noopener noreferrer">
                                        Connect with our Founder
                                        <Linkedin className="ml-2 h-4 w-4" />
                                    </a>
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="py-20 bg-white/5">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#7042f8] to-[#00c6ff] bg-clip-text text-transparent mb-2">
                                        {stat.value}
                                    </div>
                                    <div className="text-gray-400">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Values Section */}
                <section className="py-20">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-5xl mx-auto">
                            <h2 className="text-4xl font-outfit font-bold text-white mb-12 text-center">
                                Our Values
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {values.map((value, index) => (
                                    <Card
                                        key={index}
                                        className="bg-white/5 border-white/10 hover:bg-white/10 hover:border-[#7042f8] transition-all hover:-translate-y-2"
                                    >
                                        <CardContent className="p-6 text-center">
                                            {/* Icon */}
                                            <div className="relative w-20 h-20 mx-auto mb-4 rounded-lg overflow-hidden">
                                                <Image
                                                    src={value.icon}
                                                    alt={value.title}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>

                                            {/* Title */}
                                            <h3 className="text-xl font-outfit font-semibold text-white mb-3">
                                                {value.title}
                                            </h3>

                                            {/* Description */}
                                            <p className="text-gray-400 text-sm">{value.description}</p>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Team Section */}
                <section className="py-20 bg-white/5">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-5xl mx-auto">
                            <h2 className="text-4xl font-outfit font-bold text-white mb-6 text-center">
                                Meet Our Team
                            </h2>
                            <p className="text-gray-300 text-center mb-12 max-w-2xl mx-auto">
                                A diverse team of experts passionate about creating exceptional digital experiences
                            </p>

                            {/* Team Photo */}
                            <div className="relative h-96 rounded-2xl overflow-hidden mb-12">
                                <Image
                                    src="/images/about/team-photo.jpeg"
                                    alt="Our Team"
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Team Highlights */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="text-center p-6 bg-white/5 border border-white/10 rounded-xl">
                                    <Users className="w-12 h-12 text-[#00c6ff] mx-auto mb-4" />
                                    <h3 className="text-xl font-outfit font-semibold text-white mb-2">
                                        Expert Team
                                    </h3>
                                    <p className="text-gray-400 text-sm">
                                        Senior developers and designers with 8+ years experience
                                    </p>
                                </div>
                                <div className="text-center p-6 bg-white/5 border border-white/10 rounded-xl">
                                    <Zap className="w-12 h-12 text-[#7042f8] mx-auto mb-4" />
                                    <h3 className="text-xl font-outfit font-semibold text-white mb-2">
                                        Fast Delivery
                                    </h3>
                                    <p className="text-gray-400 text-sm">
                                        Agile methodology for rapid iteration and deployment
                                    </p>
                                </div>
                                <div className="text-center p-6 bg-white/5 border border-white/10 rounded-xl">
                                    <Award className="w-12 h-12 text-[#00c6ff] mx-auto mb-4" />
                                    <h3 className="text-xl font-outfit font-semibold text-white mb-2">
                                        Quality First
                                    </h3>
                                    <p className="text-gray-400 text-sm">
                                        Rigorous testing and code review for excellence
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-3xl mx-auto text-center bg-gradient-to-r from-[#7042f8] to-[#00c6ff] rounded-2xl p-12">
                            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-4">
                                Let&apos;s Work Together
                            </h2>
                            <p className="text-lg text-white/90 mb-8">
                                Ready to transform your business with technology?
                            </p>
                            <Button
                                asChild
                                size="lg"
                                className="bg-white text-[#7042f8] hover:bg-white/90"
                            >
                                <Link href="/contact">
                                    Get in Touch
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
