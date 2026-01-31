import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import NavigationButton from '@/components/NavigationButton';
import { Crown, Briefcase, Smile, Drama } from 'lucide-react';

const MoodPicker = () => {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const moods = [
    {
      id: 'princess',
      label: 'Princess',
      icon: Crown,
      color: 'blush-deep',
      response: "Every room bows when you enter, Your Highness! 👑",
    },
    {
      id: 'boss',
      label: 'Boss Lady',
      icon: Briefcase,
      color: 'primary',
      response: "Running the world before breakfast? Classic Doctre move! 💼",
    },
    {
      id: 'silly',
      label: 'Silly',
      icon: Smile,
      color: 'gold',
      response: "The goofiest, most lovable doctor-to-be! 🎈",
    },
    {
      id: 'drama',
      label: 'Drama Queen',
      icon: Drama,
      color: 'blush',
      response: "Oscar-worthy performances daily! Standing ovation! 🎭",
    },
  ];

  const handleSelect = (moodId: string) => {
    setSelectedMood(moodId);
  };

  const selectedMoodData = moods.find((m) => m.id === selectedMood);

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-b from-sage/20 via-cream to-blush/10 flex flex-col items-center justify-center relative px-6 py-12">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">Today's Mood</h2>
          <p className="text-muted-foreground mt-2">
            How is <span className="font-script text-primary">Doctre</span> feeling today?
          </p>
        </motion.div>

        {/* Mood options */}
        <motion.div
          className="grid grid-cols-2 gap-4 w-full max-w-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {moods.map((mood, index) => {
            const Icon = mood.icon;
            const isSelected = selectedMood === mood.id;
            
            return (
              <motion.button
                key={mood.id}
                onClick={() => handleSelect(mood.id)}
                className={`relative p-6 rounded-2xl border-2 transition-all ${
                  isSelected
                    ? 'bg-card border-primary shadow-glow'
                    : 'bg-card/50 border-border/50 hover:border-primary/50'
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  className={`mx-auto mb-3 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`}
                  animate={isSelected ? { rotate: [0, 10, -10, 0] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <Icon size={32} />
                </motion.div>
                <p className={`font-serif text-lg ${isSelected ? 'text-foreground' : 'text-muted-foreground'}`}>
                  {mood.label}
                </p>
                
                {isSelected && (
                  <motion.div
                    className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring' }}
                  />
                )}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Response */}
        <AnimatePresence mode="wait">
          {selectedMoodData && (
            <motion.div
              key={selectedMood}
              className="mt-8 text-center max-w-sm"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <motion.div
                className="bg-card rounded-2xl p-6 shadow-card border border-border/50"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <p className="font-script text-xl text-foreground">
                  {selectedMoodData.response}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: selectedMood ? 1 : 0.3 }}
        >
          <NavigationButton to="/secret" label="Unlock a Secret" />
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default MoodPicker;
