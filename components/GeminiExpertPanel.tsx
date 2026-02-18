
import React, { useState, useEffect } from 'react';
import { X, Send, Bot, Sparkles, Loader2, Info } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface GeminiExpertPanelProps {
  onClose: () => void;
  currentSlide: number;
}

const GeminiExpertPanel: React.FC<GeminiExpertPanelProps> = ({ onClose, currentSlide }) => {
  const [insight, setInsight] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [query, setQuery] = useState<string>('');
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'model'; text: string }[]>([]);

  const slideContexts = [
    "Slide 1: Problem. Focus on healthcare access gaps in rural Nigeria, provider shortages, and infrastructure failure.",
    "Slide 2: Insight. Focus on the digital divide, low literacy, and the need for agent-based trust systems.",
    "Slide 3: Solution (V-HAN). Focus on USSD, POS, Offline-first architecture, and the physical Verve Card.",
    "Slide 4: Product in Action. Focus on the 3-step workflow: Enrollment, Offline Verification, and Access.",
    "Slide 5: Vision & Impact. Focus on scale, financial-health integration, and building an infrastructure layer."
  ];

  const getAutoInsight = async () => {
    setLoading(true);
    try {
      // Strictly follow initialization guidelines: apiKey must be process.env.API_KEY
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `As a Fintech and Global Health Strategy Expert, provide a short, punchy, and actionable executive insight for a pitch deck slide regarding: ${slideContexts[currentSlide]}. What is the most critical strategic point an investor should care about here? Keep it under 100 words.`,
      });
      // Correctly access .text property from response
      setInsight(response.text || 'No insight available.');
    } catch (error) {
      console.error(error);
      setInsight('Error connecting to AI advisor. Please ensure your API_KEY is valid.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAutoInsight();
  }, [currentSlide]);

  const handleSend = async () => {
    if (!query.trim()) return;
    const userMessage = query;
    setChatHistory(prev => [...prev, { role: 'user', text: userMessage }]);
    setQuery('');
    setLoading(true);

    try {
      // Strictly follow initialization guidelines: apiKey must be process.env.API_KEY
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Context: V-HAN (Verve Health Access Network) is a fintech-driven health solution for rural Africa. 
                  Current slide context: ${slideContexts[currentSlide]}. 
                  User Question: ${userMessage}. 
                  Provide a professional, visionary, and concise answer.`,
      });
      // Correctly access .text property from response
      setChatHistory(prev => [...prev, { role: 'model', text: response.text || "I'm not sure about that." }]);
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'model', text: "Service error. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-offWhite/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-deepCharcoal rounded-xl flex items-center justify-center">
            <Bot className="text-opayGreen w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-lg text-deepCharcoal leading-tight">AI Strategy Advisor</h3>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Expert Insight Engine</p>
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <X className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* Auto Insight Card */}
      <div className="p-6">
        <div className="bg-opayGreen/10 border border-opayGreen/20 p-6 rounded-3xl relative overflow-hidden">
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-opayGreen/5 rounded-full blur-2xl"></div>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-opayGreen" />
            <span className="text-xs font-bold text-opayGreen uppercase tracking-widest">Live Strategic Tip</span>
          </div>
          {loading && !insight ? (
            <div className="flex items-center gap-2 text-gray-400 italic py-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Analyzing current slide...</span>
            </div>
          ) : (
            <p className="text-deepCharcoal font-bold leading-relaxed text-sm">
              {insight}
            </p>
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
        {chatHistory.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center text-gray-400 py-12">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              <Info className="w-8 h-8 opacity-20" />
            </div>
            <p className="text-sm font-bold uppercase tracking-widest">Ask a Strategic Question</p>
            <p className="text-xs max-w-[200px] mt-2">"How does the POS model ensure high trust?" or "What is the ROI for rural health?"</p>
          </div>
        )}
        {chatHistory.map((chat, idx) => (
          <div key={idx} className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl text-sm font-medium ${
              chat.role === 'user' 
                ? 'bg-deepCharcoal text-white rounded-tr-none shadow-md' 
                : 'bg-gray-100 text-deepCharcoal rounded-tl-none border border-gray-200'
            }`}>
              {chat.text}
            </div>
          </div>
        ))}
        {loading && chatHistory.length > 0 && (
          <div className="flex justify-start">
            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
              <Loader2 className="w-4 h-4 text-opayGreen animate-spin" />
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-6 border-t border-gray-100 bg-white">
        <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-2xl border border-gray-200 focus-within:border-opayGreen transition-colors">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask a question..."
            className="flex-1 bg-transparent border-none outline-none px-4 py-2 text-sm font-semibold text-deepCharcoal placeholder:text-gray-400"
          />
          <button 
            onClick={handleSend}
            disabled={!query.trim() || loading}
            className="p-3 bg-opayGreen text-white rounded-xl shadow-lg shadow-opayGreen/20 disabled:opacity-30 hover:scale-105 active:scale-95 transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GeminiExpertPanel;