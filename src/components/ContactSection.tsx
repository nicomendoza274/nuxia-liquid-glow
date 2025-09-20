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

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const projectTypes = [
    'Design System',
    'MVP UX/UI',
    'UX Redesign',
    'Brand + Product',
    'Retainer Support',
    'AI Applied'
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.projectType) {
      newErrors.projectType = 'Please select a project type';
    }

    if (!formData.projectNeeds.trim()) {
      newErrors.projectNeeds = 'Please describe your project needs';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        company: '',
        projectType: '',
        projectNeeds: '',
        nda: false,
      });
      setErrors({});
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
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
          <h2 className="text-4xl lg:text-5xl font-poppins font-bold text-foreground">
            {t('contact.title')}
          </h2>
          <p className="text-xl font-lato text-foreground/80">
            {t('contact.subtitle')}
          </p>
        </motion.div>

        {/* Success Message */}
        {isSubmitted && (
          <motion.div 
            className="glass-3d max-w-2xl mx-auto p-8 text-center mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-16 h-16 bg-gradient-to-r from-neon-sky to-aqua-pulse rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-poppins font-bold text-foreground mb-2">Thank you!</h3>
            <p className="font-lato text-foreground/80">We'll be in touch within 48h.</p>
          </motion.div>
        )}

        {/* Glass Form Panel */}
        {!isSubmitted && (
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
                    className={`w-full px-4 py-3 bg-abyss-blue/20 border rounded-xl 
                             font-lato text-foreground placeholder-muted-foreground
                             focus:outline-none focus:ring-2 focus:ring-neon-sky focus:border-neon-sky
                             transition-all duration-300 glass ${
                               errors.name ? 'border-red-500 ring-2 ring-red-500/20' : 'border-border'
                             }`}
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p className="text-sm text-red-400 mt-1">{errors.name}</p>
                  )}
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
                    className={`w-full px-4 py-3 bg-abyss-blue/20 border rounded-xl 
                             font-lato text-foreground placeholder-muted-foreground
                             focus:outline-none focus:ring-2 focus:ring-neon-sky focus:border-neon-sky
                             transition-all duration-300 glass ${
                               errors.email ? 'border-red-500 ring-2 ring-red-500/20' : 'border-border'
                             }`}
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="text-sm text-red-400 mt-1">{errors.email}</p>
                  )}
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
                           transition-all duration-300 glass hover:border-neon-sky/50"
                  placeholder="Company name (optional)"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="projectType" className="text-sm font-poppins font-medium text-foreground">
                  Project Type *
                </label>
                <div className="relative">
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    value={formData.projectType}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-abyss-blue/20 border rounded-xl 
                             font-lato text-foreground appearance-none cursor-pointer
                             focus:outline-none focus:ring-2 focus:ring-neon-sky focus:border-neon-sky
                             transition-all duration-300 glass hover:border-neon-sky/50 ${
                               errors.projectType ? 'border-red-500 ring-2 ring-red-500/20' : 'border-border'
                             }`}
                  >
                    <option value="">Select project type</option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type} className="bg-abyss-blue text-foreground">{type}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-foreground/60 pointer-events-none" />
                </div>
                {errors.projectType && (
                  <p className="text-sm text-red-400 mt-1">{errors.projectType}</p>
                )}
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
                  className={`w-full px-4 py-3 bg-abyss-blue/20 border rounded-xl 
                           font-lato text-foreground placeholder-muted-foreground
                           focus:outline-none focus:ring-2 focus:ring-neon-sky focus:border-neon-sky
                           transition-all duration-300 resize-vertical glass hover:border-neon-sky/50 ${
                             errors.projectNeeds ? 'border-red-500 ring-2 ring-red-500/20' : 'border-border'
                           }`}
                  placeholder="Tell us about your project goals, timeline, and budget range..."
                />
                {errors.projectNeeds && (
                  <p className="text-sm text-red-400 mt-1">{errors.projectNeeds}</p>
                )}
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="nda"
                  name="nda"
                  checked={formData.nda}
                  onChange={handleChange}
                  className="w-4 h-4 text-neon-sky bg-abyss-blue/20 border-border rounded 
                           focus:ring-neon-sky focus:ring-2 transition-all duration-300"
                />
                <label htmlFor="nda" className="text-sm font-lato text-muted-foreground cursor-pointer">
                  {t('contact.nda')}
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 px-6 rounded-2xl font-poppins font-semibold 
                           transition-all duration-300 transform relative overflow-hidden
                           ${isSubmitting 
                             ? 'bg-abyss-blue/50 text-foreground/50 cursor-not-allowed' 
                             : 'bg-gradient-to-r from-neon-sky to-aqua-pulse text-white hover:scale-105 hover:shadow-xl hover:shadow-neon-sky/30 active:scale-95'
                           }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                    Sending...
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <span>{t('contact.submit')}</span>
                    <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                )}
              </button>
            </form>

            {/* Quick Contact Links */}
            <div className="p-8 pt-0">
              <div className="flex justify-center space-x-6 mb-6">
                <a 
                  href={`mailto:${t('contact.email.direct')}`}
                  className="glass-3d-hover px-4 py-2 rounded-xl font-lato text-sm text-neon-sky hover:text-aqua-pulse transition-all duration-300 hover:scale-105"
                >
                  {t('contact.email.direct')}
                </a>
                <a 
                  href="#"
                  className="glass-3d-hover px-4 py-2 rounded-xl font-lato text-sm text-neon-sky hover:text-aqua-pulse transition-all duration-300 hover:scale-105"
                >
                  {t('contact.linkedin')}
                </a>
                <a 
                  href="#"
                  className="glass-3d-hover px-4 py-2 rounded-xl font-lato text-sm text-neon-sky hover:text-aqua-pulse transition-all duration-300 hover:scale-105"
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
        )}
      </div>
    </section>
  );
};

export default ContactSection;