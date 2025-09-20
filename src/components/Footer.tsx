const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-gradient-to-b from-abyss-blue to-deep-space border-t border-border/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-4">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-neon-sky/30 to-transparent"></div>
          
          <p className="text-sm font-lato text-muted-foreground">
            © {currentYear} NUXIA · Design, AI & Dev
          </p>
          
          {/* Subtle glow effect */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-24 
                         bg-gradient-to-t from-neon-sky/5 to-transparent blur-xl -z-10"></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;