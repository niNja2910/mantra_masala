import React, { useState } from 'react';
import { useCountUp } from '../hooks/useCountUp';

const GATES = [
  { id: 1, label: 'GATE 01', name: 'RESEARCH', color: '#E85D04', rowIdx: 0 },
  { id: 2, label: 'GATE 02', name: 'PROTOTYPE', color: '#E85D04', rowIdx: 2 },
  { id: 3, label: 'GATE 03', name: 'TASTE TEST', color: '#E85D04', rowIdx: 1 },
  { id: 4, label: 'GATE 04', name: 'PAID TRIAL', color: '#9E1B1B', rowIdx: 3 },
  { id: 5, label: 'GATE 05', name: 'RETENTION TEST', color: '#9E1B1B', rowIdx: 4 },
  { id: 6, label: 'GATE 06', name: 'SCALE / STOP', color: '#F59E0B', rowIdx: -1 },
];

const RESEARCH_ROWS = [
  {
    activity: 'Qualitative Interviews',
    sample: '12–15 participants',
    criterion: 'At least 8 describe their cooking needs by dish',
    accent: 'text-[#E85D04]',
  },
  {
    activity: 'Blind Taste Test',
    sample: '30 participants',
    criterion: 'Mantra chosen at least as often as each competitor',
    accent: 'text-[#E85D04]',
  },
  {
    activity: 'Advertisement Test',
    sample: '60 per ad version',
    criterion: 'Meme ad beats plain ad by 20 percentage points',
    accent: 'text-[#E85D04]',
  },
  {
    activity: 'Paid Stall Test',
    sample: '100 visitors',
    criterion: 'At least 20% purchase at ₹49',
    accent: 'text-[#9E1B1B]',
  },
  {
    activity: 'Day-10 Follow-Up',
    sample: 'All buyers',
    criterion: '60% cooked at least once; 25% rebought',
    accent: 'text-[#9E1B1B]',
  },
];

