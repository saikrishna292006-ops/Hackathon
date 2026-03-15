import { motion } from "framer-motion";
import { Mic, MicOff, Loader2 } from "lucide-react";

interface VoiceButtonProps {
  isListening: boolean;
  isProcessing: boolean;
  isSupported: boolean;
  onStart: () => void;
  onStop: () => void;
}

export function VoiceButton({ isListening, isProcessing, isSupported, onStart, onStop }: VoiceButtonProps) {
  const handleClick = () => {
    if (isProcessing) return;
    if (isListening) {
      onStop();
    } else {
      onStart();
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <motion.button
        onClick={handleClick}
        disabled={!isSupported || isProcessing}
        className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
          isListening
            ? "bg-primary/20 glow-border"
            : isProcessing
            ? "bg-secondary"
            : "bg-secondary hover:bg-secondary/80"
        } disabled:opacity-50 disabled:cursor-not-allowed`}
        whileHover={{ scale: isProcessing ? 1 : 1.05 }}
        whileTap={{ scale: isProcessing ? 1 : 0.95 }}
        animate={isListening ? { boxShadow: [
          "0 0 20px hsl(175 80% 50% / 0.2)",
          "0 0 40px hsl(175 80% 50% / 0.4)",
          "0 0 20px hsl(175 80% 50% / 0.2)",
        ] } : {}}
        transition={isListening ? { duration: 2, repeat: Infinity } : {}}
      >
        {/* Outer pulse rings when listening */}
        {isListening && (
          <>
            <motion.div
              className="absolute inset-0 rounded-full border border-primary/30"
              animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <motion.div
              className="absolute inset-0 rounded-full border border-primary/20"
              animate={{ scale: [1, 2], opacity: [0.4, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
            />
          </>
        )}

        {isProcessing ? (
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
        ) : isListening ? (
          <MicOff className="w-10 h-10 text-primary" />
        ) : (
          <Mic className="w-10 h-10 text-muted-foreground" />
        )}
      </motion.button>

      <p className="text-sm text-muted-foreground font-mono">
        {!isSupported
          ? "Use Chrome for voice"
          : isProcessing
          ? "Processing..."
          : isListening
          ? "Listening... tap to stop"
          : "Tap to speak"}
      </p>
    </div>
  );
}
