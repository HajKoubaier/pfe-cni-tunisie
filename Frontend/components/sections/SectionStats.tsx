
import React, { useEffect, useState, useRef } from 'react';
import { Language, HomeConfig } from '../../types';

interface CounterProps {
  value: string;
  duration?: number;
}

// --- LOGIQUE D'ANIMATION (Compteur) ---
const AnimatedCounter: React.FC<CounterProps> = ({ value, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.replace(/[^0-9]/g, '')) || 0;
  const suffix = value.replace(/[0-9]/g, '');
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const end = numericValue;
    if (start === end) {
      setCount(end);
      return;
    }

    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * (end - start) + start));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [numericValue, duration, isVisible]);

  return <span ref={counterRef}>{count.toLocaleString()}{suffix}</span>;
};

interface SectionStatsProps {
  lang: Language;
  config: HomeConfig;
}

// --- COMPOSANT : SectionStats ---
// Affiche les chiffres clés avec une animation au défilement
const SectionStats: React.FC<SectionStatsProps> = ({ lang, config }) => {
  const isRtl = lang === 'ar';
  const { about, statsSection } = config;
  
  if (!statsSection?.visible) return null;

  const getL = (obj: any) => (obj && obj[lang]) ? obj[lang] : (obj && obj.fr ? obj.fr : '');

  return (
    <section className="pt-40 pb-24 bg-white overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4 animate-reveal">
          <h2 className="text-4xl md:text-5xl font-black text-[#005bb7] uppercase tracking-tight">
            {getL(statsSection.title) || (lang === 'ar' ? 'المركز في أرقام' : 'CNI en chiffres')}
          </h2>
          <div className="w-24 h-1 bg-blue-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12">
          {(about.stats || []).map((stat, idx) => (
            <div 
              key={idx} 
              className="flex flex-col items-center text-center space-y-6 group animate-reveal"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Circular Counter */}
              <div className="relative w-40 h-40 flex flex-col items-center justify-center rounded-full border-4 border-[#5bc0de] transition-all duration-500 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-blue-200 bg-white">
                <div className="text-4xl font-black text-[#005bb7] tracking-tighter">
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="text-sm font-bold text-slate-700 uppercase tracking-widest mt-1">
                  {getL(stat.label)}
                </div>
              </div>

              {/* Description */}
              <div className="max-w-[200px]">
                <p className="text-sm font-medium text-slate-500 leading-relaxed italic">
                  {getL(stat.description)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectionStats;
