import { useLanguage } from '@/contexts/LanguageContext';

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <button
      onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
      className="h-10 px-4 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm 
                 hover:bg-card/80 hover:border-neon-sky/30 hover:scale-105
                 transition-all duration-300 flex items-center justify-center group"
      aria-label="Toggle language"
    >
      <span className="text-sm font-poppins font-medium text-foreground group-hover:text-neon-sky transition-colors duration-300 uppercase">
        {language}
      </span>
      <span className="text-xs text-muted-foreground ml-1 group-hover:text-neon-sky/70 transition-colors duration-300">
        /
      </span>
      <span className="text-xs text-muted-foreground ml-1 group-hover:text-neon-sky/70 transition-colors duration-300 uppercase">
        {language === 'en' ? 'es' : 'en'}
      </span>
    </button>
  );
};

export default LanguageToggle;