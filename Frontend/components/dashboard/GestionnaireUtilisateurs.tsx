import React, { useState, useEffect } from 'react';
import { Users, Plus, Trash2, Edit3, Save, X, Shield, Mail, Lock, User as UserIcon, Eye, EyeOff, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Language, User } from '../../types';

// Interface locale pour inclure le mot de passe lors de la création/édition
export interface UserWithPassword extends User {
  password?: string;
}

// Service local pour communiquer avec l'API
const userService = {
  getHeaders: () => {
    const token = localStorage.getItem('cni_token');
    return {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
  },
  getUsers: async () => {
    try {
      const response = await fetch('http://localhost:3005/api/users', {
        headers: userService.getHeaders()
      });
      return response.ok ? await response.json() : [];
    } catch (e) {
      console.error("Erreur chargement utilisateurs:", e);
      return [];
    }
  },
  createUser: async (user: any) => {
    const response = await fetch('http://localhost:3005/api/users', {
      method: 'POST',
      headers: userService.getHeaders(),
      body: JSON.stringify(user)
    });
    if (!response.ok) throw new Error(await response.text());
    return await response.json();
  },
  updateUser: async (user: any) => {
    const response = await fetch(`http://localhost:3005/api/users/${user._id || user.id}`, {
      method: 'PUT',
      headers: userService.getHeaders(),
      body: JSON.stringify(user)
    });
    if (!response.ok) throw new Error(await response.text());
    return await response.json();
  },
  deleteUser: async (id: string) => {
    const response = await fetch(`http://localhost:3005/api/users/${id}`, {
      method: 'DELETE',
      headers: userService.getHeaders()
    });
    if (!response.ok) throw new Error(await response.text());
    return true;
  }
};

interface GestionnaireUtilisateursProps {
  lang: Language;
}

const ROLE_LABELS: Record<string, { fr: string; ar: string; color: string; badge: string }> = {
  admin: { fr: 'Administrateur', ar: 'مسؤول النظام', color: 'blue', badge: 'bg-blue-100 text-blue-700 border-blue-200' },
  responsable_communication: { fr: 'Resp. Communication', ar: 'مسؤول التواصل', color: 'amber', badge: 'bg-amber-100 text-amber-700 border-amber-200' },
  responsable_formation: { fr: 'Resp. Formation', ar: 'مسؤول التكوين', color: 'emerald', badge: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
};

const emptyForm: UserWithPassword = {
  id: '',
  email: '',
  password: '',
  fullName: '',
  role: 'responsable_communication',
  joinedDate: new Date().toLocaleDateString('fr-FR'),
};

const GestionnaireUtilisateurs: React.FC<GestionnaireUtilisateursProps> = ({ lang }) => {
  const isRtl = lang === 'ar';
  const [users, setUsers] = useState<UserWithPassword[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<UserWithPassword | null>(null);
  const [form, setForm] = useState<UserWithPassword>(emptyForm);
  const [showPassword, setShowPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setIsLoading(true);
    const data = await userService.getUsers();
    setUsers(data);
    setIsLoading(false);
  };

  const showFeedback = (type: 'success' | 'error', message: string) => {
    setFeedback({ type, message });
    setTimeout(() => setFeedback(null), 3500);
  };

  const openCreate = () => {
    setEditingUser(null);
    setForm(emptyForm);
    setShowPassword(false);
    setShowForm(true);
  };

  const openEdit = (u: UserWithPassword) => {
    setEditingUser(u);
    setForm({ ...u, password: '' });
    setShowPassword(false);
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.email || !form.fullName || (!editingUser && !form.password)) {
      showFeedback('error', isRtl ? 'يرجى ملء كل الحقول' : 'Veuillez remplir tous les champs obligatoires');
      return;
    }

    setIsSaving(true);
    try {
      if (editingUser) {
        const payload = { ...form };
        if (!payload.password) delete payload.password; // Keep old password if empty
        await userService.updateUser(payload);
        showFeedback('success', isRtl ? 'تم تحديث الحساب بنجاح' : 'Compte mis à jour avec succès');
      } else {
        await userService.createUser(form);
        showFeedback('success', isRtl ? 'تم إنشاء الحساب بنجاح' : 'Compte créé avec succès dans MongoDB');
      }
      await loadUsers();
      setShowForm(false);
    } catch (error: any) {
      showFeedback('error', error.message || (isRtl ? 'حدث خطأ' : 'Erreur lors de la sauvegarde'));
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (user: UserWithPassword) => {
    if (user.role === 'admin') {
      showFeedback('error', isRtl ? 'لا يمكن حذف المسؤول الرئيسي' : 'Impossible de supprimer l\'administrateur principal');
      return;
    }
    if (!confirm(isRtl ? `هل تريد حذف ${user.fullName}؟` : `Supprimer ${user.fullName} ?`)) return;
    await userService.deleteUser(user.id);
    showFeedback('success', isRtl ? 'تم حذف الحساب' : 'Compte supprimé');
    await loadUsers();
  };

  return (
    <div className={`space-y-10 animate-in fade-in duration-700 ${isRtl ? 'text-right' : 'text-left'}`} dir={isRtl ? 'rtl' : 'ltr'}>

      {/* Header */}
      <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-[#002b5c] uppercase tracking-tight leading-none">
            {isRtl ? 'إدارة المستخدمين' : 'Gestion des Utilisateurs'}
          </h2>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-2">
            {isRtl ? 'إنشاء وإدارة حسابات المسؤولين — مخزّن في MongoDB' : 'Créer et gérer les comptes — Stockés dans MongoDB'}
          </p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-3 bg-[#002b5c] text-white px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-900/20"
        >
          <Plus size={16} />
          {isRtl ? '+ إضافة مستخدم' : '+ Nouveau Compte'}
        </button>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div className={`flex items-center gap-4 p-5 rounded-2xl border text-sm font-bold ${feedback.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-red-50 border-red-200 text-red-700'}`}>
          {feedback.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
          {feedback.message}
        </div>
      )}

      {/* Users Grid */}
      {isLoading ? (
        <div className="text-center py-20 text-slate-400 font-black uppercase tracking-widest text-xs animate-pulse">
          {isRtl ? 'جاري التحميل من MongoDB...' : 'Chargement depuis MongoDB...'}
        </div>
      ) : users.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-[3rem] border border-slate-100">
          <Users size={48} className="mx-auto text-slate-200 mb-4" />
          <p className="text-slate-400 font-black uppercase text-xs tracking-widest">
            {isRtl ? 'لا يوجد مستخدمون. قم بتشغيل seed.cjs أولاً' : 'Aucun utilisateur. Lancez seed.cjs d\'abord'}
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {users.map(user => {
            const roleInfo = ROLE_LABELS[user.role] || ROLE_LABELS['admin'];
            return (
              <div key={user.id} className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-slate-500 font-black text-xl overflow-hidden">
                    {user.avatar ? (
                      <img src={user.avatar} alt="" className="w-full h-full object-cover" />
                    ) : (
                      user.fullName.charAt(0).toUpperCase()
                    )}
                  </div>
                  <span className={`px-3 py-1.5 text-[9px] font-black uppercase tracking-widest rounded-full border ${roleInfo.badge}`}>
                    {isRtl ? roleInfo.ar : roleInfo.fr}
                  </span>
                </div>

                <h3 className="font-black text-slate-900 text-base leading-tight mb-1">{user.fullName}</h3>
                <p className="text-slate-400 text-xs font-bold flex items-center gap-2">
                  <Mail size={12} className="text-primary" />
                  {user.email}
                </p>

                <div className="mt-6 pt-6 border-t border-slate-100 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => openEdit(user)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-50 hover:bg-primary hover:text-white text-slate-500 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    <Edit3 size={14} />
                    {isRtl ? 'تعديل' : 'Modifier'}
                  </button>
                  {user.role !== 'admin' && (
                    <button
                      onClick={() => handleDelete(user)}
                      className="flex items-center justify-center gap-2 px-4 py-2.5 bg-red-50 hover:bg-red-500 hover:text-white text-red-400 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-md z-[70] flex items-center justify-center p-6" onClick={() => setShowForm(false)}>
          <div
            className="bg-white rounded-[3rem] w-full max-w-lg shadow-2xl overflow-hidden"
            onClick={e => e.stopPropagation()}
            dir={isRtl ? 'rtl' : 'ltr'}
          >
            {/* Modal Header */}
            <div className="bg-[#002b5c] p-8 flex items-center justify-between">
              <div>
                <h3 className="text-white font-black text-xl uppercase tracking-tight">
                  {editingUser ? (isRtl ? 'تعديل الحساب' : 'Modifier le Compte') : (isRtl ? 'إنشاء حساب جديد' : 'Nouveau Compte')}
                </h3>
                <p className="text-blue-300 text-[10px] font-bold uppercase tracking-widest mt-1">
                  {isRtl ? 'مخزّن في MongoDB' : 'Sauvegardé dans MongoDB'}
                </p>
              </div>
              <button onClick={() => setShowForm(false)} className="p-3 text-blue-300 hover:text-white hover:bg-white/10 rounded-xl transition-all">
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-8 space-y-5">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                  {isRtl ? 'الاسم الكامل *' : 'Nom complet *'}
                </label>
                <div className="relative">
                  <UserIcon size={16} className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-300`} />
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={e => setForm({ ...form, fullName: e.target.value })}
                    className={`w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 ${isRtl ? 'pr-12 pl-4' : 'pl-12 pr-4'} text-sm font-bold text-slate-900 outline-none focus:border-primary/30 focus:bg-white transition-all`}
                    placeholder={isRtl ? 'مثال: أحمد بن علي' : 'Ex: Mohamed Ben Ali'}
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                  {isRtl ? 'البريد الإلكتروني *' : 'Email *'}
                </label>
                <div className="relative">
                  <Mail size={16} className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-300`} />
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className={`w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 ${isRtl ? 'pr-12 pl-4' : 'pl-12 pr-4'} text-sm font-bold text-slate-900 outline-none focus:border-primary/30 focus:bg-white transition-all`}
                    placeholder="exemple@cni.tn"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                  {editingUser
                    ? (isRtl ? 'كلمة مرور جديدة (اتركها فارغة للاحتفاظ)' : 'Nouveau mot de passe (vide = inchangé)')
                    : (isRtl ? 'كلمة المرور *' : 'Mot de passe *')
                  }
                </label>
                <div className="relative">
                  <Lock size={16} className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-300`} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    className={`w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 ${isRtl ? 'pr-12 pl-10' : 'pl-12 pr-10'} text-sm font-bold text-slate-900 outline-none focus:border-primary/30 focus:bg-white transition-all`}
                    placeholder={editingUser ? '••••••••' : isRtl ? 'أدخل كلمة مرور قوية' : 'Mot de passe sécurisé'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={`absolute ${isRtl ? 'left-4' : 'right-4'} top-1/2 -translate-y-1/2 text-slate-300 hover:text-primary transition-colors`}
                  >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              {/* Role */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                  {isRtl ? 'الدور *' : 'Rôle *'}
                </label>
                <div className="relative">
                  <Shield size={16} className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-300`} />
                  <select
                    value={form.role}
                    onChange={e => setForm({ ...form, role: e.target.value as any })}
                    disabled={editingUser?.role === 'admin'}
                    className={`w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 ${isRtl ? 'pr-12 pl-4' : 'pl-12 pr-4'} text-sm font-bold text-slate-900 outline-none focus:border-primary/30 focus:bg-white transition-all appearance-none disabled:opacity-50`}
                  >
                    <option value="responsable_communication">{isRtl ? 'مسؤول التواصل' : 'Responsable Communication'}</option>
                    <option value="responsable_formation">{isRtl ? 'مسؤول التكوين' : 'Responsable Formation'}</option>
                    <option value="admin">{isRtl ? 'مسؤول النظام' : 'Administrateur'}</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-8 pt-0 flex gap-3">
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="flex-1 flex items-center justify-center gap-3 bg-[#002b5c] text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-900/20 disabled:opacity-50"
              >
                <Save size={16} />
                {isSaving ? '...' : (isRtl ? 'حفظ في MongoDB' : 'Sauvegarder dans MongoDB')}
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="px-6 py-4 bg-slate-100 text-slate-500 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all"
              >
                {isRtl ? 'إلغاء' : 'Annuler'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GestionnaireUtilisateurs;
