import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import NavigationButton from '@/components/NavigationButton';
import FloatingElements from '@/components/FloatingElements';
import { Heart } from 'lucide-react';

const BrothersPromise = () => {
  const [visibleLines, setVisibleLines] = useState(0);
  const [showButton, setShowButton] = useState(false);

  const promises = [
    "I'll always support you.",
    "I'll always protect your peace.",
    "I'll always believe in you, Doctre."
  ];

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];
    
    promises.forEach((_, index) => {
      timers.push(setTimeout(() => {
        setVisibleLines(index + 1);
      }, 1500 * (index + 1)));
    });

    timers.push(setTimeout(() => {
      setShowButton(true);
    }, 1500 * (promises.length + 1)));

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-b from-cream via-blush/10 to-primary/5 flex flex-col items-center justify-center relative px-6 py-12 overflow-hidden">
        <FloatingElements />

        {/* Promise Card */}
        <motion.div
          className="relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 md:p-12 max-w-lg w-full"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Decorative corner hearts */}
          <Heart 
            size={20} 
            className="absolute top-4 left-4 text-blush-deep/30" 
            fill="currentColor" 
          />
          <Heart 
            size={20} 
            className="absolute top-4 right-4 text-blush-deep/30" 
            fill="currentColor" 
          />

          {/* Title */}
          <motion.h2
            className="font-serif text-3xl md:text-4xl text-center text-foreground mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            A Promise I Keep
          </motion.h2>

          {/* Promise lines */}
          <div className="space-y-6">
            <AnimatePresence>
              {promises.map((promise, index) => (
                visibleLines > index && (
                  <motion.div
                    key={index}
                    className="text-center"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <p className={`font-serif text-lg md:text-xl ${
                      index === 2 
                        ? 'text-foreground' 
                        : 'text-muted-foreground'
                    }`}>
                      {index === 2 ? (
                        <>
                          I'll always believe in you,{' '}
                          <span className="font-script text-2xl md:text-3xl text-primary">
                            Doctre
                          </span>
                          .
                        </>
                      ) : (
                        promise
                      )}
                    </p>
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </div>

          {/* Bottom decoration */}
          <motion.div
            className="flex justify-center mt-10 gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: visibleLines === 3 ? 1 : 0 }}
            transition={{ delay: 0.5 }}
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ 
                  y: [0, -5, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 1.5,
                  delay: i * 0.2,
                  repeat: Infinity
                }}
              >
                <Heart 
                  size={16 + i * 2} 
                  className="text-blush-deep" 
                  fill="currentColor" 
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Navigation */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: showButton ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        >
          <NavigationButton to="/vision" label="I Trust You" />
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default BrothersPromise;
