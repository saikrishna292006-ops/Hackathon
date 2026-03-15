import { ShoppingBag, Search, MapPin } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Link } from "react-router-dom";

export function CustomerHeader({ onCartOpen, onSearch }: { onCartOpen: () => void; onSearch: (q: string) => void }) {
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-20 bg-card/90 backdrop-blur-md border-b border-border">
      <div className="container max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">AI</span>
              </div>
              <span className="font-bold text-lg text-foreground hidden sm:block">VAOM</span>
            </Link>
            <div className="hidden sm:flex items-center gap-1 text-sm text-muted-foreground ml-3">
              <MapPin className="w-3.5 h-3.5" />
              <span>Delivering to <strong className="text-foreground">Current Location</strong></span>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-1 max-w-md">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search menu..."
                onChange={e => onSearch(e.target.value)}
                className="w-full h-10 pl-9 pr-4 rounded-full bg-secondary border-none text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/admin" className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
              Admin
            </Link>
            <button onClick={onCartOpen} className="relative p-2 rounded-full hover:bg-secondary transition-colors">
              <ShoppingBag className="w-5 h-5 text-foreground" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
