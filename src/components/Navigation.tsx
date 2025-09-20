import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';

const Navigation = () => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`nav-glass ${isScrolled ? 'py-2 backdrop-blur-md bg-card/60' : 'py-4 bg-card/30'}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <h1 className="text-2xl font-poppins font-bold gradient-text">
            NUXIA
          </h1>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#work" className="font-lato hover:text-neon-sky transition-colors duration-300">
            {t('nav.work')}
          </a>
          <a href="#services" className="font-lato hover:text-neon-sky transition-colors duration-300">
            {t('nav.services')}
          </a>
          <a href="#why-nuxia" className="font-lato hover:text-neon-sky transition-colors duration-300">
            {t('nav.why')}
          </a>
          <a href="#contact" className="font-lato hover:text-neon-sky transition-colors duration-300">
            {t('nav.contact')}
          </a>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-3">
          <ThemeToggle />
          <LanguageToggle />
          <button className="btn-hero animated-gradient-border">
            <span>{t('nav.talk')}</span>
            <span className="ml-2 wiggle">→</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;