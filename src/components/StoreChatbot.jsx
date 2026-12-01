import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Sparkles, ShoppingCart, Bot } from "lucide-react";
import { generateStoreReply } from "../utils/chatbotEngine";

const QUICK_PROMPTS = [
  "Recommend top products",
  "Items under $100",
  "Shipping policy",
  "Track ORD-1001",
];

export default function StoreChatbot({ products, orders, onAddToCart, onViewProduct }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! I'm your Lumière Store Assistant. Ask me about products, prices, recommendations, or track an order.",
      products: [],
    },
  ]);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isOpen]);

  const sendMessage = (textToSend) => {
    const clean = textToSend.trim();
    if (!clean) return;

    setMessages((prev) => [...prev, { role: "user", text: clean, products: [] }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const reply = generateStoreReply(clean, products, orders);
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: reply.text, products: reply.products || [] },
      ]);
      setIsTyping(false);
    }, 550);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {isOpen ? (
        <div className="w-[350px] sm:w-[380px] h-[520px] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
          <div className="px-5 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold leading-tight">Lumière Assistant</h3>
                <p className="text-[11px] text-indigo-100 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                  Store Specialist • Online
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full hover:bg-white/20 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/70">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-indigo-600 text-white rounded-br-sm"
                      : "bg-white text-slate-700 border border-slate-200/80 rounded-bl-sm shadow-xs"
                  }`}
                >
                  {msg.text.split("**").map((part, idx) =>
                    idx % 2 === 1 ? (
                      <strong key={idx}>{part}</strong>
                    ) : (
                      <span key={idx}>{part}</span>
                    )
                  )}
                </div>

                {msg.products?.length > 0 && (
                  <div className="mt-2 w-[88%] space-y-2">
                    {msg.products.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center gap-2.5 p-2 rounded-xl bg-white border border-slate-200 shadow-xs"
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          onClick={() => onViewProduct(p)}
                          className="w-11 h-11 rounded-lg object-cover cursor-pointer"
                        />
                        <div className="flex-1 min-w-0">
                          <p
                            onClick={() => onViewProduct(p)}
                            className="text-xs font-semibold text-slate-800 truncate cursor-pointer hover:text-indigo-600"
                          >
                            {p.name}
                          </p>
                          <p className="text-xs font-bold text-indigo-600">
                            $${p.price.toFixed(2)}
                          </p>
                        </div>
                        <button
                          onClick={() => onAddToCart(p)}
                          className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white transition cursor-pointer"
                          title="Add to cart"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-1.5 px-3.5 py-2.5 bg-white border border-slate-200 rounded-2xl w-fit">
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:300ms]" />
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                className="shrink-0 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-medium hover:bg-indigo-100 transition cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-slate-100 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about products, prices..."
              className="flex-1 px-3.5 py-2 rounded-full bg-slate-100 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-indigo-500/30"
            />
            <button
              type="submit"
              className="p-2.5 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-5 py-3.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold text-sm shadow-xl shadow-indigo-300/60 hover:scale-105 transition cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>Store Assistant</span>
          <MessageCircle className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
