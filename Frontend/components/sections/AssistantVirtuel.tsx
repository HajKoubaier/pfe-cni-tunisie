
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Loader2, Bot, Volume2, ExternalLink, BrainCircuit, Globe, Trash2, Sparkles } from 'lucide-react';
import { getAIResponse, AIResponse } from '../../services/geminiService';
import { getOllamaResponse } from '../../services/ollamaService';
import { searchLocalKnowledge } from '../../services/localKnowledge';
import { speakText } from '../../services/audioService';
import { ChatMessage, Language, AppView, SiteData } from '../../types';

interface ExtendedChatMessage extends ChatMessage {
  sources?: { title: string; uri: string }[];
}

interface AssistantVirtuelProps {
  currentView?: AppView;
  language?: Language;
  siteData?: SiteData;
}

const AssistantVirtuel: React.FC<AssistantVirtuelProps> = ({ currentView = 'home', language = 'fr', siteData }) => {
  // --- ÉTATS DU CHATBOT ---
  const [isOpen, setIsOpen] = useState(false); // Fenêtre ouverte/fermée
  const [messages, setMessages] = useState<ExtendedChatMessage[]>([]); // Historique des messages
  const [input, setInput] = useState(''); // Texte saisi par l'utilisateur
  const [isLoading, setIsLoading] = useState(false); // Attente de la réponse de l'IA (Gemini)
  const [isSpeaking, setIsSpeaking] = useState(false); // État de la synthèse vocale
  const scrollRef = useRef<HTMLDivElement>(null);

  // --- SUGGESTIONS DYNAMIQUES SELON LA PAGE ---
  const getSuggestions = () => {
    const defaultSuggestions = {
      fr: ["Quelles sont les missions du CNI ?", "C'est quoi EduConnect ?", "Contact CNI"],
      ar: ["ما هي مهام المركز ؟", "ما هو إيدو كونكت ؟", "اتصل بنا"],
      en: ["What is CNI mission?", "What is EduConnect?", "Contact Support"]
    };

    const viewSuggestions: Record<string, string[]> = {
      services: language === 'ar' ? ["خدمات G-Cloud", "مركز SOC"] : ["Services G-Cloud", "Centre SOC"],
      documents: language === 'ar' ? ["تحميل الوثائق الرسمية", "دليل الإجراءات"] : ["Documents officiels", "Guide de procédures"],
      tenders: language === 'ar' ? ["آخر طلبات العروض", "الاشتراك في التنبيهات"] : ["Derniers appels d'offres", "Alertes email"],
      dashboard: language === 'ar' ? ["كيفية استخدام لوحة القيادة", "تعديل حسابي"] : ["Comment utiliser mon dashboard", "Modifier mon profil"]
    };

    return [...(viewSuggestions[currentView as string] || []), ...(defaultSuggestions[language as Language] || defaultSuggestions['fr'])];
  };

  const getGreeting = () => {
    if (language === 'ar') return 'مرحبا! أنا CNI-Intel Pro. كيف يمكنني مساعدتك في خدمات المركز الوطني للإعلامية أو منصة إيدو كونكت؟';
    if (language === 'en') return 'Hello! I am CNI-Intel Pro. How can I assist you with CNI services or EduConnect today?';
    return 'Bonjour ! Je suis CNI-Intel Pro. Comment puis-je vous renseigner sur les services du CNI ou EduConnect ?';
  };

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{ role: 'model', content: getGreeting() }]);
    }
  }, [language]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  // --- LOGIQUE D'ENVOI ET RÉPONSE IA UNIFIÉE ---
  const handleSend = async (textOverride?: string) => {
    const userMsg = textOverride || input.trim();
    if (!userMsg || isLoading) return;

    setInput('');
    const newMessages = [...messages, { role: 'user', content: userMsg } as ExtendedChatMessage];
    setMessages(newMessages);
    setIsLoading(true);

    const aiMsgIndex = newMessages.length;
    setMessages(prev => [...prev, { role: 'model', content: '' }]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          history: messages.map(m => ({
            role: m.role,
            content: m.content
          })),
          view: currentView,
          lang: language
        })
      });

      if (!response.ok) throw new Error('Erreur serveur');

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullResponse = "";

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          
          const chunk = decoder.decode(value);
          fullResponse += chunk;
          
          setMessages(prev => {
            const updated = [...prev];
            updated[aiMsgIndex] = { ...updated[aiMsgIndex], content: fullResponse };
            return updated;
          });
        }
      }
    } catch (err) {
      console.error("Chat Error:", err);
      setMessages(prev => {
        const updated = [...prev];
        updated[aiMsgIndex] = {
          role: 'model',
          content: language === 'ar' ? "عذراً، حدث خطأ في الاتصال." : "Désolé, erreur de connexion au serveur."
        };
        return updated;
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSpeak = async (text: string) => {
    if (isSpeaking) return;
    setIsSpeaking(true);
    await speakText(text);
    setIsSpeaking(false);
  };

  const clearChat = () => {
    setMessages([{ role: 'model', content: getGreeting() }]);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full shadow-[0_0_40px_rgba(0,85,164,0.4)] transition-all flex items-center justify-center border-2 border-primary/20 ${isOpen ? 'bg-slate-900 text-white' : 'bg-primary text-white hover:scale-110 active:scale-95 shadow-glow'}`}
      >
        {isOpen ? <X size={32} /> : (
          <div className="relative">
            <MessageSquare size={32} fill="currentColor" />
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white">1</div>
          </div>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[300px] md:w-[360px] h-[500px] bg-white rounded-[24px] shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary via-primary to-primary/90 p-4 text-white flex items-center justify-between relative overflow-hidden">
            <div className="flex items-center gap-3 relative z-10">
              <div className="relative">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-white/20 shadow-glow-sm">
                  <img src="/assets/images/cni_logo.png" alt="CNI Logo" className="w-7 h-7 object-contain" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-primary rounded-full"></span>
              </div>
              <div>
                <h3 className="font-black text-xs tracking-tight flex items-center gap-1.5 uppercase">
                  Assistant CNI <Sparkles size={12} className="text-yellow-400" />
                </h3>
                <p className="text-[9px] text-blue-100/80 font-bold uppercase tracking-widest">{language === 'ar' ? 'خبير الذكاء الاصطناعي' : 'Expertise Digitale & IA'}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={clearChat}
                title="Effacer"
                className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-blue-100 hover:text-white"
              >
                <Trash2 size={16} />
              </button>
              <button onClick={() => setIsOpen(false)} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"><X size={18} /></button>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[90%] p-3.5 rounded-2xl text-[12px] leading-relaxed shadow-sm group relative ${msg.role === 'user'
                  ? 'bg-primary text-white rounded-tr-none font-medium'
                  : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none font-medium'
                  }`}>
                  <div className="space-y-2">
                    {msg.content.split('\n').map((line, idx) => {
                      const urlRegex = /(https?:\/\/[^\s]+)/g;
                      const parts = line.split(urlRegex);
                      return (
                        <div key={idx} className="min-h-[1.2em]">
                          {parts.map((part, j) => {
                            if (part.match(urlRegex)) {
                              const isImage = part.match(/\.(jpeg|jpg|gif|png|webp)$/i);
                              if (isImage) {
                                return <img key={j} src={part} alt="Resource" className="max-w-full rounded-lg my-2 border border-slate-200" />;
                              }
                              return (
                                <a 
                                  key={j} 
                                  href={part} 
                                  target="_blank" 
                                  rel="noopener noreferrer" 
                                  className={`font-bold underline break-all ${msg.role === 'user' ? 'text-white' : 'text-primary'}`}
                                >
                                  {part.length > 30 ? part.substring(0, 30) + '...' : part}
                                </a>
                              );
                            }
                            return part;
                          })}
                        </div>
                      );
                    })}
                  </div>

                  {msg.role === 'model' && (
                    <button
                      onClick={() => handleSpeak(msg.content)}
                      className="absolute -right-7 bottom-0 p-1 text-slate-300 hover:text-primary transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Volume2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-1.5 min-w-[120px]">
                  <div className="flex items-center gap-2 text-primary">
                    <Loader2 className="animate-spin" size={12} />
                    <span className="text-[9px] font-black uppercase tracking-widest">{language === 'ar' ? 'تفكير...' : 'Réflexion...'}</span>
                  </div>
                  <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-primary animate-[loading_1.5s_infinite]" style={{ width: '30%' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Suggestions Layer */}
          {!isLoading && (
            <div className="px-4 py-3 bg-white border-t border-slate-100">
              <p className="text-[9px] text-slate-400 font-bold uppercase mb-2 tracking-widest">
                {language === 'ar' ? 'اقتراحات' : 'Suggestions'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {getSuggestions().map((s, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(s)}
                    className="text-[10px] px-2.5 py-1 bg-primary/5 text-primary rounded-full border border-primary/10 hover:bg-primary hover:text-white hover:border-primary transition-all font-bold"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t bg-white">
            <form
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={language === 'ar' ? "اسأل CNI-Intel..." : "Votre question..."}
                className="flex-1 bg-slate-50 border border-slate-100 rounded-xl px-4 py-2 text-[13px] focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all outline-none text-slate-700 placeholder:text-slate-400"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="w-10 h-10 flex items-center justify-center bg-primary text-white rounded-xl hover:shadow-glow active:scale-95 transition-all shadow-lg"
              >
                <Send size={18} className={language === 'ar' ? 'rotate-180' : ''} />
              </button>
            </form>
            <div className="mt-2.5 flex justify-between items-center opacity-30">
              <p className="text-[8px] font-bold uppercase tracking-widest flex items-center gap-1 text-primary">
                <BrainCircuit size={9} /> AI Engine
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssistantVirtuel;
