import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import {
  Sparkles,
  Send,
  X,
  Bot,
  User,
  ShieldCheck,
  ChevronRight,
  HelpCircle,
} from "lucide-react";

interface Message {
  sender: "user" | "ai";
  text: string;
  time: string;
}

interface AIConsultantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestQuote: () => void;
}

export const AIConsultantModal: React.FC<AIConsultantModalProps> = ({
  isOpen,
  onClose,
  onRequestQuote,
}) => {
  const { language } = useLanguage();

  const [inputQuery, setInputQuery] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "ai",
      text:
        language === "fr"
          ? "Bonjour ! Je suis le Consultant IA en Ingénierie d'ELYGON. Comment puis-ci vous aider aujourd'hui ? (Analyse de sol, calculs de structures, approvisionnement en matériaux, menuiserie aluminium, etc.)"
          : "Hello! I am ELYGON's AI Architectural & Engineering Technical Consultant. How can I assist you with your construction or procurement planning today?",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const quickPrompts = [
    "Recommend foundation specs for coastal soil in Conakry",
    "What aluminum profile thickness is required for high-wind facades?",
    "Estimate timeline for a 3-storey office building in Kaloum",
    "Compare local vs imported steel rebar specs & corrosion resistance",
  ];

  const handleSend = async (queryText?: string) => {
    const query = queryText || inputQuery;
    if (!query.trim()) return;

    const userMsg: Message = {
      sender: "user",
      text: query,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!queryText) setInputQuery("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/ai-consultant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, language }),
      });

      const data = await response.json();
      const aiReply =
        data.reply ||
        "Thank you for your engineering inquiry. ELYGON recommends scheduling an on-site technical audit with our chief structural engineer.";

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: aiReply,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text:
            "ELYGON Technical Server Note: All engineered structures require certified soil tests and licensed structural design review. Our senior engineers in Kaloum are available for direct review.",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-fadeIn">
      <div className="bg-slate-900 border border-emerald-800/80 max-w-2xl w-full rounded-xl shadow-2xl flex flex-col h-[600px] overflow-hidden text-white">
        {/* Header */}
        <div className="bg-[#052B20] p-4 border-b border-emerald-900 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-emerald-800 rounded flex items-center justify-center text-emerald-300 border border-emerald-600">
              <Sparkles className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                <span>ELYGON Engineering AI Consultant</span>
                <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-800 font-mono">
                  GEMINI ONLINE
                </span>
              </h3>
              <p className="text-[11px] text-slate-400">
                Architectural, Structural & Sourcing Technical Advisor
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-950/90">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.sender === "ai" && (
                <div className="w-8 h-8 rounded-full bg-emerald-950 text-emerald-400 flex items-center justify-center border border-emerald-800 shrink-0 text-xs">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[80%] rounded-lg p-3.5 text-xs leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-[#8B1E24] text-white"
                    : "bg-slate-800 text-slate-200 border border-slate-700"
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>
                <div className="text-[9px] opacity-60 text-right mt-1 font-mono">
                  {msg.time}
                </div>
              </div>

              {msg.sender === "user" && (
                <div className="w-8 h-8 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center border border-slate-700 shrink-0 text-xs">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-emerald-400 italic bg-slate-900 p-3 rounded border border-slate-800 max-w-[200px]">
              <Sparkles className="w-3.5 h-3.5 animate-spin text-emerald-300" />
              <span>Analyzing CAD & Code Specs...</span>
            </div>
          )}
        </div>

        {/* Quick Prompts Bar */}
        <div className="p-2.5 bg-slate-900 border-t border-slate-800 overflow-x-auto flex gap-2 scrollbar-none">
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] px-2.5 py-1 rounded border border-slate-700 whitespace-nowrap shrink-0 transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask about materials, structural design, welding specs, budgets..."
            className="flex-1 bg-slate-950 border border-slate-700 text-xs text-white rounded p-2.5 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
          <button
            onClick={() => handleSend()}
            disabled={isLoading || !inputQuery.trim()}
            className="bg-emerald-700 hover:bg-emerald-600 disabled:opacity-50 text-white px-4 py-2.5 rounded font-bold text-xs flex items-center gap-1 transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Modal Footer CTA */}
        <div className="p-3 bg-emerald-950 text-slate-300 border-t border-emerald-900 flex items-center justify-between text-[11px]">
          <span>Need formal stamped engineering drawings?</span>
          <button
            onClick={() => {
              onClose();
              onRequestQuote();
            }}
            className="text-emerald-300 hover:text-white font-bold underline flex items-center gap-1"
          >
            <span>Request Formal Quote</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
