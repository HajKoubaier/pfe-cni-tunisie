import React, { useState, useEffect } from 'react'; // Importation de React et des hooks de base (état et cycle de vie)
import { 
  Users, // Icône pour le groupe d'utilisateurs
  UserPlus, // Icône pour ajouter un utilisateur
  Mail, // Icône pour l'email
  Lock, // Icône pour le mot de passe
  Shield, // Icône pour le rôle Admin
  Trash2, // Icône pour la corbeille (supprimer)
  Edit3, // Icône pour le crayon (modifier)
  X, // Icône pour fermer/annuler
  Check, // Icône pour valider
  Loader2, // Icône de chargement (spinner)
  Search, // Icône de recherche
  UserCheck, // Icône pour le responsable formation
  UserCog // Icône pour le responsable communication
} from 'lucide-react'; // Importation de la bibliothèque d'icônes
import { User, Language } from '../../types'; // Importation des types globaux du projet
import { api } from '../../src/utils/api';

const normalizeUsers = (data: unknown): User[] => {
  if (!Array.isArray(data)) return [];
  return data.map((u: any) => ({
    ...u,
    id: u.id || u._id,
    fullName: u.fullName || '',
    email: u.email || '',
    role: u.role || 'citizen',
  }));
};

/**
 * Interface pour les propriétés (Props) du composant UserManager
 * Ce composant gère la liste, la création, la modification et la suppression des comptes admin/staff
 */
interface UserManagerProps {
  lang: Language; // Langue actuelle de l'interface
  currentUser: User; // L'utilisateur actuellement connecté (pour éviter de se supprimer soi-même)
  notifyAction?: (action: string, target: string, details: string) => void;
}

/**
 * Composant UserManager : Système complet de gestion des comptes utilisateurs administratifs
 */
