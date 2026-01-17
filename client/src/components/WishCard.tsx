import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Wish } from '@/lib/types';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useState } from 'react';

interface WishCardProps {
  wish: Wish;
  onReact?: (wishId: string) => void;
  templateColors?: Record<string, { primary: string; secondary: string; accent: string }>;
}

/**
 * Card component displaying a single wish with animations
 */
export function WishCard({ wish, onReact, templateColors }: WishCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hasReacted, setHasReacted] = useState(false);

  const defaultColors = {
    template1: { primary: '#FF6B6B', secondary: '#FFE5E5', accent: '#FF8C8C' },
    template2: { primary: '#A78BFA', secondary: '#F3E8FF', accent: '#C4B5FD' },
    template3: { primary: '#60A5FA', secondary: '#E0F2FE', accent: '#93C5FD' },
  };

  const colors = templateColors?.[wish.templateId] || defaultColors[wish.templateId];
  const date = new Date(wish.timestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const cardVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.5 },
    },
    hover: {
      y: prefersReducedMotion ? 0 : -8,
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
      transition: { duration: 0.3 },
    },
  };

  const handleReact = () => {
    setHasReacted(true);
    onReact?.(wish.id);
    setTimeout(() => setHasReacted(false), 600);
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="initial"
      animate="animate"
      whileHover="hover"
      className="rounded-lg overflow-hidden shadow-md transition-shadow"
      style={{
        background: `linear-gradient(135deg, ${colors.secondary} 0%, ${colors.primary}20 100%)`,
        borderLeft: `4px solid ${colors.primary}`,
      }}
    >
      <div className="p-6 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground">From {wish.senderName}</p>
            {wish.recipientName && (
              <p className="text-sm text-muted-foreground">To {wish.recipientName}</p>
            )}
          </div>
          <span
            className="text-xs px-2 py-1 rounded-full font-medium"
            style={{
              background: colors.primary,
              color: '#FFFFFF',
            }}
          >
            {wish.templateId}
          </span>
        </div>

        {/* Message */}
        <p className="text-card-foreground font-medium leading-relaxed">{wish.message}</p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: colors.accent }}>
          <span className="text-xs text-muted-foreground">{date}</span>
          <motion.button
            onClick={handleReact}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1 px-3 py-1 rounded-full transition-colors"
            style={{
              background: hasReacted ? colors.primary : 'transparent',
              border: `1px solid ${colors.primary}`,
              color: hasReacted ? '#FFFFFF' : colors.primary,
            }}
          >
            <Heart
              size={16}
              fill={hasReacted ? colors.primary : 'none'}
              stroke="currentColor"
            />
            <span className="text-sm font-medium">{wish.reactions}</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
