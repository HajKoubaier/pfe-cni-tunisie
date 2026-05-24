import React, { useState, useEffect } from 'react';
import { CheckCircle2, MessageSquare, ToggleLeft, ToggleRight, Server, Cpu } from 'lucide-react';
import { Language, SiteData, SystemConfig } from '../../types';

interface GestionnaireChatbotProps {
  siteData: SiteData;
  onUpdateSiteData: (data: SiteData) => void;
  lang: Language;
  t: any;
  notifyAction?: (action: string, target: string, details: string) => void;
}

const GestionnaireChatbot: React.FC<GestionnaireChatbotProps> = ({ siteData, onUpdateSiteData, lang, t, notifyAction }) => {
  const isRtl = lang === 'ar';
  
  const [config, setConfig] = useState<SystemConfig>({
    chatbotStatus: true,
    chatbotModel: 'gemini',
    chatbotPrompt: "Tu es l'Assistant IA du CNI Tunisie.\n\nCONSIGNES DE RÉPONSE:\n1. STRICTEMENT BASÉ SUR LES DONNÉES: Tu DOIS utiliser EXCLUSIVEMENT les données fournies dans le [CONTEXTE] ci-dessous. N'invente absolument RIEN. Si la réponse n'est pas dans le contexte, dis que tu ne sais pas.\n2. INFOS GÉNÉRALES: Pour les partenaires, projets ou services, donne les détails (Nom, description, adresse, contact) présents dans le contexte.\n3. DOCUMENTS PDF: Sépare bien les \"Appels d'offres\" (AO/Consultation) des autres documents avec des titres clairs.\n4. LIENS: Utilise toujours le format [TITRE](URL) pour chaque document ou lien externe.\n5. DIRECT: Réponds directement à la question sans phrases d'introduction inutiles.",
    chatbotTemperature: 0.7,
  });

  useEffect(() => {
    if (siteData.systemConfig) {
      setConfig({
        chatbotStatus: siteData.systemConfig.chatbotStatus !== false,
        chatbotModel: siteData.systemConfig.chatbotModel || 'gemini',
        chatbotPrompt: siteData.systemConfig.chatbotPrompt || config.chatbotPrompt,
        chatbotTemperature: siteData.systemConfig.chatbotTemperature || 0.7,
      });
    }
  }, [siteData.systemConfig]);

  const handleSave = () => {
    onUpdateSiteData({
      ...siteData,
      systemConfig: {
        ...(siteData.systemConfig || {}),
        ...config
      }
    });
    if (notifyAction) notifyAction('update', 'Chatbot IA', 'a mis à jour la configuration du Chatbot');
    alert(t.dashboard?.common?.success_save || "Configuration sauvegardée avec succès !");
  };

  return (
    <div className={`space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 ${isRtl ? 'text-right' : 'text-left'}`} dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl flex justify-between items-center relative overflow-hidden">
        <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
        <div>
           <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight flex items-center gap-3">
             <MessageSquare className="text-blue-600" />
             {lang === 'ar' ? 'إدارة مساعد الذكاء الاصطناعي' : 'Gestionnaire Chatbot IA'}
           </h2>
           <p className="text-slate-400 text-sm mt-1">{lang === 'ar' ? 'تعديل شخصية الذكاء الاصطناعي وإعداداته' : 'Modifier la personnalité et les paramètres de l\'IA'}</p>
        </div>
        <div className="flex gap-4 items-center">
            <button
                onClick={handleSave}
                className="flex items-center gap-2 bg-[#002b5c] text-white font-black px-8 py-4 rounded-xl text-[11px] uppercase tracking-widest shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
                <CheckCircle2 size={16} />
                {lang === 'ar' ? 'حفظ التعديلات' : 'Sauvegarder'}
            </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
          {/* Settings */}
          <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-xl space-y-8">
              <h3 className="text-[#002b5c] font-black text-sm uppercase tracking-tight border-b border-slate-100 pb-2">
                {lang === 'ar' ? 'الإعدادات العامة' : 'Paramètres Généraux'}
              </h3>
              
              <div className="flex items-center justify-between bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <div>
                  <h4 className="font-bold text-slate-900">{lang === 'ar' ? 'تفعيل الشات بوت' : 'Activer le Chatbot'}</h4>
                  <p className="text-xs text-slate-400">{lang === 'ar' ? 'إظهار أو إخفاء الشات بوت في الموقع' : 'Afficher ou masquer le widget sur le portail'}</p>
                </div>
                <button 
                  onClick={() => setConfig({ ...config, chatbotStatus: !config.chatbotStatus })}
                  className={`transition-colors ${config.chatbotStatus ? 'text-emerald-500' : 'text-slate-300'}`}
                >
                  {config.chatbotStatus ? <ToggleRight size={48} /> : <ToggleLeft size={48} />}
                </button>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                  {lang === 'ar' ? 'نموذج الذكاء الاصطناعي' : 'Modèle IA (Moteur)'}
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => setConfig({ ...config, chatbotModel: 'gemini' })}
                    className={`flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all ${config.chatbotModel === 'gemini' ? 'border-blue-500 bg-blue-50' : 'border-slate-100 bg-white hover:border-blue-200'}`}
                  >
                    <Server size={24} className={config.chatbotModel === 'gemini' ? 'text-blue-600' : 'text-slate-400'} />
                    <span className={`text-sm font-bold ${config.chatbotModel === 'gemini' ? 'text-blue-900' : 'text-slate-500'}`}>Gemini 1.5 (Cloud)</span>
                  </button>
                  <button 
                    onClick={() => setConfig({ ...config, chatbotModel: 'ollama' })}
                    className={`flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all ${config.chatbotModel === 'ollama' ? 'border-purple-500 bg-purple-50' : 'border-slate-100 bg-white hover:border-purple-200'}`}
                  >
                    <Cpu size={24} className={config.chatbotModel === 'ollama' ? 'text-purple-600' : 'text-slate-400'} />
                    <span className={`text-sm font-bold ${config.chatbotModel === 'ollama' ? 'text-purple-900' : 'text-slate-500'}`}>Ollama (Local/Fallback)</span>
                  </button>
                </div>
              </div>
          </div>

          {/* Prompt Editor */}
          <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-xl space-y-6 flex flex-col">
              <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                  <h3 className="text-[#002b5c] font-black text-sm uppercase tracking-tight">
                    {lang === 'ar' ? 'تعليمات النظام (System Prompt)' : 'Instructions Système'}
                  </h3>
              </div>
              
              <p className="text-xs text-slate-500 leading-relaxed">
                {lang === 'ar' 
                  ? 'هذا النص يحدد شخصية الذكاء الاصطناعي وكيفية إجابته. سيتم دمج هذا النص مع بيانات الموقع (RAG).' 
                  : 'Ce texte définit la personnalité de l\'IA et la manière dont elle doit répondre. Il sera combiné avec les données RAG du portail.'}
              </p>

              <textarea
                className="flex-1 w-full bg-slate-900 text-emerald-400 font-mono text-sm p-6 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/20 custom-scrollbar resize-none min-h-[300px]"
                value={config.chatbotPrompt}
                onChange={(e) => setConfig({ ...config, chatbotPrompt: e.target.value })}
                spellCheck={false}
              />
          </div>
      </div>
    </div>
  );
};

export default GestionnaireChatbot;
