import { Plus } from "lucide-react";
import { Recommendation } from "@/data/recommendations";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

export function RecommendationToast({ recommendations }: { recommendations: Recommendation[] }) {
  const { addToCart } = useCart();

  if (recommendations.length === 0) return null;

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-muted-foreground">{recommendations[0].reason}</p>
      <div className="flex gap-2">
        {recommendations.map(rec => (
          <button
            key={rec.item.id}
            onClick={() => {
              addToCart(rec.item);
              toast.dismiss();
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-secondary hover:bg-secondary/80 rounded-lg text-xs font-medium text-secondary-foreground transition-colors"
          >
            <Plus className="w-3 h-3" />
            {rec.item.name} · ${rec.item.price.toFixed(2)}
          </button>
        ))}
      </div>
    </div>
  );
}
