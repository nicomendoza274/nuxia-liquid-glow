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
  ];

  return (
    <section className="py-16 bg-background/50">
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
            className="text-2xl font-poppins font-medium text-muted-foreground"
          >
            {t('brands.title')}
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
            {brands.map((brand, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card-glass group cursor-pointer text-center p-4 hover:scale-105 transition-all duration-300 shimmer"
              >
                <div className="text-2xl font-poppins font-bold gradient-text group-hover:scale-110 transition-transform duration-300">
                  {brand.logo}
                </div>
                <div className="text-xs font-lato text-muted-foreground mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {brand.name}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandsSection;