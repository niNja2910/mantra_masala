import React, { useState } from 'react';

type FoggKey = 'motivation' | 'ability' | 'prompt' | null;

export const Slide06MarketingEngine: React.FC = () => {
  const [activeFogg, setActiveFogg] = useState<FoggKey>(null);

  const stageHighlight = (stageIndex: number) => {
    if (!activeFogg) return '';
    if (activeFogg === 'motivation' && (stageIndex === 0 || stageIndex === 3)) {
      return 'ring-2 ring-[#F59E0B]';
    }
    if (activeFogg === 'ability' && (stageIndex === 2 || stageIndex === 3 || stageIndex === 4)) {
      return 'ring-2 ring-[#E85D04]';
    }
    if (activeFogg === 'prompt' && (stageIndex === 0 || stageIndex === 1)) {
      return 'ring-2 ring-[#EF4444]';
    }
    return 'opacity-50';
  };

  return (
    <div className="w-[1280px] h-[720px] overflow-hidden relative bg-[#FFFDF9] text-[#1C1917] flex flex-col justify-between p-11 select-none">
      {/* Header */}
      <header className="flex items-start justify-between anim-up">
        <div>
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="px-2.5 py-0.5 rounded bg-[#E85D04] text-white font-mono text-[11px] font-bold uppercase tracking-wider">
              05 · The Marketing Engine
            </span>
            <span className="font-mono text-[11px] text-[#78716C] uppercase tracking-wider">
              Go-To-Market &amp; Behavioral Triggering
            </span>
          </div>
          <h1 className="font-display text-[35px] leading-[1.08] font-extrabold text-[#1C1917] tracking-tight">
            Be Present at the <span className="text-[#E85D04]">Exact Moment</span> Hunger Strikes.
          </h1>
        </div>
        <div className="text-right font-mono text-xs text-[#78716C]">MANTRA MASALA</div>
      </header>

      {/* 4Ps Row */}
      <section className="grid grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E7E0D6] anim-up d2">
          <div className="font-mono text-[11px] font-bold text-[#9E1B1B] uppercase mb-1.5">
            01 · Product
          </div>
          <p className="text-xs font-bold text-[#1C1917] leading-snug">
            Dish-specific, single-cook pouches
          </p>
          <p className="text-[11px] text-[#57534E] mt-1">
            Picture-based 4-step instructions &amp; 60s QR video recipes.
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E7E0D6] anim-up d3">
          <div className="font-mono text-[11px] font-bold text-[#9E1B1B] uppercase mb-1.5">
            02 · Price
          </div>
          <p className="text-xs font-bold text-[#1C1917] leading-snug">
            ₹49 Trial Pack · ₹199 Flat Box
          </p>
          <p className="text-[11px] text-[#57534E] mt-1">
            Impulse-friendly entry (3 pouches) into monthly flat habit (15 pouches).
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E7E0D6] anim-up d4">
          <div className="font-mono text-[11px] font-bold text-[#9E1B1B] uppercase mb-1.5">
            03 · Place
          </div>
          <p className="text-xs font-bold text-[#1C1917] leading-snug">
            Quick-Commerce &amp; Campuses
          </p>
          <p className="text-[11px] text-[#57534E] mt-1">
            Placed beside eggs, paneer, chicken &amp; noodles; night canteens &amp; sampling.
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E7E0D6] anim-up d5">
          <div className="font-mono text-[11px] font-bold text-[#9E1B1B] uppercase mb-1.5">
            04 · Promotion
          </div>
          <p className="text-xs font-bold text-[#1C1917] leading-snug">
            8 PM – Midnight Digital Blitz
          </p>
          <p className="text-[11px] text-[#57534E] mt-1">
            Meme campaigns, night-canteen activations, Receipt Wars, creators &amp; UGC.
          </p>
        </div>
      </section>

      {/* Customer Acquisition Funnel */}
      <section className="bg-white rounded-2xl p-5 border border-[#E7E0D6] shadow-sm anim-up d7">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
            Customer Acquisition &amp; Conversion Funnel
          </h2>
          <span className="px-2.5 py-0.5 rounded bg-[#FEF2F2] text-[#9E1B1B] font-mono text-[10px] font-bold">
            PEAK TARGETING: 8 PM – MIDNIGHT
          </span>
        </div>
        <div className="grid grid-cols-5 gap-3">
          <div
            className={`p-3 rounded-xl bg-[#FAF6F0] border-t-4 border-[#F59E0B] transition-all anim-up d5 ${stageHighlight(0)}`}
          >
            <div className="font-mono text-[10px] font-bold text-[#A16207]">1 · DISCOVERY</div>
            <div className="text-xs font-extrabold text-[#1C1917] mt-1">10 PM Search</div>
            <p className="text-[11px] text-[#57534E] mt-1">
              Consumer searches for eggs or paneer on quick-commerce.
            </p>
          </div>
          <div
            className={`p-3 rounded-xl bg-[#FAF6F0] border-t-4 border-[#E85D04] transition-all anim-up d6 ${stageHighlight(1)}`}
          >
            <div className="font-mono text-[10px] font-bold text-[#E85D04]">2 · CONSIDERATION</div>
            <div className="text-xs font-extrabold text-[#1C1917] mt-1">Basket Pairing</div>
            <p className="text-[11px] text-[#57534E] mt-1">
              Mantra appears as a complementary dish-pairing prompt.
            </p>
          </div>
          <div
            className={`p-3 rounded-xl bg-[#FAF6F0] border-t-4 border-[#DC2626] transition-all anim-up d7 ${stageHighlight(2)}`}
          >
            <div className="font-mono text-[10px] font-bold text-[#DC2626]">3 · FIRST PURCHASE</div>
            <div className="text-xs font-extrabold text-[#1C1917] mt-1">₹49 Trial Add-On</div>
            <p className="text-[11px] text-[#57534E] mt-1">
              Zero-friction ₹49 trial pack added to the 10-minute basket.
            </p>
          </div>
          <div
            className={`p-3 rounded-xl bg-[#FAF6F0] border-t-4 border-[#9E1B1B] transition-all anim-up d8 ${stageHighlight(3)}`}
          >
            <div className="font-mono text-[10px] font-bold text-[#9E1B1B]">4 · FIRST COOK</div>
            <div className="text-xs font-extrabold text-[#1C1917] mt-1">QR Recipe &amp; Share</div>
            <p className="text-[11px] text-[#57534E] mt-1">
              QR opens quick recipe; user cooks with confidence &amp; shares.
            </p>
          </div>
          <div
            className={`p-3 rounded-xl bg-[#141210] text-white border-t-4 border-[#F59E0B] transition-all anim-up d9 ${stageHighlight(4)}`}
          >
            <div className="font-mono text-[10px] font-bold text-[#F59E0B]">5 · REPEAT PURCHASE</div>
            <div className="text-xs font-extrabold mt-1">₹199 Flat Box</div>
            <p className="text-[11px] text-white/75 mt-1">
              Shared-flat 15-pouch box turns first cook into weekly habit.
            </p>
          </div>
        </div>
      </section>

      {/* Fogg Behavior Model */}
      <section className="bg-[#141210] text-white rounded-2xl p-4 grid grid-cols-12 gap-4 items-center anim-up d9">
        <div className="col-span-3 pl-2">
          <div className="font-mono text-[10px] uppercase tracking-widest text-[#F59E0B] font-bold">
            Behavioral Engine
          </div>
          <div className="text-base font-extrabold mt-0.5">Fogg Behavior Model</div>
          <div className="text-[11px] text-white/60">B = Motivation × Ability × Prompt</div>
        </div>
        <button
          type="button"
          onClick={() => setActiveFogg(activeFogg === 'motivation' ? null : 'motivation')}
          className={`col-span-3 text-left p-3 rounded-xl bg-white/5 border transition-colors cursor-pointer ${
            activeFogg === 'motivation'
              ? 'border-[#F59E0B] bg-white/10'
              : 'border-white/10 hover:border-white/30'
          }`}
        >
          <div className="font-mono text-[10px] font-bold text-[#F59E0B] uppercase">Motivation</div>
          <div className="text-xs font-semibold mt-0.5">
            Late-night hunger &amp; humorous meme campaigns
          </div>
        </button>
        <button
          type="button"
          onClick={() => setActiveFogg(activeFogg === 'ability' ? null : 'ability')}
          className={`col-span-3 text-left p-3 rounded-xl bg-white/5 border transition-colors cursor-pointer ${
            activeFogg === 'ability'
              ? 'border-[#E85D04] bg-white/10'
              : 'border-white/10 hover:border-white/30'
          }`}
        >
          <div className="font-mono text-[10px] font-bold text-[#E85D04] uppercase">Ability</div>
          <div className="text-xs font-semibold mt-0.5">
            Single-cook pouch &amp; 4-step picture instructions
          </div>
        </button>
        <button
          type="button"
          onClick={() => setActiveFogg(activeFogg === 'prompt' ? null : 'prompt')}
          className={`col-span-3 text-left p-3 rounded-xl bg-white/5 border transition-colors cursor-pointer ${
            activeFogg === 'prompt'
              ? 'border-[#EF4444] bg-white/10'
              : 'border-white/10 hover:border-white/30'
          }`}
        >
          <div className="font-mono text-[10px] font-bold text-[#EF4444] uppercase">Prompt</div>
          <div className="text-xs font-semibold mt-0.5">
            Ingredient-based quick-commerce basket placement
          </div>
        </button>
      </section>

      {/* Footer */}
      <footer className="flex items-center justify-between text-[11px] text-[#78716C] border-t border-[#E7E0D6] pt-2.5">
        <span>
          Acquisition, product experience, and retention operate as one integrated system.
        </span>
        <span className="font-mono font-bold text-[#1C1917] tabular-nums">05 / 11</span>
      </footer>
    </div>
  );
};
