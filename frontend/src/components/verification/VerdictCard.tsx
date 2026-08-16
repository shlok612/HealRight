'use client';
import React from 'react';
import { 
  ShieldCheck, AlertOctagon, CheckCircle, Info, AlertTriangle, 
  HelpCircle, Layers, HeartPulse, Activity, Sparkles, FileText
} from 'lucide-react';
import { VerificationResponse, VerdictType, RiskLevel, LanguageCode, EvidenceRelation } from '../../types';
import { i18nTranslations } from '../../lib/i18n';

interface VerdictCardProps {
  data: VerificationResponse;
  lang: LanguageCode;
}

export const VERDICT_CONFIG: Record<VerdictType, { 
  label: string; 
  bg: string; 
  text: string; 
  border: string; 
  glow: string;
  badgeBg: string;
  icon: any 
}> = {
  SUPPORTED: {
    label: 'SUPPORTED',
    bg: 'bg-emerald-950/40',
    text: 'text-emerald-400',
    border: 'border-emerald-500/40',
    glow: 'shadow-[0_0_35px_-5px_rgba(16,185,129,0.35)]',
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    icon: CheckCircle
  },
  MOSTLY_SUPPORTED: {
    label: 'MOSTLY SUPPORTED',
    bg: 'bg-emerald-950/30',
    text: 'text-emerald-300',
    border: 'border-emerald-400/40',
    glow: 'shadow-[0_0_35px_-5px_rgba(52,211,153,0.3)]',
    badgeBg: 'bg-emerald-400/20 text-emerald-300 border-emerald-400/40',
    icon: CheckCircle
  },
  PARTIALLY_SUPPORTED: {
    label: 'PARTIALLY SUPPORTED',
    bg: 'bg-amber-950/30',
    text: 'text-amber-400',
    border: 'border-amber-500/40',
    glow: 'shadow-[0_0_35px_-5px_rgba(245,158,11,0.3)]',
    badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    icon: Info
  },
  INSUFFICIENT_EVIDENCE: {
    label: 'INSUFFICIENT EVIDENCE',
    bg: 'bg-slate-900/60',
    text: 'text-slate-300',
    border: 'border-slate-700',
    glow: 'shadow-[0_0_30px_-5px_rgba(148,163,184,0.2)]',
    badgeBg: 'bg-slate-800 text-slate-300 border-slate-700',
    icon: HelpCircle
  },
  NOT_SUPPORTED: {
    label: 'NOT SUPPORTED',
    bg: 'bg-rose-950/40',
    text: 'text-rose-400',
    border: 'border-rose-500/40',
    glow: 'shadow-[0_0_35px_-5px_rgba(244,63,94,0.35)]',
    badgeBg: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    icon: AlertTriangle
  },
  CONTRADICTED: {
    label: 'CONTRADICTED',
    bg: 'bg-red-950/50',
    text: 'text-red-400',
    border: 'border-red-500/50',
    glow: 'shadow-[0_0_40px_-5px_rgba(239,68,68,0.4)]',
    badgeBg: 'bg-red-500/25 text-red-300 border-red-500/50',
    icon: AlertOctagon
  },
  CONTEXT_REQUIRED: {
    label: 'CONTEXT REQUIRED',
    bg: 'bg-purple-950/40',
    text: 'text-purple-300',
    border: 'border-purple-500/40',
    glow: 'shadow-[0_0_35px_-5px_rgba(168,85,247,0.3)]',
    badgeBg: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    icon: Info
  }
};

