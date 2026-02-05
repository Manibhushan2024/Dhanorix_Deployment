"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
    return (
        <section className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#7042f8] to-[#00c6ff] p-12 md:p-16">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
                    </div>

                    {/* Content */}
                    <div className="relative z-10 max-w-3xl mx-auto text-center">
                        <h2 className="text-3xl md:text-5xl font-outfit font-bold text-white mb-6">
                            Ready to Transform Your Business?
                        </h2>
                        <p className="text-lg md:text-xl text-white/90 mb-8">
                            Let&apos;s discuss how we can help you build scalable digital products
                            that drive real results.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button
                                asChild
                                size="lg"
                                className="bg-white text-[#7042f8] hover:bg-white/90 font-semibold"
                            >
                                <Link href="/contact">
                                    Launch Your Project
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="border-2 border-white text-white hover:bg-white/10"
                            >
                                <Link href="/work">View Our Work</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
