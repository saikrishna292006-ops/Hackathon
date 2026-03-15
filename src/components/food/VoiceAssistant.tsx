// import { useState } from "react";
// import { Mic, MicOff, X, MessageCircle, ChevronDown, Send, AlertCircle, Loader2 } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useVoiceRecognition, VoiceStatus } from "@/hooks/useVoiceRecognition";
// import { cn } from "@/lib/utils";

// function StatusIndicator({ status }: { status: VoiceStatus }) {
//   switch (status) {
//     case "listening":
//       return (
//         <div className="flex items-center gap-2 text-xs text-primary">
//           <span className="relative flex h-2.5 w-2.5">
//             <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
//             <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
//           </span>
//           Listening... speak now
//         </div>
//       );
//     case "processing":
//       return (
//         <div className="flex items-center gap-2 text-xs text-muted-foreground">
//           <Loader2 className="w-3 h-3 animate-spin" />
//           Processing your command...
//         </div>
//       );
//     case "error":
//       return (
//         <div className="flex items-center gap-2 text-xs text-destructive">
//           <AlertCircle className="w-3 h-3" />
//           Voice unavailable
//         </div>
//       );
//     default:
//       return <span className="text-xs text-muted-foreground">Tap mic or type a command</span>;
//   }
// }

// export function VoiceAssistant() {
//   const [expanded, setExpanded] = useState(false);
//   const [textInput, setTextInput] = useState("");
//   const { isListening, status, transcript, confidence, messages, errorMessage, startListening, stopListening, processTextInput } = useVoiceRecognition();

//   const handleTextSubmit = () => {
//     if (!textInput.trim()) return;
//     processTextInput(textInput.trim());
//     setTextInput("");
//   };

//   return (
//     <>
//       {/* Floating mic button */}
//       <motion.button
//         whileTap={{ scale: 0.9 }}
//         onClick={() => setExpanded(true)}
//         className={cn(
//           "fixed bottom-6 right-6 z-30 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-colors",
//           "bg-primary text-primary-foreground hover:bg-primary/90",
//           isListening && "voice-active"
//         )}
//         style={{ display: expanded ? "none" : "flex" }}
//       >
//         <Mic className="w-6 h-6" />
//       </motion.button>

//       {/* Expanded voice panel */}
//       <AnimatePresence>
//         {expanded && (
//           <motion.div
//             initial={{ y: "100%", opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             exit={{ y: "100%", opacity: 0 }}
//             transition={{ type: "spring", damping: 25, stiffness: 200 }}
//             className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border rounded-t-2xl shadow-2xl max-h-[70vh] flex flex-col lg:right-6 lg:left-auto lg:bottom-6 lg:w-[400px] lg:rounded-2xl lg:border"
//           >
//             {/* Header */}
//             <div className="flex items-center justify-between p-4 border-b border-border">
//               <div className="flex items-center gap-2">
//                 <MessageCircle className="w-5 h-5 text-primary" />
//                 <h3 className="font-semibold text-card-foreground">Voice Assistant</h3>
//                 {confidence > 0 && (
//                   <span className="text-xs bg-secondary text-muted-foreground px-2 py-0.5 rounded-full">
//                     {Math.round(confidence * 100)}%
//                   </span>
//                 )}
//               </div>
//               <button onClick={() => { stopListening(); setExpanded(false); }} className="p-1 rounded-lg hover:bg-secondary text-muted-foreground">
//                 <ChevronDown className="w-5 h-5" />
//               </button>
//             </div>

//             {/* Messages */}
//             <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[200px] max-h-[400px]">
//               {messages.map(msg => (
//                 <div key={msg.id} className={cn("flex", msg.type === "user" ? "justify-end" : "justify-start")}>
//                   <div className={cn(
//                     "max-w-[80%] px-3 py-2 rounded-2xl text-sm",
//                     msg.type === "user"
//                       ? "bg-primary text-primary-foreground rounded-br-md"
//                       : "bg-secondary text-secondary-foreground rounded-bl-md"
//                   )}>
//                     {msg.text}
//                   </div>
//                 </div>
//               ))}
//               {transcript && (
//                 <div className="flex justify-end">
//                   <div className="max-w-[80%] px-3 py-2 rounded-2xl text-sm bg-primary/20 text-primary rounded-br-md italic">
//                     {transcript}...
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* Error message */}
//             {errorMessage && (
//               <div className="mx-4 mb-2 p-2.5 bg-destructive/10 text-destructive text-xs rounded-lg flex items-start gap-2">
//                 <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
//                 {errorMessage}
//               </div>
//             )}

//             {/* Controls */}
//             <div className="p-4 border-t border-border space-y-3">
//               {/* Status */}
//               <div className="flex justify-center">
//                 <StatusIndicator status={status} />
//               </div>

//               {/* Mic + Text input row */}
//               <div className="flex items-center gap-3">
//                 <button
//                   onClick={isListening ? stopListening : startListening}
//                   className={cn(
//                     "w-12 h-12 rounded-full flex items-center justify-center transition-all shrink-0",
//                     isListening
//                       ? "bg-destructive text-destructive-foreground voice-active"
//                       : "bg-primary text-primary-foreground hover:bg-primary/90"
//                   )}
//                 >
//                   {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
//                 </button>

//                 {/* Text input fallback */}
//                 <div className="flex-1 flex gap-2">
//                   <input
//                     type="text"
//                     value={textInput}
//                     onChange={e => setTextInput(e.target.value)}
//                     onKeyDown={e => e.key === "Enter" && handleTextSubmit()}
//                     placeholder="Type a command..."
//                     className="flex-1 px-3 py-2 rounded-xl bg-secondary text-secondary-foreground text-sm placeholder:text-muted-foreground border-0 outline-none focus:ring-2 focus:ring-primary/30"
//                   />
//                   <button
//                     onClick={handleTextSubmit}
//                     disabled={!textInput.trim()}
//                     className="p-2 rounded-xl bg-primary text-primary-foreground disabled:opacity-40 hover:bg-primary/90 transition-colors"
//                   >
//                     <Send className="w-4 h-4" />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>    
//   );
// }
import { useVoiceOrderSystem } from "../../hooks/useVoiceOrderSystem";
import { VoiceButton } from "../voice/VoiceButton";
import { ConversationPanel } from "../voice/ConversationPanel";
import { IntentDisplay } from "../voice/IntentDisplay";
import { menuItems } from "@/data/menu";
import { useCart } from "@/context/CartContext";
const { addToCart } = useCart();

function findMenuItem(text: string) {
  const lowerText = text.toLowerCase();

  return menuItems.find(item =>
    lowerText.includes(item.name.toLowerCase())
  );
}

function extractQuantity(text: string) {
  const numbers: any = {
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5
  };

  for (const word in numbers) {
    if (text.includes(word)) return numbers[word];
  }

  return 1;
}
export function VoiceAssistant() {

  const {
    transcript,
    interimTranscript,
    isListening,
    isSupported,
    isProcessing,
    conversationHistory,
    lastResult,
    startListening,
    stopListening
  } = useVoiceOrderSystem();

  return (
    <div>

      <VoiceButton
        isListening={isListening}
        isProcessing={isProcessing}
        isSupported={isSupported}
        onStart={startListening}
        onStop={stopListening}
      />

      <IntentDisplay
        result={lastResult}
        isProcessing={isProcessing}
      />

      <ConversationPanel
        messages={conversationHistory}
        interimTranscript={interimTranscript}
        isListening={isListening}
      />

      <p>{transcript}</p>

    </div>
  );
}