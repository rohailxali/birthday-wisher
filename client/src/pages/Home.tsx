import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { nanoid } from 'nanoid';
import { AnimatedHero } from '@/components/AnimatedHero';
import { WishForm } from '@/components/WishForm';
import { WishCard } from '@/components/WishCard';
import { Confetti } from '@/components/Confetti';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { CardTemplate, Wish } from '@/lib/types';
import { addWish, getWishes, updateWish } from '@/lib/storage';
import { toast } from 'sonner';

/**
 * Home page - Birthday Wisher main experience
 * Design: Playful Celebration with Modern Elegance
 */
export default function Home() {
  const prefersReducedMotion = useReducedMotion();
  const [, setLocation] = useLocation();
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [recipientName, setRecipientName] = useState('Birthday Star');

  // Card templates
  const templates: CardTemplate[] = [
    {
      id: 'template1',
      name: 'Celebration',
      description: 'Vibrant and festive',
      colors: { primary: '#FF6B6B', secondary: '#FFE5E5', accent: '#FF8C8C' },
      icon: '🎉',
    },
    {
      id: 'template2',
      name: 'Magic',
      description: 'Mystical and elegant',
      colors: { primary: '#A78BFA', secondary: '#F3E8FF', accent: '#C4B5FD' },
      icon: '✨',
    },
    {
      id: 'template3',
      name: 'Sky',
      description: 'Calm and peaceful',
      colors: { primary: '#60A5FA', secondary: '#E0F2FE', accent: '#93C5FD' },
      icon: '🌤️',
    },
  ];

  // Load wishes on mount and check URL params
  useEffect(() => {
    const loadWishes = async () => {
      const data = await getWishes();
      setWishes(data);
    };

    loadWishes();

    // Check for recipient name in URL
    const params = new URLSearchParams(window.location.search);
    const toName = params.get('to');
    if (toName) {
      setRecipientName(toName);
      // Update meta tags for social sharing
      document.title = `Birthday Wisher - ${toName}'s Birthday`;
      const ogDescription = document.querySelector('meta[property="og:description"]');
      if (ogDescription) {
        ogDescription.setAttribute('content', `Send animated birthday wishes to ${toName}!`);
      }
    }
  }, []);

  const handleWishSubmit = async (data: {
    senderName: string;
    message: string;
    templateId: 'template1' | 'template2' | 'template3';
  }) => {
    setIsLoading(true);
    try {
      const newWish: Wish = {
        id: nanoid(),
        senderName: data.senderName,
        message: data.message,
        templateId: data.templateId,
        timestamp: Date.now(),
        reactions: 0,
        recipientName,
      };

      await addWish(newWish);
      setWishes([...wishes, newWish]);
      setShowConfetti(true);
      toast.success('Wish sent! 🎉');

      // Reset confetti after animation
      setTimeout(() => setShowConfetti(false), 3000);
    } catch (error) {
      console.error('Error adding wish:', error);
      toast.error('Failed to send wish. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReact = async (wishId: string) => {
    try {
      const wish = wishes.find(w => w.id === wishId);
      if (wish) {
        const updated = await updateWish(wishId, { reactions: wish.reactions + 1 });
        if (updated) {
          setWishes(wishes.map(w => (w.id === wishId ? updated : w)));
        }
      }
    } catch (error) {
      console.error('Error updating wish:', error);
    }
  };

  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
      },
    },
  };

  const sectionVariants = {
    initial: { opacity: 0, y: 40 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.6 },
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <Confetti trigger={showConfetti} />

      {/* Hero Section */}
      <AnimatedHero recipientName={recipientName} />

      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="initial"
        animate="animate"
        className="relative z-10"
      >
        {/* Create Wish Section */}
        <motion.section
          id="create"
          variants={sectionVariants}
          className="py-16 px-4 bg-gradient-to-b from-transparent to-muted/20"
        >
          <div className="max-w-2xl mx-auto">
            <WishForm
              templates={templates}
              onSubmit={handleWishSubmit}
              isLoading={isLoading}
              recipientName={recipientName}
            />
          </div>
        </motion.section>

        {/* Wishes List Section */}
        <motion.section
          id="wishes"
          variants={sectionVariants}
          className="py-16 px-4"
        >
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-12"
            >
              <h2 className="text-4xl font-bold text-foreground mb-2">Birthday Wishes</h2>
              <p className="text-muted-foreground">
                {wishes.length === 0
                  ? 'No wishes yet. Be the first to send one!'
                  : `${wishes.length} ${wishes.length === 1 ? 'wish' : 'wishes'} received`}
              </p>
            </motion.div>

            {wishes.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-center py-16"
              >
                <p className="text-lg text-muted-foreground mb-4">No wishes yet.</p>
                <p className="text-muted-foreground">
                  Scroll up to create the first wish! 🎁
                </p>
              </motion.div>
            ) : (
              <motion.div
                variants={containerVariants}
                initial="initial"
                animate="animate"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {wishes.map((wish) => (
                  <motion.div
                    key={wish.id}
                    variants={sectionVariants}
                    onClick={() => setLocation(`/wish/${wish.id}`)}
                    className="cursor-pointer"
                  >
                    <WishCard
                      wish={wish}
                      onReact={handleReact}
                      templateColors={templates.reduce(
                        (acc, t) => {
                          acc[t.id] = t.colors;
                          return acc;
                        },
                        {} as Record<string, { primary: string; secondary: string; accent: string }>
                      )}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </motion.section>

        {/* Footer */}
        <motion.footer
          variants={sectionVariants}
          className="py-12 px-4 border-t border-border bg-muted/30"
        >
          <div className="max-w-6xl mx-auto text-center text-muted-foreground">
            <p>Made with 💜 for celebrating special moments</p>
            <p className="text-sm mt-2">
              Share this page: {window.location.origin}?to={encodeURIComponent(recipientName)}
            </p>
          </div>
        </motion.footer>
      </motion.div>
    </div>
  );
}
