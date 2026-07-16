import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, Cpu, Sparkles, RefreshCw, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ChatMessage } from "../types";
// @ts-ignore
import logoUrl from "../assets/images/logo_watts_red_1784236495298.jpg";

export default function WattsAdvisor() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      content: "¡Hola! Soy el **Asistente Técnico Watts AI**, tu consultor experto de **Watts Electric Motors** en Barranquilla. ⚡\n\n¿Tienes alguna duda sobre fallas, mantenimiento preventivo y correctivo, reparaciones, lavado especializado dieléctrico o impermeabilización IP66 de tu moto o bicicleta eléctrica? ¿O te interesa saber cómo realizamos la conversión de motos y bicicletas a gasolina a energía eléctrica limpia? ¡Todos nuestros servicios están disponibles a domicilio! Cuéntame qué necesitas hoy.",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  // Quick suggestion prompts
  const suggestions = [
    { text: "Conversión a Eléctrico (Gasolina a EV)", query: "Quiero convertir mi motocicleta o bicicleta a gasolina en un vehículo eléctrico limpio. ¿Cómo es el proceso de conversión, qué potencia ofrecen y cómo diseñan la batería?" },
    { text: "Mantenimiento Preventivo a Domicilio", query: "¿Cómo funciona el mantenimiento preventivo y correctivo a domicilio en Barranquilla para motos y bicicletas eléctricas?" },
    { text: "Lavado Especializado Dieléctrico", query: "¿Por qué es importante un lavado dieléctrico especializado para vehículos eléctricos y cómo evita daños en controladoras o baterías?" },
    { text: "Impermeabilización IP66 contra lluvias", query: "¿Cómo protegen las motos y bicicletas eléctricas contra charcos y lluvias en Barranquilla? ¿En qué consiste el sellado IP66?" }
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setError(null);
    const userMsg: ChatMessage = {
      role: "user",
      content: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsLoading(true);

    try {
      // Map messages list to matching server payload format
      // Note: We keep the history light to fit context and fast response
      const apiMessages = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content
      }));

      const response = await fetch("/api/ai/advisor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ messages: apiMessages })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Ocurrió un error al procesar tu solicitud.");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          content: data.content,
          timestamp: new Date()
        }
      ]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "No pudimos conectar con los circuitos de Watts AI.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  const resetChat = () => {
    setMessages([
      {
        role: "model",
        content: "¡Diálogo reiniciado! ⚡ Soy tu Asistente Técnico Watts AI. ¿En qué diagnóstico técnico, mantenimiento o consulta de motos y bicicletas eléctricas puedo ayudarte hoy?",
        timestamp: new Date()
      }
    ]);
    setError(null);
  };

  return (
    <>
      {/* Floating Action Button (FAB) with animated neon/pulse rings */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          onClick={() => setIsOpen(true)}
          className="relative group w-14 h-14 bg-red-600 hover:bg-red-500 text-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.5)] cursor-pointer focus:outline-none"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Abrir Watts AI Advisor"
          id="watts-ai-fab"
        >
          {/* Pulsing ring */}
          <span className="absolute -inset-1 rounded-full bg-red-600/30 animate-ping group-hover:bg-red-500/40" />
          
          <MessageSquare className="w-6 h-6 stroke-[2.5]" />
          
          {/* Sparkle badge */}
          <span className="absolute -top-1.5 -right-1.5 bg-slate-900 text-red-500 rounded-full p-0.5 border border-red-600/40">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          </span>
        </motion.button>
      </div>

      {/* Slide-out Sidebar Chat Assistant */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Dark Overlay Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-slate-950 z-50 cursor-pointer"
            />

            {/* Sidebar Container */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed top-0 right-0 h-full w-full max-w-lg bg-slate-950 border-l border-slate-800 shadow-2xl flex flex-col z-50 text-white"
              id="watts-ai-sidebar"
            >
              {/* Sidebar Header */}
              <div className="p-5 border-b border-slate-800 bg-slate-900 flex justify-between items-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 via-rose-700 to-red-950" />
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl overflow-hidden border border-red-600/30 shrink-0 bg-slate-900 flex items-center justify-center">
                    <img src={logoUrl} alt="Watts Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="text-base font-sans font-bold tracking-tight text-white flex items-center gap-1.5">
                      <span>Watts AI Motor Advisor</span>
                      <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-red-600/20 text-red-400 uppercase tracking-wider">GENAI</span>
                    </h4>
                    <p className="text-xs text-slate-400">Consultor de Ingeniería Electromecánica</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={resetChat}
                    className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition cursor-pointer"
                    title="Reiniciar conversación"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition cursor-pointer"
                    title="Cerrar panel"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Chat Messages Body */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-950 flex flex-col scrollbar-thin">
                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex gap-3 max-w-[85%] ${m.role === "user" ? "self-end flex-row-reverse" : "self-start"}`}
                  >
                    {m.role === "model" && (
                      <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-800 shrink-0">
                        <img src={logoUrl} alt="Watts Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    )}
                    <div className="flex flex-col gap-1">
                      <div className={`p-3.5 rounded-2xl text-sm leading-relaxed ${
                        m.role === "user"
                          ? "bg-red-600 text-white rounded-tr-none font-medium"
                          : "bg-slate-900 text-slate-200 border border-slate-800/80 rounded-tl-none"
                      }`}>
                        {/* Render simple bold lines and paragraphs */}
                        <div className="whitespace-pre-wrap select-text">
                          {m.content.split("\n\n").map((para, pIdx) => {
                            // Simple parser to convert **bold** markdown to strong JSX elements
                            const parts = para.split(/(\*\*.*?\*\*)/);
                            return (
                              <p key={pIdx} className={pIdx > 0 ? "mt-2" : ""}>
                                {parts.map((part, partIdx) => {
                                  if (part.startsWith("**") && part.endsWith("**")) {
                                    return <strong key={partIdx} className="font-bold">{part.slice(2, -2)}</strong>;
                                  }
                                  return part;
                                })}
                              </p>
                            );
                          })}
                        </div>
                      </div>
                      <span className={`text-[9px] font-mono text-slate-500 ${m.role === "user" ? "text-right" : "text-left"}`}>
                        {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex gap-3 self-start max-w-[85%]">
                    <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-red-500 shrink-0">
                      <Bot className="w-4 h-4 animate-spin" />
                    </div>
                    <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800/80 text-sm text-slate-400 rounded-tl-none">
                      <div className="flex gap-1.5 items-center">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-bounce" style={{ animationDelay: "300ms" }} />
                        <span className="ml-1 font-mono text-xs text-slate-500">Procesando circuito...</span>
                      </div>
                    </div>
                  </div>
                )}

                {error && (
                  <div className="p-3 rounded-xl bg-red-950/20 border border-red-900/30 text-red-300 text-xs flex gap-2 items-start font-mono">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                    <div>
                      <span className="font-bold">Error de Red Electromagnética:</span>
                      <p className="mt-0.5">{error}</p>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Suggestions Panel (shown only when messages count is low to avoid clutter) */}
              {messages.length <= 2 && (
                <div className="p-4 bg-slate-900/40 border-t border-slate-800/80">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-2 font-semibold">Temas Frecuentes de Consulta:</span>
                  <div className="grid grid-cols-1 gap-2">
                    {suggestions.map((s, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(s.query)}
                        className="text-left py-2 px-3 bg-slate-900 hover:bg-slate-800/80 rounded-xl border border-slate-800 text-xs text-red-400 hover:text-red-300 font-mono transition cursor-pointer"
                      >
                        {s.text}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Chat Input Footer */}
              <div className="p-4 border-t border-slate-800 bg-slate-900 flex items-center gap-2">
                <textarea
                  rows={1}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Ej: ¿Qué incluye la impermeabilización de mi moto?..."
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-red-600 resize-none font-sans scrollbar-none max-h-24 leading-relaxed"
                />
                <button
                  onClick={() => handleSendMessage(inputValue)}
                  disabled={!inputValue.trim() || isLoading}
                  className={`p-3 rounded-xl flex items-center justify-center transition cursor-pointer ${
                    inputValue.trim() && !isLoading
                      ? "bg-red-600 text-white hover:bg-red-500 shadow-[0_0_12px_rgba(220,38,38,0.3)]"
                      : "bg-slate-800 text-slate-500 cursor-not-allowed"
                  }`}
                >
                  <Send className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
