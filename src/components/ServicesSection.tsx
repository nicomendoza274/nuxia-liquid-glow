import { Grid, Zap, Search, Layers, RotateCcw, Brain } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '@/contexts/LanguageContext';

const ServicesSection = () => {
  const { t } = useLanguage();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: Grid,
      title: t('services.design.title'),
      description: t('services.design.desc'),
      deliverables: ["Design tokens", "Component library", "Responsive guidelines", "Documentation"],
    },
    {
      icon: Zap,
      title: t('services.mvp.title'),
      description: t('services.mvp.desc'),
      deliverables: ["User research", "Wireframes", "Interactive prototypes", "Dev handoff"],
    },
    {
      icon: Search,
      title: t('services.redesign.title'),
      description: t('services.redesign.desc'),
      deliverables: ["Usability audit", "User testing", "Information architecture", "New designs"],
    },
    {
      icon: Layers,
      title: t('services.brand.title'),
      description: t('services.brand.desc'),
      deliverables: ["Logo design", "Brand guidelines", "Icon system", "Motion design"],
    },
    {
      icon: RotateCcw,
      title: t('services.retainer.title'),
      description: t('services.retainer.desc'),
      deliverables: ["Monthly design sprints", "A/B testing", "Performance optimization", "Design ops"],
    },
    {
      icon: Brain,
      title: t('services.ai.title'),
      description: t('services.ai.desc'),
      deliverables: ["AI automation", "Content generation", "Accessibility testing", "Smart workflows"],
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
    hidden: { opacity: 0, y: 50, rotateX: -15 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="services" className="py-24 bg-aurora relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl lg:text-5xl font-poppins font-bold gradient-text">
            {t('services.title')}
          </h2>
          <p className="text-xl font-lato text-foreground/80 max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </motion.div>

        <motion.div 
          ref={ref}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                className="glass-3d glass-3d-hover group cursor-pointer relative overflow-hidden depth-shadow-hover"
                variants={itemVariants}
              >
                {/* Gradient border that glows on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-neon-sky/20 to-magenta-spark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
                
                <div className="relative z-10 space-y-6 p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-2xl bg-gradient-to-br from-neon-sky/20 to-aqua-pulse/20 glass">
                      <Icon className="w-6 h-6 text-neon-sky" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-lg font-poppins font-semibold text-foreground">
                      {service.title}
                    </h3>
                  </div>
                  
                  <p className="font-lato text-muted-foreground">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2">
                    {service.deliverables.map((item, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-aqua-pulse pulse-slow" />
                        <span className="text-sm font-lato text-foreground/70">{item}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm font-lato gradient-text font-medium">
                      {t('services.learn')}
                    </span>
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

export default ServicesSection;