import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import PortfolioSection from '@/components/PortfolioSection';
import BrandsSection from '@/components/BrandsSection';
import CaseStudiesSection from '@/components/CaseStudiesSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ServicesSection from '@/components/ServicesSection';
import CertificationsSection from '@/components/CertificationsSection';
import WhyChooseSection from '@/components/WhyChooseSection';
import PricingSection from '@/components/PricingSection';
import FAQSection from '@/components/FAQSection';
import TimelineSection from '@/components/TimelineSection';
import TeamSection from '@/components/TeamSection';
import NewsletterSection from '@/components/NewsletterSection';
import HowWeWorkSection from '@/components/HowWeWorkSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const Index = () => {
  return (
    <main className="relative overflow-hidden">
      <Navigation />
      <HeroSection />
      <BrandsSection />
      <PortfolioSection />
      <CaseStudiesSection />
      <ServicesSection />
      <CertificationsSection />
      <WhyChooseSection />
      <PricingSection />
      <TimelineSection />
      <TestimonialsSection />
      <TeamSection />
      <FAQSection />
      <NewsletterSection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
      
      {/* Global Background Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[-1]">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/30 to-background"></div>
      </div>
    </main>
  );
};

export default Index;