import React, { useState, useEffect, useRef } from 'react';
import { Bell, Clock, CheckCircle2, Trash2, CheckCheck, X } from 'lucide-react';
import { User, Language } from '../../types';

interface Notification {
  _id: string;
  userId: string;
  userName: string;
  userRole: string;
  action: string;
  target: string;
  details: string;
  timestamp: string;
  readBy: string[];
}

interface NotificationBellProps {
  user: User;
  lang: Language;
}

const NotificationBell: React.FC<NotificationBellProps> = ({ user, lang }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const isRtl = lang === 'ar';
  const dropdownRef = useRef<HTMLDivElement>(null);

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem('cni_token');
      const res = await fetch('/api/notifications', {
        headers: {
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        }
      });
      if (!res.ok) return;
      const data = await res.json();
      setNotifications(Array.isArray(data) ? data.slice(0, 20) : []);
    } catch {
      // Silently fail
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 10000);
    return () => clearInterval(interval);
  }, []);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen]);

  const unreadCount = notifications.filter(n => !n.readBy.includes(user.email)).length;

  const markAsRead = async (id: string) => {
    try {
      const token = localStorage.getItem('cni_token');
      await fetch(`/api/notifications/${id}/read`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ userId: user?.email || 'admin@cni.tn' })
      });
      setNotifications(prev =>
        prev.map(n => n._id === id ? { ...n, readBy: [...n.readBy, user.email] } : n)
      );
    } catch { /* silent */ }
  };

  const markAllAsRead = async () => {
    const unread = notifications.filter(n => !n.readBy.includes(user.email));
    const token = localStorage.getItem('cni_token');
    await Promise.all(unread.map(n =>
      fetch(`/api/notifications/${n._id}/read`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ userId: user?.email || 'admin@cni.tn' })
      }).catch(() => {})
    ));
    setNotifications(prev =>
      prev.map(n => ({ ...n, readBy: [...new Set([...n.readBy, user.email])] }))
    );
  };

  const deleteNotification = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const token = localStorage.getItem('cni_token');
      await fetch(`/api/notifications/${id}`, { 
        method: 'DELETE',
        headers: {
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        }
      });
      setNotifications(prev => prev.filter(n => n._id !== id));
    } catch { /* silent */ }
  };

  const deleteAll = async () => {
    const token = localStorage.getItem('cni_token');
    await Promise.all(
      notifications.map(n =>
        fetch(`/api/notifications/${n._id}`, { 
          method: 'DELETE',
          headers: {
            ...(token ? { 'Authorization': `Bearer ${token}` } : {})
          }
        }).catch(() => {})
      )
    );
    setNotifications([]);
  };

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'add': return <CheckCircle2 size={14} className="text-emerald-500" />;
      case 'delete': return <Trash2 size={14} className="text-red-500" />;
      default: return <Bell size={14} className="text-blue-500" />;
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => { setIsOpen(!isOpen); if (!isOpen) fetchNotifications(); }}
        className="relative p-3 bg-slate-50 text-slate-600 rounded-2xl hover:bg-blue-50 hover:text-blue-600 transition-all shadow-sm border border-slate-100"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className={`absolute top-16 ${isRtl ? 'left-0' : 'right-0'} w-80 bg-white rounded-[2rem] shadow-2xl border border-slate-100 z-50 overflow-hidden`}>
          {/* Header */}
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#002b5c]">
              {lang === 'ar' ? 'التنبيهات' : 'Notifications'}
              {unreadCount > 0 && (
                <span className="ml-2 bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-[9px]">{unreadCount}</span>
              )}
            </h3>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  title={lang === 'ar' ? 'تحديد الكل كمقروء' : 'Tout marquer comme lu'}
                  className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <CheckCheck size={14} />
                </button>
              )}
              {notifications.length > 0 && (
                <button
                  onClick={deleteAll}
                  title={lang === 'ar' ? 'مسح الكل' : 'Tout supprimer'}
                  className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {/* List */}
          <div className="max-h-80 overflow-y-auto custom-scrollbar">
            {notifications.length > 0 ? (
              notifications.map((n) => {
                const isRead = n.readBy.includes(user.email);
                return (
                  <div
                    key={n._id}
                    onClick={() => markAsRead(n._id)}
                    className={`p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer relative flex gap-3 ${!isRead ? 'bg-blue-50/40' : ''}`}
                  >
                    <div className="w-8 h-8 rounded-xl bg-white border border-slate-100 flex items-center justify-center shadow-sm shrink-0">
                      {getActionIcon(n.action)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-bold text-slate-900 leading-snug">
                        <span className="text-blue-600">@{n.userName}</span> {n.details}
                      </p>
                      <div className="flex items-center gap-1 text-[9px] text-slate-400 mt-1">
                        <Clock size={9} />
                        {new Date(n.timestamp).toLocaleString(lang === 'ar' ? 'ar-TN' : 'fr-FR')}
                      </div>
                    </div>
                    <div className="flex flex-col items-center gap-1 shrink-0">
                      {!isRead && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                      <button
                        onClick={(e) => deleteNotification(n._id, e)}
                        className="text-slate-200 hover:text-red-500 transition-colors p-0.5 rounded hover:bg-red-50"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-10 text-center space-y-3">
                <Bell size={28} className="mx-auto text-slate-200" />
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  {lang === 'ar' ? 'لا توجد تنبيهات' : 'Aucune notification'}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
