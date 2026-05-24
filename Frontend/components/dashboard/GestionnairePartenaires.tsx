
import React, { useState } from 'react';
import { Plus, Edit3, Trash2, Eye, EyeOff, Save, X, Globe, Phone, Mail, Building2, ExternalLink, Link2, ImageIcon, GripVertical, ChevronRight, MapPin } from 'lucide-react';
import { Language, Partner, SiteData } from '../../types';
import { resolveFileUrl } from '../../src/utils/fileUtils';

interface Props {
  siteData: SiteData;
  lang: Language;
  onUpdateSiteData: (data: SiteData) => void;
  handleFileUpload?: (file: File) => Promise<string | null>;
  uploading?: boolean;
}

const GestionnairePartenaires: React.FC<Props> = ({ siteData, lang, onUpdateSiteData, handleFileUpload, uploading }) => {
  const partners = siteData.partners || [];
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Partner>>({});
  const isRtl = lang === 'ar';

  const handleSave = () => {
    let newPartners: Partner[];
    if (editingId === 'new') {
      const newPartner: Partner = {
        ...editForm as Partner,
        id: `p-${Date.now()}`,
        visible: true
      };
      newPartners = [...partners, newPartner];
    } else {
      newPartners = partners.map(p => p.id === editingId ? { ...p, ...editForm } : p);
    }
    
    onUpdateSiteData({ ...siteData, partners: newPartners });
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    if (window.confirm(isRtl ? 'هل تريد حقاً حذف هذا الشريك؟' : 'Voulez-vous vraiment supprimer ce partenaire ?')) {
      const newPartners = partners.filter(p => p.id !== id);
      onUpdateSiteData({ ...siteData, partners: newPartners });
    }
  };

  const toggleVisibility = (id: string) => {
    const newPartners = partners.map(p => 
      p.id === id ? { ...p, visible: !p.visible } : p
    );
    onUpdateSiteData({ ...siteData, partners: newPartners });
  };

  const startEdit = (p: Partner) => {
    setEditingId(p.id);
    setEditForm(p);
  };

  const startNew = () => {
    setEditingId('new');
    setEditForm({
      name: { fr: '', ar: '', en: '' },
      address: { fr: '', ar: '', en: '' },
      logo: 'https://via.placeholder.com/150',
      url: '',
      phone: '',
      email: ''
    });
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-20" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* HEADER SECTION - NO GRID STYLE */}
      <div className="flex justify-between items-end gap-6 bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10 space-y-4">
          <h2 className="text-4xl font-black text-[#002b5c] uppercase tracking-tighter leading-none">
            {isRtl ? 'الشركاء المؤسسيون' : 'Institutional Partners'}
          </h2>
          <p className="text-slate-400 text-[11px] font-black uppercase tracking-[0.2em] italic max-w-md leading-relaxed">
            {isRtl ? 'تحرير القائمة الكاملة للشركاء بطريقة عرض تسلسلية احترافية.' : 'Manage the full list of partners in a professional sequential list view.'}
          </p>
        </div>
        <button onClick={startNew} className="relative z-10 bg-primary text-white px-12 py-5 rounded-[2rem] text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-primary/30">
          <Plus size={20} className="inline mr-2" />
          {isRtl ? '+ شريك جديد' : '+ APPEND NEW'}
        </button>
      </div>

      {/* LIST VIEW CONTAINER */}
      <div className="space-y-4">
        {partners.map((p, index) => (
          <div key={p.id} className={`group relative bg-white border border-slate-100 rounded-[2.5rem] p-6 flex items-center justify-between shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-500 ${!p.visible ? 'opacity-40 grayscale blur-[0.5px]' : ''}`}>
            {/* Left Section: Logo & Info */}
            <div className="flex items-center gap-8 flex-1">
               <div className="hidden md:flex items-center text-slate-200">
                  <GripVertical size={20} />
               </div>
               
               <div className="w-20 h-20 bg-slate-50 rounded-3xl p-3 flex items-center justify-center border border-slate-100 shadow-inner group-hover:scale-110 transition-transform duration-500">
                  <img src={resolveFileUrl(p.logo)} alt="" className="max-w-full max-h-full object-contain" />
               </div>
               
               <div className="flex-1 min-w-0">
                  <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <h4 className="font-black text-slate-900 text-lg uppercase tracking-tight truncate">{p.name[lang] || p.name.fr}</h4>
                    {!p.visible && (
                      <span className="bg-slate-900 text-white text-[8px] font-black uppercase px-2 py-1 rounded-full">HIDDEN</span>
                    )}
                  </div>
                  <div className={`flex items-center gap-4 mt-1 overflow-x-auto no-scrollbar ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <span className="flex items-center gap-1.5 text-[10px] text-primary font-black uppercase tracking-widest">
                       <Link2 size={12} /> {p.url.replace(/^https?:\/\//, '')}
                    </span>
                    <span className="text-slate-200 text-[10px]">|</span>
                    <span className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold uppercase truncate">
                       <MapPin size={12} /> {(p.address as any)?.[lang] || (p.address as any)?.fr || 'Tunisie'}
                    </span>
                  </div>
               </div>
            </div>

            {/* Middle Section: Contact Quick Info (Desktop only) */}
            <div className="hidden xl:flex items-center gap-8 px-10 border-x border-slate-50">
               <div className="space-y-1">
                  <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">{isRtl ? 'الهاتف' : 'PHONE'}</p>
                  <p className="text-xs font-bold text-slate-500">{p.phone || '---'}</p>
               </div>
               <div className="space-y-1">
                  <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">{isRtl ? 'البريد' : 'EMAIL'}</p>
                  <p className="text-xs font-bold text-slate-500 truncate max-w-[150px]">{p.email || '---'}</p>
               </div>
            </div>

            {/* Right Section: Actions */}
            <div className={`flex items-center gap-2 ${isRtl ? 'mr-10' : 'ml-10'}`}>
               <button onClick={() => toggleVisibility(p.id)} className={`p-4 rounded-2xl transition-all ${p.visible ? 'bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white' : 'bg-slate-50 text-slate-400 hover:bg-slate-200'}`}>
                  {p.visible ? <Eye size={20} /> : <EyeOff size={20} />}
               </button>
               <button onClick={() => startEdit(p)} className="p-4 bg-slate-50 text-slate-400 rounded-2xl hover:bg-[#002b5c] hover:text-white transition-all">
                  <Edit3 size={20} />
               </button>
               <button onClick={() => handleDelete(p.id)} className="p-4 bg-slate-50 text-slate-400 rounded-2xl hover:bg-red-500 hover:text-white transition-all">
                  <Trash2 size={20} />
               </button>
               <div className="ml-4 pl-4 border-l border-slate-50 text-slate-200 group-hover:text-primary transition-colors">
                  <ChevronRight size={24} className={isRtl ? 'rotate-180' : ''} />
               </div>
            </div>
          </div>
        ))}

        {partners.length === 0 && (
          <div className="py-40 bg-white border-2 border-dashed border-slate-200 rounded-[4rem] text-center">
             <Building2 size={64} className="mx-auto text-slate-100 mb-6" />
             <p className="text-slate-300 font-black uppercase tracking-[0.3em]">{isRtl ? 'لا يوجد شركاء' : 'No partners registered'}</p>
          </div>
        )}
      </div>

      {/* EDITOR OVERLAY */}
      {editingId && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xl z-[70] flex items-center justify-center p-8 overflow-y-auto">
          <div className="bg-white rounded-[4rem] w-full max-w-5xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-10 duration-500">
            <div className="p-12 bg-[#002b5c] text-white flex justify-between items-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative z-10">
                 <h3 className="text-3xl font-black uppercase tracking-tighter">{editingId === 'new' ? (isRtl ? 'إضافة شريك جديد' : 'New Partner') : (isRtl ? 'تعديل بيانات الشريك' : 'Edit Partner')}</h3>
                 <p className="text-blue-300 text-[10px] font-black uppercase tracking-[0.3em] mt-2">Architecture v4.0 • Local Data Persistence</p>
              </div>
              <button onClick={() => setEditingId(null)} className="relative z-10 p-4 bg-white/10 text-white rounded-2xl hover:bg-red-500 transition-all">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-12 grid lg:grid-cols-12 gap-12">
               {/* Left Column: Visuals */}
               <div className="lg:col-span-4 space-y-8">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-2">Visual Identity (Logo)</label>
                    <div className="aspect-square bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200 flex items-center justify-center p-10 overflow-hidden group">
                       <img src={editForm.logo} alt="Preview" className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="relative">
                       <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                       <input type="text" value={editForm.logo} onChange={e => setEditForm({...editForm, logo: e.target.value})} className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-mono text-[10px] text-blue-600 outline-none focus:bg-white focus:border-primary/30" placeholder="https://..." />
                       {handleFileUpload && (
                         <div className="absolute right-4 top-1/2 -translate-y-1/2">
                           <input 
                             type="file" 
                             id="partner-logo-upload" 
                             className="hidden" 
                             accept="image/*"
                             onChange={async (e) => {
                               const file = e.target.files?.[0];
                               if (!file) return;
                               const url = await handleFileUpload(file);
                               if (url) setEditForm({...editForm, logo: url});
                             }} 
                           />
                           <label htmlFor="partner-logo-upload" className={`cursor-pointer p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                             {uploading ? <span className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full"></span> : <ImageIcon size={16} />}
                           </label>
                         </div>
                       )}
                    </div>
                  </div>
               </div>

               {/* Right Column: Fields */}
               <div className="lg:col-span-8 space-y-10">
                  <div className="space-y-6">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-2">{isRtl ? 'اسم المؤسسة' : 'Institutional Name'}</label>
                    <div className="grid grid-cols-1 gap-4">
                       <div className="relative">
                          <span className="absolute right-4 top-4 text-[9px] font-black text-slate-300">FR</span>
                          <input type="text" placeholder="Nom en français" value={editForm.name?.fr} onChange={e => setEditForm({...editForm, name: {...editForm.name!, fr: e.target.value}})} className="w-full p-6 bg-slate-50 border border-slate-100 rounded-3xl font-black text-lg outline-none focus:bg-white focus:border-primary/20 transition-all" />
                       </div>
                       <div className="relative">
                          <span className="absolute left-4 top-4 text-[9px] font-black text-slate-300">AR</span>
                          <input type="text" placeholder="الاسم بالعربية" value={editForm.name?.ar} onChange={e => setEditForm({...editForm, name: {...editForm.name!, ar: e.target.value}})} className="w-full p-6 bg-slate-50 border border-slate-100 rounded-3xl font-black text-xl text-right outline-none focus:bg-white focus:border-primary/20 transition-all" dir="rtl" />
                       </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                     <div className="space-y-4">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-2">{isRtl ? 'الموقع الإلكتروني' : 'Website'}</label>
                        <div className="relative">
                           <Globe className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                           <input type="text" value={editForm.url} onChange={e => setEditForm({...editForm, url: e.target.value})} className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm outline-none focus:bg-white" placeholder="www.example.tn" />
                        </div>
                     </div>
                     <div className="space-y-4">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-2">{isRtl ? 'الهاتف' : 'Phone'}</label>
                        <div className="relative">
                           <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                           <input type="text" value={editForm.phone} onChange={e => setEditForm({...editForm, phone: e.target.value})} className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm outline-none focus:bg-white" />
                        </div>
                     </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-2">{isRtl ? 'العنوان' : 'Location'}</label>
                    <div className="relative">
                       <MapPin className="absolute left-5 top-6 text-slate-300" size={18} />
                       <textarea rows={3} value={editForm.address?.fr} onChange={e => setEditForm({...editForm, address: {...editForm.address!, fr: e.target.value}})} className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-medium text-sm outline-none focus:bg-white resize-none" placeholder="Adresse complète..." />
                    </div>
                  </div>
               </div>
            </div>

            <div className="p-12 bg-slate-50 flex gap-6">
               <button onClick={handleSave} className="flex-1 bg-primary text-white py-6 rounded-[2.5rem] text-sm font-black uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-primary/30">
                  <CheckCircle2 size={20} className="inline mr-2" /> {isRtl ? 'تحديث بيانات الشريك' : 'UPDATE PARTNER DATA'}
               </button>
               <button onClick={() => setEditingId(null)} className="px-12 py-6 bg-white text-slate-400 border border-slate-200 rounded-[2.5rem] text-sm font-black uppercase tracking-widest hover:bg-slate-100 transition-all">
                  {isRtl ? 'إلغاء' : 'CANCEL'}
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Internal sub-component for check icon
const CheckCircle2 = ({ size, className }: { size: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
    <path d="m9 12 2 2 4-4"/>
  </svg>
);

export default GestionnairePartenaires;
