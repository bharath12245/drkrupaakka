import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import NavigationButton from '@/components/NavigationButton';
import { Sparkles, PartyPopper } from 'lucide-react';

const CakeCutting = () => {
  const [isCut, setIsCut] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleCutCake = () => {
    if (!isCut) {
      setIsCut(true);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 4000);
    }
  };

  const confettiColors = ['#F9A8D4', '#0D9488', '#FBBF24', '#A78BFA', '#34D399'];

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-b from-blush/30 via-cream to-teal-soft/20 flex flex-col items-center justify-center relative px-6 py-12 overflow-hidden">
        {/* Confetti */}
        <AnimatePresence>
          {showConfetti && (
            <div className="fixed inset-0 pointer-events-none z-50">
              {Array.from({ length: 50 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-3 h-3 rounded-full"
                  style={{
                    backgroundColor: confettiColors[i % confettiColors.length],
                    left: `${Math.random() * 100}%`,
                  }}
                  initial={{ y: -20, opacity: 1, rotate: 0 }}
                  animate={{
                    y: window.innerHeight + 100,
                    opacity: [1, 1, 0],
                    rotate: Math.random() * 720,
                    x: Math.random() * 200 - 100,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    delay: Math.random() * 0.5,
                    ease: 'easeOut',
                  }}
                />
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Balloons */}
        <AnimatePresence>
          {isCut && (
            <>
              {[-100, -50, 50, 100].map((x, i) => (
                <motion.div
                  key={i}
                  className="absolute bottom-0"
                  style={{ left: `calc(50% + ${x}px)` }}
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: -500, opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 4, delay: i * 0.2 }}
                >
                  <div 
                    className="w-12 h-16 rounded-full shadow-lg"
                    style={{ backgroundColor: confettiColors[i] }}
                  />
                  <div className="w-px h-20 bg-muted-foreground/30 mx-auto" />
                </motion.div>
              ))}
            </>
          )}
        </AnimatePresence>

        {/* Content */}
        <motion.div
          className="text-center z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 mb-8 text-gold"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles size={24} />
            <span className="font-script text-2xl">Time to celebrate!</span>
            <Sparkles size={24} />
          </motion.div>

          {/* Cake */}
          <motion.div
            className="relative cursor-pointer mx-auto"
            onClick={handleCutCake}
            whileHover={!isCut ? { scale: 1.02 } : {}}
            whileTap={!isCut ? { scale: 0.98 } : {}}
          >
            <svg viewBox="0 0 200 220" className="w-64 h-72 md:w-80 md:h-96">
              {/* Plate */}
              <ellipse cx={100} cy={210} rx={90} ry={10} fill="hsl(var(--muted))" />
              
              {/* Cake layers */}
              <motion.g
                animate={isCut ? { x: [-2, 2, -2, 0], y: [0, -3, 0] } : {}}
                transition={{ duration: 0.5 }}
              >
                {/* Bottom layer */}
                <rect x={30} y={150} width={140} height={50} rx={8} fill="hsl(var(--blush))" />
                <rect x={30} y={150} width={140} height={10} rx={4} fill="hsl(var(--blush-deep))" opacity={0.5} />
                
                {/* Middle layer */}
                <rect x={45} y={105} width={110} height={45} rx={6} fill="hsl(var(--secondary))" />
                <rect x={45} y={105} width={110} height={8} rx={3} fill="hsl(var(--blush-deep))" opacity={0.4} />
                
                {/* Top layer */}
                <rect x={60} y={65} width={80} height={40} rx={5} fill="hsl(var(--teal-soft))" />
                <rect x={60} y={65} width={80} height={6} rx={3} fill="hsl(var(--primary))" opacity={0.3} />
                
                {/* Frosting drips */}
                {[75, 95, 115].map((x, i) => (
                  <ellipse key={i} cx={x} cy={148} rx={8} ry={12} fill="hsl(var(--card))" />
                ))}
              </motion.g>

              {/* Candles */}
              {[80, 100, 120].map((x, i) => (
                <g key={i}>
                  <rect x={x - 3} y={40} width={6} height={25} fill="hsl(var(--blush-deep))" rx={2} />
                  <motion.ellipse
                    cx={x}
                    cy={35}
                    rx={8}
                    ry={12}
                    fill="hsl(var(--gold))"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.8, 1, 0.8],
                    }}
                    transition={{ duration: 0.5 + i * 0.1, repeat: Infinity }}
                  />
                  <motion.ellipse
                    cx={x}
                    cy={32}
                    rx={4}
                    ry={6}
                    fill="hsl(var(--gold))"
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 0.3, repeat: Infinity }}
                  />
                </g>
              ))}
            </svg>

            {/* Tap instruction */}
            {!isCut && (
              <motion.p
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-sm text-muted-foreground"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                Tap to cut! 🎂
              </motion.p>
            )}
          </motion.div>

          {/* Message */}
          <AnimatePresence>
            {isCut && (
              <motion.div
                className="mt-8 space-y-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <motion.div
                  className="flex items-center justify-center gap-2"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <PartyPopper className="text-gold" />
                  <span className="font-serif text-xl text-foreground">Yay!</span>
                  <PartyPopper className="text-gold" />
                </motion.div>
                <p className="font-serif text-2xl md:text-3xl text-foreground">
                  Make a wish, <span className="font-script text-3xl md:text-4xl text-primary">Doctre</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Navigation */}
        <motion.div
          className="mt-12 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: isCut ? 1 : 0.3 }}
        >
          <NavigationButton to="/letter" label="Next Surprise" />
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default CakeCutting;
