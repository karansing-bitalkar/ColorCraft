import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem, Paint } from '../types';
import { useAuth } from './AuthContext';

interface CartContextType {
  cart: CartItem[];
  addToCart: (paint: Paint) => void;
  removeFromCart: (paintId: string) => void;
  updateQuantity: (paintId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      const savedCart = localStorage.getItem('colorcraft_cart');
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } else {
      setCart([]);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated && cart.length > 0) {
      localStorage.setItem('colorcraft_cart', JSON.stringify(cart));
    }
  }, [cart, isAuthenticated]);

  const addToCart = (paint: Paint) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.paint.id === paint.id);
      if (existing) {
        return prevCart.map(item =>
          item.paint.id === paint.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { paint, quantity: 1 }];
    });
  };

  const removeFromCart = (paintId: string) => {
    setCart(prevCart => prevCart.filter(item => item.paint.id !== paintId));
  };

  const updateQuantity = (paintId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(paintId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.paint.id === paintId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('colorcraft_cart');
  };

  const cartTotal = cart.reduce((total, item) => total + item.paint.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
