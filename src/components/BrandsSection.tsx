import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '@/contexts/LanguageContext';

const BrandsSection = () => {
  const { t } = useLanguage();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Mock brand logos - in a real app, these would be actual logo images
  const brands = [
    { name: 'TechCorp', logo: 'TC' },
    { name: 'InnovateLabs', logo: 'IL' },
    { name: 'FutureBank', logo: 'FB' },
    { name: 'DataFlow', logo: 'DF' },
    { name: 'CloudNet', logo: 'CN' },
    { name: 'SmartSys', logo: 'SS' },
    { name: 'NextGen', logo: 'NG' },
    { name: 'ProTech', logo: 'PT' },
    { name: 'CyberCore', logo: 'CC' },
    { name: 'QuantumLab', logo: 'QL' },
    { name: 'NeuralNet', logo: 'NN' },
    { name: 'BlockChain', logo: 'BC' },
  ];

  // Duplicate brands for seamless loop
  const duplicatedBrands = [...brands, ...brands];

  return (
    <section className="py-16 bg-background/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-12"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl font-poppins font-medium text-foreground"
          >
            {t('brands.title')}
          </motion.h2>

          {/* Infinite scrolling carousel */}
          <div className="relative">
            <div className="flex space-x-8 animate-scroll-infinite">
              {duplicatedBrands.map((brand, index) => (
                <div
                  key={index}
                  className="card-glass group cursor-pointer text-center p-6 min-w-[120px] hover:scale-105 transition-all duration-300 shimmer flex-shrink-0"
                >
                  <div className="text-2xl font-poppins font-bold text-foreground group-hover:text-aqua-pulse group-hover:scale-110 transition-all duration-300">
                    {brand.logo}
                  </div>
                  <div className="text-xs font-lato text-muted-foreground mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {brand.name}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Gradient fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background/50 to-transparent pointer-events-none z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background/50 to-transparent pointer-events-none z-10" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandsSection;