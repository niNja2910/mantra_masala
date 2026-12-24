import React, { useState } from 'react';

const SHIFT_ROWS = [
  {
    dimension: 'Buyer',
    existing: 'Household decision-maker',
    proposed: "Person deciding tonight's meal",
  },
  {
    dimension: 'Product',
    existing: '100g spice / blended pack',
    proposed: 'Single-cook dish-specific pouch',
  },
  {
    dimension: 'Moment',
    existing: 'Monthly grocery shopping',
    proposed: 'When eggs, paneer, chicken or noodles enter basket',
  },
  {
    dimension: 'Message',
    existing: 'Cryogenic grinding & quality',
    proposed: 'How the finished dish will taste',
  },
  {
    dimension: 'Loyalty',
    existing: 'Family habits & inheritance',
    proposed: 'Shared flat routines & repeat cooking',
  },
];

export const Slide05StrategicBreakthrough: React.FC = () => {
  const [hoveredMapNode, setHoveredMapNode] = useState<'legacy' | 'modern' | 'mantra' | null>(null);

  return (
    <div className="w-[1280px] h-[720px] overflow-hidden relative bg-[#FAF6F0] text-[#1C1917] flex flex-col justify-between p-11 select-none">
      {/* Header */}
      <header className="flex items-start justify-between anim-up">
        <div>
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="px-2.5 py-0.5 rounded bg-[#9E1B1B] text-white font-mono text-[11px] font-bold uppercase tracking-wider">
              04 · The Strategic Breakthrough
            </span>
            <span className="font-mono text-[11px] text-[#78716C] uppercase tracking-wider">
              Blue Ocean Repositioning
            </span>
          </div>
          <h1 className="font-display text-[35px] leading-[1.08] font-extrabold text-[#1C1917] tracking-tight">
            We Don&apos;t Fight the Competition.{' '}
            <span className="text-[#9E1B1B]">We Change the Battlefield.</span>
          </h1>
        </div>
        <div className="text-right font-mono text-xs text-[#78716C]">MANTRA MASALA</div>
      </header>

      {/* Main Grid */}
      <main className="grid grid-cols-12 gap-6 my-auto">
        {/* Left: Before vs After Comparison */}
        <div className="col-span-6 bg-white rounded-2xl p-5 border border-[#E7E0D6] shadow-sm flex flex-col justify-between anim-up d3">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
              Strategic Shift: Existing vs. Proposed
            </h2>
            <span className="font-mono text-[10px] text-[#78716C]">MODEL TRANSFORMATION</span>
          </div>

          <div className="grid grid-cols-12 text-[11px] font-mono font-bold uppercase pb-2 border-b border-[#E7E0D6]">
            <div className="col-span-3 text-[#78716C]">Dimension</div>
            <div className="col-span-4 text-[#78716C]">Existing Model</div>
            <div className="col-span-5 text-[#9E1B1B]">Proposed Model</div>
          </div>

          <div className="divide-y divide-[#F0EAE1] text-xs flex-1 flex flex-col justify-around">
            {SHIFT_ROWS.map((row, idx) => (
              <div
                key={row.dimension}
                className={`grid grid-cols-12 py-2.5 items-center gap-2 hover:bg-[#FAF6F0]/60 transition-colors rounded px-1 anim-right d${idx + 3}`}
              >
                <div className="col-span-3 font-bold text-[#1C1917]">{row.dimension}</div>
                <div className="col-span-4 text-[#57534E]">{row.existing}</div>
                <div className="col-span-5 font-bold text-[#9E1B1B] bg-[#FEF2F2] px-2 py-1 rounded">
                  {row.proposed}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Blue Ocean ERRC + Perceptual Map */}
        <div className="col-span-6 flex flex-col gap-4 anim-up d6">
          {/* Blue Ocean 4-Action Grid */}
          <div className="bg-white rounded-2xl p-4 border border-[#E7E0D6] shadow-sm">
            <div className="flex items-center justify-between mb-2.5">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
                Blue Ocean Strategy: ERRC Grid
              </h2>
              <span className="font-mono text-[10px] text-[#E85D04] font-bold">VALUE INNOVATION</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="p-2.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] anim-pop d4">
                <span className="font-mono text-[10px] font-bold text-[#9E1B1B] uppercase">
                  Eliminate
                </span>
                <p className="text-[11px] text-[#1C1917] font-semibold mt-0.5">
                  Technical grinding jargon &amp; unnecessary complexity
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-[#FFF7ED] border border-[#FED7AA] anim-pop d5">
                <span className="font-mono text-[10px] font-bold text-[#E85D04] uppercase">
                  Reduce
                </span>
                <p className="text-[11px] text-[#1C1917] font-semibold mt-0.5">
                  Choice overload &amp; oversized pack sizes
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-[#FEFCE8] border border-[#FEF08A] anim-pop d6">
                <span className="font-mono text-[10px] font-bold text-[#A16207] uppercase">
                  Raise
                </span>
                <p className="text-[11px] text-[#1C1917] font-semibold mt-0.5">
                  Dish clarity, convenience &amp; cooking confidence
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-[#141210] text-white anim-pop d7">
                <span className="font-mono text-[10px] font-bold text-[#F59E0B] uppercase">
                  Create
                </span>
                <p className="text-[11px] text-[#FAF6F0] font-semibold mt-0.5">
                  Single-cook dish pouches &amp; shared-flat boxes
                </p>
              </div>
            </div>
          </div>

          {/* Qualitative Perceptual Map */}
          <div className="bg-white rounded-2xl p-4 border border-[#E7E0D6] shadow-sm flex-1 flex flex-col justify-between relative">
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
                Qualitative Perceptual Map
              </h2>
              <span className="px-2 py-0.5 rounded bg-[#FAF6F0] border border-[#E7E0D6] font-mono text-[9px] text-[#78716C] font-bold">
                STRATEGIC JUDGEMENT · NOT SURVEY DATA
              </span>
            </div>

            <svg viewBox="0 0 520 190" className="w-full h-[180px]">
              {/* Quadrant background */}
              <rect x="260" y="15" width="240" height="80" rx="8" fill="#FEF2F2" />
              {/* Axes */}
              <line
                x1="20"
                y1="95"
                x2="500"
                y2="95"
                stroke="#D6D3D1"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                className="anim-draw-line"
              />
              <line
                x1="260"
                y1="15"
                x2="260"
                y2="175"
                stroke="#D6D3D1"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                className="anim-draw-line"
              />

              {/* Axis Labels */}
              <text
                x="260"
                y="12"
                textAnchor="middle"
                className="font-mono text-[9px] font-bold fill-[#57534E]"
              >
                EASY FOR FIRST-TIME COOKS
              </text>
              <text
                x="260"
                y="186"
                textAnchor="middle"
                className="font-mono text-[9px] font-bold fill-[#57534E]"
              >
                REQUIRES COOKING KNOWLEDGE
              </text>
              <text
                x="24"
                y="90"
                textAnchor="start"
                className="font-mono text-[9px] font-bold fill-[#57534E]"
              >
                SPICE / PROCESS-LED
              </text>
              <text
                x="496"
                y="90"
                textAnchor="end"
                className="font-mono text-[9px] font-bold fill-[#E85D04]"
              >
                DISH-LED
              </text>

              {/* Legacy Brands */}
              <g
                className="cursor-pointer"
                onMouseEnter={() => setHoveredMapNode('legacy')}
                onMouseLeave={() => setHoveredMapNode(null)}
              >
                <circle cx="110" cy="140" r="7" fill="#78716C" />
                <text
                  x="110"
                  y="157"
                  textAnchor="middle"
                  className="text-[10px] font-bold fill-[#57534E]"
                >
                  MDH / Everest / Catch
                </text>
              </g>

              <g
                className="cursor-pointer"
                onMouseEnter={() => setHoveredMapNode('modern')}
                onMouseLeave={() => setHoveredMapNode(null)}
              >
                <circle cx="155" cy="122" r="7" fill="#78716C" />
                <text
                  x="155"
                  y="112"
                  textAnchor="middle"
                  className="text-[10px] font-bold fill-[#57534E]"
                >
                  Tata Sampann / ITC / Zoff
                </text>
              </g>

              {/* Mantra Proposed */}
              <g
                className="cursor-pointer"
                onMouseEnter={() => setHoveredMapNode('mantra')}
                onMouseLeave={() => setHoveredMapNode(null)}
              >
                <circle cx="405" cy="48" r="14" fill="#9E1B1B" />
                <circle
                  cx="405"
                  cy="48"
                  r="20"
                  fill="none"
                  stroke="#E85D04"
                  strokeWidth="2"
                  strokeDasharray="3 3"
                  className="anim-radar-pulse"
                />
                <text
                  x="405"
                  y="79"
                  textAnchor="middle"
                  className="text-[11px] font-extrabold fill-[#9E1B1B]"
                >
                  Mantra Dish Pouches
                </text>
              </g>
            </svg>

            {hoveredMapNode && (
              <div className="absolute bottom-3 left-4 bg-[#141210] text-white text-[10.5px] px-3 py-1.5 rounded-lg shadow-lg pointer-events-none">
                {hoveredMapNode === 'legacy' &&
                  'Legacy leaders assume experienced home cooks who dose spices by instinct.'}
                {hoveredMapNode === 'modern' &&
                  'Modern challengers compete on purity & grinding tech inside 100g packs.'}
                {hoveredMapNode === 'mantra' &&
                  'Mantra owns the Dish-Led + Easy First-Time Cook white space.'}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="flex items-center justify-between text-[11px] text-[#78716C] border-t border-[#E7E0D6] pt-3">
        <span>
          Perceptual map reflects strategic positioning judgement, not quantitative survey output.
        </span>
        <span className="font-mono font-bold text-[#1C1917] tabular-nums">04 / 11</span>
      </footer>
    </div>
  );
};
