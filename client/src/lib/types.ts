/**
 * Wish object representing a birthday wish/message
 */
export interface Wish {
  id: string;
  senderName: string;
  message: string;
  templateId: 'template1' | 'template2' | 'template3';
  timestamp: number;
  reactions: number; // Heart count
  recipientName?: string;
}

/**
 * Card template definition
 */
export interface CardTemplate {
  id: 'template1' | 'template2' | 'template3';
  name: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  icon: string;
}

/**
 * API response for wishes
 */
export interface WishesResponse {
  wishes: Wish[];
  total: number;
}

/**
 * Theme type for light/dark mode
 */
export type Theme = 'light' | 'dark' | 'system';
