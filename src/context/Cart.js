import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';

const CartContext = createContext(null);
const useCart = () => useContext(CartContext);

function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = useCallback((item) => {
    console.log('adding:', item.title);
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  }, []);

  const count = useMemo(() => cart.reduce((sum, c) => sum + c.qty, 0), [cart]);

  return (
    <CartContext.Provider value={{ cart, addToCart, count }}>
      {children}
    </CartContext.Provider>
  );
}

export { CartProvider, useCart };