import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import PortfolioSection from '@/components/PortfolioSection';
import BrandsSection from '@/components/BrandsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ServicesSection from '@/components/ServicesSection';
import WhyChooseSection from '@/components/WhyChooseSection';
import HowWeWorkSection from '@/components/HowWeWorkSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <main className="relative overflow-hidden">
      <Navigation />
      <HeroSection />
      <PortfolioSection />
      <BrandsSection />
      <TestimonialsSection />
      <ServicesSection />
      <WhyChooseSection />
      <HowWeWorkSection />
      <ContactSection />
      <Footer />
      
      {/* Global Background Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[-1]">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/30 to-background"></div>
      </div>
    </main>
  );
};

export default Index;