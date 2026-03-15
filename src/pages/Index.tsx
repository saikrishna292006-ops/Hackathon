import { useState, useMemo } from "react";
import { menuItems, Category } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import { CustomerHeader } from "@/components/food/CustomerHeader";
import { CategoryFilter } from "@/components/food/CategoryFilter";
import { FoodCard } from "@/components/food/FoodCard";
import { CartPanel } from "@/components/food/CartPanel";
import { VoiceAssistant } from "@/components/food/VoiceAssistant";
import { OrderTracker } from "@/components/food/OrderTracker";

const Index = () => {
  const [category, setCategory] = useState<Category>("All");
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const { orders } = useCart();

  const activeOrders = orders.filter(o => o.status !== "delivered");

  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      const matchCat = category === "All" || item.category === category;
      const matchSearch = !search || item.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [category, search]);

  return (
    <div className="min-h-screen bg-background">
      <CustomerHeader onCartOpen={() => setCartOpen(true)} onSearch={setSearch} />

      <main className="container max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* Active Orders */}
        {activeOrders.length > 0 && (
          <section className="space-y-3">
            <h2 className="font-semibold text-lg text-foreground">Active Orders</h2>
            {activeOrders.map(order => (
              <OrderTracker key={order.id} order={order} />
            ))}
          </section>
        )}

        {/* Categories */}
        <CategoryFilter active={category} onSelect={setCategory} />

        {/* Menu Grid */}
        <section>
          <h2 className="font-semibold text-lg text-foreground mb-4">
            {category === "All" ? "All Items" : category}
            <span className="text-sm text-muted-foreground font-normal ml-2">({filteredItems.length} items)</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredItems.map((item, i) => (
              <FoodCard key={item.id} item={item} index={i} />
            ))}
          </div>
          {filteredItems.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
              <p className="text-lg">No items found</p>
              <p className="text-sm mt-1">Try a different category or search term</p>
            </div>
          )}
        </section>
      </main>

      <CartPanel open={cartOpen} onClose={() => setCartOpen(false)} />
      <VoiceAssistant />
    </div>
  );
};

export default Index;
