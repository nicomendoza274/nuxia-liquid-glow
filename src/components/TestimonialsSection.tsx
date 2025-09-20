import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '@/contexts/LanguageContext';
import { Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const { t } = useLanguage();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const testimonials = [
    {
      quote: "NUXIA transformed our fintech platform with incredible UX. Conversion rates jumped 85% after launch.",
      author: "Sarah Chen",
      role: "Head of Product",
      company: "FinanceFlow",
      image: "SC"
    },
    {
      quote: "The design system they built scales beautifully. Our dev team saves 40% time on new features.",
      author: "Marcus Rodriguez",
      role: "CTO",
      company: "TechVision",
      image: "MR"
    },
    {
      quote: "Professional, fast, and results-driven. The accessibility improvements exceeded our expectations.",
      author: "Emma Thompson",
      role: "VP Design",
      company: "DataCorp",
      image: "ET"
    },
    {
      quote: "From wireframes to production in 3 weeks. The AI-powered research insights were game-changing.",
      author: "David Kim",
      role: "Founder",
      company: "StartupLab",
      image: "DK"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-16"
        >
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-center space-y-6"
          >
            <h2 className="text-4xl lg:text-5xl font-poppins font-bold gradient-text">
              {t('testimonials.title')}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.95 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                className="card-glass group cursor-pointer relative overflow-hidden"
              >
                {/* Gradient background that shifts on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-neon-sky/5 to-magenta-spark/5 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 space-y-6">
                  <Quote className="w-8 h-8 text-neon-sky opacity-60" />
                  
                  <p className="text-lg font-lato text-foreground/90 leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  
                  <div className="flex items-center space-x-4 pt-4 border-t border-border/30">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-neon-sky to-aqua-pulse flex items-center justify-center">
                      <span className="text-sm font-poppins font-bold text-white">
                        {testimonial.image}
                      </span>
                    </div>
                    <div>
                      <div className="font-poppins font-semibold text-foreground">
                        {testimonial.author}
                      </div>
                      <div className="text-sm font-lato text-muted-foreground">
                        {testimonial.role} · {testimonial.company}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;