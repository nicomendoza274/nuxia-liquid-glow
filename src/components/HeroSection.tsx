import heroPhone from '@/assets/hero-phone.jpg';
import heroBlob from '@/assets/hero-blob.jpg';

const HeroSection = () => {
  return (
    <section className="min-h-screen bg-nodes relative overflow-hidden pt-24">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-deep-space via-abyss-blue/50 to-deep-space"></div>
      
      {/* Floating Nodes Animation */}
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 rounded-full bg-neon-sky/30 pulse-slow`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-6xl lg:text-8xl font-poppins font-bold gradient-text">
                NUXIA
              </h1>
              <div className="space-y-4">
                <p className="text-2xl lg:text-3xl font-poppins font-medium gradient-text">
                  Digital experiences that convert.
                </p>
                <p className="text-lg font-lato text-foreground/80 max-w-lg">
                  We design scalable, accessible, and ready-for-dev products. Data-driven UX, 
                  subtle motion, and functional prototypes that flow seamlessly from idea to production.
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-hero group">
                <span>Start a Project</span>
                <span className="ml-2 group-hover:wiggle">→</span>
              </button>
              <button className="btn-ghost group">
                <span>See Our Work</span>
                <span className="ml-2 group-hover:wiggle">→</span>
              </button>
            </div>

            {/* Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">
              <div className="card-glass text-center">
                <div className="text-2xl font-poppins font-bold gradient-text">+120%</div>
                <div className="text-sm font-lato text-muted-foreground">Conversion Improvement</div>
              </div>
              <div className="card-glass text-center">
                <div className="text-2xl font-poppins font-bold gradient-text">−35%</div>
                <div className="text-sm font-lato text-muted-foreground">Time to Production</div>
              </div>
              <div className="card-glass text-center">
                <div className="text-2xl font-poppins font-bold gradient-text">WCAG AA</div>
                <div className="text-sm font-lato text-muted-foreground">Accessibility</div>
              </div>
            </div>
          </div>

          {/* Right Content - Phone Mockup */}
          <div className="relative">
            <div className="relative z-20">
              <div className="card-glass p-8 rounded-3xl neon-glow">
                <img
                  src={heroPhone}
                  alt="Futuristic phone interface with glowing UI"
                  className="w-full h-auto rounded-2xl"
                />
              </div>
            </div>
            
            {/* Morphing Blob Background */}
            <div 
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 opacity-30 morph z-10"
              style={{
                background: `url(${heroBlob})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'blur(2px)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;