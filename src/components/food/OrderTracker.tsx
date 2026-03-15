import { Check, Clock, ChefHat, Truck, Package } from "lucide-react";
import { Order, OrderStatus } from "@/context/CartContext";
import { cn } from "@/lib/utils";

const steps: { status: OrderStatus; label: string; icon: React.ElementType }[] = [
  { status: "placed", label: "Placed", icon: Package },
  { status: "preparing", label: "Preparing", icon: ChefHat },
  { status: "out_for_delivery", label: "On the way", icon: Truck },
  { status: "delivered", label: "Delivered", icon: Check },
];

const statusIndex = (s: OrderStatus) => steps.findIndex(st => st.status === s);

export function OrderTracker({ order }: { order: Order }) {
  const currentIdx = statusIndex(order.status);

  return (
    <div className="bg-card border border-border rounded-xl p-4 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="font-semibold text-card-foreground">{order.id}</h4>
          <p className="text-xs text-muted-foreground">
            {order.items.map(i => `${i.quantity}x ${i.item.name}`).join(", ")}
          </p>
        </div>
        <span className="text-sm font-semibold text-card-foreground">${order.total.toFixed(2)}</span>
      </div>

      <div className="flex items-center justify-between relative">
        {/* Progress line */}
        <div className="absolute top-4 left-4 right-4 h-0.5 bg-secondary">
          <div
            className="h-full bg-primary transition-all duration-700"
            style={{ width: `${(currentIdx / (steps.length - 1)) * 100}%` }}
          />
        </div>

        {steps.map((step, i) => {
          const done = i <= currentIdx;
          const active = i === currentIdx;
          return (
            <div key={step.status} className="flex flex-col items-center relative z-10">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center transition-colors",
                done ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground",
                active && "ring-2 ring-primary/30"
              )}>
                <step.icon className="w-4 h-4" />
              </div>
              <span className={cn("text-xs mt-1.5", done ? "text-primary font-medium" : "text-muted-foreground")}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
