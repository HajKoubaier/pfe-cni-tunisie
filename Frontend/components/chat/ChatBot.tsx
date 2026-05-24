import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { Language } from '../../types';

// Inline FAQ data (no external data file needed)
const FAQ_FR = [
  { question: 'Comment obtenir une carte CIN ?', answer: 'Rendez-vous au bureau le plus proche avec les documents requis.' },
  { question: 'Quels documents sont nécessaires ?', answer: 'Carte d\'identité expirée ou certificat de naissance, photo d\'identité et justificatif de domicile.' },
  { question: 'Quel est le délai de traitement ?', answer: 'Le délai moyen est de 7 à 15 jours ouvrables.' },
];

const FAQ_AR = [
  { question: 'كيف أحصل على بطاقة التعريف الوطنية؟', answer: 'توجه إلى أقرب مكتب مع الوثائق المطلوبة.' },
  { question: 'ما هي الوثائق المطلوبة؟', answer: 'بطاقة هوية منتهية الصلاحية أو شهادة ميلاد، صورة شمسية ومثبت إقامة.' },
  { question: 'ما هي مدة المعالجة؟', answer: 'المدة المتوسطة هي من 7 إلى 15 يوم عمل.' },
];

interface ChatBotProps {
  lang?: Language;
}

// Simple glassmorphism style
const chatContainerStyle: React.CSSProperties = {
  position: 'fixed',
  bottom: '2rem',
  right: '2rem',
  width: '220px',
  maxHeight: '55vh',
  background: 'rgba(255,255,255,0.12)',
  backdropFilter: 'blur(12px)',
  borderRadius: '1rem',
  boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  transform: 'translateY(100%)',
  transition: 'transform 0.3s ease-in-out',
};

export const ChatBot: React.FC<ChatBotProps> = ({ lang = 'fr' }) => {
  const isRtl = lang === 'ar';
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState('');

  const faq = lang === 'ar' ? FAQ_AR : FAQ_FR;

  const handleSearch = () => {
    const match = faq.find(item =>
      item.question.toLowerCase().includes(query.toLowerCase())
    );
    if (match) setAnswer(match.answer);
    else setAnswer(isRtl ? 'عذرًا، لا أستطيع المساعدة الآن.' : "Sorry, I can't help right now.");
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-8 right-8 z-50 p-4 bg-[#00152b] text-white rounded-full shadow-lg hover:bg-blue-800 transition"
        aria-label={isRtl ? 'فتح الدردشة' : 'Open chat'}
      >
        <MessageSquare size={24} />
      </button>

      {/* Chat window */}
      <div
        style={{
          ...chatContainerStyle,
          transform: open ? 'translateY(0)' : 'translateY(100%)',
          right: isRtl ? 'unset' : '2rem',
          left: isRtl ? '2rem' : 'unset',
        }}
        dir={isRtl ? 'rtl' : 'ltr'}
        className="z-40"
      >
        <div className="flex-1 p-4 overflow-y-auto text-white">
          <h2 className="text-lg font-bold mb-2">
            {isRtl ? 'مساعدة' : 'Help'}
          </h2>
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={isRtl ? 'اكتب سؤالك...' : 'Ask a question...'}
            className="w-full p-2 mb-2 rounded-md border border-gray-300 focus:outline-none"
          />
          <button
            onClick={handleSearch}
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            {isRtl ? 'إرسال' : 'Send'}
          </button>
          {answer && (
            <p className="mt-4 p-2 bg-white/20 rounded-md">
              {answer}
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default ChatBot;
