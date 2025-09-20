import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const WhatsAppButton = () => {
  const whatsappNumber = "+1234567890"; // Replace with actual WhatsApp number
  const message = "Hi NUXIA! I'm interested in discussing a project.";
  
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 glass-3d glass-3d-hover p-4 rounded-full depth-shadow-hover group"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ 
        delay: 1, 
        type: "spring", 
        stiffness: 200, 
        damping: 20 
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Pulse Animation */}
      <div className="absolute inset-0 rounded-full bg-green-500/20 animate-ping" />
      
      {/* Icon */}
      <MessageCircle className="w-6 h-6 text-green-500 relative z-10" strokeWidth={2} />
      
      {/* Tooltip */}
      <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="glass-3d px-3 py-2 rounded-lg whitespace-nowrap">
          <span className="text-sm font-lato text-foreground">Chat with us</span>
        </div>
      </div>
    </motion.a>
  );
};

export default WhatsAppButton;