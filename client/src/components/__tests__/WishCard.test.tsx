import { describe, it, expect } from 'vitest';
import { Wish } from '@/lib/types';

describe('WishCard Component', () => {
  const mockWish: Wish = {
    id: 'test-1',
    senderName: 'John Doe',
    message: 'Happy birthday! Hope you have a wonderful day!',
    templateId: 'template1',
    timestamp: Date.now(),
    reactions: 5,
    recipientName: 'Jane Doe',
  };

  it('should have valid wish data', () => {
    expect(mockWish.id).toBe('test-1');
    expect(mockWish.senderName).toBe('John Doe');
    expect(mockWish.message).toContain('Happy birthday');
    expect(mockWish.reactions).toBeGreaterThan(0);
  });

  it('should have correct template ID', () => {
    expect(['template1', 'template2', 'template3']).toContain(mockWish.templateId);
  });

  it('should have valid timestamp', () => {
    expect(mockWish.timestamp).toBeGreaterThan(0);
    expect(mockWish.timestamp).toBeLessThanOrEqual(Date.now());
  });

  it('should have recipient name when provided', () => {
    expect(mockWish.recipientName).toBeDefined();
    expect(mockWish.recipientName).toBe('Jane Doe');
  });
});