const UserManager: React.FC<UserManagerProps> = ({ lang, currentUser, notifyAction }) => {
  // --- ÉTATS (STATES) DU COMPOSANT ---
  const [users, setUsers] = useState<User[]>([]); // Liste locale des utilisateurs récupérés du serveur
  const [isLoading, setIsLoading] = useState(true); // État de chargement initial des données
  const [isModalOpen, setIsModalOpen] = useState(false); // État d'ouverture de la fenêtre surgissante (modal)
  const [editingUser, setEditingUser] = useState<Partial<User> | null>(null); // Utilisateur en cours d'édition (ou nouveau)
  const [searchQuery, setSearchQuery] = useState(''); // Contenu de la barre de recherche
  const [isSaving, setIsSaving] = useState(false); // État pendant l'envoi des données au serveur
  const [error, setError] = useState<string | null>(null); // Stockage des messages d'erreur éventuels

  const isRtl = lang === 'ar'; // Vérification si la langue est l'arabe pour l'alignement RTL

  // Chargement des utilisateurs au montage du composant
  useEffect(() => {
    fetchUsers(); // Appel de la fonction de récupération
  }, []);

  /**
   * Fonction pour récupérer la liste des utilisateurs depuis l'API backend
   */
  const fetchUsers = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('cni_token');
      if (!token) {
        setUsers([]);
        setError(lang === 'ar' ? 'يرجى إعادة تسجيل الدخول كمسؤول' : 'Veuillez vous reconnecter en tant qu\'administrateur.');
        return;
      }
      const response = await api.get('/users');
      if (response.ok) {
        const data = await response.json();
        setUsers(normalizeUsers(data));
      } else {
        const data = await response.json().catch(() => ({}));
        setUsers([]);
        setError(data.error || (lang === 'ar' ? 'تعذر تحميل المستخدمين' : 'Impossible de charger les utilisateurs.'));
      }
    } catch (err) {
      console.error('Failed to fetch users:', err);
      setUsers([]);
      setError(lang === 'ar' ? 'خطأ في الاتصال بالخادم' : 'Erreur de connexion au serveur.');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Fonction pour enregistrer un utilisateur (Nouveau ou Modification)
   */
  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault(); // Empêcher le rechargement de la page par le formulaire
    if (!editingUser?.email || !editingUser?.fullName || !editingUser?.role) return; // Validation basique

    setIsSaving(true); // Début du chargement de sauvegarde
    setError(null); // Réinitialisation des erreurs

    // Vérification si c'est un nouvel utilisateur ou une mise à jour
    const isNew = !editingUser.id && !(editingUser as any)._id;
    const userId = editingUser.id || (editingUser as any)._id;

    try {
      const response = isNew
        ? await api.post('/users', editingUser)
        : await api.put(`/users/${userId}`, editingUser);

      if (response.ok) {
        await fetchUsers(); // Recharger la liste après succès
        setIsModalOpen(false); // Fermer le modal
        setEditingUser(null); // Réinitialiser le formulaire
        if (notifyAction) {
          notifyAction(isNew ? 'add' : 'update', 'Utilisateurs', `${isNew ? 'a créé' : 'a modifié'} le compte de: ${editingUser.fullName}`);
        }
      } else {
        const data = await response.json();
        setError(data.error || 'Operation failed'); // Afficher l'erreur retournée par le serveur
      }
    } catch (err) {
      setError('Connection error'); // Erreur si le serveur est inaccessible
    } finally {
      setIsSaving(false); // Fin du chargement de sauvegarde
    }
  };

  /**
   * Fonction pour supprimer un utilisateur
   */
  const handleDeleteUser = async (userId: string) => {
    // Sécurité : Interdire à l'utilisateur de supprimer son propre compte
    if (userId === currentUser.id || userId === (currentUser as any)._id) {
      alert(lang === 'ar' ? 'لا يمكنك حذف نفسك!' : "Vous ne pouvez pas vous supprimer vous-même !");
      return;
    }

    // Demander une confirmation avant la suppression irréversible
    if (!confirm(lang === 'ar' ? 'هل أنت متأكد من حذف هذا المستخدم؟' : 'Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) return;

    try {
      const response = await api.delete(`/users/${userId}`);
      if (response.ok) {
        const deletedUser = users.find(u => (u.id || (u as any)._id) === userId);
        fetchUsers(); // Recharger la liste après suppression
        if (notifyAction && deletedUser) {
          notifyAction('delete', 'Utilisateurs', `a supprimé le compte de: ${deletedUser.fullName}`);
        }
      }
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  // Filtrage dynamique de la liste selon la recherche de l'utilisateur
  const filteredUsers = users.filter(u => {
    const q = searchQuery.toLowerCase();
    return (u.fullName || '').toLowerCase().includes(q) ||
      (u.email || '').toLowerCase().includes(q) ||
      (u.role || '').toLowerCase().includes(q);
  });

  /**
   * Helper pour afficher le badge stylisé selon le rôle
   */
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
      
      {/* SECTION EN-TÊTE : Titre et Bouton d'ajout */}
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

        {/* Bouton pour ouvrir le modal de création */}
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

      {error && !isLoading && (
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl text-amber-800 text-sm font-bold flex items-center justify-between gap-4">
          <span>{error}</span>
          <button type="button" onClick={fetchUsers} className="px-4 py-2 bg-amber-600 text-white rounded-xl text-[10px] font-black uppercase">
            {lang === 'ar' ? 'إعادة المحاولة' : 'Réessayer'}
          </button>
        </div>
      )}

      {/* BARRE DE RECHERCHE ET STATISTIQUES */}
      <div className={`flex flex-col md:flex-row gap-6 ${isRtl ? 'md:flex-row-reverse' : ''}`}>
        <div className="relative flex-1 group">
          <Search className={`absolute ${isRtl ? 'right-5' : 'left-5'} top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors`} size={18} />
          <input 
            type="text" 
            placeholder={lang === 'ar' ? 'ابحث بالاسم، البريد الإلكتروني...' : 'Rechercher par nom, email...'}
            className={`w-full bg-white border border-slate-200 rounded-[1.5rem] py-4 ${isRtl ? 'pr-14 pl-6 text-right' : 'pl-14 pr-6 text-left'} text-sm font-bold text-slate-900 focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all shadow-sm`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        {/* Affichage du nombre total d'utilisateurs */}
        <div className="bg-white border border-slate-200 rounded-[1.5rem] px-8 py-4 flex items-center gap-6 shadow-sm">
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{lang === 'ar' ? 'الإجمالي' : 'TOTAL'}</span>
            <span className="text-xl font-black text-primary">{users.length}</span>
          </div>
        </div>
      </div>

      {/* TABLEAU DES UTILISATEURS */}
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden relative">
        <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
        
        {isLoading ? (
          /* Affichage pendant le chargement */
          <div className="py-20 flex flex-col items-center justify-center space-y-4">
            <Loader2 className="animate-spin text-primary" size={40} />
            <p className="text-slate-400 font-black uppercase tracking-widest text-[11px] animate-pulse">Loading users...</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          /* Affichage si aucun résultat */
          <div className="py-20 text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users size={32} className="text-slate-300" />
            </div>
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Aucun utilisateur trouvé</h3>
            <p className="text-slate-400 amiri-font mt-2">Réessayez avec un autre mot-clé.</p>
          </div>
        ) : (
          /* Le tableau de données */
          <div className="overflow-x-auto">
            <table className="w-full border-collapse" dir={isRtl ? 'rtl' : 'ltr'}>
              <thead>
                <tr className="border-b border-slate-50 bg-slate-50/50">
                  <th className={`p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest ${isRtl ? 'text-right' : 'text-left'}`}>{lang === 'ar' ? 'المستخدم' : 'UTILISATEUR'}</th>
                  <th className={`p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest ${isRtl ? 'text-right' : 'text-left'}`}>{lang === 'ar' ? 'الدور' : 'RÔLE'}</th>
                  <th className={`p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest ${isRtl ? 'text-right' : 'text-left'}`}>{lang === 'ar' ? 'كلمة المرور' : 'MOT DE PASSE'}</th>
                  <th className={`p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest ${isRtl ? 'text-right' : 'text-left'}`}>{lang === 'ar' ? 'تاريخ الانضمام' : 'REJOINT LE'}</th>
                  <th className={`p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center`}>ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredUsers.map((user) => (
                  <tr key={user.id || (user as any)._id} className="group hover:bg-primary/[0.02] transition-colors">
                    {/* Colonne Profil */}
                    <td className="p-6">
                      <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                        <div className="relative">
                          <img src={user.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop'} className="w-12 h-12 rounded-2xl object-cover border-2 border-white shadow-sm group-hover:scale-105 transition-transform" alt="" />
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
                        </div>
                        <div className={isRtl ? 'text-right' : 'text-left'}>
                          <p className="font-black text-slate-900 text-sm tracking-tight">{user.fullName}</p>
                          <p className="text-[11px] text-slate-400 font-medium">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    {/* Colonne Rôle */}
                    <td className="p-6">
                      <div className="flex">
                        {getRoleBadge(user.role)}
                      </div>
                    </td>
                    {/* Colonne Mot de Passe */}
                    <td className="p-6">
                      <div className="flex items-center gap-2 text-slate-600 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 max-w-max">
                        <Lock size={12} className="text-slate-400" />
                        <span className="text-xs font-mono font-bold tracking-wider">{user.password || '••••••••'}</span>
                      </div>
                    </td>
                    {/* Colonne Date */}
                    <td className="p-6">
                      <span className="text-xs font-bold text-slate-500">{user.joinedDate || '—'}</span>
                    </td>
                    {/* Colonne Actions (Editer/Supprimer) */}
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

      {/* MODAL : FORMULAIRE D'AJOUT ET MODIFICATION */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 w-full max-w-xl overflow-hidden animate-in zoom-in-95 duration-300 relative" dir={isRtl ? 'rtl' : 'ltr'}>
            <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
            
            {/* Header du Modal */}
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

            {/* Formulaire du Modal */}
            <form onSubmit={handleSaveUser} className="p-10 space-y-6 relative z-10">
              {/* Message d'erreur éventuel */}
              {error && (
                <div className="bg-red-50 border border-red-100 p-4 rounded-2xl text-red-600 text-xs font-bold flex items-center gap-3">
                  <X size={16} className="bg-red-200 rounded-full p-0.5" /> {error}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Champ Nom Complet */}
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

                {/* Champ E-mail */}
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

                {/* Champ Mot de passe (optionnel en édition) */}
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

                {/* Sélecteur de Rôle (Grid pour choisir entre Comm ou Formation) */}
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
                        className={`p-5 rounded-3xl border-2 transition-all text-left flex flex-col gap-3 group relative overflow-hidden ${editingUser?.role === role.id ? `border-blue-500 bg-blue-50/50` : 'border-slate-100 bg-slate-50/30 hover:border-slate-200'}`}
                      >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${editingUser?.role === role.id ? `bg-blue-600 text-white shadow-lg` : 'bg-white text-slate-400 group-hover:text-slate-600'}`}>
                          {role.icon}
                        </div>
                        <div>
                          <p className={`text-[11px] font-black uppercase tracking-tight ${editingUser?.role === role.id ? `text-blue-700` : 'text-slate-900'}`}>{role.label}</p>
                          <p className="text-[10px] text-slate-400 font-medium">{role.desc}</p>
                        </div>
                        {editingUser?.role === role.id && (
                          <div className="absolute top-3 right-3 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center animate-in zoom-in-50 duration-300 shadow-sm">
                            <Check size={14} />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Pied du Modal : Boutons Annuler et Confirmer */}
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

export default UserManager; // Exportation du composant
