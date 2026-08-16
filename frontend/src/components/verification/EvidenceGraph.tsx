'use client';
import React, { useState } from 'react';
import { GitGraph, ShieldCheck, ExternalLink, FileText, CheckCircle2, XCircle, MinusCircle, AlertTriangle, Circle } from 'lucide-react';
import { EvidenceItem, VerificationResponse } from '../../types';

interface EvidenceGraphProps {
  data: VerificationResponse;
}

export const EvidenceGraph: React.FC<EvidenceGraphProps> = ({ data }) => {
  const [selectedNode, setSelectedNode] = useState<EvidenceItem | null>(
    data.evidence.length > 0 ? data.evidence[0] : null
  );

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-xl space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <GitGraph className="w-5 h-5 text-sky-400" />
            Interactive Evidence Knowledge Graph
          </h3>
          <p className="text-xs text-slate-400">
            Visual topology mapping verified claim assertions to retrieved literature, entailment relation, and directness.
          </p>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-slate-300 font-medium">
          {data.evidence.length} Retrieved Sources
        </span>
      </div>

      {/* Visual Canvas Diagram */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Graph Nodes Canvas */}
        <div className="lg:col-span-2 bg-slate-950 border border-slate-800/80 rounded-xl p-6 relative min-h-[340px] flex flex-col justify-between">
          {/* Top Node: Core Claim */}
          <div className="flex justify-center">
            <div className="px-5 py-3 rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-600 text-white font-bold text-xs shadow-glow-cyan max-w-md text-center border border-sky-400/30">
              <span className="text-[10px] text-sky-200 block uppercase font-semibold">Primary Target Claim</span>
              "{data.original_claim}"
            </div>
          </div>

          {/* Connection Lines */}
          <div className="my-6 relative flex items-center justify-center">
            <div className="w-0.5 h-12 bg-slate-800" />
          </div>

          {/* Bottom Nodes: Retrieved Literature & Authorities */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {data.evidence.map((item) => {
              const isSelected = selectedNode?.id === item.id;
              const isDirectSupport = item.relation === 'DIRECTLY_SUPPORTS';
              const isDirectContradict = item.relation === 'DIRECTLY_CONTRADICTS';
              const isIndirectContext = item.relation === 'INDIRECT_CONTEXTUAL';

              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedNode(item)}
                  className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between space-y-2.5 ${
                    isSelected
                      ? 'bg-sky-500/10 border-sky-500 shadow-glow-cyan'
                      : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
                        isDirectSupport
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : isDirectContradict
                          ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                          : isIndirectContext
                          ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                          : 'bg-slate-800 text-slate-300 border border-slate-700'
                      }`}
                    >
                      {isDirectSupport && '🟢 DIRECT SUPPORTS'}
                      {isDirectContradict && '🔴 CONTRADICTS'}
                      {isIndirectContext && '◯ INDIRECT'}
                      {!isDirectSupport && !isDirectContradict && !isIndirectContext && '⚪ DOES NOT ADDRESS'}
                    </span>
                    {isDirectContradict && <XCircle className="w-4 h-4 text-rose-400" />}
                    {isDirectSupport && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                    {isIndirectContext && <AlertTriangle className="w-4 h-4 text-amber-400" />}
                    {!isDirectSupport && !isDirectContradict && !isIndirectContext && <Circle className="w-4 h-4 text-slate-400" />}
                  </div>

                  <h4 className="text-xs font-semibold text-slate-200 line-clamp-2">
                    {item.title}
                  </h4>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1.5 border-t border-slate-850">
                    <span className="truncate max-w-[120px]">{item.journal_or_publisher}</span>
                    <span className="font-semibold text-slate-300">{item.directness || 'INDIRECT'}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Node Details Card */}
        <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-5 space-y-4">
          {selectedNode ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2 border-b border-slate-900 pb-3">
                <div>
                  <span className="text-[10px] font-bold text-sky-400 uppercase tracking-wider block">
                    {selectedNode.source_type}
                  </span>
                  <h4 className="text-sm font-bold text-white leading-snug">
                    {selectedNode.title}
                  </h4>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-black bg-sky-500/10 text-sky-400 border border-sky-500/20 shrink-0">
                  Grade {selectedNode.credibility_grade}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between text-slate-400">
                  <span>Evidence Direction:</span>
                  <span
                    className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                      selectedNode.relation === 'DIRECTLY_SUPPORTS'
                        ? 'bg-emerald-500/10 text-emerald-400'
                        : selectedNode.relation === 'DIRECTLY_CONTRADICTS'
                        ? 'bg-rose-500/10 text-rose-400'
                        : selectedNode.relation === 'INDIRECT_CONTEXTUAL'
                        ? 'bg-amber-500/10 text-amber-300'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {selectedNode.relation === 'DIRECTLY_SUPPORTS' && '🟢 DIRECTLY SUPPORTS'}
                    {selectedNode.relation === 'DIRECTLY_CONTRADICTS' && '🔴 DIRECTLY CONTRADICTS'}
                    {selectedNode.relation === 'INDIRECT_CONTEXTUAL' && '◯ INDIRECT / CONTEXTUAL'}
                    {selectedNode.relation === 'DOES_NOT_DIRECTLY_ADDRESS' && '⚪ DOES NOT ADDRESS CLAIM'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>Evidence Directness:</span>
                  <span className="text-slate-200 font-bold">{selectedNode.directness || 'INDIRECT'}</span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>Evidence Type:</span>
                  <span className="text-slate-200 font-semibold">{selectedNode.evidence_type || 'CLINICAL_TRIAL'}</span>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-semibold text-slate-400 block">Abstract Snippet:</span>
                <p className="text-xs text-slate-300 italic bg-slate-900 p-3 rounded-lg border border-slate-850 leading-relaxed">
                  "{selectedNode.abstract_snippet}"
                </p>
              </div>

              <a
                href={selectedNode.url}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2 px-3 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/30 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Read Full Peer-Reviewed Citation
              </a>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400 text-xs">
              Select a literature node on the left to inspect abstract and peer-review credibility details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
