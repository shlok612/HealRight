'use client';
import React, { useState } from 'react';
import { Stethoscope, HelpCircle, Copy, Check, MessageSquare } from 'lucide-react';
import { DoctorQuestion } from '../../types';

interface DoctorQuestionsProps {
  questions: DoctorQuestion[];
}

export const DoctorQuestions: React.FC<DoctorQuestionsProps> = ({ questions }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (q: DoctorQuestion) => {
    navigator.clipboard.writeText(q.question);
    setCopiedId(q.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-xl space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-sky-400" />
            Clinical Doctor-Question Generator
          </h3>
          <p className="text-xs text-slate-400">
            Targeted questions to print or copy for your healthcare provider based on verified claim evidence.
          </p>
        </div>

        <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold">
          Patient Empowerment Tool
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {questions.map((q) => (
          <div
            key={q.id}
            className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-all space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                  {q.category}
                </span>
                <button
                  onClick={() => handleCopy(q)}
                  className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
                >
                  {copiedId === q.id ? (
                    <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                      <Check className="w-3.5 h-3.5" /> Copied
                    </span>
                  ) : (
                    <span className="flex items-center gap-1">
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </span>
                  )}
                </button>
              </div>

              <h4 className="text-sm font-semibold text-slate-100 leading-snug">
                "{q.question}"
              </h4>
            </div>

            <p className="text-xs text-slate-400 italic bg-slate-900/60 p-2.5 rounded-lg border border-slate-850">
              <strong className="text-slate-300 not-italic">Clinical Context: </strong>
              {q.clinical_context}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
