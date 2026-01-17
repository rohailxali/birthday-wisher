import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface BalloonProps {
  color: string;
  delay?: number;
}

/**
 * Animated balloon component that floats upward
 * Respects prefers-reduced-motion setting
 */
export function Balloon({ color, delay = 0 }: BalloonProps) {
  const prefersReducedMotion = useReducedMotion();

  const balloonVariants = {
    initial: {
      y: window.innerHeight + 100,
      opacity: 0,
      x: Math.random() * window.innerWidth,
    },
    animate: {
      y: -100,
      opacity: [0, 1, 1, 0],
      x: Math.random() * 100 - 50,
      rotate: Math.random() * 360,
      transition: {
        duration: prefersReducedMotion ? 0 : 8 + Math.random() * 4,
        delay: prefersReducedMotion ? 0 : delay,
      },
    },
  };

  return (
    <motion.div
      className="fixed pointer-events-none"
      variants={balloonVariants}
      initial="initial"
      animate="animate"
      style={{
        width: '40px',
        height: '50px',
      }}
    >
      <svg
        viewBox="0 0 40 50"
        className="w-full h-full"
        fill={color}
        stroke={color}
        strokeWidth="1"
      >
        {/* Balloon */}
        <ellipse cx="20" cy="15" rx="15" ry="18" />
        {/* String */}
        <line x1="20" y1="33" x2="20" y2="50" stroke={color} strokeWidth="1" />
      </svg>
    </motion.div>
  );
}
