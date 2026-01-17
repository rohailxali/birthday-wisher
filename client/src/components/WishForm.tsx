import { motion } from 'framer-motion';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CardTemplate } from '@/lib/types';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Sparkles } from 'lucide-react';

interface WishFormProps {
  templates: CardTemplate[];
  onSubmit: (data: {
    senderName: string;
    message: string;
    templateId: 'template1' | 'template2' | 'template3';
  }) => void;
  isLoading?: boolean;
  recipientName?: string;
}

/**
 * Form component for creating new wishes
 */
export function WishForm({ templates, onSubmit, isLoading = false, recipientName }: WishFormProps) {
  const prefersReducedMotion = useReducedMotion();
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<'template1' | 'template2' | 'template3'>('template1');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!senderName.trim()) newErrors.senderName = 'Please enter your name';
    if (!message.trim()) newErrors.message = 'Please enter a message';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit({
        senderName: senderName.trim(),
        message: message.trim(),
        templateId: selectedTemplate,
      });
      setSenderName('');
      setMessage('');
      setSelectedTemplate('template1');
    }
  };

  const formVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.6 },
    },
  };

  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
        delayChildren: prefersReducedMotion ? 0 : 0.2,
      },
    },
  };

  const itemVariants = {
    initial: { opacity: 0, y: 10 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.4 },
    },
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      variants={formVariants}
      initial="initial"
      animate="animate"
      className="space-y-6 bg-card rounded-lg p-8 shadow-lg border border-border"
    >
      <h2 className="text-2xl font-bold text-card-foreground">Create a Wish</h2>

      <motion.div variants={containerVariants} initial="initial" animate="animate" className="space-y-4">
        {/* Sender Name */}
        <motion.div variants={itemVariants} className="space-y-2">
          <label htmlFor="senderName" className="block text-sm font-medium text-card-foreground">
            Your Name
          </label>
          <input
            id="senderName"
            type="text"
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            placeholder="Enter your name"
            className="w-full px-4 py-2 rounded-lg border border-border bg-input text-card-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={isLoading}
          />
          {errors.senderName && <p className="text-sm text-destructive">{errors.senderName}</p>}
        </motion.div>

        {/* Message */}
        <motion.div variants={itemVariants} className="space-y-2">
          <label htmlFor="message" className="block text-sm font-medium text-card-foreground">
            Your Message
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your birthday wish..."
            rows={4}
            className="w-full px-4 py-2 rounded-lg border border-border bg-input text-card-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            disabled={isLoading}
          />
          {errors.message && <p className="text-sm text-destructive">{errors.message}</p>}
        </motion.div>

        {/* Template Selection */}
        <motion.div variants={itemVariants} className="space-y-3">
          <label className="block text-sm font-medium text-card-foreground">Choose a Card Template</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {templates.map((template) => (
              <motion.button
                key={template.id}
                type="button"
                onClick={() => setSelectedTemplate(template.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedTemplate === template.id
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50'
                }`}
                style={{
                  background:
                    selectedTemplate === template.id
                      ? `${template.colors.primary}15`
                      : 'transparent',
                }}
                disabled={isLoading}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-4 h-4 rounded-full"
                    style={{ background: template.colors.primary }}
                  />
                  <div className="text-left">
                    <p className="font-medium text-card-foreground">{template.name}</p>
                    <p className="text-xs text-muted-foreground">{template.description}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Submit Button */}
      <motion.div variants={itemVariants}>
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2 rounded-lg transition-all flex items-center justify-center gap-2"
        >
          <Sparkles size={18} />
          {isLoading ? 'Sending...' : 'Send Wish'}
        </Button>
      </motion.div>
    </motion.form>
  );
}
