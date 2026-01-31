import { motion } from 'framer-motion';
import { Heart, Sparkles, Star } from 'lucide-react';

const FloatingElements = () => {
  const elements = [
    { Icon: Heart, delay: 0, x: '10%', y: '20%' },
    { Icon: Sparkles, delay: 1, x: '85%', y: '15%' },
    { Icon: Star, delay: 2, x: '75%', y: '70%' },
    { Icon: Heart, delay: 0.5, x: '20%', y: '75%' },
    { Icon: Star, delay: 1.5, x: '90%', y: '45%' },
    { Icon: Sparkles, delay: 2.5, x: '5%', y: '50%' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((element, index) => (
        <motion.div
          key={index}
          className="absolute text-blush-deep/30"
          style={{ left: element.x, top: element.y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0.2, 0.5, 0.2],
            scale: [0.8, 1.2, 0.8],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 4,
            delay: element.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <element.Icon size={24} />
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingElements;
