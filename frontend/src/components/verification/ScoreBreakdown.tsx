'use client';
import React from 'react';
import { PlusCircle, MinusCircle, Shield, Info } from 'lucide-react';
import { ScoringFactor } from '../../types';

interface ScoreBreakdownProps {
  factors: ScoringFactor[];
  score: number;
}

export const ScoreBreakdown: React.FC<ScoreBreakdownProps> = ({ factors, score }) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-xl space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-sky-400" />
            Transparent Deterministic Scoring Model
          </h3>
          <p className="text-xs text-slate-400">
            Explicit non-probabilistic evidence weight aggregation factors.
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-semibold text-slate-200">
          Composite Index: <span className="text-sky-400 font-bold">{Math.round(score)}/100</span>
        </div>
      </div>

      <div className="space-y-3">
        {factors.map((f, idx) => {
          const isPositive = f.impact > 0;
          return (
            <div
              key={idx}
              className="flex items-start justify-between p-4 rounded-xl bg-slate-950 border border-slate-800/80 hover:border-slate-700 transition-all gap-4"
            >
              <div className="flex items-start gap-3">
                {isPositive ? (
                  <PlusCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <MinusCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <h4 className="text-xs font-bold text-slate-200">{f.factor_name}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed mt-0.5">{f.rationale}</p>
                </div>
              </div>

              <span
                className={`px-2.5 py-1 rounded-lg text-xs font-black shrink-0 ${
                  isPositive
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                }`}
              >
                {isPositive ? `+${f.impact}` : f.impact} pts
              </span>
            </div>
          );
        })}
      </div>

      <div className="p-3 rounded-xl bg-sky-500/5 border border-sky-500/10 text-xs text-slate-400 flex items-center gap-2">
        <Info className="w-4 h-4 text-sky-400 shrink-0" />
        <span>
          Scoring rules prioritize peer-reviewed systematic reviews (+30), health authority consensus guidelines (+25),
          and apply explicit point deficits (-30) for claims directly contradicted by WHO/CDC medical consensus.
        </span>
      </div>
    </div>
  );
};
