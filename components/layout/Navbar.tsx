"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { href: "/", label: "Home" },
        { href: "/services", label: "Services" },
        { href: "/solutions", label: "Solutions" },
        { href: "/work", label: "Work" },
        { href: "/about", label: "About" },
        { href: "/contact", label: "Contact" },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? "bg-[#030014]/80 backdrop-blur-md border-b border-white/10"
                : "bg-transparent"
                }`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-3 group">
                        <div className="relative w-10 h-10">
                            <Image
                                src="/images/logo-icon.jpg"
                                alt="Dhanoryx Logo"
                                fill
                                className="object-contain group-hover:scale-110 transition-transform duration-300"
                            />
                        </div>
                        <span className="text-xl font-outfit font-bold text-white hidden sm:block">
                            DHANORYX
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group"
                            >
                                {link.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#7042f8] to-[#00c6ff] group-hover:w-full transition-all duration-300" />
                            </Link>
                        ))}
                        <ThemeToggle />
                    </div>

                    {/* Desktop CTA */}
                    <div className="hidden md:block">
                        <Button
                            asChild
                            className="relative group overflow-hidden bg-transparent border border-white/10 hover:border-[#7042f8]/50 transition-all px-8 py-6 rounded-full"
                        >
                            <Link href="/contact">
                                <span className="absolute inset-0 bg-gradient-to-r from-[#7042f8] to-[#00c6ff] opacity-10 group-hover:opacity-20 transition-opacity" />
                                <span className="absolute -bottom-[2px] left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#00c6ff] to-transparent shadow-[0_0_15px_rgba(0,198,255,0.8)]" />
                                <span className="relative z-10 text-sm font-bold tracking-tight text-white group-hover:text-[#00c6ff] transition-colors">
                                    Start Your Digital Shift
                                </span>
                            </Link>
                        </Button>
                    </div>

                    {/* Mobile Menu Button & Toggle */}
                    <div className="md:hidden flex items-center space-x-4">
                        <ThemeToggle />
                        <button
                            className="text-white dark:text-white p-2"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden py-4 border-t border-white/10">
                        <div className="flex flex-col space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-sm font-medium text-gray-300 hover:text-white transition-colors px-4 py-2"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="px-4 pt-2">
                                <Button
                                    asChild
                                    className="w-full bg-gradient-to-r from-[#7042f8] to-[#00c6ff] hover:opacity-90"
                                >
                                    <Link href="/contact">Start Your Digital Shift</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
