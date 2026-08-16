'use client';
import React, { useState } from 'react';
import { Globe, MapPin, AlertTriangle, ShieldAlert, ArrowRight, Filter, Search } from 'lucide-react';
import { CountrySnapshot } from '../../types';

const DEMO_SNAPSHOTS: CountrySnapshot[] = [
  {
    country_code: 'IND',
    country_name: 'India',
    latitude: 20.5937,
    longitude: 78.9629,
    misinformation_risk_index: 78,
    trending_category: 'Infectious Diseases & Herbal Cures',
    active_claims_count: 1420,
    sample_claims: [
      { claim: 'Drinking warm salt water on an empty stomach reverses severe hypertension', verdict: 'CONTRADICTED', risk: 'CRITICAL' },
      { claim: 'Turmeric curcumin extract has anti-inflammatory properties shown in clinical studies', verdict: 'SUPPORTED', risk: 'LOW' },
      { claim: 'Garlic and lemon juice cure COVID-19', verdict: 'CONTRADICTED', risk: 'HIGH' }
    ]
  },
  {
    country_code: 'USA',
    country_name: 'United States',
    latitude: 37.0902,
    longitude: -95.7129,
    misinformation_risk_index: 65,
    trending_category: 'Vaccine Genomics & Wellness Supplements',
    active_claims_count: 1890,
    sample_claims: [
      { claim: 'mRNA vaccines modify human nuclear DNA permanently', verdict: 'CONTRADICTED', risk: 'CRITICAL' },
      { claim: 'High dose Vitamin C prevents all seasonal flu', verdict: 'PARTIALLY_SUPPORTED', risk: 'LOW' }
    ]
  },
  {
    country_code: 'GBR',
    country_name: 'United Kingdom',
    latitude: 55.3781,
    longitude: -3.4360,
    misinformation_risk_index: 42,
    trending_category: 'Oncology Diets & Alternative Therapies',
    active_claims_count: 610,
    sample_claims: [
      { claim: 'Alkaline water starves cancer cells by increasing blood pH', verdict: 'CONTRADICTED', risk: 'HIGH' }
    ]
  },
  {
    country_code: 'NGA',
    country_name: 'Nigeria',
    latitude: 9.0820,
    longitude: 8.6753,
    misinformation_risk_index: 84,
    trending_category: 'Malaria Concoctions & Miracle Remedies',
    active_claims_count: 980,
    sample_claims: [
      { claim: 'Boiled neem leaf tea completely cures falciparum malaria without pharmaceuticals', verdict: 'CONTRADICTED', risk: 'CRITICAL' }
    ]
  },
  {
    country_code: 'BRA',
    country_name: 'Brazil',
    latitude: -14.2350,
    longitude: -51.9253,
    misinformation_risk_index: 71,
    trending_category: 'Tropical Parasites & Antiviral Protocols',
    active_claims_count: 1150,
    sample_claims: [
      { claim: 'Ivermectin prophylaxis grants 100% immunity to viral respiratory infection', verdict: 'NOT_SUPPORTED', risk: 'HIGH' }
    ]
  },
  {
    country_code: 'JPN',
    country_name: 'Japan',
    latitude: 36.2048,
    longitude: 138.2529,
    misinformation_risk_index: 31,
    trending_category: 'Longevity Diets & Hydrogen Water',
    active_claims_count: 320,
    sample_claims: [
      { claim: 'Hydrogen enriched water reverses cellular aging', verdict: 'INSUFFICIENT_EVIDENCE', risk: 'LOW' }
    ]
  }
];

export const GlobalMisinformationMap: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<CountrySnapshot>(DEMO_SNAPSHOTS[0]);
  const [filterCategory, setFilterCategory] = useState<string>('ALL');

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Globe className="w-6 h-6 text-sky-400" />
            <h2 className="text-xl font-black text-white">Global Misinformation Activity Map</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Country-level health misinformation risk index and trending regional claim snapshots from demonstration dataset.
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold flex items-center gap-1.5">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          Demonstration Dataset Active
        </div>
      </div>

      {/* Map Layout: Interactive Pins on Left, Country Snapshot Detail on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visual Map Grid Canvas */}
        <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-2xl p-6 relative min-h-[440px] flex flex-col justify-between space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              World Health Hotspots Topology
            </span>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 text-[11px] text-slate-400">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" /> High Risk (&gt;70)
              </span>
              <span className="flex items-center gap-1 text-[11px] text-slate-400">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" /> Moderate Risk
              </span>
            </div>
          </div>

          {/* Interactive World Country Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {DEMO_SNAPSHOTS.map((country) => {
              const isSelected = selectedCountry.country_code === country.country_code;
              const isHigh = country.misinformation_risk_index > 70;

              return (
                <button
                  key={country.country_code}
                  onClick={() => setSelectedCountry(country)}
                  className={`p-4 rounded-xl border text-left transition-all space-y-2 relative overflow-hidden ${
                    isSelected
                      ? 'bg-sky-500/10 border-sky-500 shadow-glow-cyan'
                      : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-white flex items-center gap-1">
                      <MapPin className={`w-3.5 h-3.5 ${isHigh ? 'text-rose-400' : 'text-amber-400'}`} />
                      {country.country_name}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-black ${
                        isHigh ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      Risk {country.misinformation_risk_index}/100
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400 truncate">
                    {country.trending_category}
                  </p>

                  <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-850">
                    <strong className="text-slate-200">{country.active_claims_count}</strong> active flagged claims
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Country Snapshot Panel */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-xl space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <span className="text-[10px] font-bold text-sky-400 uppercase tracking-wider block">
                Regional Snapshot
              </span>
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                {selectedCountry.country_name} ({selectedCountry.country_code})
              </h3>
            </div>

            <div className="text-right">
              <span className="text-xs font-bold text-slate-400 block">Risk Index</span>
              <span className="text-xl font-black text-rose-400">
                {selectedCountry.misinformation_risk_index}/100
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-400 block">Dominant Misinformation Theme:</span>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold text-sky-300">
              {selectedCountry.trending_category}
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-semibold text-slate-400 block">Flagged Health Claims in Country:</span>
            <div className="space-y-2">
              {selectedCountry.sample_claims.map((sc, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-850 space-y-1.5">
                  <p className="text-xs font-medium text-slate-200 leading-snug">
                    "{sc.claim}"
                  </p>
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 font-bold border border-rose-500/20">
                      {sc.verdict}
                    </span>
                    <span className="text-slate-400 font-semibold uppercase">{sc.risk} Risk</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
