import { motion } from 'framer-motion';

const JOURNEY_PAGES = [
  '/',
  '/journey',
  '/cake',
  '/letter',
  '/memories',
  '/scanner',
  '/love-meter',
  '/mood',
  '/secret',
  '/heartbeat',
  '/promise',
  '/vision',
  '/memory-lock',
  '/gifts',
  '/hug',
  '/closing',
  '/finale',
];

interface ProgressIndicatorProps {
  currentPath: string;
}

const ProgressIndicator = ({ currentPath }: ProgressIndicatorProps) => {
  const currentIndex = JOURNEY_PAGES.indexOf(currentPath);
  const totalPages = JOURNEY_PAGES.length;
  const progress = ((currentIndex + 1) / totalPages) * 100;

  if (currentIndex === -1) return null;

  return (
    <motion.div
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      {/* Text indicator */}
      <span className="text-xs font-serif text-muted-foreground bg-card/80 backdrop-blur-sm px-3 py-1 rounded-full border border-border/30">
        {currentIndex + 1} of {totalPages}
      </span>
      
      {/* Progress bar */}
      <div className="w-32 h-1 bg-border/30 rounded-full overflow-hidden backdrop-blur-sm">
        <motion.div
          className="h-full bg-gradient-to-r from-primary to-blush-deep rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
};

export { JOURNEY_PAGES };
export default ProgressIndicator;
