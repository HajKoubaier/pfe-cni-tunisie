
import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Language, SiteData } from '../../types';

interface BarreLateraleImagesProps {
  lang: Language;
  onImageClick?: (image: string) => void;
  siteData?: SiteData;
}

const BarreLateraleImages: React.FC<BarreLateraleImagesProps> = ({ lang, onImageClick, siteData }) => {
  const isRtl = lang === 'ar';
  const [selectedImage, setSelectedImage] = useState<{ url: string; label: string } | null>(null);

  const defaultSideImages = [
    { id: 'img1', url: '/assets/images/hero_50th.jpg', label: { fr: '50 Ans', ar: '50 سنة', en: '50 Years' } },
    { id: 'img2', url: '/assets/images/intranet.png', label: { fr: 'Intranet', ar: 'الإنترانت', en: 'Intranet' } },
    { id: 'img3', url: '/assets/images/hero_workspace.png', label: { fr: 'Espace', ar: 'فضاء', en: 'Space' } },
    { id: 'img4', url: '/assets/images/hero_hotline.jpg', label: { fr: 'Hotline', ar: 'مركز النداء', en: 'Hotline' } },
    { id: 'img6', url: '/assets/images/isie_new.png', label: { fr: 'ISIE', ar: 'الهيئة المستقلة للانتخابات', en: 'ISIE' } },
    { id: 'img7', url: '/assets/images/recrutement.png', label: { fr: 'Recrutement', ar: 'انتداب', en: 'Recruitment' } },
    { id: 'img8', url: '/assets/images/backup.png', label: { fr: 'Centre de Backup', ar: 'مركز حفظ البيانات', en: 'Backup Center' } },
  ];

  const sideImages = siteData?.sideImages && siteData.sideImages.length > 0 ? siteData.sideImages : defaultSideImages;

  const handleClick = (img: any) => {
    setSelectedImage({ url: img.url, label: img.label[lang] });
    onImageClick?.(img.url);
  };

  return (
    <>
      <div className={`fixed ${isRtl ? 'right-0' : 'left-0'} top-1/2 -translate-y-1/2 z-[9999] hidden lg:flex flex-col gap-3 p-3 bg-white/80 backdrop-blur-xl border border-slate-200 rounded-${isRtl ? 'l' : 'r'}-3xl shadow-2xl shadow-blue-900/5`}>
        {sideImages.map((img) => (
          <div key={img.id} className="relative group">
            <button
              onClick={() => handleClick(img)}
              className={`w-16 h-16 overflow-hidden transition-all duration-500 hover:scale-110 hover:z-10 shadow-sm border-2 border-transparent hover:border-blue-600 rounded-2xl bg-white group-hover:shadow-2xl`}
            >
              <img 
                src={img.url} 
                className="w-full h-full object-cover transition-all duration-500" 
                alt={img.label[lang] || img.label.fr} 
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (!target.src.includes('pattern.png')) {
                    target.src = '/assets/images/pattern.png';
                  }
                }}
              />
            </button>

            {/* Tooltip */}
            <div className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'right-full mr-4' : 'left-full ml-4'} px-4 py-2 bg-white shadow-2xl border border-slate-100 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none whitespace-nowrap z-50`}>
              <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">{img.label[lang]}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/95 backdrop-blur-2xl cursor-pointer"
          onClick={() => setSelectedImage(null)}
          style={{ animation: 'fadeIn 0.25s ease' }}
        >
          {/* Close button */}
          <button
            className="absolute top-6 right-6 text-white/80 hover:text-white hover:scale-110 transition-all z-10 bg-white/10 backdrop-blur-md rounded-full p-3 border border-white/20 shadow-2xl"
            onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
          >
            <X size={28} />
          </button>

          {/* Click hint */}
          <p className="absolute bottom-6 text-white/30 text-xs font-black uppercase tracking-[0.4em]">
            {lang === 'ar' ? 'اضغط في أي مكان للإغلاق' : lang === 'en' ? 'Click anywhere to close' : 'Cliquez pour fermer'}
          </p>

          <div
            className="relative w-full h-full flex flex-col items-center justify-center gap-6 p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.url}
              alt={selectedImage.label}
              className="max-w-[92vw] max-h-[85vh] w-auto h-auto rounded-2xl shadow-[0_40px_80px_rgba(0,0,0,0.8)] border border-white/10"
              style={{ objectFit: 'contain' }}
            />
            <h3 className="text-white/80 text-sm font-black uppercase tracking-[0.5em]">
              {selectedImage.label}
            </h3>
          </div>
        </div>
      )}
    </>
  );
};

export default BarreLateraleImages;
