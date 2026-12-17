import React, { useState } from 'react';
import { useCountUp } from '../hooks/useCountUp';

const COMPETITORS = [
  { name: 'MDH', note: 'Deep legacy trust across North Indian households; multi-generational pantry default.' },
  { name: 'Everest', note: 'Category volume leader with unmatched kirana distribution and blended spice authority.' },
  { name: 'Badshah', note: 'Strong regional western-belt heritage and loyal repeat family buyers.' },
  { name: 'Catch', note: 'Known for low-temperature grinding technology and sprinkler/tabletop formats.' },
  { name: 'Tata Sampann', note: 'Positioned around natural oils, purity, and chef-endorsed household credibility.' },
  { name: 'ITC', note: 'Aashirvaad / Sunrise leverages massive FMCG supply chain and regional spice sourcing.' },
  { name: 'Zoff', note: 'D2C & quick-commerce challenger competing on zip-lock freshness and cool grinding.' },
];

export const Slide02MarketParadox: React.FC = () => {
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const activeCompetitor = COMPETITORS.find((c) => c.name === selectedBrand);
  const triedPct = useCountUp(11.1, 1100, 350, 1);
  const mainPct = useCountUp(4.4, 1100, 500, 1);

  return (
    <div className="w-[1280px] h-[720px] overflow-hidden relative bg-[#FAF6F0] text-[#1C1917] flex flex-col justify-between p-11 select-none">
      {/* Header */}
      <header className="flex items-start justify-between anim-up">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span className="px-2.5 py-0.5 rounded bg-[#9E1B1B] text-white font-mono text-[11px] font-bold uppercase tracking-wider">
              02 · The Market Paradox
            </span>
            <span className="font-mono text-[11px] text-[#78716C] uppercase tracking-wider">
              Category Diagnosis
            </span>
          </div>
          <h1 className="font-display text-[36px] leading-[1.08] font-extrabold text-[#1C1917] tracking-tight">
            India Doesn&apos;t Need Another Masala Brand.{' '}
            <span className="text-[#9E1B1B]">Or Does It?</span>
          </h1>
        </div>
        <div className="text-right font-mono text-xs text-[#78716C]">MANTRA MASALA</div>
      </header>

      {/* Main Grid */}
      <main className="grid grid-cols-12 gap-7 my-auto">
        {/* Left Column: Saturated Household Battlefield */}
        <div className="col-span-7 bg-white rounded-2xl p-6 border border-[#E7E0D6] shadow-sm flex flex-col justify-between anim-up d3">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#9E1B1B]">
                The Crowded Household Battlefield
              </h2>
              <span className="px-2.5 py-1 rounded-full bg-[#FEF2F2] text-[#9E1B1B] font-mono text-[10px] font-bold">
                HIGH SWITCHING COST
              </span>
            </div>

            {/* 7 Established Competitors */}
            <div className="grid grid-cols-4 gap-2.5 mb-5">
              {COMPETITORS.map((comp, idx) => {
                const isSelected = selectedBrand === comp.name;
                return (
                  <button
                    key={comp.name}
                    type="button"
                    onClick={() => setSelectedBrand(isSelected ? null : comp.name)}
                    className={`py-2.5 px-3 rounded-lg border text-center font-extrabold text-sm transition-colors cursor-pointer anim-pop d${idx + 2} ${
                      isSelected
                        ? 'bg-[#9E1B1B] border-[#9E1B1B] text-white'
                        : 'bg-[#FAF6F0] border-[#E7E0D6] text-[#1C1917] hover:border-[#9E1B1B]/50'
                    }`}
                  >
                    {comp.name}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setSelectedBrand(selectedBrand === 'regional' ? null : 'regional')}
                className={`py-2.5 px-3 rounded-lg border text-center font-bold text-xs flex items-center justify-center transition-colors cursor-pointer anim-pop d9 ${
                  selectedBrand === 'regional'
                    ? 'bg-[#9E1B1B] border-[#9E1B1B] text-white'
                    : 'bg-[#9E1B1B]/10 border-[#9E1B1B]/30 text-[#9E1B1B] hover:bg-[#9E1B1B]/20'
                }`}
              >
                + Regional Brands
              </button>
            </div>

            {selectedBrand && (
              <div className="mb-4 px-3.5 py-2 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#1C1917] flex items-center justify-between">
                <span>
                  <strong className="text-[#9E1B1B]">
                    {selectedBrand === 'regional' ? 'Regional Brands' : activeCompetitor?.name}:
                  </strong>{' '}
                  {selectedBrand === 'regional'
                    ? 'Hyper-local millers and state champions hold deep regional palate loyalty.'
                    : activeCompetitor?.note}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedBrand(null)}
                  className="text-[10px] font-mono text-[#9E1B1B] underline ml-3 shrink-0 cursor-pointer"
                >
                  Close
                </button>
              </div>
            )}

            {/* 4 Structural Barriers */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#FAF6F0] border-l-4 border-[#9E1B1B] anim-right d5">
                <div className="text-xs font-bold text-[#1C1917]">Inherited Trust</div>
                <p className="text-[12px] text-[#57534E] mt-0.5 leading-snug">
                  Established households already rely on trusted legacy brands.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FAF6F0] border-l-4 border-[#E85D04] anim-right d6">
                <div className="text-xs font-bold text-[#1C1917]">Regional Palates</div>
                <p className="text-[12px] text-[#57534E] mt-0.5 leading-snug">
                  Deeply rooted regional tastes and family preferences dictate buys.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FAF6F0] border-l-4 border-[#EAB308] anim-right d7">
                <div className="text-xs font-bold text-[#1C1917]">Habitual, Not Experimental</div>
                <p className="text-[12px] text-[#57534E] mt-0.5 leading-snug">
                  Masala is a repeat grocery habit, rarely an impulse switch.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FAF6F0] border-l-4 border-[#1C1917] anim-right d8">
                <div className="text-xs font-bold text-[#1C1917]">Same Battleground</div>
                <p className="text-[12px] text-[#57534E] mt-0.5 leading-snug">
                  Incumbents fight on familiarity, purity, taste, and distribution.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E7E0D6] flex items-center justify-between text-xs text-[#57534E]">
            <span>
              Result: Convincing a household to abandon its trusted masala is slow &amp; expensive.
            </span>
          </div>
        </div>

        {/* Right Column: MM1 Survey Evidence & Key Insight */}
        <div className="col-span-5 flex flex-col gap-5 anim-up d6">
          {/* MM1 Survey Card */}
          <div className="bg-white rounded-2xl p-6 border border-[#E7E0D6] shadow-sm flex-1">
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#1C1917]">
                Earlier MM1 Group Survey
              </h2>
              <span className="px-2 py-0.5 rounded bg-[#E85D04]/15 text-[#E85D04] font-mono text-[11px] font-bold">
                n = 90
              </span>
            </div>
            <p className="font-mono text-[10px] text-[#78716C] mb-5">
              Primary group survey findings — NOT national market statistics
            </p>

            {/* Visual Metric Bars / Donuts */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#FAF6F0] border border-[#E7E0D6] text-center">
                <svg className="w-24 h-24 mx-auto" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#E7E0D6" strokeWidth="10" />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#E85D04"
                    strokeWidth="10"
                    strokeDasharray="251.2"
                    strokeDashoffset="223.3"
                    strokeLinecap="round"
                    transform="rotate(-90 50 50)"
                    className="anim-ring-1"
                  />
                  <text
                    x="50"
                    y="55"
                    textAnchor="middle"
                    className="font-display font-extrabold text-[19px] fill-[#1C1917] tabular-nums"
                  >
                    {triedPct}%
                  </text>
                </svg>
                <div className="mt-2 text-xs font-bold text-[#1C1917]">Tried Mantra Masala</div>
                <div className="text-[11px] text-[#78716C]">10 of 90 respondents</div>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF6F0] border border-[#E7E0D6] text-center">
                <svg className="w-24 h-24 mx-auto" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#E7E0D6" strokeWidth="10" />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#9E1B1B"
                    strokeWidth="10"
                    strokeDasharray="251.2"
                    strokeDashoffset="240.1"
                    strokeLinecap="round"
                    transform="rotate(-90 50 50)"
                    className="anim-ring-2"
                  />
                  <text
                    x="50"
                    y="55"
                    textAnchor="middle"
                    className="font-display font-extrabold text-[19px] fill-[#9E1B1B] tabular-nums"
                  >
                    {mainPct}%
                  </text>
                </svg>
                <div className="mt-2 text-xs font-bold text-[#1C1917]">Main Household Brand</div>
                <div className="text-[11px] text-[#78716C]">4 of 90 respondents</div>
              </div>
            </div>
          </div>

          {/* Strategic Insight Box */}
          <div className="bg-[#141210] text-white rounded-2xl p-6 shadow-lg border-l-4 border-[#F59E0B]">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F59E0B] font-bold mb-2">
              The Strategic Unlock
            </div>
            <p className="text-[17px] font-bold leading-snug text-[#FAF6F0]">
              &ldquo;We are not trying to replace someone&apos;s mother&apos;s masala. We are trying
              to become the{' '}
              <span className="text-[#F59E0B]">first masala someone buys for themselves</span>.&rdquo;
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="flex items-center justify-between text-[11px] text-[#78716C] border-t border-[#E7E0D6] pt-3">
        <span>Source: MM1 Group Primary Survey (n = 90) &amp; Competitive Category Mapping</span>
        <span className="font-mono font-bold text-[#1C1917] tabular-nums">02 / 12</span>
      </footer>
    </div>
  );
};
