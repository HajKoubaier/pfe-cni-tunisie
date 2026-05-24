
import React, { useState } from 'react';
import { Home, Briefcase, FileText, Send, Globe, Info, LayoutGrid, LucideIcon, Target, Gavel } from 'lucide-react';
import { AppView, Language } from '../../types';
import { translations } from '../../translations';
import { menuItemsData } from '../../src/data/menuItems';

const ICON_MAP: Record<string, LucideIcon> = {
    Home,
    Info,
    Target,
    LayoutGrid,
    FileText,
    Gavel,
    Globe,
    Send
};

interface NavigationLateraleProps {
    currentView: AppView;
    setView: (view: AppView) => void;
    lang: Language;
}

interface NavItem {
    id: AppView;
    icon: LucideIcon;
    label: { fr: string, ar: string, en: string };
}

export const NavigationLaterale: React.FC<NavigationLateraleProps> = ({ currentView, setView, lang }) => {
    const [clickPos, setClickPos] = useState({ x: 0, y: 0, active: false, id: '' });
    const t = translations[lang as Language];
    const isRtl = t.dir === 'rtl';

    const navItems = menuItemsData.map(item => ({
        ...item,
        icon: ICON_MAP[item.iconName] || Info
    }));

    const handleClick = (e: React.MouseEvent, id: AppView) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = isRtl ? rect.right - e.clientX : e.clientX - rect.left;
        const y = e.clientY - rect.top;

        setClickPos({ x, y, active: true, id });
        setTimeout(() => {
            setClickPos(prev => ({ ...prev, active: false }));
            setView(id);
        }, 400);
    };

    return (
        <nav className={`fixed top-0 ${isRtl ? 'right-0' : 'left-0'} h-screen w-24 bg-white/80 backdrop-blur-xl border-${isRtl ? 'l' : 'r'} border-slate-100 z-[100] flex flex-col items-center py-10 gap-8 shadow-2xl`}>
            <div className="w-14 h-14 bg-white rounded-2xl p-2.5 mb-4 border border-slate-100 shadow-sm group hover:scale-110 transition-transform duration-500 relative overflow-hidden">
                <img src="/assets/images/cni_logo.png" alt="Logo" className="w-full h-full object-contain relative z-10" />
            </div>

            <div className="flex flex-col gap-4 w-full px-3">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentView === item.view;

                    return (
                        <button
                            key={item.id}
                            onClick={(e) => handleClick(e, item.view as AppView)}
                            className={`relative group w-16 aspect-square rounded-2xl flex items-center justify-center transition-all duration-500 overflow-hidden
                ${isActive ? 'bg-blue-600 shadow-xl text-white' : 'text-slate-400 hover:bg-slate-50 hover:text-blue-600'}`}
                        >
                            <div className="relative z-10 flex flex-col items-center gap-1.5">
                                <Icon size={24} strokeWidth={isActive ? 3 : 2} className="transition-all duration-300" />
                                <span className="text-[7px] font-black uppercase tracking-[0.1em] opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-1 group-hover:translate-y-0">
                                    {item.label[lang] || item.label.fr}
                                </span>
                            </div>

                            {/* Active Indicator Advanced */}
                            {isActive && (
                                <div className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'right-1' : 'left-1'} w-1.5 h-6 bg-white/20 rounded-full`} />
                            )}
                        </button>
                    );
                })}
            </div>

            <div className="mt-auto flex flex-col gap-4 items-center opacity-40 hover:opacity-100 transition-opacity pb-6">
                <div className="w-px h-12 bg-slate-200" />
                <span className="[writing-mode:vertical-lr] text-[9px] font-black tracking-[0.3em] text-slate-400 uppercase">
                    CNI TUNISIE
                </span>
            </div>
        </nav>
    );
};

export default NavigationLaterale;
