import { Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button className="w-10 h-10 rounded-xl bg-card/50 border border-border/50 flex items-center justify-center">
        <div className="w-4 h-4 bg-muted-foreground/30 rounded-full animate-pulse" />
      </button>
    );
  }

  return (
    <button
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      className="w-10 h-10 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm 
                 hover:bg-card/80 hover:border-neon-sky/30 hover:scale-105
                 transition-all duration-300 flex items-center justify-center group"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <Moon className="w-4 h-4 text-foreground group-hover:text-neon-sky transition-colors duration-300" strokeWidth={1.5} />
      ) : (
        <Sun className="w-4 h-4 text-foreground group-hover:text-neon-sky transition-colors duration-300" strokeWidth={1.5} />
      )}
    </button>
  );
};

export default ThemeToggle;