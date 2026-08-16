'use client';

import React, { useState } from 'react';
import { DisclaimerBanner } from '../components/layout/DisclaimerBanner';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { ClaimInput } from '../components/verification/ClaimInput';
import { VerdictCard } from '../components/verification/VerdictCard';
import { EvidenceGraph } from '../components/verification/EvidenceGraph';
import { ScoreBreakdown } from '../components/verification/ScoreBreakdown';
import { DoctorQuestions } from '../components/verification/DoctorQuestions';
import { GlobalMisinformationMap } from '../components/map/GlobalMisinformationMap';
import { LearningHub } from '../components/mil/LearningHub';
import { TrustedSources } from '../components/sources/TrustedSources';
import { verifyClaimApi } from '../lib/api';
import { VerificationResponse, LanguageCode } from '../types';
import { i18nTranslations } from '../lib/i18n';
import { ShieldCheck, GitGraph, BarChart3, Stethoscope, BookOpen, ExternalLink, Award } from 'lucide-react';

export default function Home() {
  const [activeNavTab, setActiveNavTab] = useState<string>('verify');
  const [lang, setLang] = useState<LanguageCode>('en');
  const [forceDemo, setForceDemo] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [result, setResult] = useState<VerificationResponse | null>(null);
  const [activeResultTab, setActiveResultTab] = useState<'summary' | 'graph' | 'scoring' | 'literature' | 'doctor'>('summary');

  const t = i18nTranslations[lang] || i18nTranslations.en;

  const handleVerify = async (claimText: string, inputType: string, selectedLang: LanguageCode) => {
    setIsLoading(true);
    try {
      const response = await verifyClaimApi(claimText, inputType, selectedLang, forceDemo);
      setResult(response);
      setActiveResultTab('summary');
    } catch (error) {
      console.error('Failed to execute verification flow:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-sky-500 selection:text-slate-950">
      {/* Medical Safety Positioning Banner */}
      <DisclaimerBanner lang={lang} />

      {/* Main Header & Navigation */}
      <Navbar
        activeTab={activeNavTab}
        setActiveTab={setActiveNavTab}
        lang={lang}
        setLang={setLang}
        forceDemo={forceDemo}
        setForceDemo={setForceDemo}
      />

      {/* Hero Header Section */}
      <div className="relative overflow-hidden border-b border-slate-800/60 bg-gradient-to-b from-sky-950/20 via-slate-950 to-slate-950 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 text-xs font-bold tracking-wide uppercase">
            <Award className="w-4 h-4 text-sky-400" />
            Evidence-First Health Verification & MIL Platform
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white max-w-4xl mx-auto leading-tight">
            Don't Just Trust Health Claims. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-emerald-300 to-teal-400">
              Verify The Peer-Reviewed Evidence.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto font-medium">
            {t.tagline} Powered by PubMed, Europe PMC, and official health authority guidelines (WHO, CDC, ICMR, NIH, FDA).
          </p>
        </div>

        {/* Ambient Glow Orbs */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Main Container Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {activeNavTab === 'verify' && (
          <div className="space-y-10">
            {/* Input Component */}
            <ClaimInput
              onVerify={handleVerify}
              isLoading={isLoading}
              lang={lang}
              setLang={setLang}
            />

            {/* Verification Result Display */}
            {result && (
              <div className="space-y-6 animate-fadeIn">
                {/* Result Sub-Navigation Tabs */}
                <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-3">
                  <button
                    onClick={() => setActiveResultTab('summary')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                      activeResultTab === 'summary'
                        ? 'bg-sky-500 text-slate-950 shadow-glow-cyan font-bold'
                        : 'bg-slate-900 text-slate-400 hover:text-white'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4" />
                    {t.tab_summary}
                  </button>

                  <button
                    onClick={() => setActiveResultTab('graph')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                      activeResultTab === 'graph'
                        ? 'bg-sky-500 text-slate-950 shadow-glow-cyan font-bold'
                        : 'bg-slate-900 text-slate-400 hover:text-white'
                    }`}
                  >
                    <GitGraph className="w-4 h-4" />
                    {t.tab_graph}
                  </button>

                  <button
                    onClick={() => setActiveResultTab('scoring')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                      activeResultTab === 'scoring'
                        ? 'bg-sky-500 text-slate-950 shadow-glow-cyan font-bold'
                        : 'bg-slate-900 text-slate-400 hover:text-white'
                    }`}
                  >
                    <BarChart3 className="w-4 h-4" />
                    {t.tab_scoring}
                  </button>

                  <button
                    onClick={() => setActiveResultTab('doctor')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                      activeResultTab === 'doctor'
                        ? 'bg-sky-500 text-slate-950 shadow-glow-cyan font-bold'
                        : 'bg-slate-900 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Stethoscope className="w-4 h-4" />
                    {t.tab_doctor_q} ({result.doctor_questions.length})
                  </button>
                </div>

                {/* Tab Views */}
                {activeResultTab === 'summary' && (
                  <div className="space-y-6">
                    <VerdictCard data={result} lang={lang} />
                  </div>
                )}

                {activeResultTab === 'graph' && (
                  <EvidenceGraph data={result} />
                )}

                {activeResultTab === 'scoring' && (
                  <ScoreBreakdown factors={result.scoring_factors} score={result.evidence_support_score} />
                )}

                {activeResultTab === 'doctor' && (
                  <DoctorQuestions questions={result.doctor_questions} />
                )}
              </div>
            )}
          </div>
        )}

        {activeNavTab === 'map' && <GlobalMisinformationMap />}

        {activeNavTab === 'mil' && <LearningHub />}

        {activeNavTab === 'sources' && <TrustedSources />}
      </main>

      {/* Footer */}
      <Footer lang={lang} />
    </div>
  );
}
