'use client';
import React from 'react';
import { Activity, ExternalLink, ShieldCheck } from 'lucide-react';
import { LanguageCode } from '../../types';
import { i18nTranslations } from '../../lib/i18n';

export const Footer: React.FC<{ lang: LanguageCode }> = ({ lang }) => {
  const t = i18nTranslations[lang] || i18nTranslations.en;

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 text-sm py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Brand & Tagline */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-sky-400" />
              <span className="text-lg font-bold text-white">HealRight</span>
            </div>
            <p className="text-xs text-slate-300 italic font-medium">"{t.tagline}"</p>
            <p className="text-xs text-slate-400 leading-relaxed max-w-lg">
              HealRight is an evidence-first health misinformation verification and media-information-literacy (MIL) platform.
              Built around controlled verdict scoring, literature consensus, and transparent source credibility.
            </p>
          </div>

          {/* Col 2: Core Principles */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">Core Product Principles</h4>
            <ul className="text-xs space-y-1.5 text-slate-400">
              <li className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Evidence before AI opinion</li>
              <li className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Trusted sources before random pages</li>
              <li className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Transparency before black-box verdicts</li>
              <li className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Uncertainty before false certainty</li>
            </ul>
          </div>

          {/* Col 3: Trusted Authorities */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">Indexed Authority Databases</h4>
            <div className="flex flex-wrap gap-1.5">
              {['WHO', 'CDC', 'NIH', 'NHS', 'FDA', 'ICMR', 'PubMed', 'Europe PMC'].map((src) => (
                <span key={src} className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-900 border border-slate-800 text-sky-300">
                  {src}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} HealRight Platform. All rights reserved.</p>
          <p className="text-center sm:text-right text-slate-400">
            {t.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
};
