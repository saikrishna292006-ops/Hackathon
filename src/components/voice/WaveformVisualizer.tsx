import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface WaveformVisualizerProps {
  isActive: boolean;
  barCount?: number;
}

export function WaveformVisualizer({ isActive, barCount = 32 }: WaveformVisualizerProps) {
  const [bars, setBars] = useState<number[]>(Array(barCount).fill(0.1));

  useEffect(() => {
    if (!isActive) {
      setBars(Array(barCount).fill(0.1));
      return;
    }

    const interval = setInterval(() => {
      setBars(
        Array(barCount)
          .fill(0)
          .map(() => 0.1 + Math.random() * 0.9)
      );
    }, 80);

    return () => clearInterval(interval);
  }, [isActive, barCount]);

  return (
    <div className="flex items-center justify-center gap-[2px] h-16 px-4">
      {bars.map((height, i) => (
        <motion.div
          key={i}
          className="w-[3px] rounded-full bg-primary"
          animate={{
            height: `${height * 100}%`,
            opacity: isActive ? 0.4 + height * 0.6 : 0.15,
          }}
          transition={{ duration: 0.1, ease: "easeOut" }}
          style={{
            background: isActive
              ? `linear-gradient(to top, hsl(175 80% 50% / ${0.5 + height * 0.5}), hsl(155 70% 45% / ${0.3 + height * 0.7}))`
              : "hsl(var(--muted-foreground) / 0.2)",
          }}
        />
      ))}
    </div>
  );
}
