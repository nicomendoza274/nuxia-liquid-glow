const PortfolioSection = () => {
  const projects = [
    {
      category: "Fintech",
      name: "Digital Banking Platform",
      description: "Complete UX redesign with 40% conversion lift",
    },
    {
      category: "E-commerce",
      name: "AI Shopping Assistant",
      description: "Voice-powered interface with liquid glass UI",
    },
    {
      category: "Analytics",
      name: "Real-time Dashboard",
      description: "Data visualization with organic motion design",
    },
    {
      category: "Mobile",
      name: "Wellness App",
      description: "Accessible design system + React Native",
    },
    {
      category: "SaaS",
      name: "Project Management",
      description: "Modular components with design tokens",
    },
    {
      category: "Branding",
      name: "Tech Startup Identity",
      description: "Logo system with adaptive motion guidelines",
    },
  ];

  return (
    <section id="work" className="py-24 bg-gradient-to-b from-deep-space to-abyss-blue">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-4xl lg:text-5xl font-poppins font-bold gradient-text">
            Recent Work
          </h2>
          <p className="text-xl font-lato text-foreground/80 max-w-3xl mx-auto">
            Design systems, dashboards, fintech, and e-commerce. Each card reacts dynamically on hover.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="card-glass group cursor-pointer relative overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient Background that shifts on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-sky/10 to-magenta-spark/10 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-poppins font-medium text-aqua-pulse bg-aqua-pulse/10 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                  <span className="text-aqua-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300 wiggle">
                    →
                  </span>
                </div>
                
                <h3 className="text-xl font-poppins font-semibold text-foreground">
                  {project.name}
                </h3>
                
                <p className="font-lato text-muted-foreground">
                  {project.description}
                </p>
                
                <div className="pt-4">
                  <span className="text-sm font-lato text-neon-sky group-hover:gradient-text transition-all duration-300">
                    View Case Study →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;