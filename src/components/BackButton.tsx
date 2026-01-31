import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { JOURNEY_PAGES } from './ProgressIndicator';

interface BackButtonProps {
  currentPath: string;
}

const BackButton = ({ currentPath }: BackButtonProps) => {
  const navigate = useNavigate();
  const currentIndex = JOURNEY_PAGES.indexOf(currentPath);

  // Don't show on first page or if page not in journey
  if (currentIndex <= 0) return null;

  const previousPath = JOURNEY_PAGES[currentIndex - 1];

  const handleClick = () => {
    navigate(previousPath);
  };

  return (
    <motion.button
      onClick={handleClick}
      className="fixed bottom-6 left-6 z-50 flex items-center gap-2 px-4 py-2 bg-card/80 backdrop-blur-sm border border-border/30 text-muted-foreground font-serif text-sm rounded-full shadow-soft hover:shadow-card transition-all group"
      whileHover={{ scale: 1.05, x: -3 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8 }}
    >
      <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
      Back
    </motion.button>
  );
};

export default BackButton;
