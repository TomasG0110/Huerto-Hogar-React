import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  nombre: string;
  rut: string;
  email: string;
  tel: string;
}

interface CartItem {
  [codigo: string]: number;
}

interface AppContextType {
  cart: CartItem;
  setCart: (cart: CartItem) => void;
  user: User | null;
  setUser: (user: User | null) => void;
  addToCart: (codigo: string) => void;
  removeFromCart: (codigo: string) => void;
  updateCartItem: (codigo: string, quantity: number) => void;
  clearCart: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem>({});
  const [user, setUser] = useState<User | null>(null);

  // Cargar estado inicial desde localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    const savedSession = localStorage.getItem('session');
    const savedUsers = localStorage.getItem('users');
    
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
    
    if (savedSession && savedUsers) {
      const session = JSON.parse(savedSession);
      const users = JSON.parse(savedUsers);
      if (session.email && users[session.email]) {
        setUser(users[session.email]);
      }
    }
  }, []);

  // Persistir cambios en localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (codigo: string) => {
    setCart(prev => ({
      ...prev,
      [codigo]: (prev[codigo] || 0) + 1
    }));
  };

  const removeFromCart = (codigo: string) => {
    setCart(prev => {
      const newCart = { ...prev };
      delete newCart[codigo];
      return newCart;
    });
  };

  const updateCartItem = (codigo: string, quantity: number) => {
    setCart(prev => ({
      ...prev,
      [codigo]: quantity
    }));
  };

  const clearCart = () => {
    setCart({});
  };

  return (
    <AppContext.Provider value={{
      cart,
      setCart,
      user,
      setUser,
      addToCart,
      removeFromCart,
      updateCartItem,
      clearCart
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}