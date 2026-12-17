import React, { useState } from 'react';
import { FLYWHEEL_STEPS } from '../data/deckData';

const NODE_POSITIONS = [
  { id: 1, x: 150, y: 24, w: 160, h: 36, tx: 230, ty: 46, fill: '#9E1B1B', textFill: 'white', stroke: 'none' },
  { id: 2, x: 305, y: 72, w: 142, h: 36, tx: 376, ty: 94, fill: '#FAF6F0', textFill: '#1C1917', stroke: '#E85D04' },
  { id: 3, x: 320, y: 182, w: 134, h: 36, tx: 387, ty: 204, fill: '#FAF6F0', textFill: '#1C1917', stroke: '#E85D04' },
  { id: 4, x: 295, y: 290, w: 156, h: 36, tx: 373, ty: 312, fill: '#FAF6F0', textFill: '#1C1917', stroke: '#E85D04' },
  { id: 5, x: 150, y: 340, w: 160, h: 36, tx: 230, ty: 362, fill: '#E85D04', textFill: 'white', stroke: 'none' },
  { id: 6, x: 10, y: 290, w: 148, h: 36, tx: 84, ty: 312, fill: '#FAF6F0', textFill: '#1C1917', stroke: '#9E1B1B' },
  { id: 7, x: 6, y: 182, w: 138, h: 36, tx: 75, ty: 204, fill: '#FAF6F0', textFill: '#1C1917', stroke: '#9E1B1B' },
  { id: 8, x: 12, y: 72, w: 148, h: 36, tx: 86, ty: 94, fill: '#FAF6F0', textFill: '#1C1917', stroke: '#9E1B1B' },
];

