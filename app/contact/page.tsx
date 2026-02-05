"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
    });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    subject: `Project Inquiry from ${formData.company || 'Direct Contact'}`,
                    message: formData.message,
                }),
            });

            if (response.ok) {
                setStatus("success");
                setFormData({ name: "", email: "", phone: "", company: "", message: "" });
            } else {
                setStatus("error");
            }
        } catch (error) {
            console.error("Submission error:", error);
            setStatus("error");
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const contactInfo = [
        {
            icon: Mail,
            title: "Email",
            value: "contact.dhanorix@gmail.com",
            link: "mailto:contact.dhanorix@gmail.com",
        },
        {
            icon: Phone,
            title: "Phone & WhatsApp",
            value: "+91 9334892585",
            link: "https://wa.me/919334892585",
        },
        {
            icon: MapPin,
            title: "Head Office (Delhi)",
            value: "New Delhi Katwaria sarai well no. 2 near iit delhi",
            link: "#",
        },
        {
            icon: MapPin,
            title: "Regional Office (Bihar)",
            value: "Loma Urf Loama, gaighat Muzaffapur",
            link: "#",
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
                                Get in{" "}
                                <span className="bg-gradient-to-r from-[#7042f8] to-[#00c6ff] bg-clip-text text-transparent">
                                    Touch
                                </span>
                            </h1>
                            <p className="text-xl text-gray-300 mb-8">
                                Let&apos;s discuss how we can help transform your business with technology
                            </p>
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section className="py-20">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                            {/* Contact Form */}
                            <div>
                                <h2 className="text-3xl font-outfit font-bold text-white mb-6">
                                    Send us a Message
                                </h2>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                                            Name *
                                        </label>
                                        <Input
                                            id="name"
                                            name="name"
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                                            placeholder="Your name"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                                            Email *
                                        </label>
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                                            placeholder="your@email.com"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                                            Phone
                                        </label>
                                        <Input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                                            placeholder="+1 (234) 567-890"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-2">
                                            Company
                                        </label>
                                        <Input
                                            id="company"
                                            name="company"
                                            type="text"
                                            value={formData.company}
                                            onChange={handleChange}
                                            className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                                            placeholder="Your company name"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                                            Message *
                                        </label>
                                        <Textarea
                                            id="message"
                                            name="message"
                                            required
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows={6}
                                            className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                                            placeholder="Tell us about your project..."
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        size="lg"
                                        disabled={status === "loading"}
                                        className="w-full bg-gradient-to-r from-[#7042f8] to-[#00c6ff] hover:opacity-90"
                                    >
                                        {status === "loading" ? "Sending..." : "Send Message"}
                                        <Send className="ml-2 h-5 w-5" />
                                    </Button>

                                    {status === "success" && (
                                        <p className="text-green-500 text-sm text-center">
                                            Successfully sent! We&apos;ll get back to you soon.
                                        </p>
                                    )}
                                    {status === "error" && (
                                        <p className="text-red-500 text-sm text-center">
                                            Something went wrong. Please try again or email us directly.
                                        </p>
                                    )}
                                </form>
                            </div>

                            {/* Contact Info */}
                            <div>
                                <h2 className="text-3xl font-outfit font-bold text-white mb-6">
                                    Contact Information
                                </h2>
                                <p className="text-gray-300 mb-8">
                                    Have a question or want to discuss a project? We&apos;re here to help!
                                </p>

                                <div className="space-y-6 mb-8">
                                    {contactInfo.map((info, index) => (
                                        <Card key={index} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all">
                                            <CardContent className="p-6">
                                                <div className="flex items-start gap-4">
                                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-[#7042f8] to-[#00c6ff] flex items-center justify-center">
                                                        <info.icon className="w-6 h-6 text-white" />
                                                    </div>
                                                    <div>
                                                        <h3 className="text-lg font-outfit font-semibold text-white mb-1">
                                                            {info.title}
                                                        </h3>
                                                        <a
                                                            href={info.link}
                                                            className="text-gray-300 hover:text-[#00c6ff] transition-colors"
                                                        >
                                                            {info.value}
                                                        </a>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>

                                {/* Business Hours */}
                                <Card className="bg-white/5 border-white/10">
                                    <CardContent className="p-6">
                                        <h3 className="text-lg font-outfit font-semibold text-white mb-4">
                                            Business Hours
                                        </h3>
                                        <div className="space-y-2 text-gray-300">
                                            <div className="flex justify-between">
                                                <span>Monday - Friday</span>
                                                <span>9:00 AM - 6:00 PM</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Saturday</span>
                                                <span>10:00 AM - 4:00 PM</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Sunday</span>
                                                <span>Closed</span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Office & Remote Section */}
                <section className="py-20 bg-white/5">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-6xl mx-auto">
                            <h2 className="text-3xl font-outfit font-bold text-white mb-12 text-center">
                                Our Presence
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {/* Delhi Office */}
                                <Card className="bg-white/5 border-white/10 p-8 h-full">
                                    <MapPin className="w-12 h-12 text-[#7042f8] mb-6" />
                                    <h3 className="text-xl font-outfit font-bold text-white mb-4">
                                        Head Office (Delhi)
                                    </h3>
                                    <p className="text-gray-300 mb-6">
                                        Katwaria Sarai Well No. 2,<br />
                                        Near IIT Delhi,<br />
                                        New Delhi, India
                                    </p>
                                    <Link href="#" className="text-sm text-[#00c6ff] hover:underline">
                                        View on Google Maps
                                    </Link>
                                </Card>

                                {/* Bihar Office */}
                                <Card className="bg-white/5 border-white/10 p-8 h-full">
                                    <MapPin className="w-12 h-12 text-[#00c6ff] mb-6" />
                                    <h3 className="text-xl font-outfit font-bold text-white mb-4">
                                        Regional Office (Bihar)
                                    </h3>
                                    <p className="text-gray-300 mb-6">
                                        Loma Urf Loama,<br />
                                        Gaighat, Muzaffarpur,<br />
                                        Bihar - 843118
                                    </p>
                                    <Link href="#" className="text-sm text-[#00c6ff] hover:underline">
                                        View on Google Maps
                                    </Link>
                                </Card>

                                {/* Remote / Social */}
                                <Card className="bg-white/5 border-white/10 p-8 h-full bg-gradient-to-br from-white/5 to-white/[0.02]">
                                    <Send className="w-12 h-12 text-[#f472b6] mb-6" />
                                    <h3 className="text-xl font-outfit font-bold text-white mb-4">
                                        Digital & Remote
                                    </h3>
                                    <div className="space-y-4">
                                        <a href="mailto:contact.dhanorix@gmail.com" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                                            <Mail className="w-4 h-4" /> contact.dhanorix@gmail.com
                                        </a>
                                        <a href="https://wa.me/919334892585" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                                            <Phone className="w-4 h-4" /> +91 9334892585
                                        </a>
                                        <a href="https://linkedin.com/in/manibhushan-kumar-ab76831a0" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                                            LinkedIn Profile
                                        </a>
                                    </div>
                                </Card>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
