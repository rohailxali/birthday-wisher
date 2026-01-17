import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Balloon } from './Balloon';

interface AnimatedHeroProps {
  recipientName?: string;
}

/**
 * Hero section with animated greeting and floating balloons
 */
export function AnimatedHero({ recipientName = 'Birthday Star' }: AnimatedHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.2,
        delayChildren: prefersReducedMotion ? 0 : 0.3,
      },
    },
  };

  const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.8 },
    },
  };

  const titleVariants = {
    initial: { opacity: 0, scale: 0.8 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: prefersReducedMotion ? 0 : 1,
      },
    },
  };

  const balloonColors = ['#FF6B6B', '#FFD93D', '#A78BFA', '#60A5FA', '#FF8C42'];

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Floating Balloons */}
      {!prefersReducedMotion && balloonColors.map((color, i) => (
        <Balloon key={i} color={color} delay={i * 0.2} />
      ))}

      {/* Background Gradient Animation */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(255, 107, 107, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 80%, rgba(160, 139, 250, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 40% 40%, rgba(96, 165, 250, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(255, 107, 107, 0.1) 0%, transparent 50%)',
          ],
        }}
        transition={{
          duration: prefersReducedMotion ? 0 : 15,
          repeat: Infinity,
        }}
      />

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="initial"
        animate="animate"
        className="relative z-10 text-center px-4 max-w-2xl mx-auto"
      >
        {/* Greeting */}
        <motion.div variants={itemVariants} className="mb-4">
          <p className="text-lg md:text-xl font-medium text-primary">🎉 Happy Birthday!</p>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          variants={titleVariants}
          className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
        >
          {recipientName}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto"
        >
          Celebrate this special day with animated wishes, personalized cards, and heartfelt messages from loved ones.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="#wishes"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors"
          >
            View Wishes
          </motion.a>
          <motion.a
            href="#create"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition-colors"
          >
            Add a Wish
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Decorative Elements */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{
          duration: prefersReducedMotion ? 0 : 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
}
