import React, { createContext, useContext, useState, useCallback } from "react";
import { MenuItem } from "@/data/menu";
import { getRecommendations } from "@/data/recommendations";
import { toast } from "sonner";

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export type OrderStatus = "placed" | "preparing" | "out_for_delivery" | "delivered";

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: Date;
  isVoiceOrder: boolean;
}

interface CartContextType {
  cart: CartItem[];
  orders: Order[];
  addToCart: (item: MenuItem, quantity?: number, fromVoice?: boolean) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  placeOrder: (isVoice?: boolean) => Order | null;
  cancelOrder: (orderId: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  const addToCart = useCallback((item: MenuItem, quantity = 1, fromVoice = false) => {
    setCart(prev => {
      const existing = prev.find(c => c.item.id === item.id);
      const updated = existing
        ? prev.map(c => c.item.id === item.id ? { ...c, quantity: c.quantity + quantity } : c)
        : [...prev, { item, quantity }];

      // Show recommendations after a short delay
      setTimeout(() => {
        const cartIds = updated.map(c => c.item.id);
        const recs = getRecommendations(item.id, cartIds);
        if (recs.length > 0) {
          toast(recs[0].reason, {
            description: recs.map(r => `${r.item.name} · $${r.item.price.toFixed(2)}`).join("  |  "),
            duration: 5000,
            action: {
              label: `Add ${recs[0].item.name}`,
              onClick: () => addToCart(recs[0].item),
            },
          });
        }
      }, 800);

      return updated;
    });
    toast.success(`${fromVoice ? "🎤 " : ""}Added ${quantity}x ${item.name} to cart`);
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setCart(prev => prev.filter(c => c.item.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(c => c.item.id !== itemId));
    } else {
      setCart(prev => prev.map(c => c.item.id === itemId ? { ...c, quantity } : c));
    }
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartTotal = cart.reduce((sum, c) => sum + c.item.price * c.quantity, 0);
  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);

  const placeOrder = useCallback((isVoice = false) => {
    if (cart.length === 0) return null;
    const order: Order = {
      id: `ORD-${Date.now().toString(36).toUpperCase()}`,
      items: [...cart],
      total: cartTotal,
      status: "placed",
      createdAt: new Date(),
      isVoiceOrder: isVoice,
    };
    setOrders(prev => [order, ...prev]);
    setCart([]);
    toast.success(`Order ${order.id} placed!`);

    // Simulate order progression
    setTimeout(() => setOrders(prev => prev.map(o => o.id === order.id ? { ...o, status: "preparing" } : o)), 5000);
    setTimeout(() => setOrders(prev => prev.map(o => o.id === order.id ? { ...o, status: "out_for_delivery" } : o)), 15000);
    setTimeout(() => setOrders(prev => prev.map(o => o.id === order.id ? { ...o, status: "delivered" } : o)), 30000);

    return order;
  }, [cart, cartTotal]);

  const cancelOrder = useCallback((orderId: string) => {
    setOrders(prev => prev.filter(o => o.id !== orderId));
    toast.success("Order cancelled");
  }, []);

  return (
    <CartContext.Provider value={{ cart, orders, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount, placeOrder, cancelOrder }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
