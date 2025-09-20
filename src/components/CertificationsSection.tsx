import { Shield, Gauge, Award, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '@/contexts/LanguageContext';

const CertificationsSection = () => {
  const { t } = useLanguage();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const certifications = [
    {
      icon: Shield,
      title: 'WCAG AA/AAA',
      subtitle: 'Accessibility Compliance',
      description: 'Full accessibility standards compliance for inclusive design',
    },
    {
      icon: Gauge,
      title: 'Lighthouse 90+',
      subtitle: 'Performance Optimization',
      description: 'Optimized for speed, SEO, and best practices',
    },
    {
      icon: Award,
      title: 'ISO Standards',
      subtitle: 'Design Quality Assurance',
      description: 'Following international design and development standards',
    },
    {
      icon: CheckCircle,
      title: 'Quality Certified',
      subtitle: 'Code Review & Testing',
      description: 'Rigorous quality assurance and testing protocols',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section className="py-24 bg-aurora relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl lg:text-5xl font-poppins font-bold text-foreground">
            {t('certifications.title')}
          </h2>
          <p className="text-xl font-lato text-foreground/80 max-w-3xl mx-auto">
            {t('certifications.subtitle')}
          </p>
        </motion.div>

        <motion.div 
          ref={ref}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {certifications.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={index}
                className="glass-3d glass-3d-hover text-center group cursor-pointer relative overflow-hidden depth-shadow-hover"
                variants={itemVariants}
              >
                {/* Gradient glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-neon-sky/10 to-aqua-pulse/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-sm" />
                
                <div className="relative z-10 space-y-6 p-6">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-sky/20 to-aqua-pulse/20 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-neon-sky" strokeWidth={1.5} />
                  </div>
                  
                  {/* Content */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-poppins font-bold text-foreground">
                      {cert.title}
                    </h3>
                    <p className="text-sm font-poppins font-medium text-aqua-pulse">
                      {cert.subtitle}
                    </p>
                    <p className="text-sm font-lato text-muted-foreground">
                      {cert.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default CertificationsSection;