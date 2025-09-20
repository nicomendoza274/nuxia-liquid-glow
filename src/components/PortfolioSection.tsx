import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '@/contexts/LanguageContext';

const PortfolioSection = () => {
  const { t } = useLanguage();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const projects = [
    {
      category: "Fintech",
      name: "Digital Banking Platform",
      description: "Complete UX redesign with 40% conversion lift",
    },
    {
      category: "E-commerce", 
      name: "AI Shopping Assistant",
      description: "Voice-powered interface with liquid glass UI",
    },
    {
      category: "Analytics",
      name: "Real-time Dashboard", 
      description: "Data visualization with organic motion design",
    },
    {
      category: "Mobile",
      name: "Wellness App",
      description: "Accessible design system + React Native",
    },
    {
      category: "SaaS",
      name: "Project Management",
      description: "Modular components with design tokens",
    },
    {
      category: "Branding",
      name: "Tech Startup Identity",
      description: "Logo system with adaptive motion guidelines",
    },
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
    <section id="work" className="py-24 bg-aurora relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl lg:text-5xl font-poppins font-bold gradient-text">
            {t('portfolio.title')}
          </h2>
          <p className="text-xl font-lato text-foreground/80 max-w-3xl mx-auto">
            {t('portfolio.subtitle')}
          </p>
        </motion.div>

        <motion.div 
          ref={ref}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="glass-3d glass-3d-hover group cursor-pointer relative overflow-hidden tilt-hover depth-shadow-hover"
              variants={itemVariants}
            >
              {/* Image Placeholder */}
              <div className="w-full h-48 bg-gradient-to-br from-neon-sky/20 to-aqua-pulse/20 rounded-t-2xl glass flex items-center justify-center">
                <span className="text-sm font-poppins font-medium text-neon-sky">
                  Project Image
                </span>
              </div>

              {/* Gradient Background that shifts on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-sky/10 to-magenta-spark/10 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 space-y-4 p-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-poppins font-medium text-aqua-pulse bg-aqua-pulse/10 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                  <span className="text-aqua-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300 wiggle">
                    →
                  </span>
                </div>
                
                <h3 className="text-xl font-poppins font-semibold text-foreground">
                  {project.name}
                </h3>
                
                <p className="font-lato text-muted-foreground">
                  {project.description}
                </p>
                
                <div className="pt-4">
                  <span className="text-sm font-lato text-neon-sky group-hover:gradient-text transition-all duration-300">
                    {t('portfolio.view')}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;