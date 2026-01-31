import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import NavigationButton from '@/components/NavigationButton';
import { Heart } from 'lucide-react';

const LoveMeter = () => {
  const [taps, setTaps] = useState(0);
  const [isMaxed, setIsMaxed] = useState(false);
  const maxTaps = 10;

  const handleTap = () => {
    if (taps < maxTaps) {
      setTaps((prev) => prev + 1);
      if (taps + 1 >= maxTaps) {
        setIsMaxed(true);
      }
    }
  };

  const fillPercentage = (taps / maxTaps) * 100;

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-b from-blush/20 via-cream to-primary/5 flex flex-col items-center justify-center relative px-6 py-12 overflow-hidden">
        {/* Floating hearts when maxed */}
        <AnimatePresence>
          {isMaxed && (
            <>
              {Array.from({ length: 15 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-blush-deep"
                  style={{
                    left: `${Math.random() * 100}%`,
                    bottom: '-20px',
                  }}
                  initial={{ y: 0, opacity: 0, scale: 0.5 }}
                  animate={{
                    y: -window.innerHeight - 100,
                    opacity: [0, 1, 1, 0],
                    scale: [0.5, 1, 0.8],
                    rotate: Math.random() * 360,
                  }}
                  transition={{
                    duration: 4 + Math.random() * 2,
                    delay: Math.random() * 2,
                    repeat: Infinity,
                    repeatDelay: Math.random() * 3,
                  }}
                >
                  <Heart size={20 + Math.random() * 20} fill="currentColor" />
                </motion.div>
              ))}
            </>
          )}
        </AnimatePresence>

        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">Love Meter</h2>
          <p className="text-muted-foreground mt-2">Tap the heart to measure our bond!</p>
        </motion.div>

        {/* Love meter heart */}
        <motion.div
          className="relative cursor-pointer"
          onClick={handleTap}
          whileTap={!isMaxed ? { scale: 0.9 } : {}}
        >
          {/* Heart container */}
          <div className="relative w-48 h-48 md:w-64 md:h-64">
            {/* Background heart */}
            <Heart
              size="100%"
              className="text-muted-foreground/20"
              strokeWidth={1}
            />
            
            {/* Filled heart (clipped) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{
                clipPath: `inset(${100 - fillPercentage}% 0 0 0)`,
              }}
            >
              <motion.div
                animate={isMaxed ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 0.5, repeat: Infinity }}
              >
                <Heart
                  size="100%"
                  className="text-blush-deep"
                  fill="currentColor"
                  strokeWidth={1}
                />
              </motion.div>
            </div>

            {/* Pulse animation */}
            <motion.div
              className="absolute inset-0"
              animate={isMaxed ? {
                scale: [1, 1.1, 1],
                opacity: [0.5, 0, 0.5],
              } : {}}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Heart
                size="100%"
                className="text-blush-deep/50"
                strokeWidth={1}
              />
            </motion.div>
          </div>

          {/* Tap indicator */}
          {!isMaxed && (
            <motion.p
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-muted-foreground whitespace-nowrap"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              Tap to fill! ({taps}/{maxTaps})
            </motion.p>
          )}
        </motion.div>

        {/* Result message */}
        <AnimatePresence>
          {isMaxed && (
            <motion.div
              className="mt-12 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <motion.p
                className="font-serif text-2xl md:text-3xl text-foreground"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Brother–<span className="font-script text-3xl md:text-4xl text-primary">Doctre</span> Bond:
              </motion.p>
              <motion.p
                className="font-script text-4xl md:text-5xl text-blush-deep mt-2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
              >
                ∞ Infinite
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: isMaxed ? 1 : 0.3 }}
        >
          <NavigationButton to="/mood" label="Choose Your Mood" />
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default LoveMeter;
