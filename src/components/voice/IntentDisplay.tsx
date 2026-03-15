import { motion } from "framer-motion";
import { VoiceIntentResult } from "@/hooks/useVoiceOrderSystem";
import { Sparkles, TrendingUp } from "lucide-react";

interface IntentDisplayProps {
  result: VoiceIntentResult | null;
  isProcessing: boolean;
}

const intentLabels: Record<string, string> = {
  create_order: "🛒 Create Order",
  add_items: "➕ Add Items",
  cancel_order: "❌ Cancel Order",
  track_order: "📍 Track Order",
  list_orders: "📋 List Orders",
  modify_order: "✏️ Modify Order",
  recommend: "💡 Recommendation",
  greeting: "👋 Greeting",
  unknown: "❓ Unknown",
};

export function IntentDisplay({ result, isProcessing }: IntentDisplayProps) {
  if (!result && !isProcessing) return null;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      className="glass-panel rounded-xl p-4 space-y-3"
    >
      {isProcessing ? (
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <span className="text-sm text-muted-foreground">Analyzing intent...</span>
        </div>
      ) : result ? (
        <>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">
              {intentLabels[result.intent] || result.intent}
            </span>
            <div className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-primary" />
              <span className="text-xs font-mono text-primary">
                {Math.round(result.confidence * 100)}%
              </span>
            </div>
          </div>

          {/* Confidence bar */}
          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, hsl(175 80% 50%), hsl(155 70% 45%))`,
              }}
              initial={{ width: 0 }}
              animate={{ width: `${result.confidence * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>

          {/* Items detected */}
          {result.items && result.items.length > 0 && (
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground font-mono">Detected Items:</span>
              {result.items.map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <span className="text-foreground">
                    {item.quantity}x {item.matched_menu_item || item.name}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Recommendations */}
          {result.recommendations && result.recommendations.length > 0 && (
            <div className="space-y-1 pt-2 border-t border-border">
              <div className="flex items-center gap-1 text-xs text-muted-foreground font-mono">
                <Sparkles className="w-3 h-3 text-glow-warning" />
                Suggestions
              </div>
              {result.recommendations.map((rec, i) => (
                <div key={i} className="text-sm text-secondary-foreground">
                  <span className="text-foreground">{rec.name}</span>
                  <span className="text-muted-foreground"> — {rec.reason}</span>
                </div>
              ))}
            </div>
          )}
        </>
      ) : null}
    </motion.div>
  );
}
