import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ConversationPanelProps {
  messages: Message[];
  interimTranscript: string;
  isListening: boolean;
}

export function ConversationPanel({ messages, interimTranscript, isListening }: ConversationPanelProps) {
  return (
    <div className="glass-panel rounded-xl p-4 h-64 overflow-y-auto flex flex-col gap-3">
      <div className="flex items-center gap-2 mb-1">
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
          Conversation
        </span>
      </div>

      {messages.length === 0 && !isListening && (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground text-sm italic">
            Say something like "Order two burgers and a cola"
          </p>
        </div>
      )}

      {messages.map((msg, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
        >
          {msg.role === "assistant" && (
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
              <Bot className="w-3.5 h-3.5 text-primary" />
            </div>
          )}
          <div
            className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
              msg.role === "user"
                ? "bg-primary/15 text-foreground"
                : "bg-secondary text-secondary-foreground"
            }`}
          >
            {msg.content}
          </div>
          {msg.role === "user" && (
            <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
              <User className="w-3.5 h-3.5 text-accent" />
            </div>
          )}
        </motion.div>
      ))}

      {isListening && interimTranscript && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex gap-2 justify-end"
        >
          <div className="max-w-[80%] rounded-lg px-3 py-2 text-sm bg-primary/10 text-muted-foreground italic border border-primary/20">
            {interimTranscript}...
          </div>
        </motion.div>
      )}
    </div>
  );
}
