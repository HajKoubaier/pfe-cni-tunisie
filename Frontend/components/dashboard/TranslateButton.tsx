import React, { useState } from 'react';
import { Sparkles, Loader2, Languages } from 'lucide-react';
import { translateText } from '../../src/utils/translator';
import { Language } from '../../types';

interface TranslateButtonProps {
  text: string;
  sourceLang: string;
  targetLang: string;
  onTranslated: (translatedText: string) => void;
  variant?: 'minimal' | 'full';
}

const TranslateButton: React.FC<TranslateButtonProps> = ({ 
  text, 
  sourceLang, 
  targetLang, 
  onTranslated,
  variant = 'minimal'
}) => {
  const [isTranslating, setIsTranslating] = useState(false);

  const handleTranslate = async () => {
    if (!text || text.trim() === '') return;
    
    setIsTranslating(true);
    try {
      const result = await translateText(text, sourceLang, targetLang);
      onTranslated(result);
    } catch (error) {
      console.error('Translation failed', error);
    } finally {
      setIsTranslating(false);
    }
  };

  if (variant === 'full') {
    return (
      <button
        onClick={handleTranslate}
        disabled={isTranslating || !text}
        className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-100 disabled:opacity-50 transition-all shadow-sm"
      >
        {isTranslating ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
        <span>Traduire en {targetLang.toUpperCase()}</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleTranslate}
      disabled={isTranslating || !text}
      title={`Traduire automatiquement en ${targetLang.toUpperCase()}`}
      className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg disabled:opacity-30 transition-all"
    >
      {isTranslating ? <Loader2 size={14} className="animate-spin" /> : <Languages size={14} />}
    </button>
  );
};

export default TranslateButton;
