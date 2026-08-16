'use client';
import React from 'react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';
import { LanguageCode } from '../../types';
import { i18nTranslations } from '../../lib/i18n';

interface Props {
  lang: LanguageCode;
}

export const DisclaimerBanner: React.FC<Props> = ({ lang }) => {
  const t = i18nTranslations[lang] || i18nTranslations.en;

  return (
    <div className="bg-amber-500/10 border-b border-amber-500/20 text-amber-200 text-xs py-2 px-4 flex items-center justify-center gap-2 backdrop-blur-md">
      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
      <span className="font-medium text-center">
        <strong className="text-amber-300 uppercase tracking-wider mr-1">Medical Disclaimer:</strong>
        {t.disclaimer}
      </span>
      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 ml-1 hidden sm:inline" />
    </div>
  );
};
