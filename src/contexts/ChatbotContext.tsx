import { createContext, useContext, useState, ReactNode } from 'react';
import { ChatMessage } from '../types';

interface ChatbotContextType {
  messages: ChatMessage[];
  isOpen: boolean;
  addMessage: (message: string, type: 'user' | 'bot') => void;
  toggleChat: () => void;
  closeChat: () => void;
}

const ChatbotContext = createContext<ChatbotContextType | undefined>(undefined);

const BOT_RESPONSES: Record<string, string> = {
  'hello': 'Hello! Welcome to ColorCraft Paints. How can I help you today?',
  'hi': 'Hi there! I am here to help you find the perfect paint. What are you looking for?',
  'help': 'I can help you with: \n• Finding the right paint color\n• Calculating paint quantities\n• Product recommendations\n• Shipping & returns\n• Technical specifications',
  'shipping': 'We offer free shipping on orders over $75. Standard delivery takes 3-5 business days. Express shipping is available for an additional fee.',
  'returns': 'We accept returns within 30 days of purchase. Paint must be unopened and in original condition. Contact our support team to initiate a return.',
  'calculator': 'Our paint calculator helps you determine how much paint you need. Just enter your room dimensions and we will calculate the required gallons!',
  'interior': 'For interior walls, I recommend our Premium Interior Paint collection. Popular choices include Sage Green, Cloud White, and Ocean Breeze. What room are you painting?',
  'exterior': 'Our Exterior Paints are weather-resistant and durable. They withstand harsh conditions while maintaining vibrant colors. Popular options include Stone Gray and Forest Green.',
  'color': 'We have over 100 premium colors! Use our Color Visualizer to see how different shades look in real rooms. What mood are you trying to create?',
  'price': 'Our paints range from $30-$80 per gallon depending on the type and finish. Premium paints offer better coverage and durability.',
  'coverage': 'One gallon typically covers 350-400 square feet with one coat. For best results, we recommend two coats.',
  'finish': 'We offer 5 finishes: Matte (no shine), Eggshell (slight sheen), Satin (smooth finish), Semi-Gloss (light shine), and Gloss (high shine). Matte is great for bedrooms, Semi-Gloss for kitchens and bathrooms.',
  'default': 'Thank you for your question! For specific inquiries, please contact our support team at support@colorcraft.com or call 1-800-PAINT-US. Is there anything else I can help with?'
};

export function ChatbotProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'bot',
      message: 'Hi! I am your ColorCraft assistant. Ask me about paint colors, coverage, shipping, or anything else!',
      timestamp: new Date()
    }
  ]);
  const [isOpen, setIsOpen] = useState(false);

  const addMessage = (message: string, type: 'user' | 'bot') => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      type,
      message,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);

    // Auto-respond to user messages
    if (type === 'user') {
      setTimeout(() => {
        const response = getBotResponse(message);
        const botMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          type: 'bot',
          message: response,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
      }, 600);
    }
  };

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    for (const [key, response] of Object.entries(BOT_RESPONSES)) {
      if (lowerMessage.includes(key)) {
        return response;
      }
    }
    
    return BOT_RESPONSES['default'];
  };

  const toggleChat = () => setIsOpen(prev => !prev);
  const closeChat = () => setIsOpen(false);

  return (
    <ChatbotContext.Provider value={{
      messages,
      isOpen,
      addMessage,
      toggleChat,
      closeChat
    }}>
      {children}
    </ChatbotContext.Provider>
  );
}

export function useChatbot() {
  const context = useContext(ChatbotContext);
  if (context === undefined) {
    throw new Error('useChatbot must be used within a ChatbotProvider');
  }
  return context;
}
