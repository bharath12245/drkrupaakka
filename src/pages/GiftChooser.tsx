import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import NavigationButton from '@/components/NavigationButton';
import { Gift, Heart, Smile, Shield, Sparkles } from 'lucide-react';

const GiftChooser = () => {
  const [selectedGift, setSelectedGift] = useState<string | null>(null);
  const [isOpening, setIsOpening] = useState(false);
  const [isOpened, setIsOpened] = useState(false);

  const gifts = [
    {
      id: 'hug',
      label: 'Virtual Hug',
      icon: Heart,
      message: "A warm, tight hug just for you! 🤗",
    },
    {
      id: 'smile',
      label: 'Endless Smiles',
      icon: Smile,
      message: "May your days be filled with joy! 😊",
    },
    {
      id: 'support',
      label: 'Forever Support',
      icon: Shield,
      message: "I've got your back, always! 💪",
    },
  ];

  const handleSelectGift = (giftId: string) => {
    if (isOpening || isOpened) return;
    setSelectedGift(giftId);
    setIsOpening(true);
    
    setTimeout(() => {
      setIsOpened(true);
      setIsOpening(false);
    }, 1500);
  };

  const selectedGiftData = gifts.find((g) => g.id === selectedGift);

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-b from-gold/10 via-cream to-blush/10 flex flex-col items-center justify-center relative px-6 py-12 overflow-hidden">
        {/* Sparkles when opened */}
        <AnimatePresence>
          {isOpened && (
            <>
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-gold"
                  style={{
                    left: `${20 + Math.random() * 60}%`,
                    top: `${20 + Math.random() * 60}%`,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1.5, 0],
                  }}
                  transition={{
                    duration: 2,
                    delay: Math.random() * 0.5,
                    repeat: Infinity,
                    repeatDelay: 1 + Math.random() * 2,
                  }}
                >
                  <Sparkles size={16} />
                </motion.div>
              ))}
            </>
          )}
        </AnimatePresence>

        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <Gift className="text-gold" size={28} />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">Choose a Gift</h2>
          <p className="text-muted-foreground mt-2">Pick something special!</p>
        </motion.div>

        {/* Gift options */}
        {!isOpened && (
          <motion.div
            className="flex flex-wrap justify-center gap-4 w-full max-w-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {gifts.map((gift, index) => {
              const Icon = gift.icon;
              const isSelected = selectedGift === gift.id;
              
              return (
                <motion.button
                  key={gift.id}
                  onClick={() => handleSelectGift(gift.id)}
                  className={`relative p-6 rounded-2xl border-2 transition-all ${
                    isSelected
                      ? 'bg-card border-gold shadow-glow'
                      : 'bg-card/50 border-border/50 hover:border-gold/50'
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={isOpening || isOpened}
                >
                  {/* Gift box animation */}
                  <motion.div
                    animate={isSelected && isOpening ? {
                      rotate: [-5, 5, -5, 5, 0],
                      scale: [1, 1.1, 1.2, 1.3, 0],
                    } : {}}
                    transition={{ duration: 1.5 }}
                  >
                    {/* Gift box */}
                    <div className="relative w-16 h-16 mx-auto mb-3">
                      <div className="absolute bottom-0 w-full h-12 bg-gradient-to-b from-blush to-blush-deep rounded-lg" />
                      <div className="absolute top-2 w-full h-4 bg-gold rounded-sm" />
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-full bg-gold rounded-sm" />
                      {/* Bow */}
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2">
                        <div className="w-6 h-3 bg-gold rounded-full" />
                      </div>
                    </div>
                  </motion.div>
                  
                  <p className="font-serif text-sm text-foreground">{gift.label}</p>
                </motion.button>
              );
            })}
          </motion.div>
        )}

        {/* Opened gift message */}
        <AnimatePresence>
          {isOpened && selectedGiftData && (
            <motion.div
              className="text-center max-w-sm"
              initial={{ opacity: 0, scale: 0, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              <motion.div
                className="bg-card rounded-3xl p-8 shadow-card border border-gold/30"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <motion.div
                  className="mx-auto mb-4 p-4 rounded-full bg-gold/10 w-fit"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                >
                  <selectedGiftData.icon size={48} className="text-gold" />
                </motion.div>
                
                <p className="font-script text-2xl text-foreground mb-2">
                  {selectedGiftData.label}
                </p>
                <p className="text-lg text-muted-foreground">
                  {selectedGiftData.message}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: isOpened ? 1 : 0.3 }}
        >
          <NavigationButton to="/hug" label="One Last Step" />
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default GiftChooser;
