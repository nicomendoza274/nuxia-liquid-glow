import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '@/contexts/LanguageContext';
import { Search, Zap, Code, TrendingUp } from 'lucide-react';

const HowWeWorkSection = () => {
  const { t } = useLanguage();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const steps = [
    {
      icon: Search,
      title: t('how.research'),
      description: "User research, competitive analysis, and strategic insights",
    },
    {
      icon: Zap,
      title: t('how.prototype'),
      description: "Interactive prototypes with real data and user flows",
    },
    {
      icon: Code,
      title: t('how.handoff'),
      description: "Pixel-perfect designs with development specifications",
    },
    {
      icon: TrendingUp,
      title: t('how.optimization'),
      description: "A/B testing, analytics, and continuous improvements",
    },
  ];

  return (
    <section className="py-24 bg-nodes">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-16"
        >
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center space-y-6"
          >
            <h2 className="text-4xl lg:text-5xl font-poppins font-bold gradient-text">
              {t('how.title')}
            </h2>
          </motion.div>

          <div className="relative">
            {/* Connecting Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-neon-sky via-aqua-pulse to-magenta-spark origin-left hidden lg:block"
              style={{ top: '4rem' }}
            />

            <div className="grid lg:grid-cols-4 gap-8 relative z-10">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                    transition={{ duration: 0.8, delay: index * 0.3 }}
                    className="card-glass text-center space-y-6 group hover:scale-105 transition-all duration-300"
                  >
                    {/* Step Number */}
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-neon-sky to-aqua-pulse text-white text-sm font-bold flex items-center justify-center mx-auto">
                      {index + 1}
                    </div>

                    {/* Icon */}
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-sky/20 to-magenta-spark/20 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-neon-sky" strokeWidth={1.5} />
                    </div>

                    {/* Content */}
                    <div className="space-y-3">
                      <h3 className="text-xl font-poppins font-semibold text-foreground">
                        {step.title}
                      </h3>
                      <p className="text-sm font-lato text-muted-foreground">
                        {step.description}
                      </p>
                    </div>

                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-neon-sky/10 to-magenta-spark/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-sm" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowWeWorkSection;