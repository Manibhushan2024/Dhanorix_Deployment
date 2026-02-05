import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustedBrandsSection } from "@/components/sections/TrustedBrandsSection";
import { CoreOfferingsSection } from "@/components/sections/CoreOfferingsSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ProcessAnimationSection } from "@/components/sections/ProcessAnimationSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
    return (
        <>
            <Navbar />
            <main className="min-h-screen">
                <HeroSection />
                <TrustedBrandsSection />
                <CoreOfferingsSection />
                <IndustriesSection />
                <ProcessAnimationSection />
                <WhyChooseUsSection />
                <CTASection />
            </main>
            <Footer />
        </>
    );
}
