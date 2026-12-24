import React from 'react';

const THESIS_POINTS = [
  {
    num: '01',
    badgeClass: 'bg-[#9E1B1B] text-white',
    titleClass: 'text-[#9E1B1B]',
    title: 'White-Space Opportunity',
    desc: 'Target young urban consumers (18–30) who have not yet established masala brand loyalty.',
  },
  {
    num: '02',
    badgeClass: 'bg-[#E85D04] text-white',
    titleClass: 'text-[#E85D04]',
    title: 'Product Differentiation',
    desc: 'A dish-led, single-cook pouch format rather than another conventional 100g spice pack.',
  },
  {
    num: '03',
    badgeClass: 'bg-[#EAB308] text-[#141210]',
    titleClass: 'text-[#A16207]',
    title: 'Low-Friction Acquisition',
    desc: 'Ingredient-based quick-commerce basket placements and targeted campus sampling.',
  },
  {
    num: '04',
    badgeClass: 'bg-[#15803D] text-white',
    titleClass: 'text-[#15803D]',
    title: 'Built-In Retention',
    desc: 'Shared-flat routines, ₹49 impulse trial packs, and the 15-pouch ₹199 Monthly Flat Box.',
  },
  {
    num: '05',
    badgeClass: 'bg-[#141210] text-[#F59E0B]',
    titleClass: 'text-[#1C1917]',
    title: 'Disciplined Execution',
    desc: 'A capped ₹35 lakh six-month pilot with predefined thresholds and a clear scale-or-stop gate.',
  },
];

export const Slide11InvestmentThesis: React.FC = () => {
  return (
    <div className="w-[1280px] h-[720px] overflow-hidden relative bg-[#FFFDF9] text-[#1C1917] flex flex-col justify-between p-11 select-none">
      {/* Header */}
      <header className="flex items-start justify-between anim-up">
        <div>
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="px-2.5 py-0.5 rounded bg-[#9E1B1B] text-white font-mono text-[11px] font-bold uppercase tracking-wider">
              10 · The Investment Thesis
            </span>
            <span className="font-mono text-[11px] text-[#78716C] uppercase tracking-wider">
              Why Back This Pilot
            </span>
          </div>
          <h1 className="font-display text-[32px] leading-[1.08] font-extrabold text-[#1C1917] tracking-tight">
            The Next Masala Customer Is Not in Someone&apos;s Kitchen.
            <br />
            <span className="text-[#9E1B1B]">They&apos;re Setting Up Their First One.</span>
          </h1>
        </div>
        <div className="text-right font-mono text-xs text-[#78716C]">MANTRA MASALA</div>
      </header>

      {/* Main Grid */}
      <main className="grid grid-cols-12 gap-6 my-auto">
        {/* Left: 5-Point Investment Proposition */}
        <div className="col-span-7 flex flex-col gap-2.5">
          {THESIS_POINTS.map((pt, idx) => (
            <div
              key={pt.num}
              className={`p-3.5 rounded-xl bg-[#FAF6F0] border border-[#E7E0D6] flex items-start gap-3.5 anim-right d${
                idx + 2
              }`}
            >
              <span className={`px-2 py-1 rounded font-mono text-xs font-bold shrink-0 ${pt.badgeClass}`}>
                {pt.num}
              </span>
              <div>
                <div className={`text-xs font-extrabold uppercase tracking-wide ${pt.titleClass}`}>
                  {pt.title}
                </div>
                <p className="text-xs text-[#1C1917] mt-0.5 font-medium">{pt.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Compact Pilot Roadmap */}
        <div className="col-span-5 bg-white rounded-2xl p-5 border border-[#E7E0D6] shadow-sm flex flex-col justify-between anim-up d6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
                Compact Pilot Roadmap
              </h2>
              <span className="font-mono text-[10px] text-[#9E1B1B] font-bold">
                6-MONTH HORIZON
              </span>
            </div>

            <div className="relative pl-5 ml-1 space-y-3">
              <div className="absolute left-0 top-1 bottom-1 w-0.5 bg-[#E85D04] anim-grow-y-down" />
              <div className="anim-up d6">
                <div className="font-mono text-[10px] font-bold text-[#E85D04] uppercase">
                  Pre-Launch
                </div>
                <p className="text-xs font-semibold text-[#1C1917] mt-0.5">
                  Primary research, product prototypes, recipe testing, labels &amp; quick-commerce
                  listings.
                </p>
              </div>
              <div className="anim-up d7">
                <div className="font-mono text-[10px] font-bold text-[#9E1B1B] uppercase">
                  Months 1–2
                </div>
                <p className="text-xs font-semibold text-[#1C1917] mt-0.5">
                  Launch 3 lead dishes across 2 cities alongside campus &amp; night-canteen
                  activation.
                </p>
              </div>
              <div className="anim-up d8">
                <div className="font-mono text-[10px] font-bold text-[#A16207] uppercase">
                  Months 3–6
                </div>
                <p className="text-xs font-semibold text-[#1C1917] mt-0.5">
                  Monthly Flat Box rollout and full &ldquo;Swaad Follows My Brother&rdquo; meme
                  campaign.
                </p>
              </div>
              <div className="anim-up d9">
                <div className="font-mono text-[10px] font-bold text-[#15803D] uppercase">
                  Post-Pilot Gate
                </div>
                <p className="text-xs font-semibold text-[#1C1917] mt-0.5">
                  Scale only if repeat purchase (≥20% 30-day) and customer economics justify it.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-[#E7E0D6] text-[10.5px] text-[#78716C]">
            Scope discipline: No unsubstantiated equity valuation, funding ask, or national TAM
            invented.
          </div>
        </div>
      </main>

      {/* Key Management Decision Banner */}
      <section className="bg-[#9E1B1B] text-white rounded-2xl p-4 shadow-md flex items-center justify-between gap-6 anim-up d9">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FDE047] font-bold mb-1">
            The Management Decision
          </div>
          <p className="text-[15px] font-bold leading-snug">
            &ldquo;We are not asking to outspend established masala brands. We are asking to enter
            a consumer segment they have not specifically designed their product experience
            around.&rdquo;
          </p>
        </div>
        <div className="font-mono text-xs font-bold text-white/80 shrink-0 tabular-nums">10 / 11</div>
      </section>
    </div>
  );
};
