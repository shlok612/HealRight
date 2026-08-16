'use client';
import React from 'react';
import { Activity, Globe, BookOpen, ShieldCheck, Database, Languages } from 'lucide-react';
import { LanguageCode } from '../../types';
import { i18nTranslations } from '../../lib/i18n';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: LanguageCode;
  setLang: (l: LanguageCode) => void;
  forceDemo: boolean;
  setForceDemo: (d: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  lang,
  setLang,
  forceDemo,
  setForceDemo
}) => {
  const t = i18nTranslations[lang] || i18nTranslations.en;

  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('verify')}>
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-emerald-400 p-0.5 shadow-glow-cyan">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Activity className="w-6 h-6 text-sky-400 animate-pulse" />
              </div>
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-white flex items-center gap-1.5">
                Heal<span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">Right</span>
              </span>
              <span className="block text-[10px] font-semibold text-slate-400 tracking-wider uppercase">
                Evidence-First Platform
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => setActiveTab('verify')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'verify'
                  ? 'bg-sky-500/10 text-sky-400 border border-sky-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-850'
              }`}
            >
              <Activity className="w-4 h-4" />
              {t.nav_verify}
            </button>

            <button
              onClick={() => setActiveTab('map')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'map'
                  ? 'bg-sky-500/10 text-sky-400 border border-sky-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-850'
              }`}
            >
              <Globe className="w-4 h-4" />
              {t.nav_map}
            </button>

            <button
              onClick={() => setActiveTab('mil')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'mil'
                  ? 'bg-sky-500/10 text-sky-400 border border-sky-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-850'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              {t.nav_mil}
            </button>

            <button
              onClick={() => setActiveTab('sources')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'sources'
                  ? 'bg-sky-500/10 text-sky-400 border border-sky-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-850'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              {t.nav_sources}
            </button>
          </nav>

          {/* Right Controls: Mode Toggle & Language Selector */}
          <div className="flex items-center gap-3">
            {/* Live API vs Seeded Demo toggle */}
            <button
              onClick={() => setForceDemo(!forceDemo)}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                forceDemo
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                  : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
              }`}
              title="Toggle between live PubMed/Europe PMC query service and offline instant demo mode"
            >
              <Database className="w-3.5 h-3.5" />
              {forceDemo ? 'Demo Mode (Offline Seeded)' : 'Live API Mode'}
            </button>

            {/* Language Selector */}
            <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 gap-1">
              <Languages className="w-4 h-4 text-sky-400" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as LanguageCode)}
                className="bg-transparent text-xs font-medium text-slate-200 focus:outline-none cursor-pointer pr-1"
              >
                <option value="en" className="bg-slate-900 text-white">EN - English</option>
                <option value="hi" className="bg-slate-900 text-white">HI - हिंदी</option>
                <option value="or" className="bg-slate-900 text-white">OR - ଓଡ଼ିଆ</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
