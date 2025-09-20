import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.work': 'Work',
    'nav.services': 'Services',
    'nav.why': 'Why NUXIA',
    'nav.pricing': 'Pricing',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.talk': "Let's Talk",
    
    // Hero
    'hero.title': 'NUXIA',
    'hero.subtitle': 'Digital experiences that convert.',
    'hero.description': 'We design scalable, accessible, and ready-for-dev products. Data-driven UX, subtle motion, and functional prototypes that move seamlessly from idea to production.',
    'hero.cta.primary': 'Start a Project',
    'hero.cta.secondary': 'See Our Work',
    'hero.metric.conversion': 'Conversion Improvement',
    'hero.metric.time': 'Time to Production',
    'hero.metric.accessibility': 'Accessibility',
    
    // Portfolio
    'portfolio.title': 'Recent Work',
    'portfolio.subtitle': 'Design systems, dashboards, fintech, and e-commerce. Each card reacts dynamically on hover.',
    'portfolio.view': 'View Case Study →',
    
    // Brands
    'brands.title': 'Trusted by leading brands',
    
    // Services
    'services.title': 'Our Services',
    'services.subtitle': 'Clear packages, ready for budgets and immediate kick-off.',
    'services.design.title': 'Design System + UI Kit',
    'services.design.desc': 'Tokens, components, responsive library.',
    'services.mvp.title': 'MVP UX/UI + Dev',
    'services.mvp.desc': 'Functional prototypes ready for validation.',
    'services.redesign.title': 'UX Redesign',
    'services.redesign.desc': 'Research, heuristics, usability improvements.',
    'services.brand.title': 'Brand + Product',
    'services.brand.desc': 'Visual identity, adaptive icons, motion guidelines.',
    'services.retainer.title': 'Retainer Support',
    'services.retainer.desc': 'Continuous UX, SEO, A/B testing, design ops.',
    'services.ai.title': 'AI Applied',
    'services.ai.desc': 'Automation, asset generation, accessibility audits.',
    'services.learn': 'Learn more →',
    
    // Why NUXIA
    'why.title': 'Clear, minimal, measurable.',
    'why.description': 'Proprietary Design System, WCAG accessibility, flawless dev handoff (.NET/Angular/React), and measurable impact metrics (HEART, NPS, funnels). AI accelerates research, QA, and content.',
    'why.accessibility': 'Accessibility',
    'why.speed': 'MVP in 2–4 weeks',
    'why.consistency': 'Tokens + UI Kit',
    'why.performance': '>90 Lighthouse',
    'why.caption': 'Liquid glass · Subtle motion · Organic–tech shapes',
    
    // Pricing
    'pricing.title': 'Transparent Pricing',
    'pricing.subtitle': 'Choose the package that fits your project needs.',
    'pricing.starter.title': 'Starter',
    'pricing.starter.price': '$2,500',
    'pricing.starter.desc': 'Perfect for small projects and MVP validation.',
    'pricing.professional.title': 'Professional',
    'pricing.professional.price': '$5,500',
    'pricing.professional.desc': 'Most popular package for growing companies.',
    'pricing.professional.badge': 'Most Popular',
    'pricing.enterprise.title': 'Enterprise',
    'pricing.enterprise.price': '$12,000',
    'pricing.enterprise.desc': 'Complete solution for large organizations.',
    'pricing.cta': 'Get Started',
    
    // FAQ
    'faq.title': 'Frequently Asked Questions',
    'faq.subtitle': 'Everything you need to know about working with NUXIA.',
    
    // Timeline
    'timeline.title': 'How We Work',
    'timeline.subtitle': 'Our proven process for delivering exceptional results.',
    'timeline.discovery': 'Discovery',
    'timeline.prototype': 'Prototype',
    'timeline.development': 'Development',
    'timeline.launch': 'Launch',
    'timeline.support': 'Support',
    
    // Testimonials
    'testimonials.title': 'What our clients say',
    'testimonials.subtitle': 'Real feedback from companies we\'ve helped grow.',
    
    // Team
    'team.title': 'Meet the Team',
    'team.subtitle': 'The experts behind your next digital success.',
    
    // Newsletter
    'newsletter.title': 'Stay Updated',
    'newsletter.subtitle': 'Get UX insights and case studies monthly.',
    'newsletter.email': 'Your email address',
    'newsletter.cta': 'Subscribe',
    
    // Case Studies
    'caseStudies.title': 'Case Studies',
    'caseStudies.subtitle': 'Proven results that drive business growth',
    
    // Certifications
    'certifications.title': 'Quality & Standards',
    'certifications.subtitle': 'Certified excellence in design and development',
    
    // How We Work
    'how.title': 'How We Work',
    'how.research': 'Research',
    'how.prototype': 'Prototype',
    'how.handoff': 'Dev Handoff',
    'how.optimization': 'Optimization',
    
    // Contact
    'contact.title': 'Ready to design something that truly converts?',
    'contact.subtitle': 'Tell us about your project and receive a proposal in 48h.',
    'contact.name': 'Name *',
    'contact.email': 'Email *',
    'contact.company': 'Company',
    'contact.project': 'Project Needs *',
    'contact.nda': 'I would like to sign an NDA before discussing project details',
    'contact.submit': 'Send Brief →',
    'contact.note': 'Poppins for titles · Lato for text',
    'contact.whatsapp': 'WhatsApp',
    'contact.linkedin': 'LinkedIn',
    'contact.email.direct': 'hello@nuxia.design',
    
    // Footer
    'footer.copyright': '© 2024 NUXIA · Design, AI & Dev',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
  },
  es: {
    // Navigation
    'nav.work': 'Trabajos',
    'nav.services': 'Servicios',
    'nav.why': 'Por qué NUXIA',
    'nav.pricing': 'Precios',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contacto',
    'nav.talk': 'Hablemos',
    
    // Hero
    'hero.title': 'NUXIA',
    'hero.subtitle': 'Experiencias digitales que convierten.',
    'hero.description': 'Diseñamos productos escalables, accesibles y listos para desarrollo. UX basado en datos, movimiento sutil y prototipos funcionales que fluyen perfectamente de la idea a la producción.',
    'hero.cta.primary': 'Iniciar Proyecto',
    'hero.cta.secondary': 'Ver Trabajos',
    'hero.metric.conversion': 'Mejora de Conversión',
    'hero.metric.time': 'Tiempo a Producción',
    'hero.metric.accessibility': 'Accesibilidad',
    
    // Portfolio
    'portfolio.title': 'Trabajos Recientes',
    'portfolio.subtitle': 'Sistemas de diseño, dashboards, fintech y e-commerce. Cada tarjeta reacciona dinámicamente al hover.',
    'portfolio.view': 'Ver Caso de Estudio →',
    
    // Brands
    'brands.title': 'Confianza de marcas líderes',
    
    // Services
    'services.title': 'Nuestros Servicios',
    'services.subtitle': 'Paquetes claros, listos para presupuestos y arranque inmediato.',
    'services.design.title': 'Sistema de Diseño + UI Kit',
    'services.design.desc': 'Tokens, componentes, librería responsive.',
    'services.mvp.title': 'MVP UX/UI + Dev',
    'services.mvp.desc': 'Prototipos funcionales listos para validación.',
    'services.redesign.title': 'Rediseño UX',
    'services.redesign.desc': 'Investigación, heurísticas, mejoras de usabilidad.',
    'services.brand.title': 'Marca + Producto',
    'services.brand.desc': 'Identidad visual, iconos adaptativos, guías de movimiento.',
    'services.retainer.title': 'Soporte Continuo',
    'services.retainer.desc': 'UX continuo, SEO, A/B testing, operaciones de diseño.',
    'services.ai.title': 'IA Aplicada',
    'services.ai.desc': 'Automatización, generación de assets, auditorías de accesibilidad.',
    'services.learn': 'Saber más →',
    
    // Why NUXIA
    'why.title': 'Claro, minimalista y medible.',
    'why.description': 'Sistema de Diseño propietario, accesibilidad WCAG, entrega perfecta a desarrollo (.NET/Angular/React), y métricas de impacto medibles (HEART, NPS, funnels). La IA acelera investigación, QA y contenido.',
    'why.accessibility': 'Accesibilidad',
    'why.speed': 'MVP en 2–4 semanas',
    'why.consistency': 'Tokens + UI Kit',
    'why.performance': '>90 Lighthouse',
    'why.caption': 'Cristal líquido · Movimiento sutil · Formas orgánico-tech',
    
    // Pricing
    'pricing.title': 'Precios Transparentes',
    'pricing.subtitle': 'Elige el paquete que mejor se adapte a las necesidades de tu proyecto.',
    'pricing.starter.title': 'Iniciador',
    'pricing.starter.price': '$2,500',
    'pricing.starter.desc': 'Perfecto para proyectos pequeños y validación de MVP.',
    'pricing.professional.title': 'Profesional',
    'pricing.professional.price': '$5,500',
    'pricing.professional.desc': 'Paquete más popular para empresas en crecimiento.',
    'pricing.professional.badge': 'Más Popular',
    'pricing.enterprise.title': 'Empresarial',
    'pricing.enterprise.price': '$12,000',
    'pricing.enterprise.desc': 'Solución completa para grandes organizaciones.',
    'pricing.cta': 'Comenzar',
    
    // FAQ
    'faq.title': 'Preguntas Frecuentes',
    'faq.subtitle': 'Todo lo que necesitas saber sobre trabajar con NUXIA.',
    
    // Timeline
    'timeline.title': 'Cómo Trabajamos',
    'timeline.subtitle': 'Nuestro proceso probado para entregar resultados excepcionales.',
    'timeline.discovery': 'Descubrimiento',
    'timeline.prototype': 'Prototipo',
    'timeline.development': 'Desarrollo',
    'timeline.launch': 'Lanzamiento',
    'timeline.support': 'Soporte',
    
    // Testimonials
    'testimonials.title': 'Lo que dicen nuestros clientes',
    'testimonials.subtitle': 'Comentarios reales de empresas a las que hemos ayudado a crecer.',
    
    // Team
    'team.title': 'Conoce al Equipo',
    'team.subtitle': 'Los expertos detrás de tu próximo éxito digital.',
    
    // Newsletter
    'newsletter.title': 'Mantente Actualizado',
    'newsletter.subtitle': 'Recibe insights de UX y casos de estudio mensualmente.',
    'newsletter.email': 'Tu dirección de email',
    'newsletter.cta': 'Suscribirse',
    
    // Case Studies
    'caseStudies.title': 'Estudios de Caso',
    'caseStudies.subtitle': 'Resultados probados que impulsan el crecimiento empresarial',
    
    // Certifications
    'certifications.title': 'Calidad y Estándares',
    'certifications.subtitle': 'Excelencia certificada en diseño y desarrollo',
    
    // How We Work
    'how.title': 'Cómo Trabajamos',
    'how.research': 'Investigación',
    'how.prototype': 'Prototipo',
    'how.handoff': 'Entrega a Dev',
    'how.optimization': 'Optimización',
    
    // Contact
    'contact.title': '¿Listo para diseñar algo que realmente convierta?',
    'contact.subtitle': 'Cuéntanos sobre tu proyecto y recibe una propuesta en 48h.',
    'contact.name': 'Nombre *',
    'contact.email': 'Email *',
    'contact.company': 'Empresa',
    'contact.project': 'Necesidades del Proyecto *',
    'contact.nda': 'Me gustaría firmar un NDA antes de discutir detalles del proyecto',
    'contact.submit': 'Enviar Brief →',
    'contact.note': 'Poppins para títulos · Lato para texto',
    'contact.whatsapp': 'WhatsApp',
    'contact.linkedin': 'LinkedIn',
    'contact.email.direct': 'hello@nuxia.design',
    
    // Footer
    'footer.copyright': '© 2024 NUXIA · Design, AI & Dev',
    'footer.privacy': 'Política de Privacidad',
    'footer.terms': 'Términos de Servicio',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('nuxia-language') as Language;
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'es')) {
      setLanguage(savedLanguage);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('nuxia-language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};