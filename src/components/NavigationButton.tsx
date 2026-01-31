import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

interface NavigationButtonProps {
  to: string;
  label: string;
  variant?: 'primary' | 'magical';
}

const NavigationButton = ({ to, label, variant = 'primary' }: NavigationButtonProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(to);
  };

  if (variant === 'magical') {
    return (
      <motion.button
        onClick={handleClick}
        className="relative px-8 py-4 bg-gradient-to-r from-primary to-teal text-primary-foreground font-serif text-lg rounded-full shadow-glow overflow-hidden group"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <span className="relative z-10 flex items-center gap-2">
          <Sparkles size={18} />
          {label}
        </span>
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-blush-deep to-primary opacity-0 group-hover:opacity-100 transition-opacity"
        />
      </motion.button>
    );
  }

  return (
    <motion.button
      onClick={handleClick}
      className="flex items-center gap-2 px-6 py-3 bg-card border border-border/50 text-foreground font-serif rounded-xl shadow-soft hover:shadow-card transition-all group"
      whileHover={{ scale: 1.02, x: 5 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      {label}
      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
    </motion.button>
  );
};

export default NavigationButton;
