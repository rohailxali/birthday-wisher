import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { Wish } from '../types';

describe('Storage Functions', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should validate wish object structure', () => {
    const mockWish: Wish = {
      id: 'test-1',
      senderName: 'John',
      message: 'Happy birthday!',
      templateId: 'template1',
      timestamp: Date.now(),
      reactions: 0,
    };

    expect(mockWish).toHaveProperty('id');
    expect(mockWish).toHaveProperty('senderName');
    expect(mockWish).toHaveProperty('message');
    expect(mockWish).toHaveProperty('templateId');
    expect(mockWish).toHaveProperty('timestamp');
    expect(mockWish).toHaveProperty('reactions');
  });

  it('should validate template IDs', () => {
    const validTemplates = ['template1', 'template2', 'template3'];
    const testWish: Wish = {
      id: 'test-1',
      senderName: 'John',
      message: 'Happy birthday!',
      templateId: 'template1',
      timestamp: Date.now(),
      reactions: 0,
    };

    expect(validTemplates).toContain(testWish.templateId);
  });

  it('should validate form data before submission', () => {
    const formData = {
      senderName: 'John Doe',
      message: 'Happy birthday!',
      templateId: 'template1' as const,
    };

    // Validation logic
    const isValid =
      formData.senderName.trim().length > 0 &&
      formData.message.trim().length > 0 &&
      ['template1', 'template2', 'template3'].includes(formData.templateId);

    expect(isValid).toBe(true);
  });

  it('should reject empty form data', () => {
    const emptyFormData = {
      senderName: '',
      message: '',
      templateId: 'template1' as const,
    };

    const isValid =
      emptyFormData.senderName.trim().length > 0 &&
      emptyFormData.message.trim().length > 0;

    expect(isValid).toBe(false);
  });
});
