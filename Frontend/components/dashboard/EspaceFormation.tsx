
import React, { useState } from 'react';
import { GraduationCap, FileText } from 'lucide-react';
import { SiteData, Language } from '../../types';
import GestionnaireCalendrier from './GestionnaireCalendrier';

interface EspaceFormationProps {
  siteData: SiteData;
  lang: Language;
  onUpdateSiteData: (data: SiteData) => void;
  handleFileUpload: (file: File) => Promise<string | null>;
  uploading: boolean;
  t: any;
  notifyAction?: (action: string, target: string, details: string) => void;
}

const EspaceFormation: React.FC<EspaceFormationProps> = ({ 
  siteData, 
  lang, 
  onUpdateSiteData, 
  handleFileUpload, 
  uploading, 
  t,
  notifyAction
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'sessions' | 'calendriers' | 'formateurs'>('calendriers');
  const isRtl = lang === 'ar';

  const tabs = [
    { id: 'calendriers', label: { fr: 'Calendriers PDF', ar: 'الجداول PDF', en: 'PDF Calendars' }, icon: FileText },
  ];

  return (
    <div className="flex flex-col h-full bg-slate-50/50">
      {/* Header with Sub-navigation */}
      <div className="bg-white border-b border-slate-200 px-8 py-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <GraduationCap size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">
                {isRtl ? 'فضاء التكوين' : 'Espace Formation'}
              </h2>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Gestion centralisée des activités</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id as any)}
                className={`flex items-center gap-3 px-6 py-3 rounded-xl font-black text-[11px] uppercase tracking-widest transition-all ${
                  isActive 
                    ? 'bg-[#1e3a8a] text-white shadow-lg shadow-blue-900/20' 
                    : 'bg-white text-slate-400 hover:bg-slate-50 border border-slate-100'
                }`}
              >
                <Icon size={16} />
                <span>{tab.label[lang] || tab.label.fr}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto">

          {activeSubTab === 'calendriers' && (
            <GestionnaireCalendrier 
              siteData={siteData} 
              lang={lang} 
              onUpdateSiteData={onUpdateSiteData} 
              handleFileUpload={handleFileUpload}
              uploading={uploading}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default EspaceFormation;
