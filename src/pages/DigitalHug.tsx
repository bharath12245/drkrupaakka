import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import NavigationButton from '@/components/NavigationButton';
import { Heart } from 'lucide-react';

const DigitalHug = () => {
  const [isHugging, setIsHugging] = useState(false);
  const [hugComplete, setHugComplete] = useState(false);

  const startHug = () => {
    if (isHugging || hugComplete) return;
    setIsHugging(true);
    
    setTimeout(() => {
      setHugComplete(true);
    }, 3000);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-b from-blush/30 via-cream to-primary/5 flex flex-col items-center justify-center relative px-6 py-12 overflow-hidden">
        {/* Floating hearts during hug */}
        <AnimatePresence>
          {isHugging && (
            <>
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-blush-deep/60"
                  style={{
                    left: `${30 + Math.random() * 40}%`,
                    bottom: '40%',
                  }}
                  initial={{ opacity: 0, y: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    y: -200 - Math.random() * 200,
                    scale: [0, 1, 0.8, 0.5],
                    x: (Math.random() - 0.5) * 200,
                  }}
                  transition={{
                    duration: 3,
                    delay: Math.random() * 2,
                    repeat: Infinity,
                    repeatDelay: Math.random(),
                  }}
                >
                  <Heart size={16 + Math.random() * 16} fill="currentColor" />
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
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">Digital Hug</h2>
          <p className="text-muted-foreground mt-2">
            A hug from your brother, <span className="font-script text-primary">Doctre</span>
          </p>
        </motion.div>

        {/* Hug animation area */}
        <motion.div
          className="relative w-64 h-64 md:w-80 md:h-80 cursor-pointer"
          onClick={startHug}
          whileHover={!isHugging ? { scale: 1.05 } : {}}
        >
          {/* Two figures */}
          <svg viewBox="0 0 200 200" className="w-full h-full">
            {/* Background glow */}
            <motion.circle
              cx={100}
              cy={100}
              r={80}
              fill="hsl(var(--blush))"
              opacity={0.2}
              animate={isHugging ? { 
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.4, 0.2],
              } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            />

            {/* Left figure (Brother) */}
            <motion.g
              animate={isHugging ? { x: 20 } : { x: 0 }}
              transition={{ duration: 1, ease: 'easeInOut' }}
            >
              {/* Body */}
              <rect x={30} y={100} width={50} height={60} rx={25} fill="hsl(var(--primary))" opacity={0.8} />
              {/* Head */}
              <circle cx={55} cy={80} r={25} fill="hsl(var(--blush))" />
              {/* Arms */}
              <motion.path
                d="M 80 120 Q 100 100 110 130"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth={10}
                strokeLinecap="round"
                animate={isHugging ? { d: "M 80 115 Q 120 90 140 115" } : {}}
                transition={{ duration: 1 }}
              />
            </motion.g>

            {/* Right figure (Sister/Doctre) */}
            <motion.g
              animate={isHugging ? { x: -20 } : { x: 0 }}
              transition={{ duration: 1, ease: 'easeInOut' }}
            >
              {/* Body */}
              <rect x={120} y={100} width={50} height={65} rx={25} fill="hsl(var(--blush-deep))" opacity={0.8} />
              {/* Head */}
              <circle cx={145} cy={80} r={25} fill="hsl(var(--blush))" />
              {/* Hair accent */}
              <ellipse cx={145} cy={65} rx={20} ry={10} fill="hsl(var(--foreground))" opacity={0.3} />
              {/* Arms */}
              <motion.path
                d="M 120 120 Q 100 100 90 130"
                fill="none"
                stroke="hsl(var(--blush-deep))"
                strokeWidth={10}
                strokeLinecap="round"
                animate={isHugging ? { d: "M 120 115 Q 80 90 60 115" } : {}}
                transition={{ duration: 1 }}
              />
            </motion.g>

            {/* Heart above when hugging */}
            {isHugging && (
              <motion.g
                initial={{ opacity: 0, y: 20, scale: 0 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 1, duration: 0.5, type: 'spring' }}
              >
                <motion.path
                  d="M 100 30 L 92 40 Q 80 25 90 15 Q 100 5 100 18 Q 100 5 110 15 Q 120 25 108 40 Z"
                  fill="hsl(var(--blush-deep))"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              </motion.g>
            )}
          </svg>

          {/* Tap instruction */}
          {!isHugging && (
            <motion.p
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-muted-foreground"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              Tap for a hug!
            </motion.p>
          )}
        </motion.div>

        {/* Message after hug */}
        <AnimatePresence>
          {hugComplete && (
            <motion.div
              className="mt-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <motion.p
                className="font-serif text-2xl md:text-3xl text-foreground mb-2"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                This is your brother's hug,
              </motion.p>
              <p className="font-script text-3xl md:text-4xl text-primary">
                Doctre
              </p>
              <motion.div
                className="mt-4"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Heart size={32} className="text-blush-deep mx-auto" fill="currentColor" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: hugComplete ? 1 : 0.3 }}
        >
          <NavigationButton to="/closing" label="Final Wish" />
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default DigitalHug;
