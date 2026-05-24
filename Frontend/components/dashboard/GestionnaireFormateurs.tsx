import React, { useState } from 'react';
import { Plus, User, Mail, Phone, Bookmark, Trash2, Edit2, Search, X, Camera } from 'lucide-react';
import { Trainer, Language, SiteData } from '../../types';
import { StatsCard } from './DashboardWidgets';

interface GestionnaireFormateursProps {
  trainers: Trainer[];
  lang: Language;
  onUpdateSiteData: (data: SiteData) => void;
  siteData: SiteData;
  notifyAction?: (action: string, target: string, details: string) => void;
}

const GestionnaireFormateurs: React.FC<GestionnaireFormateursProps> = ({ 
  trainers = [], 
  lang, 
  onUpdateSiteData, 
  siteData,
  notifyAction
}) => {
  const [editingTrainer, setEditingTrainer] = useState<Trainer | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const isRtl = lang === 'ar';

  const filteredTrainers = trainers.filter(trainer => 
    trainer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (trainer.specialty[lang] || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSave = () => {
    if (!editingTrainer) return;
    const currentTrainers = siteData.trainers || [];
    const exists = currentTrainers.some(t => t.id === editingTrainer.id);
    
    let newTrainers;
    if (exists) {
      newTrainers = currentTrainers.map(t => t.id === editingTrainer.id ? editingTrainer : t);
    } else {
      newTrainers = [...currentTrainers, editingTrainer];
    }

    onUpdateSiteData({ ...siteData, trainers: newTrainers });
    if (notifyAction) {
      notifyAction(exists ? 'update' : 'add', 'Formateurs', `${exists ? 'a modifié' : 'a ajouté'} le formateur: ${editingTrainer.name}`);
    }
    setModalOpen(false);
    setEditingTrainer(null);
  };

  const handleDelete = (id: string) => {
    if (window.confirm(isRtl ? 'هل تريد حذف هذا المدرب؟' : 'Supprimer ce formateur ?')) {
      const trainer = trainers.find(t => t.id === id);
      onUpdateSiteData({
        ...siteData,
        trainers: trainers.filter(t => t.id !== id)
      });
      if (notifyAction && trainer) {
        notifyAction('delete', 'Formateurs', `a supprimé le formateur: ${trainer.name}`);
      }
    }
  };

  const openEditor = (trainer?: Trainer) => {
    if (trainer) {
      setEditingTrainer(trainer);
    } else {
      setEditingTrainer({
        id: Math.random().toString(36).substr(2, 9),
        name: '',
        specialty: { fr: '', ar: '', en: '' },
        image: ''
      });
    }
    setModalOpen(true);
  };

  return (
    <div className="p-8 space-y-12" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard title={isRtl ? 'إجمالي المدربين' : 'Total Formateurs'} value={trainers.length} icon={<User />} color="blue" />
        <StatsCard title={isRtl ? 'التخصصات' : 'Spécialités'} value={new Set(trainers.map(t => t.specialty.fr)).size} icon={<Bookmark />} color="purple" />
        <StatsCard title={isRtl ? 'نشطون' : 'Actifs'} value={trainers.length} icon={<Plus />} color="emerald" />
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-3">
            {lang === 'ar' ? 'إدارة المدربين' : 'Gestion des Formateurs'}
          </h2>
          <p className="text-slate-400 text-sm font-medium italic">
            {lang === 'ar' ? 'إدارة قاعدة بيانات المدربين والخبراء.' : 'Gérez le répertoire des formateurs et experts du CNI.'}
          </p>
        </div>
        <button
          onClick={() => openEditor()}
          className="flex items-center gap-3 bg-[#1e3a8a] text-white px-10 py-5 rounded-2xl text-[11px] font-black shadow-2xl shadow-blue-900/20 hover:scale-105 active:scale-95 transition-all uppercase tracking-[0.2em] group"
        >
          <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" /> 
          <span>{lang === 'ar' ? 'مدرب جديد' : 'Nouveau Formateur'}</span>
        </button>
      </div>

      <div className="relative group">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={20} />
        <input 
          type="text" 
          placeholder={lang === 'ar' ? 'البحث عن مدرب حسب الاسم أو التخصص...' : 'Rechercher un formateur par nom ou spécialité...'}
          className="w-full bg-white border border-slate-100 rounded-[1.5rem] py-5 pl-16 pr-8 text-slate-900 font-bold shadow-sm outline-none focus:border-blue-400 transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredTrainers.map(trainer => (
          <div key={trainer.id} className="group bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 relative overflow-hidden flex flex-col items-center text-center">
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-blue-50 to-white -z-0 opacity-50 group-hover:from-blue-100 transition-colors"></div>
            
            <div className="relative z-10 mb-6">
              <div className="w-24 h-24 rounded-3xl border-4 border-white shadow-xl overflow-hidden ring-4 ring-blue-50 relative group/img">
                <img src={trainer.image || `https://ui-avatars.com/api/?name=${trainer.name}&background=1e3a8a&color=fff`} alt={trainer.name} className="w-full h-full object-cover" />
                <button onClick={() => openEditor(trainer)} className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <Camera size={24} />
                </button>
              </div>
            </div>

            <h3 className="relative z-10 font-black text-slate-900 text-lg mb-1 leading-tight">{trainer.name}</h3>
            <p className="relative z-10 text-[10px] font-black text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full mb-6">
              {trainer.specialty[lang] || trainer.specialty.fr || (lang === 'ar' ? 'تخصص غير محدد' : 'Spécialité non définie')}
            </p>

            <div className="relative z-10 w-full pt-6 border-t border-slate-50 flex justify-center gap-3">
              <button onClick={() => openEditor(trainer)} className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all">
                <Edit2 size={16} />
              </button>
              <button onClick={() => handleDelete(trainer.id)} className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-red-50 hover:text-red-600 transition-all">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && editingTrainer && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setModalOpen(false)}>
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-xl p-10 space-y-8 relative overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'} onClick={e => e.stopPropagation()}>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">
              {lang === 'ar' ? 'بيانات المدرب' : 'Profil Formateur'}
            </h2>

            <div className="space-y-6">
              <div className="flex justify-center mb-8">
                <div className="relative group">
                  <div className="w-32 h-32 rounded-[2.5rem] bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden">
                    {editingTrainer.image ? (
                      <img src={editingTrainer.image} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <User size={48} className="text-slate-200" />
                    )}
                  </div>
                  <button className="absolute -bottom-2 -right-2 p-3 bg-[#1e3a8a] text-white rounded-2xl shadow-xl hover:scale-110 transition-all">
                    <Camera size={16} />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nom Complet</label>
                <input 
                  type="text"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 font-bold text-slate-900 outline-none"
                  value={editingTrainer.name}
                  onChange={e => setEditingTrainer({ ...editingTrainer, name: e.target.value })}
                  placeholder="Ex: Ahmed Ben Ali"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Spécialité (FR)</label>
                <input 
                  type="text"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 font-bold text-slate-900 outline-none"
                  value={editingTrainer.specialty.fr}
                  onChange={e => setEditingTrainer({ ...editingTrainer, specialty: { ...editingTrainer.specialty, fr: e.target.value } })}
                  placeholder="Ex: Cloud Architecture"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tخصص (AR)</label>
                <input 
                  type="text"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 font-bold text-slate-900 outline-none text-right"
                  value={editingTrainer.specialty.ar}
                  onChange={e => setEditingTrainer({ ...editingTrainer, specialty: { ...editingTrainer.specialty, ar: e.target.value } })}
                  placeholder="Ex: هندسة السحاب"
                />
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button onClick={handleSave} className="flex-1 bg-[#1e3a8a] text-white font-black px-10 py-5 rounded-2xl text-[11px] uppercase tracking-[0.2em] shadow-xl hover:scale-105 active:scale-95 transition-all">
                {lang === 'ar' ? 'حفظ' : 'Enregistrer'}
              </button>
              <button onClick={() => setModalOpen(false)} className="px-10 py-5 border border-slate-200 text-slate-400 font-black rounded-2xl text-[11px] uppercase tracking-[0.2em] hover:bg-slate-50 transition-all">
                {lang === 'ar' ? 'إلغاء' : 'Annuler'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GestionnaireFormateurs;
