import React, { useState } from 'react';
import { SlidersHorizontal, RotateCcw, X } from 'lucide-react';

export const Slide09FinancialCase: React.FC = () => {
  const [sandboxOpen, setSandboxOpen] = useState(false);
  const [customers, setCustomers] = useState(50000);
  const [cac, setCac] = useState(50);
  const [repeatRate, setRepeatRate] = useState(30);

  // Derived sandbox metrics anchored to the modelled unit economics
  const trialContrib = 15.6;
  const boxContrib = 55.3;
  const avgBoxesPerRepeat = 4;
  const ltv = Math.round(trialContrib + (repeatRate / 100) * avgBoxesPerRepeat * boxContrib);
  const ltvCacRatio = (ltv / cac).toFixed(1);
  const totalContributionLakhs = Math.round((customers * ltv) / 100000);
  const budgetLakhs = 35;
  const netDeltaLakhs = totalContributionLakhs - budgetLakhs;

  return (
    <div className="w-[1280px] h-[720px] overflow-hidden relative bg-[#FFFDF9] text-[#1C1917] flex flex-col justify-between p-10 select-none">
      {/* Header */}
      <header className="flex items-start justify-between anim-up">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <span className="px-2.5 py-0.5 rounded bg-[#9E1B1B] text-white font-mono text-[11px] font-bold uppercase tracking-wider">
              09 · The Financial Case
            </span>
            <span className="px-2.5 py-0.5 rounded bg-[#FEF2F2] border border-[#FECACA] text-[#9E1B1B] font-mono text-[10px] font-bold uppercase">
              Modelled Pilot Assumptions · Not Actuals
            </span>
          </div>
          <h1 className="font-display text-[34px] leading-[1.08] font-extrabold text-[#1C1917] tracking-tight">
            An Affordable Trial. <span className="text-[#9E1B1B]">A Measurable Business.</span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSandboxOpen((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono text-[11px] font-bold transition-colors cursor-pointer ${
              sandboxOpen
                ? 'bg-[#141210] text-[#F59E0B] border-[#141210]'
                : 'bg-[#FAF6F0] text-[#1C1917] border-[#E7E0D6] hover:border-[#9E1B1B]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{sandboxOpen ? 'Close Model Sandbox' : 'Sensitivity Sandbox'}</span>
          </button>
          <div className="text-right font-mono text-xs text-[#78716C]">MANTRA MASALA</div>
        </div>
      </header>

      {/* Main 4-Card Financial Grid */}
      <main className="grid grid-cols-12 gap-4 my-auto">
        {/* 1. Unit Economics (5 cols) */}
        <div className="col-span-5 bg-white rounded-2xl p-4 border border-[#E7E0D6] shadow-sm anim-up d2">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
              Unit Economics
            </h2>
            <span className="font-mono text-[10px] text-[#78716C]">PER PACK</span>
          </div>
          <table className="w-full text-[11.5px] tabular-nums">
            <thead>
              <tr className="border-b border-[#E7E0D6] text-[#78716C] font-mono text-[10px]">
                <th className="text-left py-1.5">Metric</th>
                <th className="text-right py-1.5">₹49 Trial</th>
                <th className="text-right py-1.5">₹199 Box</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EAE1]">
              <tr>
                <td className="py-1.5 font-medium">Selling Price</td>
                <td className="text-right font-mono">₹49.00</td>
                <td className="text-right font-mono">₹199.00</td>
              </tr>
              <tr>
                <td className="py-1.5 font-medium">Net Rev (after 5% GST)</td>
                <td className="text-right font-mono font-bold">₹46.70</td>
                <td className="text-right font-mono font-bold">₹189.50</td>
              </tr>
              <tr>
                <td className="py-1.5 text-[#57534E]">Platform Fee</td>
                <td className="text-right font-mono text-[#57534E]">₹14.70</td>
                <td className="text-right font-mono text-[#57534E]">₹59.70</td>
              </tr>
              <tr>
                <td className="py-1.5 text-[#57534E]">Spice Blend Cost</td>
                <td className="text-right font-mono text-[#57534E]">₹8.40</td>
                <td className="text-right font-mono text-[#57534E]">₹42.00</td>
              </tr>
              <tr>
                <td className="py-1.5 text-[#57534E]">Pouches, Box &amp; Filling</td>
                <td className="text-right font-mono text-[#57534E]">₹8.00</td>
                <td className="text-right font-mono text-[#57534E]">₹32.50</td>
              </tr>
              <tr className="bg-[#FEF2F2] font-extrabold text-[#9E1B1B]">
                <td className="py-2 pl-1.5 rounded-l">Contribution (pre-mktg)</td>
                <td className="text-right font-mono">₹15.60</td>
                <td className="text-right font-mono pr-1.5 rounded-r">₹55.30</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 2. 6-Month Pilot Budget (3 cols) */}
        <div className="col-span-3 bg-white rounded-2xl p-4 border border-[#E7E0D6] shadow-sm flex flex-col justify-between anim-up d4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
                6-Mo Pilot Budget
              </h2>
              <span className="font-mono text-[10px] text-[#E85D04] font-bold">₹35L</span>
            </div>
            <div className="space-y-1.5 text-[11px] tabular-nums">
              <div className="flex justify-between">
                <span>Quick-Comm Ads</span>
                <span className="font-mono font-bold">₹15L</span>
              </div>
              <div className="w-full h-1.5 bg-[#F0EAE1] rounded-full overflow-hidden">
                <div className="h-full bg-[#9E1B1B] rounded-full anim-grow-x" style={{ width: '43%' }} />
              </div>
              <div className="flex justify-between">
                <span>Creators &amp; Content</span>
                <span className="font-mono font-bold">₹8L</span>
              </div>
              <div className="w-full h-1.5 bg-[#F0EAE1] rounded-full overflow-hidden">
                <div className="h-full bg-[#E85D04] rounded-full anim-grow-x" style={{ width: '23%' }} />
              </div>
              <div className="flex justify-between">
                <span>Packaging &amp; Plates</span>
                <span className="font-mono font-bold">₹5L</span>
              </div>
              <div className="flex justify-between">
                <span>Campus &amp; Canteens</span>
                <span className="font-mono font-bold">₹4L</span>
              </div>
              <div className="flex justify-between">
                <span>Listing Fees</span>
                <span className="font-mono font-bold">₹2L</span>
              </div>
              <div className="flex justify-between">
                <span>Primary Research</span>
                <span className="font-mono font-bold">₹1L</span>
              </div>
            </div>
          </div>
          <div className="mt-2 pt-2 border-t border-[#E7E0D6] flex items-center justify-between">
            <span className="text-xs font-extrabold text-[#1C1917]">TOTAL</span>
            <span className="font-mono text-sm font-extrabold text-[#9E1B1B]">₹35 Lakh*</span>
          </div>
          <div className="text-[9.5px] text-[#78716C]">*Excludes celebrity endorsement fees</div>
        </div>

        {/* 3. Customer Value vs ₹50 CAC (4 cols) */}
        <div className="col-span-4 bg-white rounded-2xl p-4 border border-[#E7E0D6] shadow-sm flex flex-col justify-between anim-up d6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
                1-Yr Value vs. ₹50 CAC
              </h2>
              <span className="font-mono text-[10px] text-[#78716C]">LTV / CAC</span>
            </div>
            <table className="w-full text-[11px] tabular-nums">
              <thead>
                <tr className="border-b border-[#E7E0D6] text-[#78716C] font-mono text-[9.5px]">
                  <th className="text-left py-1">Case</th>
                  <th className="text-right py-1">Repeat</th>
                  <th className="text-right py-1">Boxes</th>
                  <th className="text-right py-1">Value</th>
                  <th className="text-right py-1">Ratio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EAE1]">
                <tr>
                  <td className="py-1.5 font-semibold">Low</td>
                  <td className="text-right font-mono">15%</td>
                  <td className="text-right font-mono">3</td>
                  <td className="text-right font-mono">₹40</td>
                  <td className="text-right font-mono text-[#9E1B1B] font-bold">0.8x</td>
                </tr>
                <tr className="bg-[#FFF7ED]">
                  <td className="py-1.5 font-extrabold text-[#E85D04]">Base</td>
                  <td className="text-right font-mono font-bold">30%</td>
                  <td className="text-right font-mono font-bold">4</td>
                  <td className="text-right font-mono font-bold">₹82</td>
                  <td className="text-right font-mono font-extrabold text-[#E85D04]">1.6x</td>
                </tr>
                <tr>
                  <td className="py-1.5 font-semibold">High</td>
                  <td className="text-right font-mono">40%</td>
                  <td className="text-right font-mono">6</td>
                  <td className="text-right font-mono">₹148</td>
                  <td className="text-right font-mono text-[#15803D] font-bold">3.0x</td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* Mini Visual Bar Comparison */}
          <div className="mt-2 pt-2 border-t border-[#E7E0D6]">
            <div className="text-[10px] font-mono text-[#78716C] mb-1.5">
              VALUE VS ₹50 ACQUISITION COST
            </div>
            <div className="space-y-1.5 tabular-nums">
              <div className="flex items-center gap-2 text-[10px]">
                <span className="w-8 font-mono">CAC</span>
                <div className="h-2.5 bg-[#1C1917] rounded anim-grow-x" style={{ width: '34%' }} />
                <span className="font-mono">₹50</span>
              </div>
              <div className="flex items-center gap-2 text-[10px]">
                <span className="w-8 font-mono">Base</span>
                <div className="h-2.5 bg-[#E85D04] rounded anim-grow-x" style={{ width: '55%' }} />
                <span className="font-mono font-bold">₹82</span>
              </div>
              <div className="flex items-center gap-2 text-[10px]">
                <span className="w-8 font-mono">High</span>
                <div className="h-2.5 bg-[#15803D] rounded anim-grow-x" style={{ width: '95%' }} />
                <span className="font-mono font-bold">₹148</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Pilot Outcomes & Break-Even Chart (12 cols) */}
        <div className="col-span-12 bg-[#FAF6F0] rounded-2xl p-4 border border-[#E7E0D6] grid grid-cols-12 gap-5 items-center anim-up d8">
          <div className="col-span-7">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
                6-Month Pilot Outcomes vs. ₹35L Budget
              </h2>
              <span className="px-2 py-0.5 rounded bg-[#141210] text-[#F59E0B] font-mono text-[10px] font-bold">
                BREAK-EVEN: ~43,000 CUSTOMERS
              </span>
            </div>
            <table className="w-full text-xs bg-white rounded-xl overflow-hidden border border-[#E7E0D6] tabular-nums">
              <thead>
                <tr className="bg-[#1C1917] text-white font-mono text-[10px]">
                  <th className="text-left py-2 px-3">Pilot Scenario</th>
                  <th className="text-right py-2 px-3">Customers</th>
                  <th className="text-right py-2 px-3">Rev (after GST)</th>
                  <th className="text-right py-2 px-3">Contribution</th>
                  <th className="text-right py-2 px-3">vs ₹35L Budget</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EAE1]">
                <tr>
                  <td className="py-2 px-3 font-semibold">Advertising Only</td>
                  <td className="text-right px-3 font-mono">30,000</td>
                  <td className="text-right px-3 font-mono">₹82 lakh</td>
                  <td className="text-right px-3 font-mono">₹25 lakh</td>
                  <td className="text-right px-3 font-mono font-bold text-[#9E1B1B]">
                    ₹10 lakh short
                  </td>
                </tr>
                <tr className="bg-[#F0FDF4]">
                  <td className="py-2 px-3 font-extrabold text-[#15803D]">
                    With Canteen &amp; Earned Reach
                  </td>
                  <td className="text-right px-3 font-mono font-bold">50,000</td>
                  <td className="text-right px-3 font-mono font-bold">₹137 lakh</td>
                  <td className="text-right px-3 font-mono font-bold">₹41 lakh</td>
                  <td className="text-right px-3 font-mono font-extrabold text-[#15803D]">
                    ₹6 lakh ahead
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Break-Even SVG Chart */}
          <div className="col-span-5 bg-white rounded-xl p-3 border border-[#E7E0D6]">
            <div className="font-mono text-[10px] font-bold text-[#78716C] mb-1">
              CONTRIBUTION VS. ₹35L BUDGET BREAK-EVEN
            </div>
            <svg viewBox="0 0 380 95" className="w-full h-[85px]">
              {/* Budget line at ₹35L */}
              <line
                x1="20"
                y1="30"
                x2="360"
                y2="30"
                stroke="#9E1B1B"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                className="anim-draw-line"
              />
              <text
                x="358"
                y="25"
                textAnchor="end"
                className="font-mono text-[9px] font-bold fill-[#9E1B1B]"
              >
                ₹35L Budget (~43k cust)
              </text>
              {/* Ads Only Bar (₹25L) */}
              <rect
                x="35"
                y="45"
                width="110"
                height="24"
                rx="4"
                fill="#E85D04"
                opacity="0.8"
                className="anim-grow-y"
              />
              <text
                x="90"
                y="61"
                textAnchor="middle"
                className="font-mono text-[10px] font-bold fill-white"
              >
                Ads: ₹25L
              </text>
              {/* Canteen + Earned Bar (₹41L) */}
              <rect
                x="175"
                y="18"
                width="150"
                height="51"
                rx="4"
                fill="#15803D"
                className="anim-grow-y"
              />
              <text
                x="250"
                y="48"
                textAnchor="middle"
                className="font-mono text-[10px] font-bold fill-white"
              >
                Canteen+Earned: ₹41L
              </text>
              {/* Baseline */}
              <line x1="20" y1="74" x2="360" y2="74" stroke="#D6D3D1" strokeWidth="1" />
              <text x="90" y="88" textAnchor="middle" className="font-mono text-[9px] fill-[#57534E]">
                30,000 Cust
              </text>
              <text
                x="250"
                y="88"
                textAnchor="middle"
                className="font-mono text-[9px] fill-[#15803D] font-bold"
              >
                50,000 Cust
              </text>
            </svg>
          </div>
        </div>
      </main>

      {/* Caveats Footer */}
      <footer className="bg-[#141210] text-[#FAF6F0]/85 rounded-xl px-4 py-2.5 flex items-center justify-between text-[10.5px]">
        <span>
          <strong className="text-[#F59E0B]">CAVEATS:</strong> Modelled assumptions &amp; pilot
          hypothesis — not actual sales or validated performance. 1-yr customer value is before
          repeat marketing &amp; fixed overheads; base-case LTV/CAC is 1.6x.
        </span>
        <span className="font-mono font-bold text-white ml-4 tabular-nums">09 / 12</span>
      </footer>

      {/* Interactive Financial Sensitivity Modal */}
      {sandboxOpen && (
        <div
          className="absolute inset-0 z-30 bg-black/70 backdrop-blur-sm flex items-center justify-center p-8"
          onClick={() => setSandboxOpen(false)}
        >
          <div
            className="w-full max-w-[600px] rounded-2xl bg-[#141210] text-white border border-[#F59E0B]/40 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#F59E0B] font-bold">
                  Interactive Sensitivity Model
                </div>
                <h3 className="font-display text-xl font-extrabold">
                  6-Month Pilot Break-Even Simulator
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCustomers(50000);
                    setCac(50);
                    setRepeatRate(30);
                  }}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 cursor-pointer"
                  title="Reset to Base Case"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSandboxOpen(false)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  aria-label="Close sensitivity sandbox"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <div className="flex justify-between font-mono mb-1">
                  <span>Acquired Trial Customers</span>
                  <span className="text-[#F59E0B] font-bold tabular-nums">
                    {customers.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={20000}
                  max={80000}
                  step={2500}
                  value={customers}
                  onChange={(e) => setCustomers(Number(e.target.value))}
                  className="w-full accent-[#E85D04] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono mb-1">
                  <span>Repeat Conversion to ₹199 Box (4 boxes/yr avg)</span>
                  <span className="text-[#F59E0B] font-bold tabular-nums">{repeatRate}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={50}
                  step={5}
                  value={repeatRate}
                  onChange={(e) => setRepeatRate(Number(e.target.value))}
                  className="w-full accent-[#E85D04] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono mb-1">
                  <span>Blended Acquisition Cost (CAC)</span>
                  <span className="text-[#F59E0B] font-bold tabular-nums">₹{cac}</span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={80}
                  step={5}
                  value={cac}
                  onChange={(e) => setCac(Number(e.target.value))}
                  className="w-full accent-[#E85D04] cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-white/10 tabular-nums">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="font-mono text-[10px] text-white/60">1-YR CUSTOMER VALUE</div>
                <div className="font-display text-2xl font-extrabold text-white mt-0.5">₹{ltv}</div>
                <div className="text-[11px] font-mono text-[#F59E0B]">{ltvCacRatio}x LTV/CAC</div>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="font-mono text-[10px] text-white/60">PILOT CONTRIBUTION</div>
                <div className="font-display text-2xl font-extrabold text-white mt-0.5">
                  ₹{totalContributionLakhs}L
                </div>
                <div className="text-[11px] font-mono text-white/60">vs ₹35L Budget</div>
              </div>
              <div
                className={`p-3 rounded-xl border ${
                  netDeltaLakhs >= 0
                    ? 'bg-[#15803D]/25 border-[#15803D]'
                    : 'bg-[#9E1B1B]/30 border-[#EF4444]'
                }`}
              >
                <div className="font-mono text-[10px] text-white/75">NET PILOT POSITION</div>
                <div className="font-display text-2xl font-extrabold text-white mt-0.5">
                  {netDeltaLakhs >= 0 ? `+₹${netDeltaLakhs}L` : `-₹${Math.abs(netDeltaLakhs)}L`}
                </div>
                <div className="text-[11px] font-mono text-white/80">
                  {netDeltaLakhs >= 0 ? 'Ahead of Budget' : 'Short of Budget'}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
