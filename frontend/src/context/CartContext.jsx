import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

const CART_STORAGE_KEY = 'legitmacy_wear_cart_v1';
const ORDERS_STORAGE_KEY = 'legitmacy_wear_orders_v1';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota or private mode errors
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota or private mode errors
    }
  }, [orders]);

  const addToCart = (product, size = 'M', quantity = 1) => {
    if (!product || !product.id) return;
    const safeQty = Math.max(1, Number(quantity) || 1);
    const chosenSize = size || product.sizes?.[0] || 'M';

    setItems((prev) => {
      const idx = prev.findIndex(
        (entry) => String(entry.id) === String(product.id) && entry.size === chosenSize
      );
      if (idx > -1) {
        return prev.map((entry, i) =>
          i === idx ? { ...entry, quantity: entry.quantity + safeQty } : entry
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: Number(product.price) || 0,
          image: product.image || '',
          category: product.category || 'Apparel',
          size: chosenSize,
          quantity: safeQty,
        },
      ];
    });
  };

  const removeFromCart = (id, size) => {
    setItems((prev) =>
      prev.filter(
        (entry) => !(String(entry.id) === String(id) && (size === undefined || entry.size === size))
      )
    );
  };

  const updateQuantity = (id, size, quantity) => {
    const nextQty = Number(quantity) || 0;
    if (nextQty <= 0) {
      removeFromCart(id, size);
      return;
    }
    setItems((prev) =>
      prev.map((entry) =>
        String(entry.id) === String(id) && (size === undefined || entry.size === size)
          ? { ...entry, quantity: nextQty }
          : entry
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const recordOrder = (orderPayload) => {
    const newOrder = {
      id: `LW-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      ...orderPayload,
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const itemCount = useMemo(
    () => items.reduce((sum, entry) => sum + (Number(entry.quantity) || 0), 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, entry) => sum + (Number(entry.price) || 0) * (Number(entry.quantity) || 0), 0),
    [items]
  );

  const value = {
    items,
    orders,
    itemCount,
    subtotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    recordOrder,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
};
