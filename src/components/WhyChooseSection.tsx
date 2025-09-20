import heroBlob from '@/assets/hero-blob.jpg';

const WhyChooseSection = () => {
  const kpis = [
    {
      title: "Accessibility",
      value: "AA/AAA",
      description: "WCAG compliance built-in",
    },
    {
      title: "Speed",
      value: "2-4 weeks",
      description: "MVP delivery timeline",
    },
    {
      title: "Consistency",
      value: "Tokens + UI Kit",
      description: "Design system foundation",
    },
    {
      title: "Performance",
      value: ">90 Lighthouse",
      description: "SEO & speed optimized",
    },
  ];

  return (
    <section id="why-nuxia" className="py-24 bg-gradient-to-b from-abyss-blue to-deep-space">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="card-glass space-y-6">
              <h2 className="text-3xl lg:text-4xl font-poppins font-bold gradient-text">
                Clear, minimal, measurable.
              </h2>
              
              <p className="text-lg font-lato text-foreground/80 leading-relaxed">
                Proprietary Design System, WCAG accessibility, flawless dev handoff (.NET, Angular, React), 
                and impact metrics (HEART, NPS, funnels). AI accelerates research, QA, and content.
              </p>
            </div>

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-2 gap-4">
              {kpis.map((kpi, index) => (
                <div
                  key={index}
                  className="card-glass text-center space-y-2"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-xl font-poppins font-bold gradient-text">
                    {kpi.value}
                  </div>
                  <div className="text-sm font-poppins font-medium text-foreground">
                    {kpi.title}
                  </div>
                  <div className="text-xs font-lato text-muted-foreground">
                    {kpi.description}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Morphing Blob */}
          <div className="relative flex items-center justify-center">
            <div className="card-glass p-12 rounded-3xl neon-glow relative overflow-hidden">
              {/* Morphing Blob */}
              <div 
                className="w-80 h-80 morph relative z-10"
                style={{
                  background: `linear-gradient(135deg, hsl(var(--neon-sky) / 0.8), hsl(var(--magenta-spark) / 0.8))`,
                  backgroundImage: `url(${heroBlob})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundBlendMode: 'overlay',
                }}
              />
              
              {/* Glass Frame Overlay */}
              <div className="absolute inset-4 border-2 border-aqua-pulse/30 rounded-3xl" />
            </div>
            
            {/* Caption */}
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center">
              <p className="text-sm font-lato text-muted-foreground">
                Liquid glass · Subtle motion · Organic–tech shapes
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;