import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const ContactSection = () => {
  const { t } = useLanguage();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '',
    projectNeeds: '',
    nda: false,
  });

  const projectTypes = [
    'Design System',
    'MVP UX/UI',
    'UX Redesign',
    'Brand + Product',
    'Retainer Support',
    'AI Applied'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  return (
    <section id="contact" className="py-24 bg-aurora relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl lg:text-5xl font-poppins font-bold gradient-text">
            {t('contact.title')}
          </h2>
          <p className="text-xl font-lato text-foreground/80">
            {t('contact.subtitle')}
          </p>
        </motion.div>

        {/* Glass Form Panel */}
        <motion.div 
          ref={ref}
          className="glass-3d glass-3d-hover max-w-2xl mx-auto depth-shadow space-y-8"
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <form onSubmit={handleSubmit} className="space-y-6 p-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-poppins font-medium text-foreground">
                  {t('contact.name')}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-abyss-blue/20 border border-border rounded-xl 
                           font-lato text-foreground placeholder-muted-foreground
                           focus:outline-none focus:ring-2 focus:ring-neon-sky focus:border-neon-sky
                           transition-all duration-300 glass"
                  placeholder="Your full name"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-poppins font-medium text-foreground">
                  {t('contact.email')}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-abyss-blue/20 border border-border rounded-xl 
                           font-lato text-foreground placeholder-muted-foreground
                           focus:outline-none focus:ring-2 focus:ring-neon-sky focus:border-neon-sky
                           transition-all duration-300 glass"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="company" className="text-sm font-poppins font-medium text-foreground">
                {t('contact.company')}
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-abyss-blue/20 border border-border rounded-xl 
                         font-lato text-foreground placeholder-muted-foreground
                         focus:outline-none focus:ring-2 focus:ring-neon-sky focus:border-neon-sky
                         transition-all duration-300 glass"
                placeholder="Company name (optional)"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="projectType" className="text-sm font-poppins font-medium text-foreground">
                Project Type
              </label>
              <select
                id="projectType"
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-abyss-blue/20 border border-border rounded-xl 
                         font-lato text-foreground
                         focus:outline-none focus:ring-2 focus:ring-neon-sky focus:border-neon-sky
                         transition-all duration-300 glass"
              >
                <option value="">Select project type</option>
                {projectTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="projectNeeds" className="text-sm font-poppins font-medium text-foreground">
                {t('contact.project')}
              </label>
              <textarea
                id="projectNeeds"
                name="projectNeeds"
                required
                rows={5}
                value={formData.projectNeeds}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-abyss-blue/20 border border-border rounded-xl 
                         font-lato text-foreground placeholder-muted-foreground
                         focus:outline-none focus:ring-2 focus:ring-neon-sky focus:border-neon-sky
                         transition-all duration-300 resize-vertical glass"
                placeholder="Tell us about your project goals, timeline, and budget range..."
              />
            </div>

            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="nda"
                name="nda"
                checked={formData.nda}
                onChange={handleChange}
                className="w-4 h-4 text-neon-sky bg-abyss-blue/20 border-border rounded 
                         focus:ring-neon-sky focus:ring-2"
              />
              <label htmlFor="nda" className="text-sm font-lato text-muted-foreground">
                {t('contact.nda')}
              </label>
            </div>

            <button
              type="submit"
              className="w-full btn-hero group text-center glass-3d-hover"
            >
              <span>{t('contact.submit')}</span>
              <span className="ml-2 group-hover:wiggle">→</span>
            </button>
          </form>

          {/* Quick Contact Links */}
          <div className="p-8 pt-0">
            <div className="flex justify-center space-x-6 mb-6">
              <a 
                href={`mailto:${t('contact.email.direct')}`}
                className="glass-3d-hover px-4 py-2 rounded-xl font-lato text-sm text-neon-sky hover:text-aqua-pulse transition-colors duration-300"
              >
                {t('contact.email.direct')}
              </a>
              <a 
                href="#"
                className="glass-3d-hover px-4 py-2 rounded-xl font-lato text-sm text-neon-sky hover:text-aqua-pulse transition-colors duration-300"
              >
                {t('contact.linkedin')}
              </a>
              <a 
                href="#"
                className="glass-3d-hover px-4 py-2 rounded-xl font-lato text-sm text-neon-sky hover:text-aqua-pulse transition-colors duration-300"
              >
                {t('contact.whatsapp')}
              </a>
            </div>

            {/* Typography Note */}
            <div className="text-center border-t border-border/30 pt-6">
              <p className="text-sm font-lato text-muted-foreground">
                {t('contact.note')}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;