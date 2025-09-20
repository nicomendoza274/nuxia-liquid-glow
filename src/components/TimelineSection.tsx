import { Search, Lightbulb, Code, Rocket, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '@/contexts/LanguageContext';

const TimelineSection = () => {
  const { t } = useLanguage();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const steps = [
    {
      icon: Search,
      title: t('timeline.discovery'),
      description: 'Research, user interviews, competitive analysis, and strategy definition.',
      duration: '1-2 weeks'
    },
    {
      icon: Lightbulb,
      title: t('timeline.prototype'),
      description: 'Wireframes, user flows, interactive prototypes, and usability testing.',
      duration: '2-3 weeks'
    },
    {
      icon: Code,
      title: t('timeline.development'),
      description: 'High-fidelity designs, design system, developer handoff, and QA.',
      duration: '2-4 weeks'
    },
    {
      icon: Rocket,
      title: t('timeline.launch'),
      description: 'Final testing, deployment support, performance optimization.',
      duration: '1 week'
    },
    {
      icon: Headphones,
      title: t('timeline.support'),
      description: 'Post-launch monitoring, iterations, and ongoing improvements.',
      duration: 'Ongoing'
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  const lineVariants = {
    hidden: { scaleY: 0 },
    visible: {
      scaleY: 1,
      transition: {
        duration: 2,
        delay: 0.5
      }
    }
  };

  return (
    <section className="py-24 bg-aurora relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl lg:text-5xl font-poppins font-bold gradient-text">
            {t('timeline.title')}
          </h2>
          <p className="text-xl font-lato text-foreground/80">
            {t('timeline.subtitle')}
          </p>
        </motion.div>

        <motion.div 
          ref={ref}
          className="relative"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Animated Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 overflow-hidden">
            <motion.div 
              className="w-full bg-gradient-to-b from-neon-sky to-aqua-pulse origin-top"
              variants={lineVariants}
              style={{ height: '100%' }}
            />
          </div>

          <div className="space-y-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  className="flex items-start space-x-6"
                  variants={itemVariants}
                >
                  {/* Icon */}
                  <div className="relative z-10 glass-3d glass-3d-hover p-4 rounded-2xl depth-shadow flex-shrink-0">
                    <Icon className="w-6 h-6 text-neon-sky" strokeWidth={1.5} />
                  </div>

                  {/* Content */}
                  <div className="glass-3d glass-3d-hover p-6 rounded-2xl flex-1 depth-shadow-hover">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-poppins font-semibold text-foreground">
                        {step.title}
                      </h3>
                      <span className="text-sm font-lato text-aqua-pulse bg-aqua-pulse/10 px-3 py-1 rounded-full">
                        {step.duration}
                      </span>
                    </div>
                    <p className="font-lato text-foreground/80">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TimelineSection;