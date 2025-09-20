import heroPhone from '@/assets/hero-phone.jpg';
import heroBlob from '@/assets/hero-blob.jpg';
import { Grid, Zap, BarChart3, Target } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const HeroSection = () => {
  const { t } = useLanguage();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const counterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section className="min-h-screen bg-aurora relative overflow-hidden pt-24">
      {/* 3D Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(20, 151, 209, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(20, 151, 209, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          transform: 'perspective(1000px) rotateX(45deg) rotateY(-15deg)',
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <motion.div 
          ref={ref}
          className="grid lg:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
        >
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <motion.h1 
                className="text-6xl lg:text-8xl font-poppins font-bold gradient-text"
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                {t('hero.title')}
              </motion.h1>
              <div className="space-y-4">
                <motion.p 
                  className="text-2xl lg:text-3xl font-poppins font-medium gradient-text"
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  {t('hero.subtitle')}
                </motion.p>
                <motion.p 
                  className="text-lg font-lato text-foreground/80 max-w-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  {t('hero.description')}
                </motion.p>
              </div>
            </div>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <button className="btn-hero group glass-3d-hover">
                <span>{t('hero.cta.primary')}</span>
                <span className="ml-2 group-hover:wiggle">→</span>
              </button>
              <button className="btn-ghost group glass-3d-hover">
                <span>{t('hero.cta.secondary')}</span>
                <span className="ml-2 group-hover:wiggle">→</span>
              </button>
            </motion.div>

            {/* Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">
              {[
                { value: '+120%', label: t('hero.metric.conversion'), icon: BarChart3 },
                { value: '−35%', label: t('hero.metric.time'), icon: Zap },
                { value: 'WCAG AA', label: t('hero.metric.accessibility'), icon: Target }
              ].map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <motion.div
                    key={index}
                    className="glass-3d glass-3d-hover text-center p-4 rounded-2xl depth-shadow"
                    custom={index}
                    variants={counterVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                  >
                    <Icon className="w-6 h-6 mx-auto mb-2 text-neon-sky" />
                    <div className="text-2xl font-poppins font-bold gradient-text">{metric.value}</div>
                    <div className="text-sm font-lato text-muted-foreground">{metric.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Content - Phone Mockup */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 1 }}
          >
          <div className="relative z-20 float-3d">
            <div className="glass-3d glass-3d-hover p-8 rounded-3xl depth-shadow">
              {/* Image Placeholder */}
              <div className="w-full h-80 bg-gradient-to-br from-neon-sky/20 to-aqua-pulse/20 rounded-2xl glass flex items-center justify-center">
                <span className="text-lg font-poppins font-medium text-neon-sky">
                  Device Mockup Placeholder
                </span>
              </div>
            </div>
          </div>
            
            {/* Morphing Blob Background - Remove image, keep placeholder */}
            <div 
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 opacity-30 animate-morph-3d z-10 bg-gradient-to-br from-magenta-spark/30 to-aqua-pulse/30 rounded-full flex items-center justify-center"
            >
              <span className="text-sm font-poppins font-medium text-foreground/50">
                Background Blob
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;