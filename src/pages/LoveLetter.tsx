import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import NavigationButton from '@/components/NavigationButton';
import { Heart } from 'lucide-react';

const LoveLetter = () => {
  const fullText = `Dear Doctre,

You are not just my sister.
You are my pride.
You are my strength.
You are the one I trust the most in this world.

Watching you grow, watching you chase your dreams,
makes me believe that anything is possible.

You're not just becoming a doctor —
you're becoming someone who will heal
not just bodies, but hearts.

I believe in you more than words can say.

Forever your brother.`;

  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        setIsComplete(true);
        clearInterval(interval);
      }
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-b from-cream via-background to-sage/20 flex flex-col items-center justify-center relative px-6 py-12">
        {/* Decorative hearts */}
        <motion.div
          className="absolute top-10 right-10 text-blush-deep/20"
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Heart size={48} fill="currentColor" />
        </motion.div>
        <motion.div
          className="absolute bottom-20 left-10 text-primary/20"
          animate={{ scale: [1.2, 1, 1.2], rotate: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <Heart size={36} fill="currentColor" />
        </motion.div>

        {/* Letter container */}
        <motion.div
          className="w-full max-w-2xl bg-card rounded-2xl shadow-card p-8 md:p-12 relative overflow-hidden"
          initial={{ opacity: 0, y: 30, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Paper texture lines */}
          <div className="absolute inset-0 opacity-30">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="border-b border-primary/10"
                style={{ height: '32px' }}
              />
            ))}
          </div>

          {/* Letter header */}
          <motion.div
            className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Heart size={20} className="text-blush-deep" fill="currentColor" />
            <span className="font-script text-xl text-primary">A Letter From Your Brother</span>
          </motion.div>

          {/* Typewriter text */}
          <div className="relative z-10 font-serif text-lg leading-loose text-foreground whitespace-pre-line min-h-[400px]">
            {displayedText}
            {!isComplete && (
              <motion.span
                className="inline-block w-0.5 h-5 bg-primary ml-1"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            )}
          </div>

          {/* Signature flourish */}
          {isComplete && (
            <motion.div
              className="mt-8 text-right"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <span className="font-script text-2xl text-primary">With all my love ❤️</span>
            </motion.div>
          )}

          {/* Corner decorations */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-blush-deep/30 rounded-tl-lg" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-blush-deep/30 rounded-tr-lg" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-blush-deep/30 rounded-bl-lg" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-blush-deep/30 rounded-br-lg" />
        </motion.div>

        {/* Navigation */}
        <motion.div
          className="mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: isComplete ? 1 : 0.3 }}
          transition={{ delay: isComplete ? 0.5 : 0 }}
        >
          <NavigationButton to="/memories" label="Turn the Page" />
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default LoveLetter;
