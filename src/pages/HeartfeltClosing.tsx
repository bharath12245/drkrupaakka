import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import PageTransition from '@/components/PageTransition';
import FloatingElements from '@/components/FloatingElements';
import { Heart, RotateCcw, BookHeart } from 'lucide-react';

const HeartfeltClosing = () => {
  const navigate = useNavigate();

  const handleRelive = () => {
    navigate('/');
  };

  const handleKeep = () => {
    // Could store in localStorage or just show a thank you
    navigate('/finale');
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-b from-cream via-blush/20 to-primary/10 flex flex-col items-center justify-center relative px-6 py-12 overflow-hidden">
        <FloatingElements />

        {/* Soft glow */}
        <motion.div
          className="absolute w-96 h-96 rounded-full bg-gradient-radial from-blush/30 to-transparent blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.7, 0.5],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        {/* Header */}
        <motion.div
          className="text-center mb-12 z-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="flex justify-center mb-4"
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Heart size={48} className="text-blush-deep" fill="currentColor" />
          </motion.div>
          
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-3">
            This Journey Was Made With Love
          </h2>
          <p className="font-script text-2xl md:text-3xl text-primary">
            For My Doctre
          </p>
        </motion.div>

        {/* Choice buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          {/* Relive button */}
          <motion.button
            onClick={handleRelive}
            className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 md:p-8 min-w-[200px] transition-all duration-300 hover:shadow-xl"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/10 to-blush/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            
            <div className="relative flex flex-col items-center gap-4">
              <motion.div
                className="p-3 rounded-full bg-primary/10 text-primary"
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <RotateCcw size={28} />
              </motion.div>
              <span className="font-serif text-lg text-foreground">
                Relive the Journey
              </span>
              <span className="text-sm text-muted-foreground">
                Start from the beginning
              </span>
            </div>
          </motion.button>

          {/* Keep memory button */}
          <motion.button
            onClick={handleKeep}
            className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 md:p-8 min-w-[200px] transition-all duration-300 hover:shadow-xl"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blush/10 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            
            <div className="relative flex flex-col items-center gap-4">
              <motion.div
                className="p-3 rounded-full bg-blush/20 text-blush-deep"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <BookHeart size={28} />
              </motion.div>
              <span className="font-serif text-lg text-foreground">
                Keep This Memory
              </span>
              <span className="text-sm text-muted-foreground">
                See the final message
              </span>
            </div>
          </motion.button>
        </motion.div>

        {/* Footer note */}
        <motion.p
          className="mt-12 text-sm text-muted-foreground text-center z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Made with love by your brother
        </motion.p>
      </div>
    </PageTransition>
  );
};

export default HeartfeltClosing;
