import { useState, useRef, useEffect, createContext, useContext } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Music } from 'lucide-react';

// Create a context for global music control
interface MusicContextType {
  isPlaying: boolean;
  toggleMusic: () => void;
}

const MusicContext = createContext<MusicContextType>({
  isPlaying: false,
  toggleMusic: () => {},
});

export const useMusicPlayer = () => useContext(MusicContext);

interface GlobalMusicPlayerProps {
  children: React.ReactNode;
}

export const GlobalMusicProvider = ({ children }: GlobalMusicPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Custom background music
  const musicUrl = "/audio/background-music.mp3";

  useEffect(() => {
    // Create audio element once
    audioRef.current = new Audio(musicUrl);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.4;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          // Handle autoplay restrictions
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <MusicContext.Provider value={{ isPlaying, toggleMusic }}>
      {children}
      <MusicToggleButton isPlaying={isPlaying} toggleMusic={toggleMusic} />
    </MusicContext.Provider>
  );
};

interface MusicToggleButtonProps {
  isPlaying: boolean;
  toggleMusic: () => void;
}

const MusicToggleButton = ({ isPlaying, toggleMusic }: MusicToggleButtonProps) => {
  return (
    <motion.button
      onClick={toggleMusic}
      className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-card shadow-card border border-border/50 text-primary hover:text-primary/80 transition-colors"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label={isPlaying ? "Mute music" : "Play music"}
    >
      <motion.div
        animate={isPlaying ? { rotate: [0, 10, -10, 0] } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {isPlaying ? (
          <Volume2 size={22} />
        ) : (
          <div className="relative">
            <Music size={22} />
            <motion.span 
              className="absolute -top-1 -right-1 w-2 h-2 bg-blush-deep rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </div>
        )}
      </motion.div>
    </motion.button>
  );
};

export default GlobalMusicProvider;
