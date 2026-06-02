import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import FeatureSection from "@/components/landing/FeatureSection";
import WorkflowSection from "@/components/landing/WorkflowSection";
import TestimonialSection from "@/components/landing/TestimonialSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";
import ContactSection from "@/components/landing/ContactSection";
import WhatsAppButton from "@/components/landing/WhatsAppButton";

export default function HomePage() {
  return (
    <main className="overflow-x-hidden pb-8">
      <Navbar />
      <HeroSection />
      <FeatureSection />
      <WorkflowSection />
      <TestimonialSection />
      <CTASection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
