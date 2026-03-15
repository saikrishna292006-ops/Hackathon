import { ShoppingBag, Minus, Plus, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export function CartPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { cart, cartTotal, cartCount, updateQuantity, removeFromCart, placeOrder } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-card border-l border-border z-50 flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <h2 className="font-semibold text-card-foreground">Your Cart ({cartCount})</h2>
              </div>
              <button onClick={onClose} className="p-1 rounded-lg hover:bg-secondary text-muted-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>Your cart is empty</p>
                  <p className="text-sm mt-1">Try voice ordering — say "Add 2 pizzas"</p>
                </div>
              ) : (
                cart.map(({ item, quantity }) => (
                  <div key={item.id} className="flex gap-3 p-3 bg-secondary/50 rounded-xl">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm text-card-foreground truncate">{item.name}</h4>
                      <p className="text-sm font-semibold text-primary mt-1">${(item.price * quantity).toFixed(2)}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <button onClick={() => updateQuantity(item.id, quantity - 1)} className="p-1 rounded-md hover:bg-secondary text-muted-foreground">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-sm font-medium text-card-foreground w-5 text-center">{quantity}</span>
                        <button onClick={() => updateQuantity(item.id, quantity + 1)} className="p-1 rounded-md hover:bg-secondary text-muted-foreground">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => removeFromCart(item.id)} className="p-1 rounded-md hover:bg-destructive/10 text-destructive ml-auto">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-4 border-t border-border space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-card-foreground">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery Fee</span>
                  <span className="font-medium text-success">Free</span>
                </div>
                <div className="flex justify-between font-semibold text-lg border-t border-border pt-3">
                  <span className="text-card-foreground">Total</span>
                  <span className="text-card-foreground">${cartTotal.toFixed(2)}</span>
                </div>
                <Button className="w-full h-12 text-base font-semibold rounded-xl" onClick={() => { placeOrder(); onClose(); }}>
                  Place Order — ${cartTotal.toFixed(2)}
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