export const RISK_CONFIG: Record<RiskLevel, { label: string; color: string; bg: string; border: string }> = {
  LOW: { label: 'LOW RISK', color: 'text-emerald-300', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
  MODERATE: { label: 'MODERATE RISK', color: 'text-amber-300', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
  HIGH: { label: 'HIGH RISK', color: 'text-rose-300', bg: 'bg-rose-500/10', border: 'border-rose-500/30' },
  CRITICAL: { label: 'CRITICAL HEALTH RISK', color: 'text-red-400 font-black animate-pulse', bg: 'bg-red-500/20', border: 'border-red-500/50' }
};

export const RELATION_BADGE: Record<EvidenceRelation, { label: string; bg: string; text: string; border: string }> = {
  DIRECTLY_SUPPORTS: {
    label: '🟢 DIRECTLY SUPPORTS',
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-400',
    border: 'border-emerald-500/30'
  },
  DIRECTLY_CONTRADICTS: {
    label: '🔴 DIRECTLY CONTRADICTS',
    bg: 'bg-rose-500/10',
    text: 'text-rose-400',
    border: 'border-rose-500/30'
  },
  INDIRECT_CONTEXTUAL: {
    label: '◯ INDIRECT / CONTEXTUAL',
    bg: 'bg-amber-500/10',
    text: 'text-amber-300',
    border: 'border-amber-500/30'
  },
  DOES_NOT_DIRECTLY_ADDRESS: {
    label: '⚪ DOES NOT ADDRESS CLAIM',
    bg: 'bg-slate-800/80',
    text: 'text-slate-300',
    border: 'border-slate-700'
  }
};

export const VerdictCard: React.FC<VerdictCardProps> = ({ data, lang }) => {
  const t = i18nTranslations[lang] || i18nTranslations.en;
  const config = VERDICT_CONFIG[data.verdict] || VERDICT_CONFIG.INSUFFICIENT_EVIDENCE;
  const risk = RISK_CONFIG[data.risk_level] || RISK_CONFIG.MODERATE;
  const IconComponent = config.icon;

  return (
    <div className="space-y-6">
      {/* 🌟 HIGHLIGHTED VERDICT BANNER CARD */}
      <div className={`relative overflow-hidden rounded-3xl border ${config.border} ${config.bg} ${config.glow} p-6 sm:p-8 backdrop-blur-2xl transition-all`}>
        {/* Top Accent Light Beam */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-sky-400 to-emerald-400" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          {/* Target Claim Statement & Category */}
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-[11px] font-bold uppercase tracking-wider text-sky-400">
                <HeartPulse className="w-3.5 h-3.5 text-teal-400" />
                Verified Health Proposition
              </span>

              {data.claim_type && (
                <span className="px-2.5 py-1 rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/30 text-[10px] font-extrabold uppercase">
                  Category: {data.claim_type}
                </span>
              )}
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-white leading-tight tracking-tight">
              "{data.original_claim}"
            </h2>
          </div>

          {/* Verdict Highlight Badge & Health Risk Badge */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0 w-full sm:w-auto">
            {/* Primary Verdict Card Badge */}
            <div className={`px-6 py-3.5 rounded-2xl border ${config.badgeBg} ${config.border} flex items-center justify-center gap-3 shadow-xl backdrop-blur-md`}>
              <IconComponent className={`w-7 h-7 ${config.text} shrink-0`} />
              <div>
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest block">
                  Official Verdict
                </span>
                <span className={`text-base sm:text-lg font-black tracking-wide ${config.text}`}>
                  {config.label}
                </span>
              </div>
            </div>

            {/* Risk Classification Badge */}
            <div className={`px-4 py-2 rounded-xl border ${risk.bg} ${risk.border} text-xs font-black ${risk.color} flex items-center justify-center gap-2`}>
              <Activity className="w-4 h-4 text-rose-400 shrink-0" />
              {risk.label}
            </div>
          </div>
        </div>
      </div>

      {/* 🌟 HIGHLIGHTED GROUNDED SUMMARY & SUPPORT SCORE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Support Score Gauge */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-4 shadow-xl backdrop-blur-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 to-teal-400" />
          
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-teal-400" />
            {t.score_label}
          </span>

          <div className="relative flex items-center justify-center w-32 h-32">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-850"
                strokeWidth="3.8"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className={config.text}
                strokeDasharray={`${data.evidence_support_score}, 100`}
                strokeWidth="3.8"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-black text-white">{Math.round(data.evidence_support_score)}%</span>
              <span className="text-[10px] text-slate-400 uppercase font-extrabold tracking-wider">Literature Weight</span>
            </div>
          </div>

          <p className="text-xs text-slate-300 font-medium leading-tight max-w-xs">
            {data.score_interpretation}
          </p>

          <p className="text-[10px] text-slate-400 italic pt-2 border-t border-slate-800/80">
            {t.non_prob_note}
          </p>
        </div>

        {/* Highlighted Clinical Evidence Summary */}
        <div className="lg:col-span-2 bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-teal-950/30 border border-teal-500/30 rounded-2xl p-6 sm:p-7 shadow-2xl backdrop-blur-xl space-y-4 relative overflow-hidden">
          <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-gradient-to-b from-teal-400 via-sky-400 to-emerald-400" />
          
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <h3 className="text-sm font-extrabold text-teal-300 uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-teal-400" />
              Grounded Evidence Summary
            </h3>
            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/20">
              Clinical Assessment
            </span>
          </div>

          <p className="text-sm sm:text-base text-slate-100 leading-relaxed font-medium bg-slate-950/70 p-5 rounded-xl border border-slate-800/90 shadow-inner">
            {data.explanation}
          </p>
        </div>
      </div>

      {/* Atomic Claims Decomposition Section */}
      {data.sub_claims && data.sub_claims.length > 0 && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-sky-400" />
              Atomic Claims Decomposition & Evidence Entailment
            </span>
            <span className="text-[11px] text-slate-400 font-semibold">
              {data.sub_claims.length} Sub-Claims Evaluated
            </span>
          </div>

          <div className="space-y-3">
            {data.sub_claims.map((sub) => {
              const subConf = VERDICT_CONFIG[sub.status] || VERDICT_CONFIG.INSUFFICIENT_EVIDENCE;
              const relBadge = RELATION_BADGE[sub.relation] || RELATION_BADGE.DOES_NOT_DIRECTLY_ADDRESS;

              return (
                <div key={sub.id} className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 transition-all space-y-2.5 text-xs">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-slate-100 font-semibold leading-snug">{sub.text}</span>
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black shrink-0 ${subConf.bg} ${subConf.text} border ${subConf.border}`}>
                      {subConf.label}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between text-[11px] pt-2 border-t border-slate-850 gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400">Evidence Direction:</span>
                      <span className={`font-bold px-2 py-0.5 rounded text-[10px] border ${relBadge.bg} ${relBadge.text} ${relBadge.border}`}>
                        {relBadge.label}
                      </span>

                      <span className="text-slate-400 ml-2">Directness:</span>
                      <span className="font-semibold text-slate-200">{sub.directness || 'INDIRECT'}</span>
                    </div>

                    {sub.evidence_quality && (
                      <span className="text-slate-400 italic text-[10px] bg-slate-900 px-2 py-0.5 rounded border border-slate-850">
                        {sub.evidence_quality}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
