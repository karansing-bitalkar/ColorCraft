export interface Paint {
  id: string;
  name: string;
  category: string;
  color: string;
  colorName: string;
  finish: 'Matte' | 'Eggshell' | 'Satin' | 'Semi-Gloss' | 'Gloss';
  price: number;
  coverage: string;
  image: string;
  description: string;
  features: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
}

export interface CartItem {
  paint: Paint;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  message: string;
  timestamp: Date;
}
