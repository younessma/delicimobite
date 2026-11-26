import React from 'react';
import { Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Language } from '../types/delicimobite';

interface LanguageToggleProps {
  compact?: boolean;
}

export function LanguageToggle({ compact = false }: LanguageToggleProps) {
  const { language, setLanguage } = useApp();

  const handleSelect = (next: Language) => {
    setLanguage(next);
  };

  return (
    <div
      role="group"
      aria-label="Language selector / Sélecteur de langue"
      className="inline-flex items-center rounded-xl bg-[#171717]/5 border border-[#171717]/10 p-0.5 shrink-0"
    >
      {!compact && (
        <span className="pl-2 pr-1 text-[#242424]/60 hidden sm:inline-flex" aria-hidden="true">
          <Globe className="w-3.5 h-3.5" />
        </span>
      )}
      <button
        type="button"
        onClick={() => handleSelect('fr')}
        aria-pressed={language === 'fr'}
        className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] ${
          language === 'fr'
            ? 'bg-[#171717] text-[#FFF8F0] shadow-xs'
            : 'text-[#242424]/75 hover:text-[#171717]'
        }`}
      >
        FR
      </button>
      <button
        type="button"
        onClick={() => handleSelect('en')}
        aria-pressed={language === 'en'}
        className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] ${
          language === 'en'
            ? 'bg-[#171717] text-[#FFF8F0] shadow-xs'
            : 'text-[#242424]/75 hover:text-[#171717]'
        }`}
      >
        EN
      </button>
    </div>
  );
}
