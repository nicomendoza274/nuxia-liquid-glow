import heroBlob from '@/assets/hero-blob.jpg';
import { Shield, Clock, Layers, Gauge } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '@/contexts/LanguageContext';

const WhyChooseSection = () => {
  const { t } = useLanguage();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const kpis = [
    {
      title: t('why.accessibility'),
      value: "AA/AAA",
      description: "WCAG compliance built-in",
      icon: Shield,
    },
    {
      title: t('why.speed'),
      value: "2-4 weeks",
      description: "MVP delivery timeline",
      icon: Clock,
    },
    {
      title: t('why.consistency'),
      value: "Tokens + UI Kit",
      description: "Design system foundation",
      icon: Layers,
    },
    {
      title: t('why.performance'),
      value: ">90 Lighthouse",
      description: "SEO & speed optimized",
      icon: Gauge,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
    <section id="why-nuxia" className="py-24 bg-aurora relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="glass-3d glass-3d-hover space-y-6 p-8 rounded-3xl depth-shadow">
              <h2 className="text-3xl lg:text-4xl font-poppins font-bold gradient-text">
                {t('why.title')}
              </h2>
              
              <p className="text-lg font-lato text-foreground/80 leading-relaxed">
                {t('why.description')}
              </p>
            </div>

            {/* KPI Cards Grid */}
            <motion.div 
              ref={ref}
              className="grid grid-cols-2 gap-4"
              variants={containerVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
            >
              {kpis.map((kpi, index) => {
                const Icon = kpi.icon;
                return (
                  <motion.div
                    key={index}
                    className="glass-3d glass-3d-hover text-center space-y-2 p-4 rounded-2xl depth-shadow-hover"
                    variants={itemVariants}
                  >
                    <Icon className="w-6 h-6 mx-auto mb-2 text-neon-sky" strokeWidth={1.5} />
                    <div className="text-xl font-poppins font-bold gradient-text">
                      {kpi.value}
                    </div>
                    <div className="text-sm font-poppins font-medium text-foreground">
                      {kpi.title}
                    </div>
                    <div className="text-xs font-lato text-muted-foreground">
                      {kpi.description}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Content - Morphing Blob */}
          <motion.div 
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass-3d glass-3d-hover p-12 rounded-3xl depth-shadow relative overflow-hidden float-3d">
              {/* Morphing Blob */}
              <div 
                className="w-80 h-80 animate-morph-3d relative z-10"
                style={{
                  background: `linear-gradient(135deg, hsl(var(--neon-sky) / 0.8), hsl(var(--magenta-spark) / 0.8))`,
                  backgroundImage: `url(${heroBlob})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundBlendMode: 'overlay',
                }}
              />
              
              {/* Glass Frame Overlay */}
              <div className="absolute inset-4 border-2 border-aqua-pulse/30 rounded-3xl" />
            </div>
            
            {/* Caption */}
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center">
              <p className="text-sm font-lato text-muted-foreground">
                {t('why.caption')}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;