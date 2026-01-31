import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import NavigationButton from '@/components/NavigationButton';
import { ChevronLeft, ChevronRight, Heart, Camera } from 'lucide-react';

const PhotoMemory = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const photos = [
    { id: 1, src: "/images/photomemory/photo1.jpg", caption: "Our childhood adventures" },
    { id: 2, src: "/images/photomemory/photo2.jpg", caption: "Growing up together" },
    { id: 3, src: "/images/photomemory/photo3.jpg", caption: "Your first white coat" },
    { id: 4, src: "/images/photomemory/photo4.jpg", caption: "Celebrating your wins" },
    { id: 5, src: "/images/photomemory/photo5.jpg", caption: "Always by your side" },
  ];

  const nextPhoto = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-b from-teal-soft/30 via-cream to-blush/20 flex flex-col items-center justify-center relative px-6 py-12">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <Camera className="text-primary" size={24} />
            <Heart className="text-blush-deep" size={18} fill="currentColor" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">Memory Lane</h2>
          <p className="font-script text-xl text-muted-foreground mt-2">Moments I'll always protect</p>
        </motion.div>

        {/* Photo slideshow */}
        <div className="relative w-full max-w-lg">
          {/* Navigation arrows */}
          <button
            onClick={prevPhoto}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-10 p-2 rounded-full bg-card shadow-soft hover:shadow-card transition-shadow"
          >
            <ChevronLeft size={24} className="text-primary" />
          </button>
          <button
            onClick={nextPhoto}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-10 p-2 rounded-full bg-card shadow-soft hover:shadow-card transition-shadow"
          >
            <ChevronRight size={24} className="text-primary" />
          </button>

          {/* Photo frame */}
          <motion.div
            className="bg-card rounded-2xl shadow-card p-4 md:p-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            {/* Decorative frame */}
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-br from-sage/50 to-teal-soft/50 border-4 border-blush/30">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Placeholder for photo */}
                  <img 
                    src={photos[currentIndex].src} 
                    alt={photos[currentIndex].caption}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Corner decorations */}
              <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-blush-deep/50 rounded-tl" />
              <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-blush-deep/50 rounded-tr" />
              <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-blush-deep/50 rounded-bl" />
              <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-blush-deep/50 rounded-br" />
            </div>

            {/* Caption */}
            <AnimatePresence mode="wait">
              <motion.p
                key={currentIndex}
                className="font-script text-xl text-center text-foreground mt-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {photos[currentIndex].caption}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {photos.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-primary' : 'bg-muted-foreground/30'
                }`}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>
        </div>

        {/* Navigation */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <NavigationButton to="/scanner" label="One More Thing..." />
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default PhotoMemory;
