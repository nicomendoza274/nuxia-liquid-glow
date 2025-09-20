import { Linkedin, Github, Dribbble } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '@/contexts/LanguageContext';

const TeamSection = () => {
  const { t } = useLanguage();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const team = [
    {
      name: 'Alex Rodriguez',
      role: 'Lead UX Designer',
      specialty: 'Design Systems & Research',
      image: '', // Placeholder for image
      social: {
        linkedin: '#',
        dribbble: '#',
        github: '#'
      }
    },
    {
      name: 'Sarah Chen',
      role: 'UI/UX Designer',
      specialty: 'Visual Design & Prototyping',
      image: '', // Placeholder for image
      social: {
        linkedin: '#',
        dribbble: '#'
      }
    },
    {
      name: 'Marcus Thompson',
      role: 'Frontend Developer',
      specialty: 'React & Design Systems',
      image: '', // Placeholder for image
      social: {
        linkedin: '#',
        github: '#'
      }
    },
    {
      name: 'Elena Vasquez',
      role: 'UX Researcher',
      specialty: 'User Research & Testing',
      image: '', // Placeholder for image
      social: {
        linkedin: '#',
        dribbble: '#'
      }
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section className="py-24 bg-aurora relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl lg:text-5xl font-poppins font-bold gradient-text">
            {t('team.title')}
          </h2>
          <p className="text-xl font-lato text-foreground/80 max-w-3xl mx-auto">
            {t('team.subtitle')}
          </p>
        </motion.div>

        <motion.div 
          ref={ref}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {team.map((member, index) => (
            <motion.div
              key={index}
              className="glass-3d glass-3d-hover text-center depth-shadow-hover tilt-hover"
              variants={itemVariants}
            >
              <div className="p-6 space-y-4">
                {/* Image Placeholder */}
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-neon-sky/20 to-aqua-pulse/20 glass flex items-center justify-center">
                  <span className="text-2xl font-poppins font-bold gradient-text">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-poppins font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-sm font-poppins font-medium text-aqua-pulse">
                    {member.role}
                  </p>
                  <p className="text-xs font-lato text-muted-foreground">
                    {member.specialty}
                  </p>
                </div>

                {/* Social Links */}
                <div className="flex justify-center space-x-3 pt-2">
                  {member.social.linkedin && (
                    <a 
                      href={member.social.linkedin}
                      className="p-2 glass rounded-lg hover:bg-neon-sky/10 transition-colors duration-300"
                    >
                      <Linkedin className="w-4 h-4 text-neon-sky" />
                    </a>
                  )}
                  {member.social.dribbble && (
                    <a 
                      href={member.social.dribbble}
                      className="p-2 glass rounded-lg hover:bg-neon-sky/10 transition-colors duration-300"
                    >
                      <Dribbble className="w-4 h-4 text-neon-sky" />
                    </a>
                  )}
                  {member.social.github && (
                    <a 
                      href={member.social.github}
                      className="p-2 glass rounded-lg hover:bg-neon-sky/10 transition-colors duration-300"
                    >
                      <Github className="w-4 h-4 text-neon-sky" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TeamSection;