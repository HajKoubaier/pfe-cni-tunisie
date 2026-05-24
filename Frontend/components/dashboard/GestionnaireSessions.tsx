import React, { useState, useMemo } from 'react';
import { Plus, Calendar, User, Clock, CheckCircle2, AlertCircle, X, Trash2, Edit2, Search, Filter } from 'lucide-react';
import { Training, Trainer, TrainingSession, Language, SiteData } from '../../types';
import { StatsCard } from './DashboardWidgets';

interface GestionnaireSessionsProps {
  sessions: TrainingSession[];
  trainings: Training[];
  trainers: Trainer[];
  lang: Language;
  onUpdateSiteData: (data: SiteData) => void;
  siteData: SiteData;
  notifyAction?: (action: string, target: string, details: string) => void;
}

const GestionnaireSessions: React.FC<GestionnaireSessionsProps> = ({ 
  sessions = [], 
  trainings = [], 
  trainers = [], 
  lang, 
  onUpdateSiteData, 
  siteData,
  notifyAction
}) => {
  const [editingSession, setEditingSession] = useState<TrainingSession | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const isRtl = lang === 'ar';

  const stats = useMemo(() => {
    return {
      total: sessions.length,
      ongoing: sessions.filter(s => s.status === 'ongoing').length,
      planned: sessions.filter(s => s.status === 'planned').length,
      completed: sessions.filter(s => s.status === 'completed').length
    };
  }, [sessions]);

  const filteredSessions = sessions.filter(session => {
    const training = trainings.find(t => t.id === session.trainingId);
    const title = training ? (training.title[lang] || training.title.fr || '').toLowerCase() : '';
    const matchesSearch = title.includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || session.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleSave = () => {
    if (!editingSession) return;
    const currentSessions = siteData.trainingSessions || [];
    const exists = currentSessions.some(s => s.id === editingSession.id);
    
    let newSessions;
    if (exists) {
      newSessions = currentSessions.map(s => s.id === editingSession.id ? editingSession : s);
    } else {
      newSessions = [...currentSessions, editingSession];
    }

    onUpdateSiteData({ ...siteData, trainingSessions: newSessions });
    if (notifyAction) {
      const training = trainings.find(t => t.id === editingSession.trainingId);
      const title = training ? training.title.fr : 'Inconnu';
      notifyAction(exists ? 'update' : 'add', 'Sessions Formation', `${exists ? 'a modifié' : 'a planifié'} une session pour: ${title}`);
    }
    setModalOpen(false);
    setEditingSession(null);
  };

  const handleDelete = (id: string) => {
    if (window.confirm(isRtl ? 'هل تريد حذف هذه الدورة؟' : 'Supprimer cette session ?')) {
      const session = sessions.find(s => s.id === id);
      const training = trainings.find(t => t.id === session?.trainingId);
      onUpdateSiteData({
        ...siteData,
        trainingSessions: sessions.filter(s => s.id !== id)
      });
      if (notifyAction && training) {
        notifyAction('delete', 'Sessions Formation', `a supprimé la session pour: ${training.title.fr}`);
      }
    }
  };

  const openEditor = (session?: TrainingSession) => {
    if (session) {
      setEditingSession(session);
    } else {
      setEditingSession({
        id: Math.random().toString(36).substr(2, 9),
        trainingId: trainings[0]?.id || '',
        trainerId: trainers[0]?.id || '',
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date().toISOString().split('T')[0],
        status: 'planned'
      });
    }
    setModalOpen(true);
  };

  const getStatusBadge = (status: TrainingSession['status']) => {
    const config = {
      planned: { bg: 'bg-blue-50', text: 'text-blue-600', icon: <Calendar size={12} />, label: lang === 'ar' ? 'مخطط لها' : 'Planifiée' },
      ongoing: { bg: 'bg-amber-50', text: 'text-amber-600', icon: <Clock size={12} />, label: lang === 'ar' ? 'جارية' : 'En cours' },
      completed: { bg: 'bg-emerald-50', text: 'text-emerald-600', icon: <CheckCircle2 size={12} />, label: lang === 'ar' ? 'مكتملة' : 'Terminée' },
      cancelled: { bg: 'bg-red-50', text: 'text-red-600', icon: <X size={12} />, label: lang === 'ar' ? 'ملغاة' : 'Annulée' }
    };
    const c = config[status] || config.planned;
    return (
      <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${c.bg} ${c.text}`}>
        {c.icon}
        <span>{c.label}</span>
      </div>
    );
  };

  return (
    <div className="p-8 space-y-12" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Stats Header */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatsCard title={isRtl ? 'إجمالي الدورات' : 'Total Sessions'} value={stats.total} icon={<Calendar />} color="blue" />
        <StatsCard title={isRtl ? 'جارية' : 'En cours'} value={stats.ongoing} icon={<Clock />} color="amber" />
        <StatsCard title={isRtl ? 'مخطط لها' : 'Planifiées'} value={stats.planned} icon={<Calendar />} color="cyan" />
        <StatsCard title={isRtl ? 'مكتملة' : 'Terminées'} value={stats.completed} icon={<CheckCircle2 />} color="emerald" />
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-3">
            {lang === 'ar' ? 'إدارة الدورات التدريبية' : 'Gestion des Sessions'}
          </h2>
          <p className="text-slate-400 text-sm font-medium italic">
            {lang === 'ar' ? 'جدولة وتتبع الدورات التدريبية المخطط لها.' : 'Planifiez et suivez le déroulement des sessions de formation.'}
          </p>
        </div>
        <button
          onClick={() => openEditor()}
          className="flex items-center gap-3 bg-[#1e3a8a] text-white px-10 py-5 rounded-2xl text-[11px] font-black shadow-2xl shadow-blue-900/20 hover:scale-105 active:scale-95 transition-all uppercase tracking-[0.2em] group"
        >
          <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" /> 
          <span>{lang === 'ar' ? 'دورة جديدة' : 'Nouvelle Session'}</span>
        </button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="relative group md:col-span-2">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={20} />
          <input 
            type="text" 
            placeholder={lang === 'ar' ? 'البحث عن دورة...' : 'Rechercher une session...'}
            className="w-full bg-white border border-slate-100 rounded-[1.5rem] py-5 pl-16 pr-8 text-slate-900 font-bold shadow-sm outline-none focus:border-blue-400 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
          <select 
            className="w-full bg-white border border-slate-100 rounded-[1.5rem] py-5 pl-16 pr-8 text-slate-900 font-bold shadow-sm outline-none appearance-none"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">{lang === 'ar' ? 'كل الحالات' : 'Tous les statuts'}</option>
            <option value="planned">{lang === 'ar' ? 'مخطط لها' : 'Planifiée'}</option>
            <option value="ongoing">{lang === 'ar' ? 'جارية' : 'En cours'}</option>
            <option value="completed">{lang === 'ar' ? 'مكتملة' : 'Terminée'}</option>
            <option value="cancelled">{lang === 'ar' ? 'ملغاة' : 'Annulée'}</option>
          </select>
        </div>
      </div>

      {/* Table-like List */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left" dir={isRtl ? 'rtl' : 'ltr'}>
          <thead className="bg-slate-50/50 border-b border-slate-100">
            <tr>
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">{lang === 'ar' ? 'التكوين' : 'Formation'}</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">{lang === 'ar' ? 'المدرب' : 'Formateur'}</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">{lang === 'ar' ? 'التاريخ' : 'Dates'}</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">{lang === 'ar' ? 'الحالة' : 'Statut'}</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">{lang === 'ar' ? 'الإجراءات' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredSessions.map(session => {
              const training = trainings.find(t => t.id === session.trainingId);
              const trainer = trainers.find(t => t.id === session.trainerId);
              return (
                <tr key={session.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 font-bold">
                        {training ? (training.title[lang] || training.title.fr || '?').charAt(0) : '?'}
                      </div>
                      <span className="font-bold text-slate-900">{training ? (training.title[lang] || training.title.fr) : 'Inconnu'}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2 text-slate-600 font-medium">
                      <User size={14} className="text-slate-400" />
                      <span>{trainer ? trainer.name : (lang === 'ar' ? 'لم يحدد' : 'Non assigné')}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
                        <Calendar size={12} className="text-blue-600" />
                        {new Date(session.startDate).toLocaleDateString(lang === 'ar' ? 'ar-TN' : 'fr-FR')}
                      </div>
                      <div className="text-[10px] text-slate-400 font-medium italic">
                        {lang === 'ar' ? 'إلى' : 'au'} {new Date(session.endDate).toLocaleDateString(lang === 'ar' ? 'ar-TN' : 'fr-FR')}
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    {getStatusBadge(session.status)}
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => openEditor(session)} className="p-2.5 bg-slate-100 text-slate-400 rounded-lg hover:bg-[#1e3a8a] hover:text-white transition-all">
                        <Edit2 size={14} />
                      </button>
                      <button onClick={() => handleDelete(session.id)} className="p-2.5 bg-slate-100 text-slate-400 rounded-lg hover:bg-red-600 hover:text-white transition-all">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Modal Editor */}
      {modalOpen && editingSession && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setModalOpen(false)}>
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-xl p-10 space-y-8 relative overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'} onClick={e => e.stopPropagation()}>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">
              {lang === 'ar' ? 'تفاصيل الدورة' : 'Détails de la Session'}
            </h2>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Formation</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 font-bold text-slate-900 outline-none"
                  value={editingSession.trainingId}
                  onChange={e => setEditingSession({ ...editingSession, trainingId: e.target.value })}
                >
                  {trainings.map(t => (
                    <option key={t.id} value={t.id}>{t.title[lang] || t.title.fr}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Formateur</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 font-bold text-slate-900 outline-none"
                  value={editingSession.trainerId}
                  onChange={e => setEditingSession({ ...editingSession, trainerId: e.target.value })}
                >
                  <option value="">{lang === 'ar' ? 'اختر مدرباً' : 'Choisir un formateur'}</option>
                  {trainers.map(t => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Date Début</label>
                  <input 
                    type="date"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 font-bold text-slate-900 outline-none"
                    value={editingSession.startDate}
                    onChange={e => setEditingSession({ ...editingSession, startDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Date Fin</label>
                  <input 
                    type="date"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 font-bold text-slate-900 outline-none"
                    value={editingSession.endDate}
                    onChange={e => setEditingSession({ ...editingSession, endDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Statut</label>
                <div className="flex gap-2">
                  {(['planned', 'ongoing', 'completed', 'cancelled'] as const).map(status => (
                    <button
                      key={status}
                      onClick={() => setEditingSession({ ...editingSession, status })}
                      className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${editingSession.status === status ? 'bg-[#1e3a8a] text-white border-transparent' : 'bg-white text-slate-400 border-slate-100 hover:bg-slate-50'}`}
                    >
                      {status === 'planned' ? (lang === 'ar' ? 'مخطط' : 'Plan') : 
                       status === 'ongoing' ? (lang === 'ar' ? 'جارٍ' : 'Live') :
                       status === 'completed' ? (lang === 'ar' ? 'تم' : 'Done') : 
                       (lang === 'ar' ? 'ملغى' : 'X')}
                    </button>
                  ))}
                </div>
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

export default GestionnaireSessions;
