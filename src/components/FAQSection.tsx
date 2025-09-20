import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '@/contexts/LanguageContext';

const FAQSection = () => {
  const { t } = useLanguage();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? [] // Close the current item
        : [index] // Open only the clicked item, close others
    );
  };

  const faqs = [
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary based on scope. A basic MVP takes 2-4 weeks, while comprehensive design systems can take 6-8 weeks. We provide detailed timelines during our discovery phase."
    },
    {
      question: "What is included in the Design System package?",
      answer: "Our Design System includes design tokens, component library, typography scales, color palettes, spacing guidelines, responsive breakpoints, and comprehensive documentation for developers."
    },
    {
      question: "Do you work with startups or only enterprises?",
      answer: "We work with companies of all sizes, from early-stage startups to Fortune 500 enterprises. Our packages are designed to scale with your business needs and budget."
    },
    {
      question: "What happens if I need revisions?",
      answer: "All packages include revision rounds. Professional and Enterprise packages include unlimited revisions during the design phase. We work iteratively to ensure your complete satisfaction."
    },
    {
      question: "Can you integrate with our existing development team?",
      answer: "Absolutely! We specialize in seamless dev handoffs with detailed specifications, assets, and documentation. We also provide training sessions for your development team."
    },
    {
      question: "Do you provide ongoing support after launch?",
      answer: "Yes, all Professional and Enterprise packages include post-launch support. We also offer retainer packages for ongoing design needs, optimization, and maintenance."
    }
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="faq" className="py-24 bg-aurora relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl lg:text-5xl font-poppins font-bold text-foreground">
            {t('faq.title')}
          </h2>
          <p className="text-xl font-lato text-foreground/80">
            {t('faq.subtitle')}
          </p>
        </motion.div>

        <motion.div 
          ref={ref}
          className="space-y-4"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="glass-3d glass-3d-hover overflow-hidden depth-shadow-hover"
              variants={itemVariants}
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-neon-sky/5 transition-colors duration-300"
              >
                <h3 className="font-poppins font-semibold text-lg text-foreground pr-4">
                  {faq.question}
                </h3>
                <motion.div
                  animate={{ rotate: openItems.includes(index) ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-neon-sky flex-shrink-0" />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openItems.includes(index) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6">
                      <p className="font-lato text-foreground/80 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;