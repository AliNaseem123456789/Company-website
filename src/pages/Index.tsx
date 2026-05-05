import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CTASection } from "@/components/sections/CTASection";
import { SEO } from "@/components/SEO";
import { LOCAL_BUSINESS_JSON_LD } from "@/lib/seo";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="3S SMART SOLUTIONS STAR INC | Professional IT Solutions & Technology Services in New York"
        description="Professional IT services, cloud solutions, and cybersecurity for businesses in New York 11753, USA. Secure, scalable technology support."
        canonicalPath="/"
        jsonLd={LOCAL_BUSINESS_JSON_LD}
      />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <StatsSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
