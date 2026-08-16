'use client';
import React from 'react';
import { ShieldCheck, ExternalLink, Database, Globe2, Award } from 'lucide-react';

const AUTHORITIES = [
  {
    name: 'World Health Organization (WHO)',
    code: 'WHO',
    category: 'Global Health Consensus',
    description: 'Direct health advisories, disease surveillance, and Mythbusters repository.',
    url: 'https://www.who.int/',
    trust_grade: 'A+'
  },
  {
    name: 'Centers for Disease Control and Prevention (CDC)',
    code: 'CDC',
    category: 'Infectious Disease Control',
    description: 'Clinical protocols, vaccine safety profiles, and genomic analysis guidelines.',
    url: 'https://www.cdc.gov/',
    trust_grade: 'A+'
  },
  {
    name: 'National Institutes of Health (NIH)',
    code: 'NIH',
    category: 'Biomedical Research Agency',
    description: 'Federal medical science agency overseeing clinical trial registries and PubMed.',
    url: 'https://www.nih.gov/',
    trust_grade: 'A+'
  },
  {
    name: 'Indian Council of Medical Research (ICMR)',
    code: 'ICMR',
    category: 'National Apex Body',
    description: 'Biomedical research guidelines, clinical practice protocols, and epidemiology data for India.',
    url: 'https://www.icmr.gov.in/',
    trust_grade: 'A+'
  },
  {
    name: 'National Health Service (NHS)',
    code: 'NHS',
    category: 'Public Healthcare System',
    description: 'Evidence-based patient guidance and clinical treatment standards.',
    url: 'https://www.nhs.uk/',
    trust_grade: 'A+'
  },
  {
    name: 'US Food and Drug Administration (FDA)',
    code: 'FDA',
    category: 'Regulatory Drug Safety',
    description: 'Therapeutic safety alerts, drug approvals, and medical device recalls.',
    url: 'https://www.fda.gov/',
    trust_grade: 'A+'
  },
  {
    name: 'PubMed / NCBI E-utilities API',
    code: 'PUBMED',
    category: 'Biomedical Literature Index',
    description: 'Over 36 million indexed biomedical citations and MEDLINE database records.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/',
    trust_grade: 'A+'
  },
  {
    name: 'Europe PMC REST API',
    code: 'EUROPE_PMC',
    category: 'Open Access Literature',
    description: 'Open access life science research articles, preprints, and clinical patent links.',
    url: 'https://europepmc.org/',
    trust_grade: 'A'
  }
];

export const TrustedSources: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <h2 className="text-xl font-black text-white">Trusted Authorities & Biomedical Repositories</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Whitelisted international health bodies and peer-reviewed literature indexed by HealRight for claim verification.
          </p>
        </div>

        <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold flex items-center gap-1.5">
          <Award className="w-4 h-4 text-emerald-400" />
          Strict Whitelist Enforced
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {AUTHORITIES.map((auth) => (
          <div
            key={auth.code}
            className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-sky-500/40 transition-all space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                  {auth.category}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Grade {auth.trust_grade}
                </span>
              </div>

              <h3 className="text-sm font-bold text-white leading-snug">
                {auth.name}
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed">
                {auth.description}
              </p>
            </div>

            <a
              href={auth.url}
              target="_blank"
              rel="noreferrer"
              className="py-2 px-3 rounded-xl bg-slate-950 hover:bg-slate-850 text-slate-300 hover:text-white border border-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
              Visit Official Authority Portal
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
