import { useState } from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '@/contexts/LanguageContext';

const NewsletterSection = () => {
  const { t } = useLanguage();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  return (
    <section className="py-24 bg-aurora relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          ref={ref}
          className="glass-3d glass-3d-hover p-12 rounded-3xl text-center depth-shadow"
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="space-y-8">
            {/* Icon */}
            <div className="flex justify-center">
              <div className="glass-3d p-6 rounded-2xl depth-shadow">
                <Mail className="w-8 h-8 text-neon-sky" strokeWidth={1.5} />
              </div>
            </div>

            {/* Content */}
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-poppins font-bold gradient-text">
                {t('newsletter.title')}
              </h2>
              <p className="text-lg font-lato text-foreground/80 max-w-2xl mx-auto">
                {t('newsletter.subtitle')}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex space-x-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('newsletter.email')}
                  required
                  className="flex-1 px-6 py-4 bg-abyss-blue/20 border border-border rounded-2xl 
                           font-lato text-foreground placeholder-muted-foreground
                           focus:outline-none focus:ring-2 focus:ring-neon-sky focus:border-neon-sky
                           transition-all duration-300 glass"
                />
                <button
                  type="submit"
                  className="glass-3d-hover px-6 py-4 rounded-2xl bg-gradient-to-r from-neon-sky to-aqua-pulse 
                           text-deep-space font-poppins font-medium flex items-center space-x-2
                           transition-all duration-300 hover:scale-105"
                >
                  <span>{t('newsletter.cta')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>

            {/* Privacy Note */}
            <p className="text-xs font-lato text-muted-foreground">
              No spam, unsubscribe at any time. Privacy policy applies.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;