import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import PortfolioSection from '@/components/PortfolioSection';
import ServicesSection from '@/components/ServicesSection';
import WhyChooseSection from '@/components/WhyChooseSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <main className="relative overflow-hidden">
      <Navigation />
      <HeroSection />
      <PortfolioSection />
      <ServicesSection />
      <WhyChooseSection />
      <ContactSection />
      <Footer />
      
      {/* Global Background Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[-1]">
        <div className="absolute inset-0 bg-gradient-to-br from-deep-space via-abyss-blue/30 to-deep-space"></div>
      </div>
    </main>
  );
};

export default Index;