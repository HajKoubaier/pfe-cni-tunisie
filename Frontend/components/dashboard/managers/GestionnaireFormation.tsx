
import React, { useState } from 'react';
import { 
  Plus, 
  GraduationCap, 
  FileEdit, 
  X, 
  Clock, 
  CreditCard, 
  FileText, 
  Bookmark, 
  Search,
  Check,
  Loader2,
  Calendar,
  Layers,
  ChevronRight
} from 'lucide-react';
import { Training, Language, SiteData } from '../../../types';

interface GestionnaireFormationProps {
  trainings: Training[];
  lang: Language;
  t: any;
  onUpdateSiteData: (data: SiteData) => void;
  siteData: SiteData;
}

const GestionnaireFormation: React.FC<GestionnaireFormationProps> = ({ trainings, lang, t, onUpdateSiteData, siteData }) => {
  const [editingTraining, setEditingTraining] = useState<Training | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editLang, setEditLang] = useState<Language>(lang);
  const [searchTerm, setSearchTerm] = useState('');
  const isRtl = lang === 'ar';

  const filteredTrainings = (trainings || []).filter(train => {
    const searchLow = searchTerm.toLowerCase();
    const title = (train.title[lang] || train.title.fr || '').toLowerCase();
    const category = (train.category || '').toLowerCase();
    return title.includes(searchLow) || category.includes(searchLow);
  });

  const openEditor = (training?: Training) => {
    if (training) {
      setEditingTraining({ ...training });
    } else {
      setEditingTraining({
        id: Math.random().toString(36).substr(2, 9),
        title: { fr: '', ar: '', en: '' },
        description: { fr: '', ar: '', en: '' },
        duration: '',
        price: '',
        category: '',
        pdfUrl: ''
      });
    }
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!editingTraining) return;
    
    // Fill other languages if empty
    const updated = { ...editingTraining };
    (['fr', 'ar', 'en'] as Language[]).forEach(l => {
      if (!updated.title[l]) updated.title[l] = updated.title[editLang] || '';
      if (!updated.description[l]) updated.description[l] = updated.description[editLang] || '';
    });

    const currentTrainings = siteData.trainings || [];
    const exists = currentTrainings.some(t => t.id === updated.id);
    
    let newTrainings;
    if (exists) {
      newTrainings = currentTrainings.map(t => t.id === updated.id ? updated : t);
    } else {
      newTrainings = [updated, ...currentTrainings];
    }

    onUpdateSiteData({ ...siteData, trainings: newTrainings });
    setModalOpen(false);
    setEditingTraining(null);
  };

  const handleDelete = (id: string) => {
    onUpdateSiteData({
      ...siteData,
      trainings: (siteData.trainings || []).filter(t => t.id !== id)
    });
  };

  return (
    <div className="space-y-10 animate-reveal" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Header Section */}
      <div className="bg-white/70 backdrop-blur-xl p-10 rounded-[3rem] border border-white/40 shadow-xl flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden">
        <div className="absolute inset-0 geometric-pattern opacity-5 pointer-events-none"></div>
        <div className={`relative z-10 ${isRtl ? 'text-right' : 'text-left'}`}>
          <div className={`flex items-center gap-4 mb-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <div className="w-14 h-14 bg-emerald-600/10 rounded-[1.5rem] flex items-center justify-center text-emerald-600 shadow-inner">
              <GraduationCap size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter leading-none">
                {lang === 'ar' ? 'إدارة التكوين' : 'Gestion Formation'}
              </h2>
              <p className="amiri-font text-slate-500 text-sm mt-2">
                {lang === 'ar' ? 'تحديث ونشر البرامج البيداغوجية والدورات التدريبية.' : 'Pilotez les programmes pédagogiques et les ressources documentaires.'}
              </p>
            </div>
          </div>
        </div>

        <button 
          onClick={() => openEditor()}
          className={`relative z-10 flex items-center gap-3 bg-emerald-600 text-white px-10 py-5 rounded-2xl text-[11px] font-black shadow-xl shadow-emerald-600/20 hover:scale-105 active:scale-95 transition-all uppercase tracking-widest group ${isRtl ? 'flex-row-reverse' : ''}`}
        >
          <Plus size={18} className="group-hover:rotate-90 transition-transform" />
          {lang === 'ar' ? 'إضافة دورة تدريبية' : 'AJOUTER UN PROGRAMME'}
        </button>
      </div>

      {/* Search & Stats */}
      <div className={`flex flex-col md:flex-row gap-6 ${isRtl ? 'md:flex-row-reverse' : ''}`}>
        <div className="relative flex-1 group">
          <Search className={`absolute ${isRtl ? 'right-6' : 'left-6'} top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors`} size={20} />
          <input 
            type="text" 
            placeholder={lang === 'ar' ? 'ابحث عن دورة...' : 'Rechercher un programme...'}
            className={`w-full bg-white/70 backdrop-blur-xl border border-white/40 rounded-[2rem] py-5 ${isRtl ? 'pr-16 pl-8 text-right' : 'pl-16 pr-8 text-left'} text-sm font-bold text-slate-900 focus:ring-4 focus:ring-emerald-600/5 focus:border-emerald-600 outline-none transition-all shadow-sm`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="bg-white/70 backdrop-blur-xl border border-white/40 rounded-[2rem] px-10 py-5 flex items-center gap-8 shadow-sm">
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{lang === 'ar' ? 'البرامج' : 'PROGRAMMES'}</span>
            <span className="text-2xl font-black text-emerald-600">{trainings.length}</span>
          </div>
          <div className="w-px h-10 bg-slate-100"></div>
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{lang === 'ar' ? 'نشط' : 'ACTIF'}</span>
            <span className="text-2xl font-black text-slate-900">{filteredTrainings.length}</span>
          </div>
        </div>
      </div>

      {/* Grid Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTrainings.map(train => (
          <div key={train.id} className="group bg-white/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/40 shadow-sm hover:shadow-2xl hover:shadow-emerald-600/10 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden flex flex-col h-full">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50 group-hover:bg-emerald-100 transition-colors"></div>
            
            <div className="flex justify-between items-start mb-6 relative z-10">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500 shadow-inner">
                <GraduationCap size={28} />
              </div>
              <div className="flex gap-2">
                <button onClick={() => openEditor(train)} className="p-3 bg-white/50 text-slate-400 rounded-xl hover:bg-white hover:text-emerald-600 hover:shadow-lg transition-all border border-slate-100">
                  <FileEdit size={16} />
                </button>
                <button onClick={() => { if (confirm(t.dashboard.common.confirm_delete)) handleDelete(train.id); }} className="p-3 bg-white/50 text-slate-400 rounded-xl hover:bg-white hover:text-red-500 hover:shadow-lg transition-all border border-slate-100">
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className={`mb-4 relative z-10 flex ${isRtl ? 'justify-end' : 'justify-start'}`}>
              <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest px-4 py-1.5 bg-emerald-50 rounded-full border border-emerald-100/50">
                {train.category || 'Formation'}
              </span>
            </div>

            <h3 className={`font-black text-slate-900 text-xl mb-4 leading-tight group-hover:text-emerald-800 transition-colors relative z-10 ${isRtl ? 'text-right' : 'text-left'}`}>
              {train.title[lang] || train.title.fr}
            </h3>

            <p className={`text-slate-500 text-[13px] font-medium mb-8 line-clamp-3 leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity flex-1 ${isRtl ? 'text-right' : 'text-left'}`}>
              {train.description[lang] || train.description.fr || "Aucune description disponible"}
            </p>
            
            <div className={`flex flex-wrap gap-3 mt-auto relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <div className="flex items-center gap-2 bg-slate-50/50 px-4 py-2.5 rounded-xl border border-slate-100">
                <Clock size={14} className="text-emerald-600" />
                <span className="text-[10px] font-black text-slate-600 uppercase tracking-wider">{train.duration}</span>
              </div>
              <div className="flex items-center gap-2 bg-emerald-50/50 px-4 py-2.5 rounded-xl border border-emerald-100">
                <CreditCard size={14} className="text-emerald-600" />
                <span className="text-[10px] font-black text-emerald-800 uppercase tracking-wider">{train.price} TND</span>
              </div>
              {train.pdfUrl && (
                <div className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg shadow-slate-900/10">
                  <FileText size={14} className="text-emerald-400" />
                  <span className="text-[10px] font-black uppercase tracking-wider">DOC PDF</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Editor Modal */}
      {modalOpen && editingTraining && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden animate-in zoom-in-95 duration-300 relative" onClick={e => e.stopPropagation()}>
            <div className="absolute inset-0 geometric-pattern opacity-5 pointer-events-none"></div>
            
            {/* Modal Header */}
            <div className={`p-10 border-b border-slate-50 flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <div className="w-14 h-14 bg-emerald-600/10 rounded-2xl flex items-center justify-center text-emerald-600">
                  <GraduationCap size={28} />
                </div>
                <div className={isRtl ? 'text-right' : 'text-left'}>
                  <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">
                    {editingTraining.id.startsWith('new-') ? (lang === 'ar' ? 'إضافة برنامج جديد' : 'Nouveau Programme') : (lang === 'ar' ? 'تعديل البرنامج' : 'Modifier le programme')}
                  </h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
                    {lang === 'ar' ? 'تعديل بيانات الدورة التدريبية' : 'Configuration des détails pédagogiques'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  {(['fr', 'ar', 'en'] as Language[]).map(l => (
                    <button 
                      key={l}
                      onClick={() => setEditLang(l)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${editLang === l ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      {l.toUpperCase()}
                    </button>
                  ))}
                </div>
                <button onClick={() => setModalOpen(false)} className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-red-50 hover:text-red-500 transition-all">
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 max-h-[60vh] overflow-y-auto custom-scrollbar">
              <div className="md:col-span-2 space-y-3">
                <label className={`text-[10px] font-black text-slate-400 uppercase tracking-widest block ${isRtl ? 'text-right' : 'text-left'}`}>{lang === 'ar' ? 'عنوان الدورة' : 'TITRE DE LA FORMATION'} ({editLang.toUpperCase()})</label>
                <input 
                  type="text"
                  className={`w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-lg font-black text-slate-900 outline-none focus:bg-white focus:border-emerald-600 transition-all ${isRtl ? 'text-right' : 'text-left'}`}
                  value={editingTraining.title[editLang] || ''}
                  onChange={e => setEditingTraining({ ...editingTraining, title: { ...editingTraining.title, [editLang]: e.target.value } })}
                />
              </div>

              <div className="md:col-span-2 space-y-3">
                <label className={`text-[10px] font-black text-slate-400 uppercase tracking-widest block ${isRtl ? 'text-right' : 'text-left'}`}>{lang === 'ar' ? 'وصف الدورة' : 'DESCRIPTION DÉTAILLÉE'} ({editLang.toUpperCase()})</label>
                <textarea 
                  rows={4}
                  className={`w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-sm font-medium text-slate-600 outline-none focus:bg-white focus:border-emerald-600 transition-all resize-none ${isRtl ? 'text-right' : 'text-left'}`}
                  value={editingTraining.description[editLang] || ''}
                  onChange={e => setEditingTraining({ ...editingTraining, description: { ...editingTraining.description, [editLang]: e.target.value } })}
                />
              </div>

              <div className="space-y-3">
                <label className={`text-[10px] font-black text-slate-400 uppercase tracking-widest block ${isRtl ? 'text-right' : 'text-left'}`}>{lang === 'ar' ? 'مدة التكوين' : 'DURÉE (EX: 5 JOURS)'}</label>
                <div className="relative">
                  <Clock className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-300`} size={20} />
                  <input 
                    type="text"
                    className={`w-full bg-slate-50 border border-slate-100 rounded-2xl py-5 ${isRtl ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4 text-left'} text-sm font-bold text-slate-900 outline-none focus:bg-white focus:border-emerald-600 transition-all`}
                    value={editingTraining.duration}
                    onChange={e => setEditingTraining({ ...editingTraining, duration: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className={`text-[10px] font-black text-slate-400 uppercase tracking-widest block ${isRtl ? 'text-right' : 'text-left'}`}>{lang === 'ar' ? 'السعر (د.ت)' : 'PRIX (EN TND)'}</label>
                <div className="relative">
                  <CreditCard className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-300`} size={20} />
                  <input 
                    type="text"
                    className={`w-full bg-slate-50 border border-slate-100 rounded-2xl py-5 ${isRtl ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4 text-left'} text-sm font-bold text-slate-900 outline-none focus:bg-white focus:border-emerald-600 transition-all`}
                    value={editingTraining.price}
                    onChange={e => setEditingTraining({ ...editingTraining, price: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className={`text-[10px] font-black text-slate-400 uppercase tracking-widest block ${isRtl ? 'text-right' : 'text-left'}`}>{lang === 'ar' ? 'الفئة' : 'CATÉGORIE'}</label>
                <div className="relative">
                  <Layers className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-300`} size={20} />
                  <input 
                    type="text"
                    className={`w-full bg-slate-50 border border-slate-100 rounded-2xl py-5 ${isRtl ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4 text-left'} text-sm font-bold text-slate-900 outline-none focus:bg-white focus:border-emerald-600 transition-all`}
                    value={editingTraining.category}
                    onChange={e => setEditingTraining({ ...editingTraining, category: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className={`text-[10px] font-black text-slate-400 uppercase tracking-widest block ${isRtl ? 'text-right' : 'text-left'}`}>PDF URL</label>
                <div className="relative">
                  <FileText className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-300`} size={20} />
                  <input 
                    type="text"
                    className={`w-full bg-slate-50 border border-slate-100 rounded-2xl py-5 ${isRtl ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4 text-left'} text-sm font-bold text-slate-900 outline-none focus:bg-white focus:border-emerald-600 transition-all`}
                    value={editingTraining.pdfUrl || ''}
                    onChange={e => setEditingTraining({ ...editingTraining, pdfUrl: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className={`p-10 border-t border-slate-50 flex gap-4 relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <button 
                onClick={() => setModalOpen(false)}
                className="flex-1 py-5 bg-slate-50 text-slate-500 font-black rounded-2xl text-[11px] uppercase tracking-widest hover:bg-slate-100 transition-all border border-slate-100"
              >
                {lang === 'ar' ? 'إلغاء' : 'ANNULER'}
              </button>
              <button 
                onClick={handleSave}
                className="flex-[2] py-5 bg-emerald-600 text-white font-black rounded-2xl text-[11px] uppercase tracking-widest shadow-xl shadow-emerald-600/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
              >
                <Check size={18} />
                {lang === 'ar' ? 'حفظ البيانات' : 'ENREGISTRER LE PROGRAMME'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GestionnaireFormation;

