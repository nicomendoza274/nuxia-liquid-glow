import { useState, useEffect } from 'react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`nav-glass ${isScrolled ? 'py-2 backdrop-blur-md bg-abyss-blue/20' : 'py-4 bg-abyss-blue/10'}`}>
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
            Work
          </a>
          <a href="#services" className="font-lato hover:text-neon-sky transition-colors duration-300">
            Services
          </a>
          <a href="#why-nuxia" className="font-lato hover:text-neon-sky transition-colors duration-300">
            Why NUXIA
          </a>
          <a href="#contact" className="font-lato hover:text-neon-sky transition-colors duration-300">
            Contact
          </a>
        </div>

        {/* CTA Button */}
        <button className="btn-hero">
          <span>Let's Talk</span>
          <span className="ml-2 wiggle">→</span>
        </button>
      </div>
    </nav>
  );
};

export default Navigation;