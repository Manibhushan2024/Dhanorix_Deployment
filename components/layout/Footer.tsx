"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from "lucide-react";

export function Footer() {
    const services = [
        { name: "Web Development", href: "/services/web-development" },
        { name: "Mobile Apps", href: "/services/mobile-apps" },
        { name: "UI/UX Design", href: "/services/uiux" },
        { name: "E-commerce", href: "/services/ecommerce" },
        { name: "Custom Software", href: "/services/custom-software" },
        { name: "MSME Solutions", href: "/services/msme" },
    ];

    const company = [
        { name: "About Us", href: "/about" },
        { name: "Our Work", href: "/work" },
        { name: "Case Studies", href: "/case-studies" },
        { name: "Careers", href: "/careers" },
        { name: "Blog", href: "/blog" },
    ];

    return (
        <footer className="bg-white/5 border-t border-white/10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    {/* Brand Column */}
                    <div>
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="relative w-10 h-10">
                                <Image
                                    src="/images/logo-icon.jpg"
                                    alt="Dhanoryx Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="text-xl font-outfit font-bold text-white">
                                DHANORYX
                            </span>
                        </div>
                        <p className="text-gray-400 text-sm mb-4">
                            Building digital products that scale. Enterprise-grade solutions
                            for web, mobile, and MSME systems.
                        </p>
                        {/* Social Links */}
                        <div className="flex gap-3">
                            <a
                                href="https://linkedin.com/in/manibhushan-kumar-ab76831a0"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#7042f8] hover:border-[#7042f8] transition-all"
                            >
                                <Linkedin className="w-4 h-4 text-white" />
                            </a>
                            <a
                                href="https://x.com/Manibhusha7536K"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#00c6ff] hover:border-[#00c6ff] transition-all"
                            >
                                <Twitter className="w-4 h-4 text-white" />
                            </a>
                            <a
                                href="https://github.com/Manibhushan2024"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#7042f8] hover:border-[#7042f8] transition-all"
                            >
                                <Github className="w-4 h-4 text-white" />
                            </a>
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#1877F2] hover:border-[#1877F2] transition-all"
                            >
                                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Services Column */}
                    <div>
                        <h3 className="text-white font-outfit font-semibold mb-4">
                            Services
                        </h3>
                        <ul className="space-y-2">
                            {services.map((service) => (
                                <li key={service.name}>
                                    <Link
                                        href={service.href}
                                        className="text-gray-400 hover:text-white text-sm transition-colors"
                                    >
                                        {service.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h3 className="text-white font-outfit font-semibold mb-4">
                            Company
                        </h3>
                        <ul className="space-y-2">
                            {company.map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className="text-gray-400 hover:text-white text-sm transition-colors"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h3 className="text-white font-outfit font-semibold mb-4">
                            Contact
                        </h3>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2 text-gray-400 text-sm">
                                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                <a
                                    href="mailto:contact.dhanorix@gmail.com"
                                    className="hover:text-white transition-colors"
                                >
                                    contact.dhanorix@gmail.com
                                </a>
                            </li>
                            <li className="flex items-start gap-2 text-gray-400 text-sm">
                                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                <a
                                    href="tel:+919334892585"
                                    className="hover:text-white transition-colors"
                                >
                                    +91 9334892585
                                </a>
                            </li>
                            <li className="flex items-start gap-2 text-gray-400 text-sm">
                                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                <span>New Delhi, India</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-400 text-sm">
                            © {new Date().getFullYear()} Dhanoryx. All rights reserved.
                        </p>
                        <div className="flex gap-6">
                            <Link
                                href="/privacy"
                                className="text-gray-400 hover:text-white text-sm transition-colors"
                            >
                                Privacy Policy
                            </Link>
                            <Link
                                href="/terms"
                                className="text-gray-400 hover:text-white text-sm transition-colors"
                            >
                                Terms of Service
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
