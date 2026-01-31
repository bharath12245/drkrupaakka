import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import NavigationButton from '@/components/NavigationButton';
import { Scan, Sparkles, Check } from 'lucide-react';

const PersonalityScanner = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [visibleResults, setVisibleResults] = useState<number[]>([]);

  const results = [
    { label: 'Cute', value: 98, color: 'blush-deep' },
    { label: 'Beautiful', value: 100, color: 'primary' },
    { label: 'Strong', value: 100, color: 'teal' },
    { label: 'Doctre Material', value: 100, color: 'gold' },
  ];

  const startScan = () => {
    if (isScanning || scanComplete) return;
    setIsScanning(true);
    
    setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
      
      // Reveal results one by one
      results.forEach((_, index) => {
        setTimeout(() => {
          setVisibleResults((prev) => [...prev, index]);
        }, index * 500);
      });
    }, 3000);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-b from-primary/5 via-cream to-blush/10 flex flex-col items-center justify-center relative px-6 py-12">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <Scan className="text-primary" size={24} />
            <Sparkles className="text-gold" size={18} />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">Personality Scanner</h2>
          <p className="text-muted-foreground mt-2">Let's see what you're made of...</p>
        </motion.div>

        {/* Scanner */}
        <motion.div
          className="relative w-64 h-64 md:w-80 md:h-80 cursor-pointer"
          onClick={startScan}
          whileHover={!isScanning && !scanComplete ? { scale: 1.02 } : {}}
        >
          {/* Scanner frame */}
          <div className="absolute inset-0 border-4 border-primary/30 rounded-3xl">
            {/* Corner brackets */}
            <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-xl" />
            <div className="absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-xl" />
            <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-xl" />
            <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-xl" />
          </div>

          {/* Scanning line */}
          {isScanning && (
            <motion.div
              className="absolute left-4 right-4 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"
              initial={{ top: 20 }}
              animate={{ top: ['10%', '90%', '10%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}

          {/* Center content */}
          <div className="absolute inset-0 flex items-center justify-center">
            {!isScanning && !scanComplete && (
              <motion.div
                className="text-center"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Scan size={48} className="text-primary/50 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Tap to scan</p>
              </motion.div>
            )}

            {isScanning && (
              <motion.div
                className="text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                >
                  <Scan size={48} className="text-primary mx-auto" />
                </motion.div>
                <p className="text-sm text-muted-foreground mt-2">Scanning...</p>
              </motion.div>
            )}

            {scanComplete && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <Check size={64} className="text-primary" />
              </motion.div>
            )}
          </div>

          {/* Glowing effect */}
          {isScanning && (
            <motion.div
              className="absolute inset-0 rounded-3xl"
              style={{
                boxShadow: '0 0 40px hsl(var(--primary) / 0.3)',
              }}
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          )}
        </motion.div>

        {/* Results */}
        <AnimatePresence>
          {scanComplete && (
            <motion.div
              className="mt-8 w-full max-w-sm space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {results.map((result, index) => (
                <motion.div
                  key={result.label}
                  className="bg-card rounded-xl p-4 shadow-soft"
                  initial={{ opacity: 0, x: -20 }}
                  animate={visibleResults.includes(index) ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-serif text-foreground">{result.label}</span>
                    <span className="font-script text-xl text-primary">{result.value}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-primary to-blush-deep rounded-full"
                      initial={{ width: 0 }}
                      animate={visibleResults.includes(index) ? { width: `${result.value}%` } : {}}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: scanComplete ? 1 : 0.3 }}
        >
          <NavigationButton to="/love-meter" label="Check My Heart" />
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default PersonalityScanner;
