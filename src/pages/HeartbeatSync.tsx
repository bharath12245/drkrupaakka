import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import NavigationButton from '@/components/NavigationButton';

const HeartbeatSync = () => {
  const [currentLine, setCurrentLine] = useState(0);
  const [showButton, setShowButton] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const lines = [
    "A Doctre heals many hearts…",
    "but one heart beats just for you."
  ];

  useEffect(() => {
    // Play heartbeat sound once
    audioRef.current = new Audio('https://cdn.freesound.org/previews/316/316847_5385616-lq.mp3');
    audioRef.current.volume = 0.3;
    audioRef.current.play().catch(() => {});

    // Reveal lines sequentially
    const timer1 = setTimeout(() => setCurrentLine(1), 2000);
    const timer2 = setTimeout(() => setCurrentLine(2), 4500);
    const timer3 = setTimeout(() => setShowButton(true), 6000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-b from-background via-blush/10 to-primary/5 flex flex-col items-center justify-center relative px-6 py-12 overflow-hidden">
        {/* ECG Line Animation */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <svg 
            viewBox="0 0 800 200" 
            className="w-full max-w-4xl opacity-20"
            preserveAspectRatio="xMidYMid meet"
          >
            <motion.path
              d="M 0 100 L 100 100 L 120 100 L 140 60 L 160 140 L 180 20 L 200 180 L 220 100 L 240 100 L 340 100 L 360 100 L 380 60 L 400 140 L 420 20 L 440 180 L 460 100 L 480 100 L 580 100 L 600 100 L 620 60 L 640 140 L 660 20 L 680 180 L 700 100 L 800 100"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </svg>
        </div>

        {/* Pulsing center glow */}
        <motion.div
          className="absolute w-64 h-64 rounded-full bg-blush/20 blur-3xl"
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Text content */}
        <div className="relative z-10 text-center max-w-lg">
          <AnimatePresence mode="wait">
            {currentLine >= 1 && (
              <motion.p
                key="line1"
                className="font-serif text-2xl md:text-3xl lg:text-4xl text-foreground mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
              >
                {lines[0]}
              </motion.p>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {currentLine >= 2 && (
              <motion.p
                key="line2"
                className="font-serif text-2xl md:text-3xl lg:text-4xl text-foreground"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
              >
                but one heart beats just for{' '}
                <span className="font-script text-3xl md:text-4xl lg:text-5xl text-primary">you</span>.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Heartbeat pulse indicator */}
        <motion.div
          className="absolute bottom-32 w-4 h-4 rounded-full bg-blush-deep"
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [1, 0.5, 1]
          }}
          transition={{ duration: 1, repeat: Infinity }}
        />

        {/* Navigation */}
        <motion.div
          className="absolute bottom-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: showButton ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        >
          <NavigationButton to="/promise" label="Feel This Moment" />
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default HeartbeatSync;
