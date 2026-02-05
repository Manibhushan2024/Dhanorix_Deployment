"use client";

import Image from "next/image";

export function TrustedBrandsSection() {
    const brands = [
        { name: "Brand 1", logo: "/images/brands/brand-logo-1.jpg" },
        { name: "Brand 2", logo: "/images/brands/brand-logo-2.jpg" },
        { name: "Brand 1", logo: "/images/brands/brand-logo-1.jpg" },
        { name: "Brand 2", logo: "/images/brands/brand-logo-2.jpg" },
        { name: "Brand 1", logo: "/images/brands/brand-logo-1.jpg" },
        { name: "Brand 2", logo: "/images/brands/brand-logo-2.jpg" },
    ];

    return (
        <section className="py-16 bg-white/5 backdrop-blur-sm border-y border-white/10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <p className="text-center text-gray-400 text-sm uppercase tracking-wider mb-8">
                    Trusted by Leading Brands
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
                    {brands.map((brand, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100"
                        >
                            <div className="relative w-32 h-16">
                                <Image
                                    src={brand.logo}
                                    alt={brand.name}
                                    fill
                                    className="object-contain"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
