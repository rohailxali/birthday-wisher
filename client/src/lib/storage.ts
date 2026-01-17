import { Wish } from './types';

// Toggle this to switch between localStorage and Firebase
const USE_FIREBASE = false; // Set to true when Firebase is configured

const STORAGE_KEY = 'birthday_wishes';

/**
 * Get all wishes from storage
 */
export async function getWishes(): Promise<Wish[]> {
  if (USE_FIREBASE) {
    // Firebase implementation would go here
    // For now, fallback to localStorage
  }

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading wishes:', error);
    return [];
  }
}

/**
 * Add a new wish to storage
 */
export async function addWish(wish: Wish): Promise<Wish> {
  if (USE_FIREBASE) {
    // Firebase implementation would go here
    // For now, fallback to localStorage
  }

  try {
    const wishes = await getWishes();
    wishes.push(wish);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    return wish;
  } catch (error) {
    console.error('Error adding wish:', error);
    throw error;
  }
}

/**
 * Update a wish (e.g., add reaction)
 */
export async function updateWish(id: string, updates: Partial<Wish>): Promise<Wish | null> {
  if (USE_FIREBASE) {
    // Firebase implementation would go here
  }

  try {
    const wishes = await getWishes();
    const index = wishes.findIndex(w => w.id === id);
    if (index === -1) return null;

    wishes[index] = { ...wishes[index], ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    return wishes[index];
  } catch (error) {
    console.error('Error updating wish:', error);
    throw error;
  }
}

/**
 * Delete a wish (admin only)
 */
export async function deleteWish(id: string, adminKey?: string): Promise<boolean> {
  if (USE_FIREBASE) {
    // Firebase implementation would go here
  }

  // Simple admin key check (in production, this should be server-side)
  const expectedKey = process.env.REACT_APP_ADMIN_KEY || 'admin123';
  if (adminKey !== expectedKey) {
    console.error('Unauthorized: Invalid admin key');
    return false;
  }

  try {
    const wishes = await getWishes();
    const filtered = wishes.filter(w => w.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Error deleting wish:', error);
    throw error;
  }
}

/**
 * Clear all wishes (admin only)
 */
export async function clearAllWishes(adminKey?: string): Promise<boolean> {
  const expectedKey = process.env.REACT_APP_ADMIN_KEY || 'admin123';
  if (adminKey !== expectedKey) {
    console.error('Unauthorized: Invalid admin key');
    return false;
  }

  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing wishes:', error);
    throw error;
  }
}