export const Slide08DistributionFlywheel: React.FC = () => {
  const [selectedStepId, setSelectedStepId] = useState<number | null>(null);
  const selectedStep = FLYWHEEL_STEPS.find((s) => s.id === selectedStepId);

  return (
    <div className="w-[1280px] h-[720px] overflow-hidden relative bg-[#FAF6F0] text-[#1C1917] flex flex-col justify-between p-11 select-none">
      {/* Header */}
      <header className="flex items-start justify-between anim-up">
        <div>
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="px-2.5 py-0.5 rounded bg-[#9E1B1B] text-white font-mono text-[11px] font-bold uppercase tracking-wider">
              08 · Distribution &amp; Retention Flywheel
            </span>
            <span className="font-mono text-[11px] text-[#78716C] uppercase tracking-wider">
              Habit &amp; Ecosystem Loop
            </span>
          </div>
          <h1 className="font-display text-[34px] leading-[1.08] font-extrabold text-[#1C1917] tracking-tight">
            One Trial. One Good Dinner.{' '}
            <span className="text-[#9E1B1B]">A Flat Full of Repeat Customers.</span>
          </h1>
        </div>
        <div className="text-right font-mono text-xs text-[#78716C]">MANTRA MASALA</div>
      </header>

      {/* Main Grid */}
      <main className="grid grid-cols-12 gap-6 my-auto">
        {/* Left: Circular 8-Step Flywheel */}
        <div className="col-span-6 bg-white rounded-2xl p-5 border border-[#E7E0D6] shadow-sm flex flex-col items-center justify-center relative anim-up d3">
          <div className="font-mono text-[10px] uppercase tracking-widest text-[#9E1B1B] font-bold mb-2">
            The Repeat-Habit Flywheel {selectedStep ? `· Step ${selectedStep.id}` : '· Click any step'}
          </div>
          <svg viewBox="0 0 460 400" className="w-full h-[380px]">
            {/* Outer dashed ring */}
            <circle
              cx="230"
              cy="200"
              r="142"
              fill="none"
              stroke="#E85D04"
              strokeWidth="2.5"
              strokeDasharray="8 6"
              className="anim-spin-slow"
            />
            {/* Center Hub */}
            <circle cx="230" cy="200" r="56" fill="#141210" />
            <text
              x="230"
              y="195"
              textAnchor="middle"
              className="font-display text-[13px] font-extrabold fill-[#F59E0B]"
            >
              HABIT
            </text>
            <text
              x="230"
              y="212"
              textAnchor="middle"
              className="font-display text-[13px] font-extrabold fill-white"
            >
              FLYWHEEL
            </text>

            {/* 8 Nodes around circle */}
            {NODE_POSITIONS.map((node, idx) => {
              const step = FLYWHEEL_STEPS.find((s) => s.id === node.id)!;
              const isSelected = selectedStepId === node.id;
              return (
                <g
                  key={node.id}
                  onClick={() => setSelectedStepId(isSelected ? null : node.id)}
                  className={`cursor-pointer anim-pop d${idx + 3}`}
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                >
                  <rect
                    x={node.x}
                    y={node.y}
                    width={node.w}
                    height={node.h}
                    rx="8"
                    fill={isSelected ? '#141210' : node.fill}
                    stroke={isSelected ? '#F59E0B' : node.stroke}
                    strokeWidth={isSelected ? 2.5 : node.stroke === 'none' ? 0 : 1.5}
                  />
                  <text
                    x={node.tx}
                    y={node.ty}
                    textAnchor="middle"
                    fill={isSelected ? '#F59E0B' : node.textFill}
                    className="text-[11px] font-bold"
                  >
                    {step.short}
                  </text>
                </g>
              );
            })}
          </svg>

          {selectedStep && (
            <div className="absolute bottom-3 inset-x-4 bg-[#141210] text-white rounded-xl px-3.5 py-2.5 shadow-lg border border-[#F59E0B]/40 flex items-center justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] font-bold text-[#F59E0B] uppercase">
                  {selectedStep.title}
                </div>
                <p className="text-[11px] text-[#FAF6F0]/90 mt-0.5">{selectedStep.detail}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStepId(null)}
                className="font-mono text-[10px] text-white/60 hover:text-white shrink-0 cursor-pointer"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        {/* Right: Channels, Retention & Ecosystem Synergy */}
        <div className="col-span-6 flex flex-col gap-3.5 justify-between anim-up d6">
          {/* 2 Channels */}
          <div className="grid grid-cols-2 gap-3.5">
            <div className="bg-white rounded-2xl p-4 border border-[#E7E0D6] shadow-sm">
              <div className="font-mono text-[10px] font-bold text-[#E85D04] uppercase mb-1">
                Channel 1
              </div>
              <div className="text-sm font-extrabold text-[#1C1917] mb-2">Quick Commerce</div>
              <ul className="text-[11.5px] text-[#57534E] space-y-1.5">
                <li>• Ingredient-search ads</li>
                <li>• Complementary basket placement</li>
                <li>• 8 PM–Midnight targeting</li>
                <li>• Trial-to-Box conversion</li>
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-[#E7E0D6] shadow-sm">
              <div className="font-mono text-[10px] font-bold text-[#9E1B1B] uppercase mb-1">
                Channel 2
              </div>
              <div className="text-sm font-extrabold text-[#1C1917] mb-2">
                Campus &amp; Night Canteens
              </div>
              <ul className="text-[11.5px] text-[#57534E] space-y-1.5">
                <li>• Student &amp; young-pro sampling</li>
                <li>• Live prep demonstrations</li>
                <li>• Paid ₹49 trial purchases</li>
                <li>• Organic flatmate referrals</li>
              </ul>
            </div>
          </div>

          {/* Retention Mechanisms */}
          <div className="bg-white rounded-2xl p-4 border border-[#E7E0D6] shadow-sm">
            <div className="font-mono text-[10px] font-bold text-[#1C1917] uppercase mb-2">
              Built-In Retention Mechanisms
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-[#FAF6F0] border border-[#E7E0D6] text-xs font-semibold">
                QR Recipe Links
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#FAF6F0] border border-[#E7E0D6] text-xs font-semibold">
                15-Pouch Monthly Flat Box
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#FAF6F0] border border-[#E7E0D6] text-xs font-semibold">
                Split-the-Bill Card
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#FAF6F0] border border-[#E7E0D6] text-xs font-semibold">
                Opt-In Reminders
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#FAF6F0] border border-[#E7E0D6] text-xs font-semibold">
                Shareable Dish Photos &amp; Family Feedback
              </span>
            </div>
          </div>

          {/* Emami Ecosystem Synergy */}
          <div className="bg-[#141210] text-white rounded-2xl p-4 border-l-4 border-[#F59E0B]">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#F59E0B] font-bold mb-1">
              Emami Ecosystem Synergy
            </div>
            <p className="text-xs text-[#FAF6F0]/90 leading-relaxed">
              Test a targeted promotional insert inside{' '}
              <span className="font-bold text-white">The Man Company</span> D2C parcels (overlapping
              urban young-male demographic), structured strictly on{' '}
              <span className="font-bold text-[#F59E0B]">arm&apos;s-length commercial terms</span>.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="flex items-center justify-between text-[11px] text-[#78716C] border-t border-[#E7E0D6] pt-3">
        <span>
          Goal: Compound repeat-purchase habit rather than relying on one-time trial spikes.
        </span>
        <span className="font-mono font-bold text-[#1C1917] tabular-nums">08 / 12</span>
      </footer>
    </div>
  );
};