export const Slide10ValidationPlan: React.FC = () => {
  const [selectedGate, setSelectedGate] = useState<number | null>(null);
  const activeGateObj = GATES.find((g) => g.id === selectedGate);
  const convVal = useCountUp(20, 900, 350, 0);
  const cookVal = useCountUp(60, 900, 420, 0);
  const rebuyVal = useCountUp(25, 900, 490, 0);
  const repeatVal = useCountUp(20, 900, 560, 0);

  return (
    <div className="w-[1280px] h-[720px] overflow-hidden relative bg-[#FAF6F0] text-[#1C1917] flex flex-col justify-between p-11 select-none">
      {/* Header */}
      <header className="flex items-start justify-between anim-up">
        <div>
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="px-2.5 py-0.5 rounded bg-[#E85D04] text-white font-mono text-[11px] font-bold uppercase tracking-wider">
              09 · The Validation Plan
            </span>
            <span className="px-2.5 py-0.5 rounded bg-[#FFF7ED] border border-[#FED7AA] text-[#E85D04] font-mono text-[10px] font-bold uppercase">
              Research Designed · Fieldwork &amp; Results Pending
            </span>
          </div>
          <h1 className="font-display text-[34px] leading-[1.08] font-extrabold text-[#1C1917] tracking-tight">
            We Don&apos;t Ask Whether People Like It.{' '}
            <span className="text-[#9E1B1B]">We Test Whether They Buy It.</span>
          </h1>
        </div>
        <div className="text-right font-mono text-xs text-[#78716C]">MANTRA MASALA</div>
      </header>

      {/* Stage-Gate Pipeline */}
      <section className="grid grid-cols-6 gap-2.5">
        {GATES.map((gate, idx) => {
          const isSelected = selectedGate === gate.id;
          const isDark = gate.id === 6;
          return (
            <button
              key={gate.id}
              type="button"
              onClick={() => setSelectedGate(isSelected ? null : gate.id)}
              className={`p-3 rounded-xl text-center transition-all cursor-pointer anim-up d${idx + 2} ${
                isDark
                  ? `bg-[#141210] text-white ${isSelected ? 'ring-2 ring-[#F59E0B]' : ''}`
                  : `bg-white border ${
                      isSelected
                        ? 'border-[#9E1B1B] ring-2 ring-[#9E1B1B]/30 shadow-md'
                        : 'border-[#E7E0D6] hover:border-[#E85D04]'
                    }`
              }`}
            >
              <div className="font-mono text-[10px] font-bold" style={{ color: gate.color }}>
                {gate.label}
              </div>
              <div className="text-xs font-extrabold mt-0.5">{gate.name}</div>
            </button>
          );
        })}
      </section>

      {/* Main Grid: Research Table + Thresholds */}
      <main className="grid grid-cols-12 gap-6 my-auto">
        {/* Research Table */}
        <div className="col-span-8 bg-white rounded-2xl p-5 border border-[#E7E0D6] shadow-sm anim-up d6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
              Proposed Primary Research Plan
            </h2>
            <span className="font-mono text-[10px] text-[#78716C]">NO FABRICATED OUTCOMES</span>
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#E7E0D6] text-[#78716C] font-mono text-[10px] uppercase">
                <th className="text-left py-2">Research Activity</th>
                <th className="text-left py-2">Sample Size</th>
                <th className="text-left py-2">Predefined Success Criterion</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EAE1]">
              {RESEARCH_ROWS.map((row, idx) => {
                const highlighted = activeGateObj?.rowIdx === idx;
                return (
                  <tr
                    key={row.activity}
                    className={highlighted ? 'bg-[#FFF7ED]' : 'hover:bg-[#FAF6F0]/60'}
                  >
                    <td className="py-3 font-bold text-[#1C1917]">{row.activity}</td>
                    <td className={`py-3 font-mono font-bold tabular-nums ${row.accent}`}>
                      {row.sample}
                    </td>
                    <td className="py-3 text-[#57534E]">{row.criterion}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Critical Thresholds + Pivot Rule */}
        <div className="col-span-4 flex flex-col gap-3.5 justify-between anim-up d8">
          <div className="bg-white rounded-2xl p-4 border border-[#E7E0D6] shadow-sm">
            <div className="font-mono text-[10px] font-bold text-[#9E1B1B] uppercase mb-2.5">
              Critical Go/No-Go Thresholds
            </div>
            <div className="grid grid-cols-2 gap-2.5 tabular-nums">
              <div
                className={`p-3 rounded-xl bg-[#FAF6F0] border ${
                  selectedGate === 4 ? 'border-[#9E1B1B] ring-1 ring-[#9E1B1B]' : 'border-[#E7E0D6]'
                }`}
              >
                <div className="font-display text-2xl font-extrabold text-[#9E1B1B]">{convVal}%</div>
                <div className="text-[11px] font-bold text-[#1C1917]">Min Paid-Stall Conversion</div>
              </div>
              <div
                className={`p-3 rounded-xl bg-[#FAF6F0] border ${
                  selectedGate === 5 ? 'border-[#E85D04] ring-1 ring-[#E85D04]' : 'border-[#E7E0D6]'
                }`}
              >
                <div className="font-display text-2xl font-extrabold text-[#E85D04]">{cookVal}%</div>
                <div className="text-[11px] font-bold text-[#1C1917]">Min First-Cook Rate</div>
              </div>
              <div
                className={`p-3 rounded-xl bg-[#FAF6F0] border ${
                  selectedGate === 5 ? 'border-[#1C1917] ring-1 ring-[#1C1917]' : 'border-[#E7E0D6]'
                }`}
              >
                <div className="font-display text-2xl font-extrabold text-[#1C1917]">{rebuyVal}%</div>
                <div className="text-[11px] font-bold text-[#1C1917]">Day-10 Repurchase Target</div>
              </div>
              <div
                className={`p-3 rounded-xl bg-[#FAF6F0] border ${
                  selectedGate === 6 ? 'border-[#15803D] ring-1 ring-[#15803D]' : 'border-[#E7E0D6]'
                }`}
              >
                <div className="font-display text-2xl font-extrabold text-[#15803D]">≥{repeatVal}%</div>
                <div className="text-[11px] font-bold text-[#1C1917]">
                  30-Day Repeat Before Next Stage
                </div>
              </div>
            </div>
          </div>

          {/* Contingency / Pivot Rule */}
          <div className="bg-[#141210] text-white rounded-2xl p-4 border-l-4 border-[#F59E0B]">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#F59E0B] font-bold mb-1">
              Built-In Contingency Rule
            </div>
            <p className="text-xs text-[#FAF6F0]/90 leading-relaxed">
              If blind taste testing fails, Mantra will{' '}
              <span className="font-bold text-white">drop aroma-superiority claims</span> and
              compete strictly on{' '}
              <span className="font-bold text-[#F59E0B]">dish-led convenience</span>.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="flex items-center justify-between text-[11px] text-[#78716C] border-t border-[#E7E0D6] pt-3">
        <span>
          Status: Primary research plan designed; fieldwork and validation results are pending.
        </span>
        <span className="font-mono font-bold text-[#1C1917] tabular-nums">09 / 11</span>
      </footer>
    </div>
  );
};
