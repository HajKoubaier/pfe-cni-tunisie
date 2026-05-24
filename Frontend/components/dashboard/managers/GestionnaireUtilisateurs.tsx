import React, { useState, useEffect } from 'react';
import { 
  Users, 
  UserPlus, 
  Mail, 
  Lock, 
  Shield, 
  Trash2, 
  Edit3, 
  X, 
  Check, 
  Loader2, 
  Search,
  UserCheck,
  UserCog,
  MoreVertical,
  ChevronRight
} from 'lucide-react';
import { User, Language } from '../../../types';

interface UserManagementProps {
  lang: Language;
  currentUser: User;
}

const GestionnaireUtilisateurs: React.FC<UserManagementProps> = ({ lang, currentUser }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<Partial<User> | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isRtl = lang === 'ar';

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('cni_token');
      const response = await fetch('/api/users', {
        headers: {
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        }
      });
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      }
    } catch (err) {
      console.error('Failed to fetch users:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser?.email || !editingUser?.fullName || !editingUser?.role) return;

    setIsSaving(true);
    setError(null);

    const isNew = !editingUser.id && !editingUser._id;
    const url = isNew 
      ? '/api/users' 
      : `/api/users/${editingUser.id || editingUser._id}`;
    
    const method = isNew ? 'POST' : 'PUT';

    try {
      const token = localStorage.getItem('cni_token');
      const response = await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify(editingUser)
      });

      if (response.ok) {
        await fetchUsers();
        setIsModalOpen(false);
        setEditingUser(null);
      } else {
        const data = await response.json();
        setError(data.error || 'Operation failed');
      }
    } catch (err) {
      setError('Connection error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (userId === currentUser.id || userId === (currentUser as any)._id) {
      alert(lang === 'ar' ? 'لا يمكنك حذف نفسك!' : "Vous ne pouvez pas vous supprimer vous-même !");
      return;
    }

    if (!confirm(lang === 'ar' ? 'هل أنت متأكد من حذف هذا المستخدم؟' : 'Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) return;

    try {
      const token = localStorage.getItem('cni_token');
      const response = await fetch(`/api/users/${userId}`, {
        method: 'DELETE',
        headers: {
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        }
      });
      if (response.ok) {
        fetchUsers();
      }
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const filteredUsers = users.filter(u => 
    u.fullName.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRoleBadge = (role: string) => {
    switch(role) {
      case 'admin':
        return <span className="px-3 py-1 bg-red-50 text-red-600 border border-red-100 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5"><Shield size={12}/> Admin</span>;
      case 'responsable_communication':
        return <span className="px-3 py-1 bg-blue-50 text-blue-600 border border-blue-100 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5"><UserCog size={12}/> Comm Manager</span>;
      case 'responsable_formation':
        return <span className="px-3 py-1 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5"><UserCheck size={12}/> Training Manager</span>;
      default:
        return <span className="px-3 py-1 bg-slate-50 text-slate-600 border border-slate-100 rounded-full text-[10px] font-black uppercase tracking-widest">{role}</span>;
    }
  };

  return (
    <div className="space-y-8 animate-reveal">
      {/* Header Section */}
      <div className={`bg-white/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/40 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden ${isRtl ? 'md:flex-row-reverse' : ''}`}>
        <div className="absolute inset-0 geometric-pattern opacity-5 pointer-events-none"></div>
        <div className={`relative z-10 ${isRtl ? 'text-right' : 'text-left'}`}>
          <div className={`flex items-center gap-3 mb-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
              <Users size={20} />
            </div>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">
              {lang === 'ar' ? 'إدارة المستخدمين' : 'Gestion des Utilisateurs'}
            </h2>
          </div>
          <p className="amiri-font text-slate-500 text-sm">
            {lang === 'ar' ? 'تحكم في صلاحيات الوصول والحسابات الإدارية للمنصة.' : 'Gérez les accès et les comptes administratifs de la plateforme.'}
          </p>
        </div>

        <button 
          onClick={() => {
            setEditingUser({ fullName: '', email: '', password: '', role: 'responsable_communication' });
            setIsModalOpen(true);
          }}
          className={`relative z-10 flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-2xl text-[11px] font-black shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all uppercase tracking-widest ${isRtl ? 'flex-row-reverse' : ''}`}
        >
          <UserPlus size={18} />
          {lang === 'ar' ? 'إضافة مستخدم' : 'AJOUTER UN UTILISATEUR'}
        </button>
      </div>

      {/* Search & Stats Section */}
      <div className={`flex flex-col md:flex-row gap-6 ${isRtl ? 'md:flex-row-reverse' : ''}`}>
        <div className="relative flex-1 group">
          <Search className={`absolute ${isRtl ? 'right-5' : 'left-5'} top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors`} size={18} />
          <input 
            type="text" 
            placeholder={lang === 'ar' ? 'ابحث بالاسم، البريد الإلكتروني...' : 'Rechercher par nom, email...'}
            className={`w-full bg-white/70 backdrop-blur-xl border border-white/40 rounded-[1.5rem] py-4 ${isRtl ? 'pr-14 pl-6 text-right' : 'pl-14 pr-6 text-left'} text-sm font-bold text-slate-900 focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all shadow-sm`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="bg-white/70 backdrop-blur-xl border border-white/40 rounded-[1.5rem] px-8 py-4 flex items-center gap-6 shadow-sm">
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{lang === 'ar' ? 'الإجمالي' : 'TOTAL'}</span>
            <span className="text-xl font-black text-primary">{users.length}</span>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white/70 backdrop-blur-xl rounded-[2.5rem] border border-white/40 shadow-sm overflow-hidden relative">
        <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
        
        {isLoading ? (
          <div className="py-20 flex flex-col items-center justify-center space-y-4">
            <Loader2 className="animate-spin text-primary" size={40} />
            <p className="text-slate-400 font-black uppercase tracking-widest text-[11px] animate-pulse">Loading users...</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="py-20 text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users size={32} className="text-slate-300" />
            </div>
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Aucun utilisateur trouvé</h3>
            <p className="text-slate-400 amiri-font mt-2">Réessayez avec un autre mot-clé.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse" dir={isRtl ? 'rtl' : 'ltr'}>
              <thead>
                <tr className="border-b border-slate-50">
                  <th className={`p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest ${isRtl ? 'text-right' : 'text-left'}`}>{lang === 'ar' ? 'المستخدم' : 'UTILISATEUR'}</th>
                  <th className={`p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest ${isRtl ? 'text-right' : 'text-left'}`}>{lang === 'ar' ? 'الدور' : 'RÔLE'}</th>
                  <th className={`p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest ${isRtl ? 'text-right' : 'text-left'}`}>{lang === 'ar' ? 'تاريخ الانضمام' : 'REJOINT LE'}</th>
                  <th className={`p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center`}>ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredUsers.map((user) => (
                  <tr key={user.id || (user as any)._id} className="group hover:bg-primary/[0.02] transition-colors">
                    <td className="p-6">
                      <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                        <div className="relative">
                          <img src={user.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop'} className="w-12 h-12 rounded-2xl object-cover border-2 border-white shadow-sm group-hover:scale-105 transition-transform" alt="" />
                          <div className={`absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full`}></div>
                        </div>
                        <div className={isRtl ? 'text-right' : 'text-left'}>
                          <p className="font-black text-slate-900 text-sm tracking-tight">{user.fullName}</p>
                          <p className="text-[11px] text-slate-400 font-medium">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="flex">
                        {getRoleBadge(user.role)}
                      </div>
                    </td>
                    <td className="p-6">
                      <span className="text-xs font-bold text-slate-500">{user.joinedDate || '—'}</span>
                    </td>
                    <td className="p-6">
                      <div className="flex justify-center gap-2">
                        <button 
                          onClick={() => {
                            setEditingUser(user);
                            setIsModalOpen(true);
                          }}
                          className="p-3 bg-white text-slate-600 rounded-xl hover:bg-primary hover:text-white shadow-sm transition-all border border-slate-100"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button 
                          onClick={() => handleDeleteUser((user.id || (user as any)._id))}
                          className="p-3 bg-white text-red-500 rounded-xl hover:bg-red-500 hover:text-white shadow-sm transition-all border border-slate-100"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className={`bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 w-full max-w-xl overflow-hidden animate-in zoom-in-95 duration-300 relative`} dir={isRtl ? 'rtl' : 'ltr'}>
            <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
            
            {/* Modal Header */}
            <div className="p-10 border-b border-slate-50 flex justify-between items-center relative z-10">
              <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  {editingUser?.id || (editingUser as any)?._id ? <Edit3 size={24}/> : <UserPlus size={24}/>}
                </div>
                <div className={isRtl ? 'text-right' : 'text-left'}>
                  <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">
                    {editingUser?.id || (editingUser as any)?._id 
                      ? (lang === 'ar' ? 'تعديل المستخدم' : 'Modifier l\'utilisateur')
                      : (lang === 'ar' ? 'إضافة مستخدم جديد' : 'Nouvel utilisateur')}
                  </h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                    {lang === 'ar' ? 'البيانات الشخصية وكلمة العبور' : 'Détails personnels & Identifiants'}
                  </p>
                </div>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:bg-red-50 hover:text-red-500 transition-all">
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSaveUser} className="p-10 space-y-6 relative z-10">
              {error && (
                <div className="bg-red-50 border border-red-100 p-4 rounded-2xl text-red-600 text-xs font-bold flex items-center gap-3">
                  <X size={16} className="bg-red-200 rounded-full p-0.5" /> {error}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">{lang === 'ar' ? 'الاسم الكامل' : 'NOM COMPLET'}</label>
                  <div className="relative">
                    <UserCog className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-300`} size={18} />
                    <input 
                      required
                      type="text" 
                      className={`w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 ${isRtl ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4 text-left'} text-sm font-bold text-slate-900 focus:bg-white focus:border-primary outline-none transition-all`}
                      value={editingUser?.fullName || ''}
                      onChange={(e) => setEditingUser({ ...editingUser!, fullName: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">{lang === 'ar' ? 'البريد الإلكتروني' : 'E-MAIL'}</label>
                  <div className="relative">
                    <Mail className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-300`} size={18} />
                    <input 
                      required
                      type="email" 
                      className={`w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 ${isRtl ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4 text-left'} text-sm font-bold text-slate-900 focus:bg-white focus:border-primary outline-none transition-all`}
                      value={editingUser?.email || ''}
                      onChange={(e) => setEditingUser({ ...editingUser!, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">{lang === 'ar' ? 'كلمة المرور' : 'MOT DE PASSE'}</label>
                  <div className="relative">
                    <Lock className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-300`} size={18} />
                    <input 
                      required={!editingUser?.id && !(editingUser as any)?._id}
                      type="password" 
                      placeholder={editingUser?.id || (editingUser as any)?._id ? '••••••••' : ''}
                      className={`w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 ${isRtl ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4 text-left'} text-sm font-bold text-slate-900 focus:bg-white focus:border-primary outline-none transition-all`}
                      onChange={(e) => setEditingUser({ ...editingUser!, password: e.target.value })}
                    />
                  </div>
                </div>

                <div className="md:col-span-2 space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">{lang === 'ar' ? 'اختيار الدور الصلاحيات' : 'SÉLECTION DU RÔLE & PERMISSIONS'}</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { id: 'responsable_communication', icon: <UserCog size={20} />, label: lang === 'ar' ? 'مسؤول اتصال' : 'Resp. Comm', desc: lang === 'ar' ? 'إدارة المحتوى' : 'Gestion contenu', color: 'blue' },
                      { id: 'responsable_formation' , icon: <UserCheck size={20} />, label: lang === 'ar' ? 'مسؤول تكوين' : 'Resp. Formation', desc: lang === 'ar' ? 'إدارة التكوين' : 'Gestion cours', color: 'emerald' }
                    ].map(role => (
                      <button
                        key={role.id}
                        type="button"
                        onClick={() => setEditingUser({ ...editingUser!, role: role.id as any })}
                        className={`p-5 rounded-3xl border-2 transition-all text-left flex flex-col gap-3 group relative overflow-hidden ${editingUser?.role === role.id ? `border-${role.color}-500 bg-${role.color}-50/50` : 'border-slate-100 bg-slate-50/30 hover:border-slate-200'}`}
                      >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${editingUser?.role === role.id ? `bg-${role.color}-500 text-white shadow-lg shadow-${role.color}-500/20` : 'bg-white text-slate-400 group-hover:text-slate-600'}`}>
                          {role.icon}
                        </div>
                        <div>
                          <p className={`text-[11px] font-black uppercase tracking-tight ${editingUser?.role === role.id ? `text-${role.color}-700` : 'text-slate-900'}`}>{role.label}</p>
                          <p className="text-[10px] text-slate-400 font-medium">{role.desc}</p>
                        </div>
                        {editingUser?.role === role.id && (
                          <div className={`absolute top-3 right-3 w-6 h-6 bg-${role.color}-500 text-white rounded-full flex items-center justify-center animate-in zoom-in-50 duration-300 shadow-sm`}>
                            <Check size={14} />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-8 flex gap-4">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-4 bg-slate-50 text-slate-500 font-black rounded-2xl text-[11px] uppercase tracking-widest hover:bg-slate-100 transition-all border border-slate-100"
                >
                  {lang === 'ar' ? 'إلغاء' : 'ANNULER'}
                </button>
                <button 
                  type="submit"
                  disabled={isSaving}
                  className="flex-[2] py-4 bg-primary text-white font-black rounded-2xl text-[11px] uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {isSaving ? <Loader2 className="animate-spin" size={18}/> : <Check size={18}/>}
                  {editingUser?.id || (editingUser as any)?._id 
                    ? (lang === 'ar' ? 'حفظ التعديلات' : 'CONFIRMER LES CHANGEMENTS') 
                    : (lang === 'ar' ? 'تأكيد الإضافة' : 'CRÉER LE COMPTE')}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GestionnaireUtilisateurs;
