import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import NavigationButton from '@/components/NavigationButton';
import FloatingElements from '@/components/FloatingElements';
import { Lock, Unlock, Heart, Sparkles } from 'lucide-react';

const MemoryLock = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const [showMessage, setShowMessage] = useState(false);

  const handleTap = () => {
    if (isUnlocked) return;
    
    const newCount = tapCount + 1;
    setTapCount(newCount);
    
    if (newCount >= 3) {
      setIsUnlocked(true);
      setTimeout(() => setShowMessage(true), 800);
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-b from-blush/20 via-cream to-primary/10 flex flex-col items-center justify-center relative px-6 py-12 overflow-hidden">
        <FloatingElements />

        {/* Header */}
        <motion.div
          className="text-center mb-10 z-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">Memory Lock</h2>
          <p className="text-muted-foreground mt-2">
            {isUnlocked ? 'Unlocked' : 'Tap to unlock this memory'}
          </p>
        </motion.div>

        {/* Lock Card */}
        <motion.div
          className="relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 md:p-12 max-w-md w-full cursor-pointer"
          onClick={handleTap}
          whileHover={!isUnlocked ? { scale: 1.02 } : {}}
          whileTap={!isUnlocked ? { scale: 0.98 } : {}}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Sparkle effects on unlock */}
          <AnimatePresence>
            {isUnlocked && (
              <>
                {Array.from({ length: 8 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute text-gold"
                    style={{
                      left: '50%',
                      top: '30%',
                    }}
                    initial={{ opacity: 1, scale: 0 }}
                    animate={{
                      opacity: [1, 0],
                      scale: [0, 1.5],
                      x: Math.cos((i * 45 * Math.PI) / 180) * 80,
                      y: Math.sin((i * 45 * Math.PI) / 180) * 80,
                    }}
                    transition={{ duration: 0.8, delay: i * 0.05 }}
                  >
                    <Sparkles size={16} />
                  </motion.div>
                ))}
              </>
            )}
          </AnimatePresence>

          {/* Lock icon */}
          <motion.div
            className="flex justify-center mb-6"
            animate={isUnlocked ? { y: -10 } : { y: [0, -5, 0] }}
            transition={isUnlocked ? {} : { duration: 1.5, repeat: Infinity }}
          >
            <motion.div
              className={`p-4 rounded-full ${
                isUnlocked 
                  ? 'bg-primary/20 text-primary' 
                  : 'bg-muted text-muted-foreground'
              }`}
              animate={isUnlocked ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.5 }}
            >
              {isUnlocked ? (
                <Unlock size={40} />
              ) : (
                <Lock size={40} />
              )}
            </motion.div>
          </motion.div>

          {/* Pre-unlock text */}
          {!isUnlocked && (
            <motion.p
              className="font-serif text-xl md:text-2xl text-center text-foreground"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              This moment was worth waiting for
            </motion.p>
          )}

          {/* Progress indicator */}
          {!isUnlocked && tapCount > 0 && (
            <motion.div 
              className="flex justify-center gap-2 mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className={`w-2 h-2 rounded-full ${
                    i < tapCount ? 'bg-primary' : 'bg-muted'
                  }`}
                  animate={i < tapCount ? { scale: [1, 1.3, 1] } : {}}
                />
              ))}
            </motion.div>
          )}

          {/* Revealed message */}
          <AnimatePresence>
            {showMessage && (
              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <motion.div
                  className="flex justify-center mb-4"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Heart size={32} className="text-blush-deep" fill="currentColor" />
                </motion.div>
                
                <p className="font-serif text-lg md:text-xl text-foreground mb-3">
                  May every blessing find its way to you,
                </p>
                <p className="font-serif text-lg md:text-xl text-foreground mb-3">
                  every dream you hold come true,
                </p>
                <p className="font-serif text-lg md:text-xl text-foreground">
                  and every step you take lead to happiness,{' '}
                  <span className="font-script text-2xl text-primary">Doctre</span>.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Navigation */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: showMessage ? 1 : 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <NavigationButton to="/gifts" label="Open My Heart" />
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default MemoryLock;
