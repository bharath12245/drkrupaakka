import { motion } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import NavigationButton from '@/components/NavigationButton';
import { Heart, Footprints } from 'lucide-react';

const CartoonJourney = () => {
  const pathPoints = [
    { x: 50, y: 400 },
    { x: 150, y: 350 },
    { x: 280, y: 380 },
    { x: 400, y: 320 },
    { x: 520, y: 360 },
    { x: 650, y: 300 },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-b from-cream via-teal-soft/30 to-blush/20 flex flex-col items-center justify-center relative px-6 py-12">
        {/* Illustrated path */}
        <motion.div 
          className="relative w-full max-w-3xl h-[400px] mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <svg viewBox="0 0 700 450" className="w-full h-full">
            {/* Winding path */}
            <motion.path
              d="M 30 400 Q 100 350 180 380 T 320 340 T 460 370 T 600 300 T 680 320"
              fill="none"
              stroke="hsl(var(--blush-deep))"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="12 8"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: 'easeInOut' }}
            />
            
            {/* Trees/decoration */}
            {[100, 300, 500].map((x, i) => (
              <motion.g
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.3 }}
              >
                <circle cx={x} cy={260} r={25} fill="hsl(var(--teal-soft))" />
                <circle cx={x - 15} cy={275} r={20} fill="hsl(var(--sage))" />
                <circle cx={x + 15} cy={275} r={20} fill="hsl(var(--teal-soft))" />
                <rect x={x - 4} y={280} width={8} height={30} fill="hsl(var(--blush-deep))" rx={2} />
              </motion.g>
            ))}

            {/* Sun */}
            <motion.g
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 }}
            >
              <circle cx={600} cy={80} r={40} fill="hsl(var(--gold))" opacity={0.8} />
              <motion.circle
                cx={600}
                cy={80}
                r={50}
                fill="none"
                stroke="hsl(var(--gold))"
                strokeWidth={2}
                opacity={0.3}
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.g>
          </svg>

          {/* Brother character */}
          <motion.div
            className="absolute bottom-8 left-8"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            <div className="w-16 h-24 relative">
              <div className="absolute bottom-0 w-16 h-16 bg-primary/80 rounded-t-full" />
              <div className="absolute bottom-14 left-3 w-10 h-10 bg-blush rounded-full" />
              <motion.div
                className="absolute bottom-12 right-0"
                animate={{ rotate: [0, 15, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart size={16} fill="hsl(var(--blush-deep))" className="text-blush-deep" />
              </motion.div>
            </div>
            <p className="text-xs text-center text-muted-foreground mt-2 font-script">Brother</p>
          </motion.div>

          {/* Sister character */}
          <motion.div
            className="absolute bottom-20 right-12"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.8 }}
          >
            <div className="w-16 h-24 relative">
              <div className="absolute bottom-0 w-16 h-18 bg-blush-deep/70 rounded-t-full" />
              <div className="absolute bottom-16 left-3 w-10 h-10 bg-blush rounded-full" />
              {/* Stethoscope */}
              <div className="absolute bottom-8 left-4 w-8 h-8 border-2 border-primary rounded-full" />
            </div>
            <p className="text-xs text-center text-muted-foreground mt-2 font-script">Doctre</p>
          </motion.div>
        </motion.div>

        {/* Quote */}
        <motion.div
          className="text-center max-w-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2 }}
        >
          <p className="font-serif text-2xl md:text-3xl text-foreground leading-relaxed mb-2">
            "Every journey feels safer
          </p>
          <p className="font-serif text-2xl md:text-3xl text-foreground leading-relaxed">
            when I walk with you, <span className="font-script text-3xl md:text-4xl text-primary">Doctre</span>"
          </p>
        </motion.div>

        {/* Navigation */}
        <motion.div 
          className="mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8 }}
        >
          <NavigationButton to="/cake" label="Continue" />
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default CartoonJourney;
