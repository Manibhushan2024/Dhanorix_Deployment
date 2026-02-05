import type { Metadata } from "next";

export const siteConfig = {
    name: "Dhanoryx",
    title: "Dhanoryx - Build Digital Products That Scale",
    description:
        "Enterprise-grade digital transformation partner for web, mobile, and MSME systems. We design and engineer fast, secure, conversion-focused products.",
    url: "https://dhanoryx.com",
    ogImage: "https://dhanoryx.com/images/og-default.jpg",
    keywords: [
        "web development",
        "mobile app development",
        "UI/UX design",
        "e-commerce solutions",
        "custom software",
        "MSME automation",
        "digital transformation",
        "Next.js development",
        "React development",
        "enterprise software",
        "Shopify",
        "WordPress",
        "PHP",
        "AI Automation",
    ],
    authors: [
        {
            name: "Manibhushan Kumar",
            url: "https://dhanoryx.com",
        },
    ],
    creator: "Manibhushan Kumar",
    publisher: "Dhanoryx",
    contact: {
        email: "contact.dhanorix@gmail.com",
        phone: "+91 9334892585",
        whatsapp: "+919334892585",
    },
    social: {
        twitter: "https://x.com/Manibhusha7536K",
        linkedin: "https://linkedin.com/in/manibhushan-kumar-ab76831a0",
        github: "https://github.com/Manibhushan2024",
        facebook: "https://facebook.com/dhanoryx", // Placeholder as requested to add facebook
    },
};

export function generateMetadata({
    title,
    description,
    image,
    url,
    noIndex = false,
}: {
    title?: string;
    description?: string;
    image?: string;
    url?: string;
    noIndex?: boolean;
}): Metadata {
    const metaTitle = title
        ? `${title} | ${siteConfig.name}`
        : siteConfig.title;
    const metaDescription = description || siteConfig.description;
    const metaImage = image || siteConfig.ogImage;
    const metaUrl = url ? `${siteConfig.url}${url}` : siteConfig.url;

    return {
        title: metaTitle,
        description: metaDescription,
        keywords: siteConfig.keywords,
        authors: siteConfig.authors,
        creator: siteConfig.creator,
        publisher: siteConfig.publisher,
        robots: noIndex
            ? "noindex, nofollow"
            : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
        openGraph: {
            type: "website",
            locale: "en_US",
            url: metaUrl,
            title: metaTitle,
            description: metaDescription,
            siteName: siteConfig.name,
            images: [
                {
                    url: metaImage,
                    width: 1200,
                    height: 630,
                    alt: metaTitle,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: metaTitle,
            description: metaDescription,
            images: [metaImage],
            creator: siteConfig.social.twitter,
        },
        alternates: {
            canonical: metaUrl,
        },
    };
}
