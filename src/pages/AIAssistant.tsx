import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  RefreshCcw, 
  Clipboard,
  ShieldCheck,
  BrainCircuit,
  MessageSquare,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import { cn } from '../lib/utils';

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

export const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'ai',
      content: "Hello! I'm your MaternalRisk AI Assistant. I can help interpret your vitals, provide pregnancy health tips, or answer questions about your health records. How can I assist you today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Construct a medical context prompt
      const systemInstruction = `
        You are a highly professional Maternal health AI assistant for the "MaternalRisk AI" platform.
        Your goal is to provide supportive, evidence-based health information to pregnant patients.
        Always include a disclaimer that you are an AI and not a substitute for professional medical advice.
        Current Patient Context: Sarah Johnson, Age 28, 2nd Trimester.
        
        Keep responses concise, empathetic, and medically professional. 
        If the user mentions serious symptoms (severe pain, bleeding, vision changes), strongly advise contacting their doctor immediately or going to the emergency room.
      `;

      const history = messages.slice(1).map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }],
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: [...history, { role: 'user', parts: [{ text: input }] }],
        config: {
          systemInstruction: systemInstruction,
        }
      });

      const text = response.text || "I'm sorry, I couldn't process that request.";

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: text,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("AI Error:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: "I apologize, but I'm having trouble connecting to the medical AI node. Please try again in a moment.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <BrainCircuit className="text-medical-primary" />
            Clinical AI Assistant
          </h1>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Real-time Maternal Health Support</p>
        </div>
        <div className="flex gap-2">
           <button 
             onClick={() => setMessages([messages[0]])}
             className="p-2 text-slate-400 hover:text-medical-primary transition-colors bg-white rounded-lg border border-slate-100 shadow-sm"
           >
             <RefreshCcw size={16} />
           </button>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden flex flex-col">
        {/* Chat Messages */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-8 space-y-6 scroll-smooth"
        >
          {messages.map((message) => (
            <div 
              key={message.id}
              className={cn(
                "flex gap-4 max-w-[80%]",
                message.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-sm",
                message.role === 'user' ? "bg-slate-100 text-slate-600" : "bg-medical-light text-medical-primary"
              )}>
                {message.role === 'user' ? <User size={20} /> : <Bot size={24} />}
              </div>
              <div className="space-y-1">
                <div className={cn(
                  "p-5 rounded-2xl text-sm leading-relaxed",
                  message.role === 'user' 
                    ? "bg-[#333] text-white rounded-tr-none" 
                    : "bg-[#f8fafc] text-slate-700 rounded-tl-none border border-slate-100"
                )}>
                  {message.content}
                </div>
                <div className={cn(
                  "text-[10px] font-bold text-slate-400 uppercase tracking-wider px-1",
                  message.role === 'user' ? "text-right" : "text-left"
                )}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-4 mr-auto animate-pulse">
              <div className="w-10 h-10 rounded-2xl bg-medical-light flex items-center justify-center shrink-0">
                <Bot size={24} className="text-medical-primary" />
              </div>
              <div className="bg-[#f8fafc] p-5 rounded-2xl rounded-tl-none border border-slate-100 w-32 h-14" />
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-6 bg-slate-50 border-t border-slate-100">
          <form onSubmit={handleSendMessage} className="relative">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your vitals, symptoms, or health tips..."
              className="w-full bg-white border border-slate-200 pl-6 pr-16 py-4 rounded-2xl focus:ring-4 focus:ring-medical-primary/5 focus:border-medical-primary/50 transition-all outline-none text-sm font-medium shadow-inner"
            />
            <button 
              type="submit"
              disabled={isLoading || !input.trim()}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-medical-primary text-white rounded-xl flex items-center justify-center hover:bg-medical-secondary transition-all disabled:opacity-50 disabled:grayscale shadow-lg shadow-medical-primary/20"
            >
              <Send size={18} fill="currentColor" />
            </button>
          </form>
          <div className="flex items-center justify-center gap-6 mt-4">
             <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <ShieldCheck size={12} className="text-emerald-500" />
                HIPAA Compliant
             </div>
             <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <BrainCircuit size={12} className="text-[#0ea5e9]" />
                Gemini 1.5 Powered
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
