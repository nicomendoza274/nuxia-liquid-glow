import { Check, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '@/contexts/LanguageContext';

const PricingSection = () => {
  const { t } = useLanguage();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const packages = [
    {
      title: t('pricing.starter.title'),
      price: t('pricing.starter.price'),
      description: t('pricing.starter.desc'),
      features: [
        'UX Research & Strategy',
        'Wireframes & User Flows',
        '5 Key Screens Design',
        'Mobile Responsive',
        'Basic Prototyping'
      ],
      popular: false
    },
    {
      title: t('pricing.professional.title'),
      price: t('pricing.professional.price'),
      description: t('pricing.professional.desc'),
      features: [
        'Everything in Starter',
        'Complete Design System',
        '15+ Screen Designs',
        'Interactive Prototypes',
        'Dev Handoff & QA',
        'A/B Testing Setup',
        '2 Months Support'
      ],
      popular: true
    },
    {
      title: t('pricing.enterprise.title'),
      price: t('pricing.enterprise.price'),
      description: t('pricing.enterprise.desc'),
      features: [
        'Everything in Professional',
        'Advanced Design System',
        'Unlimited Screens',
        'Custom Components',
        'WCAG AA Compliance',
        'Performance Optimization',
        '6 Months Support',
        'Team Training'
      ],
      popular: false
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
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
    <section id="pricing" className="py-24 bg-aurora relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl lg:text-5xl font-poppins font-bold text-foreground">
            {t('pricing.title')}
          </h2>
          <p className="text-xl font-lato text-foreground/80 max-w-3xl mx-auto">
            {t('pricing.subtitle')}
          </p>
        </motion.div>

        <motion.div 
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              className="relative"
              variants={itemVariants}
            >
              {/* Most Popular Badge */}
              {pkg.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="bg-gradient-to-r from-neon-sky to-aqua-pulse px-4 py-2 rounded-full shadow-lg">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-white fill-current" />
                      <span className="text-sm font-poppins font-medium text-white">
                        {t('pricing.professional.badge')}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Pricing Card */}
              <div
                className={`glass-3d glass-3d-hover relative overflow-hidden depth-shadow-hover min-h-[600px] flex flex-col ${
                  pkg.popular 
                    ? 'transform scale-105 shadow-2xl shadow-neon-sky/20 border-2 border-neon-sky/30' 
                    : 'hover:scale-102 transition-transform duration-300'
                }`}
              >
                {/* Glow effect for popular card */}
                {pkg.popular && (
                  <div className="absolute inset-0 bg-gradient-to-br from-neon-sky/10 to-aqua-pulse/10 opacity-50" />
                )}

                <div className="p-8 flex flex-col flex-1">
                  {/* Header */}
                  <div className="text-center space-y-4 mb-8">
                    <h3 className="text-2xl font-poppins font-bold text-white">
                      {pkg.title}
                    </h3>
                    <div className="text-4xl lg:text-5xl font-poppins font-bold bg-gradient-to-r from-neon-sky to-aqua-pulse bg-clip-text text-transparent">
                      {pkg.price}
                    </div>
                    <p className="text-sm font-lato text-foreground/60 max-w-sm mx-auto">
                      {pkg.description}
                    </p>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-4 flex-1 mb-8">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-aqua-pulse flex-shrink-0 mt-0.5" strokeWidth={2} />
                        <span className="text-sm font-lato text-foreground/80 leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button
                    className={`w-full py-4 px-6 rounded-2xl font-poppins font-semibold transition-all duration-300 transform hover:scale-105 ${
                      pkg.popular 
                        ? 'bg-gradient-to-r from-neon-sky to-aqua-pulse text-white shadow-lg shadow-neon-sky/25 hover:shadow-xl hover:shadow-neon-sky/30' 
                        : 'glass-3d border border-neon-sky/30 text-foreground hover:border-neon-sky/60 hover:bg-neon-sky/5'
                    }`}
                  >
                    {t('pricing.cta')}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;