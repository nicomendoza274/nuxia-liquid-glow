import { ArrowUpRight, TrendingUp, Users, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '@/contexts/LanguageContext';

const CaseStudiesSection = () => {
  const { t } = useLanguage();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const caseStudies = [
    {
      title: 'FinTech Mobile Banking',
      category: 'Fintech',
      metrics: [
        { label: 'Checkout Conversion', value: '+32%', icon: TrendingUp },
        { label: 'User Retention', value: '+45%', icon: Users }
      ],
      image: 'Case Study Image Placeholder'
    },
    {
      title: 'E-commerce Redesign',
      category: 'E-commerce',
      metrics: [
        { label: 'Page Load Speed', value: '+58%', icon: Zap },
        { label: 'Mobile Conversion', value: '+28%', icon: TrendingUp }
      ],
      image: 'Case Study Image Placeholder'
    },
    {
      title: 'SaaS Dashboard Platform',
      category: 'SaaS',
      metrics: [
        { label: 'User Engagement', value: '+67%', icon: Users },
        { label: 'Task Completion', value: '+41%', icon: TrendingUp }
      ],
      image: 'Case Study Image Placeholder'
    },
    {
      title: 'Healthcare App UX',
      category: 'Healthcare',
      metrics: [
        { label: 'Accessibility Score', value: '95%', icon: Users },
        { label: 'User Satisfaction', value: '+52%', icon: TrendingUp }
      ],
      image: 'Case Study Image Placeholder'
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
    hidden: { opacity: 0, y: 50, rotateX: -10 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8
      }
    }
  };

  return (
    <section id="case-studies" className="py-24 bg-background/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl lg:text-5xl font-poppins font-bold text-foreground">
            {t('caseStudies.title')}
          </h2>
          <p className="text-xl font-lato text-foreground/80 max-w-3xl mx-auto">
            {t('caseStudies.subtitle')}
          </p>
        </motion.div>

        <motion.div 
          ref={ref}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              className="glass-3d glass-3d-hover group cursor-pointer relative overflow-hidden depth-shadow-hover"
              variants={itemVariants}
            >
              {/* Gradient background that shifts on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-sky/10 to-aqua-pulse/10 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 space-y-6">
                {/* Project Image Placeholder */}
                <div className="w-full h-48 bg-gradient-to-br from-neon-sky/20 to-aqua-pulse/20 rounded-t-2xl glass flex items-center justify-center">
                  <span className="text-sm font-poppins font-medium text-neon-sky">
                    {study.image}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  {/* Category Badge */}
                  <div className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-neon-sky/20 to-aqua-pulse/20 glass">
                    <span className="text-xs font-poppins font-medium text-aqua-pulse">
                      {study.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-poppins font-semibold text-foreground">
                    {study.title}
                  </h3>

                  {/* Metrics */}
                  <div className="space-y-3">
                    {study.metrics.map((metric, i) => {
                      const Icon = metric.icon;
                      return (
                        <div key={i} className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Icon className="w-4 h-4 text-aqua-pulse" strokeWidth={1.5} />
                            <span className="text-sm font-lato text-foreground/70">
                              {metric.label}
                            </span>
                          </div>
                          <span className="text-sm font-poppins font-bold text-aqua-pulse">
                            {metric.value}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* CTA */}
                  <div className="pt-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm font-lato text-aqua-pulse font-medium">
                      View Case Study
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-aqua-pulse group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;