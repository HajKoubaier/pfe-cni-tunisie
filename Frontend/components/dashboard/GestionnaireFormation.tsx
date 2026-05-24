
import React, { useState, useMemo } from 'react';
import { Plus, GraduationCap, FileEdit, X, Clock, CreditCard, FileText, Bookmark, Search, Trash2, TrendingUp, Users, BookOpen } from 'lucide-react';
import { Training, Language, SiteData } from '../../types';
import { StatsCard } from './DashboardWidgets';

interface GestionnaireFormationProps {
  trainings: Training[];
  lang: Language;
  t: any;
  onUpdateSiteData: (data: SiteData) => void;
  siteData: SiteData;
  handleFileUpload?: (file: File) => Promise<string | null>;
  uploading?: boolean;
  notifyAction?: (action: string, target: string, details: string) => void;
}

const GestionnaireFormation: React.FC<GestionnaireFormationProps> = ({ trainings, lang, t, onUpdateSiteData, siteData, handleFileUpload, uploading, notifyAction }) => {
  // --- ÉTATS DU GESTIONNAIRE ---
  const [editingTraining, setEditingTraining] = useState<Training | null>(null); // Formation en cours d'édition
  const [modalOpen, setModalOpen] = useState(false); // État d'ouverture de la popup
  const [editLang, setEditLang] = useState<Language>(lang); // Langue sélectionnée pour l'édition (indépendante de la langue du site)
  const [searchTerm, setSearchTerm] = useState(''); // Texte de recherche
  const [activeCategory, setActiveCategory] = useState<string>('all'); // Filtre par catégorie
  const isRtl = lang === 'ar';

  // --- STATISTIQUES ---
  const stats = useMemo(() => {
    const total = (trainings || []).length;
    const categories = new Set((trainings || []).map(t => t.category)).size;
    const withPdf = (trainings || []).filter(t => t.pdfUrl).length;
    return { total, categories, withPdf };
  }, [trainings]);

  // --- CATÉGORIES DISPONIBLES ---
  const availableCategories = useMemo(() => {
    const cats = new Set((trainings || []).map(t => t.category).filter(Boolean));
    return ['all', ...Array.from(cats)];
  }, [trainings]);

  // --- FILTRAGE DES FORMATIONS ---
  const filteredTrainings = (trainings || []).filter(train => {
    const searchLow = searchTerm.toLowerCase();
    const title = (train.title[lang] || train.title.fr || '').toLowerCase();
    const category = (train.category || '').toLowerCase();
    
    const matchesSearch = title.includes(searchLow) || category.includes(searchLow);
    const matchesCategory = activeCategory === 'all' || train.category === activeCategory;
    
    return matchesSearch && matchesCategory;
  });

  // --- OUVRIR L'ÉDITEUR (AJOUT OU MODIF) ---
  const openEditor = (training?: Training) => {
    if (training) {
      setEditingTraining(training); // Mode Modification
    } else {
      // Mode Ajout (Nouvelle formation vide)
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

  // --- SAUVEGARDER DANS LE LOCALSTORAGE ---
  const handleSave = () => {
    if (!editingTraining) return;
    const currentTrainings = siteData.trainings || [];
    const exists = currentTrainings.some(t => t.id === editingTraining.id);
    
    let newTrainings;
    if (exists) {
      // Mettre à jour la formation existante
      newTrainings = currentTrainings.map(t => t.id === editingTraining.id ? editingTraining : t);
    } else {
      // Ajouter la nouvelle formation
      newTrainings = [...currentTrainings, editingTraining];
    }

    // Mise à jour de l'état global
    onUpdateSiteData({
      ...siteData,
      trainings: newTrainings
    });
    if (notifyAction) {
      notifyAction(exists ? 'update' : 'add', 'Formation', `${exists ? 'a modifié' : 'a ajouté'} le programme: ${editingTraining.title.fr}`);
    }
    setModalOpen(false);
    setEditingTraining(null);
  };

  // --- SUPPRIMER UNE FORMATION ---
  const handleDelete = (id: string) => {
    const training = (siteData.trainings || []).find(t => t.id === id);
    onUpdateSiteData({
      ...siteData,
      trainings: (siteData.trainings || []).filter(t => t.id !== id)
    });
    if (notifyAction && training) {
      notifyAction('delete', 'Formation', `a supprimé le programme: ${training.title.fr}`);
    }
  };

  return (
    <>
      {modalOpen && editingTraining && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setModalOpen(false)}>
          <div className="bg-white rounded-[2.5rem] shadow-2xl border border-blue-100 w-full max-w-2xl p-10 space-y-8 relative overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'} onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center relative z-10">
              <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">
                {lang === 'ar' ? 'إدارة برنامج التكوين' : 'GESTION PROGRAMME FORMATION'}
              </h2>
              <div className="flex gap-2">
                {(['fr', 'ar', 'en'] as Language[]).map(l => (
                  <button 
                    key={l} 
                    onClick={() => setEditLang(l)}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${editLang === l ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
                  >
                    {l === 'fr' ? 'FR' : l === 'ar' ? 'عربي' : 'EN'}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Titre du programme</label>
                <input
                  type="text"
                  placeholder="Ex: Sécurité Cloud & G-Cloud"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-slate-900 font-bold outline-none focus:border-blue-400 transition-all"
                  value={editingTraining.title[editLang] || ''}
                  onChange={e => setEditingTraining({ ...editingTraining, title: { ...editingTraining.title, [editLang]: e.target.value } })}
                />
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Description</label>
                <textarea
                  rows={3}
                  placeholder="Objectifs pédagogiques et prérequis..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm text-slate-700 font-medium outline-none focus:border-blue-400 transition-all resize-none"
                  value={editingTraining.description[editLang] || ''}
                  onChange={e => setEditingTraining({ ...editingTraining, description: { ...editingTraining.description, [editLang]: e.target.value } })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Durée</label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="text"
                    placeholder="Ex: 5 Jours"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 pl-12 text-slate-900 font-bold outline-none"
                    value={editingTraining.duration}
                    onChange={e => setEditingTraining({ ...editingTraining, duration: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Prix (TND)</label>
                <div className="relative">
                  <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="text"
                    placeholder="Ex: 850.000"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 pl-12 text-slate-900 font-bold outline-none"
                    value={editingTraining.price}
                    onChange={e => setEditingTraining({ ...editingTraining, price: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Catégorie</label>
                <div className="relative">
                  <Bookmark className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="text"
                    placeholder="Ex: Cloud, Sécurité..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 pl-12 text-slate-900 font-bold outline-none"
                    value={editingTraining.category}
                    onChange={e => setEditingTraining({ ...editingTraining, category: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Document PDF (Programme)</label>
                <div className="relative group">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 relative">
                      <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input
                        type="text"
                        placeholder="/assets/docs/programme.pdf"
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 pl-12 text-slate-900 font-bold outline-none"
                        value={editingTraining.pdfUrl || ''}
                        readOnly
                      />
                    </div>
                    {editingTraining.pdfUrl && (
                      <button 
                        onClick={() => setEditingTraining({ ...editingTraining, pdfUrl: '' })}
                        className="p-4 bg-red-50 text-red-600 rounded-2xl hover:bg-red-100 transition-all"
                        title="Supprimer le PDF"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                  
                  <label className={`mt-3 flex items-center justify-center gap-3 px-6 py-4 rounded-xl border-2 border-dashed border-slate-200 text-slate-400 hover:border-blue-400 hover:text-blue-600 transition-all cursor-pointer ${uploading ? 'opacity-50 pointer-events-none' : ''}`}>
                    {uploading ? <Clock className="animate-spin" size={16} /> : <Plus size={16} />}
                    <span className="text-[10px] font-black uppercase tracking-widest">
                      {uploading ? 'Chargement...' : 'Uploader le PDF du programme'}
                    </span>
                    <input 
                      type="file" 
                      className="hidden" 
                      accept=".pdf"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file && handleFileUpload) {
                          const url = await handleFileUpload(file);
                          if (url) setEditingTraining({ ...editingTraining, pdfUrl: url });
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4 relative z-10">
              <button
                onClick={handleSave}
                className="flex-1 bg-blue-600 text-white font-black px-10 py-5 rounded-2xl text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all"
              >
                {t.dashboard.common.save}
              </button>
              <button
                onClick={() => { setModalOpen(false); setEditingTraining(null); }}
                className="px-10 py-5 border border-slate-200 text-slate-400 font-black rounded-2xl text-[11px] uppercase tracking-[0.2em] hover:bg-slate-50 transition-all"
              >
                {t.dashboard.common.cancel}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="p-8 space-y-12" dir={isRtl ? 'rtl' : 'ltr'}>
        {/* --- DASHBOARD HEADER --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatsCard 
            title={lang === 'ar' ? 'إجمالي البرامج' : 'Total Programmes'} 
            value={stats.total} 
            icon={<GraduationCap />} 
            color="blue"
          />
          <StatsCard 
            title={lang === 'ar' ? 'الفئات' : 'Catégories'} 
            value={stats.categories} 
            icon={<Bookmark />} 
            color="purple"
          />
          <StatsCard 
            title={lang === 'ar' ? 'وثائق PDF' : 'Ressources PDF'} 
            value={stats.withPdf} 
            icon={<FileText />} 
            color="emerald"
          />
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-3">
              {lang === 'ar' ? 'دليل التكوين' : 'Catalogue Formation'}
            </h2>
            <p className="text-slate-400 text-sm font-medium italic">
              {lang === 'ar' ? 'إدارة البرامج البيداغوجية والوثائق الخاصة بالمركز الوطني للإعلامية.' : 'Pilotez les programmes pédagogiques et les ressources documentaires du CNI.'}
            </p>
          </div>
          <button
            onClick={() => openEditor()}
            className="flex items-center gap-3 bg-[#1e3a8a] text-white px-10 py-5 rounded-2xl text-[11px] font-black shadow-2xl shadow-blue-900/20 hover:scale-105 active:scale-95 transition-all uppercase tracking-[0.2em] group"
          >
            <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" /> 
            <span>{lang === 'ar' ? 'برنامج جديد' : 'Nouveau Programme'}</span>
          </button>
        </div>

        {/* --- FILTERS & SEARCH --- */}
        <div className="space-y-6">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {availableCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-[#1e3a8a] text-white shadow-lg' : 'bg-white text-slate-400 hover:bg-slate-50 border border-slate-100'}`}
              >
                {cat === 'all' ? (lang === 'ar' ? 'الكل' : 'TOUT') : cat}
              </button>
            ))}
          </div>

          <div className="relative group">
            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
              <Search className="text-slate-300 group-focus-within:text-blue-600 transition-colors" size={20} />
            </div>
            <input 
              type="text" 
              placeholder={lang === 'ar' ? 'البحث عن دورة تدريبية حسب العنوان أو الفئة...' : 'Rechercher une formation par titre ou catégorie...'}
              className="w-full bg-white border border-slate-100 rounded-[2rem] py-6 pl-16 pr-8 text-slate-900 font-bold shadow-sm outline-none focus:border-blue-400 focus:shadow-2xl focus:shadow-blue-500/10 transition-all text-start"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* --- GRID --- */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(trainings || []).length === 0 ? (
            <div className="col-span-full py-32 text-center bg-white rounded-[3.5rem] border-2 border-dashed border-slate-100">
              <GraduationCap className="mx-auto text-slate-200 mb-6" size={64} />
              <p className="text-slate-300 font-black uppercase tracking-widest text-xs">
                {lang === 'ar' ? 'لا يوجد أي برنامج مسجل' : 'Aucun programme enregistré'}
              </p>
            </div>
          ) : filteredTrainings.length === 0 ? (
            <div className="col-span-full py-32 text-center bg-white rounded-[3.5rem] border border-slate-100 shadow-sm">
              <Search className="mx-auto text-slate-200 mb-6" size={64} />
              <p className="text-slate-300 font-black uppercase tracking-widest text-xs">
                {lang === 'ar' ? `لا توجد نتائج لـ "${searchTerm}"` : `Aucun résultat pour "${searchTerm}"`}
              </p>
              <button 
                onClick={() => { setSearchTerm(''); setActiveCategory('all'); }}
                className="mt-6 text-blue-600 font-black text-[10px] uppercase tracking-widest hover:underline"
              >
                {lang === 'ar' ? 'إعادة ضبط البحث' : 'Réinitialiser la recherche'}
              </button>
            </div>
          ) : null}
          {filteredTrainings.map(train => (
            <div key={train.id} className="group bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden flex flex-col h-full">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-blue-100/50 transition-colors"></div>
              
              <div className="flex justify-between items-start mb-8 relative z-10">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-[#1e3a8a] group-hover:text-white transition-all duration-500 shadow-sm">
                  <GraduationCap size={28} />
                </div>
                <div className="flex gap-2">
                  <button onClick={() => openEditor(train)} className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-white hover:text-blue-600 hover:shadow-lg transition-all">
                    <FileEdit size={16} />
                  </button>
                  <button 
                    onClick={() => { 
                      if (window.confirm(isRtl ? 'هل تريد حذف هذا البرنامج؟' : 'Supprimer ce programme ?')) {
                        handleDelete(train.id); 
                      }
                    }} 
                    className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-red-50 hover:text-red-600 hover:shadow-lg transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="mb-4 relative z-10">
                <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest px-4 py-1.5 bg-blue-50 rounded-full">{train.category || 'Formation'}</span>
              </div>

              <h3 className="font-black text-[#0a1629] text-xl mb-4 leading-[1.3] group-hover:text-blue-800 transition-colors relative z-10">
                {train.title[lang] || train.title.fr}
              </h3>

              <p className="text-slate-500 text-sm font-medium mb-8 line-clamp-3 leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity">
                {train.description[lang] || train.description.fr || "Aucune description disponible"}
              </p>
              
              <div className="mt-auto pt-8 border-t border-slate-50 flex flex-wrap gap-3 relative z-10">
                <div className="flex items-center gap-2 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-100">
                  <Clock size={12} className="text-blue-600" />
                  <span className="text-[10px] font-black text-slate-600 uppercase tracking-wider">{train.duration}</span>
                </div>
                <div className="flex items-center gap-2 bg-emerald-50/50 px-4 py-2.5 rounded-xl border border-emerald-100">
                  <CreditCard size={12} className="text-emerald-600" />
                  <span className="text-[10px] font-black text-emerald-800 uppercase tracking-wider">{train.price} TND</span>
                </div>
                {train.pdfUrl && (
                   <div className="flex items-center gap-2 bg-[#1e3a8a]/5 px-4 py-2.5 rounded-xl border border-[#1e3a8a]/10">
                    <FileText size={12} className="text-[#1e3a8a]" />
                    <span className="text-[10px] font-black text-[#1e3a8a] uppercase tracking-wider">
                      {lang === 'ar' ? 'وثيقة PDF' : 'DOC PDF'}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default GestionnaireFormation;
