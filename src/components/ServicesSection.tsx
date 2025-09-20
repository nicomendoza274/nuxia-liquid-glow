const ServicesSection = () => {
  const services = [
    {
      emoji: "🧩",
      title: "Design System + UI Kit",
      description: "Tokens, components, responsive library.",
      deliverables: ["Design tokens", "Component library", "Responsive guidelines", "Documentation"],
    },
    {
      emoji: "⚡",
      title: "MVP UX/UI + Dev",
      description: "Functional prototypes ready for validation.",
      deliverables: ["User research", "Wireframes", "Interactive prototypes", "Dev handoff"],
    },
    {
      emoji: "🔎",
      title: "UX Redesign",
      description: "Research, heuristics, usability improvements.",
      deliverables: ["Usability audit", "User testing", "Information architecture", "New designs"],
    },
    {
      emoji: "🎛️",
      title: "Brand + Product",
      description: "Visual identity, adaptive icons, motion guidelines.",
      deliverables: ["Logo design", "Brand guidelines", "Icon system", "Motion design"],
    },
    {
      emoji: "🤝",
      title: "Retainer Support",
      description: "Continuous UX, SEO, A/B testing, design ops.",
      deliverables: ["Monthly design sprints", "A/B testing", "Performance optimization", "Design ops"],
    },
    {
      emoji: "🧠",
      title: "AI Applied",
      description: "Automation, asset generation, accessibility audits.",
      deliverables: ["AI automation", "Content generation", "Accessibility testing", "Smart workflows"],
    },
  ];

  return (
    <section id="services" className="py-24 bg-nodes">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-4xl lg:text-5xl font-poppins font-bold gradient-text">
            Our Services
          </h2>
          <p className="text-xl font-lato text-foreground/80 max-w-3xl mx-auto">
            Clear packages, ready for budgets and immediate kick-off.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="card-glass group cursor-pointer relative overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient border that glows on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-sky/20 to-magenta-spark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
              
              <div className="relative z-10 space-y-6">
                <div className="flex items-center space-x-4">
                  <span className="text-3xl">{service.emoji}</span>
                  <h3 className="text-lg font-poppins font-semibold text-foreground">
                    {service.title}
                  </h3>
                </div>
                
                <p className="font-lato text-muted-foreground">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.deliverables.map((item, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-aqua-pulse pulse-slow" />
                      <span className="text-sm font-lato text-foreground/70">{item}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-sm font-lato gradient-text font-medium">
                    Learn more →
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

export default ServicesSection;