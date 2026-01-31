import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import NavigationButton from '@/components/NavigationButton';
import { Sparkles } from 'lucide-react';

const FutureVision = () => {
  const [showWords, setShowWords] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [showButton, setShowButton] = useState(false);

  const floatingWords = ['Heal', 'Serve', 'Lead', 'Save Lives'];

  useEffect(() => {
    const timer1 = setTimeout(() => setShowWords(true), 1000);
    const timer2 = setTimeout(() => setShowMessage(true), 3000);
    const timer3 = setTimeout(() => setShowButton(true), 5000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-b from-primary/10 via-cream to-blush/10 flex flex-col items-center justify-center relative px-6 py-12 overflow-hidden">
        {/* Abstract medical environment - soft glowing orbs */}
        <div className="absolute inset-0 pointer-events-none">
          {[
            { x: '20%', y: '30%', size: 150, color: 'primary' },
            { x: '75%', y: '25%', size: 100, color: 'blush' },
            { x: '60%', y: '70%', size: 120, color: 'primary' },
            { x: '15%', y: '65%', size: 80, color: 'blush' },
          ].map((orb, i) => (
            <motion.div
              key={i}
              className={`absolute rounded-full blur-3xl ${
                orb.color === 'primary' ? 'bg-primary/10' : 'bg-blush/20'
              }`}
              style={{
                left: orb.x,
                top: orb.y,
                width: orb.size,
                height: orb.size,
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        {/* White coat silhouette with glow */}
        <motion.div
          className="relative w-48 h-64 md:w-56 md:h-72 mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Glow behind silhouette */}
          <motion.div
            className="absolute inset-0 bg-gradient-radial from-white/60 via-primary/20 to-transparent blur-xl"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.6, 0.8, 0.6],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          />

          {/* Silhouette SVG */}
          <svg
            viewBox="0 0 100 140"
            className="w-full h-full relative z-10"
            fill="none"
          >
            {/* Head */}
            <circle cx={50} cy={20} r={15} fill="hsl(var(--foreground))" opacity={0.15} />
            {/* Body/coat */}
            <path
              d="M 30 35 L 25 130 L 40 130 L 42 60 L 50 55 L 58 60 L 60 130 L 75 130 L 70 35 Q 50 25 30 35"
              fill="white"
              stroke="hsl(var(--primary))"
              strokeWidth={0.5}
              opacity={0.9}
            />
            {/* Coat details */}
            <line x1={50} y1={55} x2={50} y2={100} stroke="hsl(var(--primary))" strokeWidth={0.5} opacity={0.3} />
            {/* Stethoscope hint */}
            <path
              d="M 42 40 Q 35 50 40 60"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth={1}
              opacity={0.4}
            />
          </svg>

          {/* Sparkle accents */}
          <Sparkles 
            className="absolute top-0 right-0 text-gold/60" 
            size={24} 
          />
          <Sparkles 
            className="absolute bottom-10 left-0 text-gold/40" 
            size={20} 
          />
        </motion.div>

        {/* Floating words */}
        <div className="relative h-20 w-full max-w-md mb-8">
          <AnimatePresence>
            {showWords && floatingWords.map((word, index) => (
              <motion.span
                key={word}
                className="absolute font-serif text-lg md:text-xl text-primary/70"
                style={{
                  left: `${15 + index * 20}%`,
                  top: `${Math.sin(index) * 20 + 30}%`,
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ 
                  opacity: [0.5, 0.8, 0.5],
                  y: [0, -10, 0],
                }}
                transition={{
                  delay: index * 0.3,
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 0.5,
                }}
              >
                {word}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        {/* Main message */}
        <AnimatePresence>
          {showMessage && (
            <motion.div
              className="text-center max-w-lg z-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="font-serif text-xl md:text-2xl text-foreground mb-4">
                The world will know you as{' '}
                <span className="font-script text-2xl md:text-3xl text-primary">Doctre</span>.
              </p>
              <p className="font-serif text-lg md:text-xl text-muted-foreground">
                I already know your strength.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: showButton ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        >
          <NavigationButton to="/memory-lock" label="Continue" />
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default FutureVision;
