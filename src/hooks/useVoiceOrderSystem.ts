import { useState, useCallback, useRef } from "react";
import { useSpeechRecognition } from "./useSpeechRecognition";
import { useTextToSpeech } from "./useTextToSpeech";
import { toast } from "@/hooks/use-toast";

export interface VoiceIntentResult {
  intent: string;
  confidence: number;
  items?: Array<{ name: string; quantity: number; matched_menu_item?: string }>;
  order_number?: number;
  customer_name?: string;
  response_text: string;
  recommendations?: Array<{ name: string; reason: string }>;
}

interface ConversationMessage {
  role: "user" | "assistant";
  content: string;
}

export function useVoiceOrderSystem() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastResult, setLastResult] = useState<VoiceIntentResult | null>(null);
  const [conversationHistory, setConversationHistory] = useState<ConversationMessage[]>([]);
  const [sessionId] = useState(() => crypto.randomUUID());
  const menuItemsRef = useRef<any[]>([]);
  const { speak } = useTextToSpeech();

  const processTranscript = useCallback(async (transcript: string) => {
    if (!transcript.trim()) return;
    setIsProcessing(true);

    try {
      // Fetch menu items if not cached
      if (menuItemsRef.current.length === 0) {
        menuItemsRef.current = [];
      }

      const updatedHistory = [...conversationHistory, { role: "user" as const, content: transcript }];

      const response = await fetch("http://localhost:5000/voice-intent", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    transcript,
    conversation_history: updatedHistory,
    menu_items: menuItemsRef.current,
  }),
});

const data = await response.json();

const result = data as VoiceIntentResult;
setLastResult(result);

      if (!data) {
        const errorMsg = "Sorry, I had trouble processing that. Please try again.";
        toast({ title: "Processing Error", description: errorMsg, variant: "destructive" });
        speak(errorMsg);
        setIsProcessing(false);
        return;
      }

     
      // Update conversation history
      const newHistory = [
        ...updatedHistory,
        { role: "assistant" as const, content: result.response_text },
      ];
      setConversationHistory(prev => [...prev, ...newHistory].slice(-10));


      // Execute order operations based on intent
      await executeIntent(result);

      // Speak the response
      speak(result.response_text);
    } catch (e) {
      console.error("Processing error:", e);
      const errorMsg = "Sorry, I had trouble processing that. Please try again.";
      toast({ title: "Processing Error", description: errorMsg, variant: "destructive" });
      speak(errorMsg);
    } finally {
      setIsProcessing(false);
    }
  }, [conversationHistory, sessionId, speak]);

  const executeIntent = useCallback(async (result: VoiceIntentResult) => {
    switch (result.intent) {
      case "create_order": {
        if (!result.items?.length) break;

        const matchedItems = result.items.map((item) => {
          const menuItem = menuItemsRef.current.find(
            (m) => m.name.toLowerCase() === (item.matched_menu_item || item.name).toLowerCase()
          );
          return {
            ...item,
            menuItem,
            unit_price: menuItem?.price || 0,
          };
        });
      }
      default:
        break;
    }
  }, [sessionId]);

  const speechRecognition = useSpeechRecognition({
    continuous: true,
    interimResults: true,
    onResult: (r) => {
      if (r.isFinal) {
        processTranscript(r.transcript);
        speechRecognition.startListening();
      }
    },
    onError: (err) => {
      toast({ title: "Microphone Error", description: err, variant: "destructive" });
    },
  });

 return {
  ...speechRecognition,
  isProcessing,
  lastResult,
  conversationHistory,
  sessionId,
  processTranscript,

  transcript: speechRecognition.transcript,
  listening: speechRecognition.isListening,
  messages: conversationHistory,
};
}
