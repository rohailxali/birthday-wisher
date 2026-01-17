import { useEffect, useState } from 'react';
import { useParams, useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart } from 'lucide-react';
import { Wish } from '@/lib/types';
import { getWishes, updateWish } from '@/lib/storage';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Share page - Individual wish with rich preview support
 */
export default function Share() {
  const prefersReducedMotion = useReducedMotion();
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const [wish, setWish] = useState<Wish | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const templateColors: Record<string, { primary: string; secondary: string; accent: string }> = {
    template1: { primary: '#FF6B6B', secondary: '#FFE5E5', accent: '#FF8C8C' },
    template2: { primary: '#A78BFA', secondary: '#F3E8FF', accent: '#C4B5FD' },
    template3: { primary: '#60A5FA', secondary: '#E0F2FE', accent: '#93C5FD' },
  };

  useEffect(() => {
    const loadWish = async () => {
      try {
        const wishes = await getWishes();
        const found = wishes.find(w => w.id === params.id);
        if (found) {
          setWish(found);
          // Update meta tags for social sharing
          document.title = `Birthday Wish from ${found.senderName}`;
          const ogTitle = document.querySelector('meta[property="og:title"]');
          const ogDescription = document.querySelector('meta[property="og:description"]');
          if (ogTitle) {
            ogTitle.setAttribute('content', `Birthday Wish from ${found.senderName}`);
          }
          if (ogDescription) {
            ogDescription.setAttribute('content', found.message.substring(0, 160));
          }
        }
      } catch (error) {
        console.error('Error loading wish:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadWish();
  }, [params.id]);

  const handleReact = async () => {
    if (wish) {
      try {
        const updated = await updateWish(wish.id, { reactions: wish.reactions + 1 });
        if (updated) {
          setWish(updated);
        }
      } catch (error) {
        console.error('Error updating wish:', error);
      }
    }
  };

  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: { duration: prefersReducedMotion ? 0 : 0.6 },
    },
  };

  const cardVariants = {
    initial: { opacity: 0, scale: 0.9 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: { duration: prefersReducedMotion ? 0 : 0.8 },
    },
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!wish) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
        <motion.div
          variants={containerVariants}
          initial="initial"
          animate="animate"
          className="text-center"
        >
          <h1 className="text-4xl font-bold text-foreground mb-4">Wish Not Found</h1>
          <p className="text-muted-foreground mb-8">The wish you're looking for doesn't exist.</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setLocation('/')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors"
          >
            <ArrowLeft size={18} />
            Back to Home
          </motion.button>
        </motion.div>
      </div>
    );
  }

  const colors = templateColors[wish.templateId];
  const date = new Date(wish.timestamp).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 py-8 px-4">
      <motion.div
        variants={containerVariants}
        initial="initial"
        animate="animate"
        className="max-w-2xl mx-auto"
      >
        {/* Back Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setLocation('/')}
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium mb-8 transition-colors"
        >
          <ArrowLeft size={18} />
          Back to Wishes
        </motion.button>

        {/* Wish Card */}
        <motion.div
          variants={cardVariants}
          initial="initial"
          animate="animate"
          className="rounded-2xl overflow-hidden shadow-2xl"
          style={{
            background: `linear-gradient(135deg, ${colors.secondary} 0%, ${colors.primary}20 100%)`,
            borderLeft: `8px solid ${colors.primary}`,
          }}
        >
          <div className="p-8 md:p-12 space-y-6">
            {/* Header */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">From</p>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground">
                {wish.senderName}
              </h1>
              {wish.recipientName && (
                <p className="text-lg text-muted-foreground">
                  To <span className="font-semibold text-foreground">{wish.recipientName}</span>
                </p>
              )}
            </div>

            {/* Message */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Message</p>
              <p className="text-xl md:text-2xl text-card-foreground leading-relaxed font-medium">
                {wish.message}
              </p>
            </div>

            {/* Footer */}
            <div className="pt-6 border-t" style={{ borderColor: colors.accent }}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Sent on</p>
                  <p className="text-sm font-medium text-foreground">{date}</p>
                </div>

                {/* React Button */}
                <motion.button
                  onClick={handleReact}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full transition-colors"
                  style={{
                    background: colors.primary,
                    color: '#FFFFFF',
                  }}
                >
                  <Heart size={18} fill="currentColor" />
                  <span className="font-medium">{wish.reactions}</span>
                </motion.button>
              </div>
            </div>

            {/* Template Badge */}
            <div className="flex items-center gap-2 pt-4">
              <span
                className="w-3 h-3 rounded-full"
                style={{ background: colors.primary }}
              />
              <span className="text-xs font-medium text-muted-foreground capitalize">
                {wish.templateId}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Share Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 20 }}
          transition={{ delay: 0.4 }}
          className="mt-8 p-6 bg-card rounded-lg border border-border text-center"
        >
          <p className="text-sm text-muted-foreground mb-2">Share this wish:</p>
          <p className="text-xs font-mono text-foreground break-all">
            {window.location.href}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
