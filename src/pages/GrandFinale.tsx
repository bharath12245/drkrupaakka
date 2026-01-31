import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import { Heart, Star, Sparkles } from 'lucide-react';

const GrandFinale = () => {
  const [showFireworks, setShowFireworks] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    // Start fireworks after a short delay
    const fireworksTimer = setTimeout(() => {
      setShowFireworks(true);
    }, 500);

    // Show message after fireworks start
    const messageTimer = setTimeout(() => {
      setShowMessage(true);
    }, 1500);

    return () => {
      clearTimeout(fireworksTimer);
      clearTimeout(messageTimer);
    };
  }, []);

  const fireworkColors = ['#F9A8D4', '#0D9488', '#FBBF24', '#A78BFA', '#34D399', '#F472B6'];

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-b from-primary/10 via-cream to-blush/20 flex flex-col items-center justify-center relative px-6 py-12 overflow-hidden">
        {/* Fireworks */}
        <AnimatePresence>
          {showFireworks && (
            <>
              {/* Firework bursts */}
              {[
                { x: '20%', y: '20%', delay: 0 },
                { x: '80%', y: '15%', delay: 0.3 },
                { x: '50%', y: '10%', delay: 0.6 },
                { x: '30%', y: '30%', delay: 0.9 },
                { x: '70%', y: '25%', delay: 1.2 },
              ].map((pos, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{ left: pos.x, top: pos.y }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: pos.delay }}
                >
                  {/* Burst particles */}
                  {Array.from({ length: 12 }).map((_, j) => (
                    <motion.div
                      key={j}
                      className="absolute w-2 h-2 rounded-full"
                      style={{
                        backgroundColor: fireworkColors[j % fireworkColors.length],
                      }}
                      initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                      animate={{
                        x: Math.cos((j * 30 * Math.PI) / 180) * (60 + Math.random() * 40),
                        y: Math.sin((j * 30 * Math.PI) / 180) * (60 + Math.random() * 40),
                        opacity: [1, 1, 0],
                        scale: [1, 0.5, 0],
                      }}
                      transition={{
                        duration: 1.5,
                        delay: pos.delay,
                        repeat: Infinity,
                        repeatDelay: 2 + Math.random() * 2,
                      }}
                    />
                  ))}
                </motion.div>
              ))}

              {/* Shooting stars */}
              {Array.from({ length: 8 }).map((_, i) => (
                <motion.div
                  key={`star-${i}`}
                  className="absolute"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: '-10px',
                  }}
                  initial={{ x: 0, y: 0, opacity: 0 }}
                  animate={{
                    x: 200 + Math.random() * 100,
                    y: 300 + Math.random() * 200,
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 2,
                    delay: 1 + Math.random() * 3,
                    repeat: Infinity,
                    repeatDelay: 3 + Math.random() * 4,
                  }}
                >
                  <Star size={12} className="text-gold" fill="currentColor" />
                </motion.div>
              ))}

              {/* Sparkles throughout */}
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={`sparkle-${i}`}
                  className="absolute text-gold"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 60}%`,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    rotate: [0, 180],
                  }}
                  transition={{
                    duration: 2,
                    delay: Math.random() * 3,
                    repeat: Infinity,
                    repeatDelay: 1 + Math.random() * 2,
                  }}
                >
                  <Sparkles size={12 + Math.random() * 12} />
                </motion.div>
              ))}
            </>
          )}
        </AnimatePresence>

        {/* Main content */}
        <motion.div
          className="text-center z-10 max-w-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Birthday cake emoji with glow */}
          <motion.div
            className="text-7xl md:text-8xl mb-8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
          >
            <motion.span
              animate={{ 
                scale: [1, 1.1, 1],
                filter: ['drop-shadow(0 0 20px gold)', 'drop-shadow(0 0 40px gold)', 'drop-shadow(0 0 20px gold)'],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🎂
            </motion.span>
          </motion.div>

          {/* Main message */}
          <AnimatePresence>
            {showMessage && (
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <motion.h1
                  className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  Happy Birthday
                </motion.h1>
                
                <motion.p
                  className="font-script text-5xl md:text-6xl lg:text-7xl text-primary"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  Krupa Prakash
                </motion.p>

                <motion.div
                  className="pt-8 space-y-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <p className="font-serif text-xl md:text-2xl text-foreground">
                    Forever my <span className="font-script text-2xl md:text-3xl text-primary">Doctre</span>.
                  </p>
                  <p className="font-serif text-xl md:text-2xl text-foreground">
                    Forever my Sister.
                  </p>
                </motion.div>

                {/* Hearts */}
                <motion.div
                  className="flex justify-center gap-4 pt-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ 
                        y: [0, -10, 0],
                        scale: [1, 1.1, 1],
                      }}
                      transition={{ 
                        duration: 1.5, 
                        delay: i * 0.2,
                        repeat: Infinity,
                      }}
                    >
                      <Heart 
                        size={24 + i * 4} 
                        className="text-blush-deep" 
                        fill="currentColor" 
                      />
                    </motion.div>
                  ))}
                </motion.div>

                {/* Signature */}
                <motion.p
                  className="font-script text-lg text-muted-foreground pt-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                >
                  With all my love, your brother ❤️
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      </div>
    </PageTransition>
  );
};

export default GrandFinale;
