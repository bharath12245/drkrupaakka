import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import NavigationButton from '@/components/NavigationButton';
import { Lock, Unlock, Heart, Sparkles } from 'lucide-react';

const SecretMessage = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleUnlock = () => {
    if (isUnlocked || isAnimating) return;
    setIsAnimating(true);
    
    setTimeout(() => {
      setIsUnlocked(true);
      setIsAnimating(false);
    }, 1500);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-b from-primary/5 via-cream to-blush/10 flex flex-col items-center justify-center relative px-6 py-12 overflow-hidden">
        {/* Sparkle effects when unlocked */}
        <AnimatePresence>
          {isUnlocked && (
            <>
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-gold"
                  style={{
                    left: `${30 + Math.random() * 40}%`,
                    top: `${30 + Math.random() * 40}%`,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    rotate: Math.random() * 360,
                  }}
                  transition={{
                    duration: 2,
                    delay: Math.random() * 1,
                    repeat: Infinity,
                    repeatDelay: 2 + Math.random() * 2,
                  }}
                >
                  <Sparkles size={12 + Math.random() * 12} />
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
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">Secret Vault</h2>
          <p className="text-muted-foreground mt-2">A special message awaits...</p>
        </motion.div>

        {/* Lock/Message container */}
        <motion.div
          className="relative w-full max-w-md"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          {/* Lock button */}
          {!isUnlocked && (
            <motion.button
              onClick={handleUnlock}
              className="w-full bg-card rounded-3xl p-12 shadow-card border border-border/50 flex flex-col items-center gap-6 hover:shadow-glow transition-shadow"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                className="relative"
                animate={isAnimating ? { rotate: [0, -10, 10, -10, 0] } : {}}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  animate={isAnimating ? { 
                    scale: [1, 1.2, 1],
                    opacity: [1, 0.5, 0],
                  } : {}}
                  transition={{ duration: 1.5 }}
                >
                  <Lock size={64} className="text-primary" />
                </motion.div>
                
                {/* Glow effect */}
                {isAnimating && (
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 2 }}
                    transition={{ duration: 1 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-gold/30 blur-xl" />
                  </motion.div>
                )}
              </motion.div>
              
              <motion.p
                className="font-serif text-lg text-muted-foreground"
                animate={isAnimating ? { opacity: 0 } : { opacity: [0.5, 1, 0.5] }}
                transition={isAnimating ? { duration: 0.5 } : { duration: 2, repeat: Infinity }}
              >
                {isAnimating ? 'Unlocking...' : 'Tap to unlock'}
              </motion.p>
            </motion.button>
          )}

          {/* Revealed message */}
          <AnimatePresence>
            {isUnlocked && (
              <motion.div
                className="bg-card rounded-3xl p-8 md:p-12 shadow-card border border-primary/30"
                initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.6, type: 'spring' }}
              >
                {/* Unlock icon */}
                <motion.div
                  className="flex justify-center mb-6"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: 'spring' }}
                >
                  <div className="p-4 rounded-full bg-primary/10">
                    <Unlock size={32} className="text-primary" />
                  </div>
                </motion.div>

                {/* Secret message */}
                <motion.div
                  className="text-center space-y-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <p className="font-serif text-xl md:text-2xl text-foreground leading-relaxed">
                    "No matter where life takes us,
                  </p>
                  <p className="font-serif text-xl md:text-2xl text-foreground leading-relaxed">
                    I'll always stand beside you,
                  </p>
                  <p className="font-script text-3xl md:text-4xl text-primary">
                    Doctre.
                  </p>
                </motion.div>

                {/* Heart decoration */}
                <motion.div
                  className="flex justify-center mt-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Heart size={24} className="text-blush-deep" fill="currentColor" />
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Navigation */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: isUnlocked ? 1 : 0.3 }}
        >
          <NavigationButton to="/heartbeat" label="Surprise Me Again" />
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default SecretMessage;
