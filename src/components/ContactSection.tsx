import { useState } from 'react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectNeeds: '',
    nda: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  return (
    <section id="contact" className="py-24 bg-nodes">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-4xl lg:text-5xl font-poppins font-bold gradient-text">
            Ready to design something that truly converts?
          </h2>
          <p className="text-xl font-lato text-foreground/80">
            Tell us about your project and receive a proposal in 48h.
          </p>
        </div>

        {/* Glass Form Panel */}
        <div className="card-glass max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-poppins font-medium text-foreground">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-abyss-blue/20 border border-border rounded-xl 
                           font-lato text-foreground placeholder-muted-foreground
                           focus:outline-none focus:ring-2 focus:ring-neon-sky focus:border-neon-sky
                           transition-all duration-300"
                  placeholder="Your full name"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-poppins font-medium text-foreground">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-abyss-blue/20 border border-border rounded-xl 
                           font-lato text-foreground placeholder-muted-foreground
                           focus:outline-none focus:ring-2 focus:ring-neon-sky focus:border-neon-sky
                           transition-all duration-300"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="company" className="text-sm font-poppins font-medium text-foreground">
                Company
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-abyss-blue/20 border border-border rounded-xl 
                         font-lato text-foreground placeholder-muted-foreground
                         focus:outline-none focus:ring-2 focus:ring-neon-sky focus:border-neon-sky
                         transition-all duration-300"
                placeholder="Company name (optional)"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="projectNeeds" className="text-sm font-poppins font-medium text-foreground">
                Project Needs *
              </label>
              <textarea
                id="projectNeeds"
                name="projectNeeds"
                required
                rows={5}
                value={formData.projectNeeds}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-abyss-blue/20 border border-border rounded-xl 
                         font-lato text-foreground placeholder-muted-foreground
                         focus:outline-none focus:ring-2 focus:ring-neon-sky focus:border-neon-sky
                         transition-all duration-300 resize-vertical"
                placeholder="Tell us about your project goals, timeline, and budget range..."
              />
            </div>

            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="nda"
                name="nda"
                checked={formData.nda}
                onChange={handleChange}
                className="w-4 h-4 text-neon-sky bg-abyss-blue/20 border-border rounded 
                         focus:ring-neon-sky focus:ring-2"
              />
              <label htmlFor="nda" className="text-sm font-lato text-muted-foreground">
                I would like to sign an NDA before discussing project details
              </label>
            </div>

            <button
              type="submit"
              className="w-full btn-hero group text-center"
            >
              <span>Send Brief</span>
              <span className="ml-2 group-hover:wiggle">→</span>
            </button>
          </form>

          {/* Typography Note */}
          <div className="mt-8 pt-6 border-t border-border/30 text-center">
            <p className="text-sm font-lato text-muted-foreground">
              Poppins for titles · Lato for text
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;