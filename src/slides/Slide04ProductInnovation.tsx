import React, { useState } from 'react';
import { SlideImage } from '../components/SlideImage';
import { POUCHES, PouchDetail, SLIDE_IMAGES } from '../data/deckData';
import { Clock, Flame, ShoppingBag, Users, X } from 'lucide-react';

interface Slide04ProductInnovationProps {
  initialPouchId?: string | null;
  onClearInitialPouch?: () => void;
}

export const Slide04ProductInnovation: React.FC<Slide04ProductInnovationProps> = ({
  initialPouchId,
  onClearInitialPouch,
}) => {
  const [selectedPouch, setSelectedPouch] = useState<PouchDetail | null>(() =>
    initialPouchId ? POUCHES.find((p) => p.id === initialPouchId) || null : null,
  );
  const [selectedPack, setSelectedPack] = useState<'trial' | 'box' | null>(null);

  const handleCloseModal = () => {
    setSelectedPouch(null);
    onClearInitialPouch?.();
  };

  return (
    <div className="w-[1280px] h-[720px] overflow-hidden relative bg-[#141210] text-[#FAF6F0] flex flex-col justify-between p-10 select-none">
      {/* Subtle ambient backdrop */}
      <SlideImage
        src={SLIDE_IMAGES.pouchLineup5}
        alt=""
        fallbackLabel=""
        className="absolute inset-0 w-full h-full object-cover opacity-15 blur-sm pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#141210]/95 via-[#141210]/85 to-[#141210] pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 flex items-start justify-between anim-up">
        <div>
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="px-2.5 py-0.5 rounded bg-[#E85D04] text-white font-mono text-[11px] font-bold uppercase tracking-wider">
              04 · The Product Innovation
            </span>
            <span className="px-2.5 py-0.5 rounded border border-[#F59E0B]/50 bg-[#F59E0B]/10 text-[#F59E0B] font-mono text-[10px] font-bold uppercase tracking-wider">
              Proposed Prototype Concepts · Not Commercial SKUs
            </span>
          </div>
          <h1 className="font-display text-[35px] leading-[1.08] font-extrabold text-white tracking-tight">
            We Don&apos;t Sell Masala.{' '}
            <span className="text-[#F59E0B]">We Sell a Successful Dinner.</span>
          </h1>
        </div>
        <div className="text-right font-mono text-xs text-white/50">MANTRA MASALA</div>
      </header>

      {/* 5 Realistic 3D Pouch Mockups */}
      <main className="relative z-10 grid grid-cols-5 gap-4 my-auto">
        {POUCHES.map((pouch, index) => {
          const delayClass = `d${index + 2}`;
          return (
            <button
              key={pouch.id}
              type="button"
              onClick={() => setSelectedPouch(pouch)}
              title={`Click to open ${pouch.fullName} 60s recipe guide`}
              className={`text-left pouch-3d rounded-2xl bg-gradient-to-b ${pouch.gradientClass} p-3.5 flex flex-col justify-between h-[370px] border ${pouch.borderClass} relative overflow-hidden cursor-pointer anim-up-scale ${delayClass}`}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className={`px-2 py-0.5 rounded bg-[#141210] ${pouch.badgeTextClass} font-mono text-[9px] font-bold tracking-wider`}
                >
                  MANTRA
                </span>
                <span
                  className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                    pouch.id === 'chicken'
                      ? 'text-[#9E1B1B] bg-white/90'
                      : pouch.id === 'dal'
                        ? 'text-[#14532D] bg-white/90'
                        : 'text-[#141210] bg-white/85'
                  }`}
                >
                  {pouch.spiceLevel}
                </span>
              </div>

              <div className="my-1.5">
                <div
                  className={`font-display text-[22px] leading-none font-extrabold ${
                    pouch.textDark ? 'text-[#141210]' : 'text-white'
                  }`}
                >
                  {pouch.titleLine1}
                  <br />
                  {pouch.titleLine2}
                </div>
                <div
                  className={`text-[11px] font-bold mt-1 ${
                    pouch.textDark ? 'text-[#141210]/80' : 'text-white/85'
                  }`}
                >
                  {pouch.subtitle} · {pouch.weight}
                </div>
              </div>

              <div className="h-24 rounded-xl bg-[#141210]/85 p-2.5 flex flex-col justify-between border border-black/20 w-full">
                <div className={`text-[10px] font-mono ${pouch.accentTextClass} font-bold uppercase`}>
                  One Pouch, One Pan
                </div>
                <div className="grid grid-cols-4 gap-1 text-center text-[9px] text-white/85">
                  {pouch.steps.map((s) => (
                    <div key={s.num} className="bg-white/10 rounded py-1">
                      {s.label}
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`flex items-center justify-between pt-2 border-t w-full ${
                  pouch.textDark ? 'border-black/20' : 'border-white/20'
                }`}
              >
                <span
                  className={`text-[9px] font-mono font-bold ${
                    pouch.textDark ? 'text-[#141210]' : 'text-white'
                  }`}
                >
                  SCAN FOR 60s RECIPE
                </span>
                <div className="w-7 h-7 bg-white p-0.5 rounded flex items-center justify-center shrink-0">
                  <div className="w-full h-full bg-[#141210] grid grid-cols-3 gap-0.5 p-0.5">
                    <div className="bg-white" />
                    <div />
                    <div className="bg-white" />
                    <div />
                    <div className="bg-white" />
                    <div />
                    <div className="bg-white" />
                    <div />
                    <div className="bg-white" />
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </main>

      {/* Bottom Architecture & Differentiation */}
      <section className="relative z-10 grid grid-cols-12 gap-4 items-center anim-up d9">
        <div className="col-span-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setSelectedPack(selectedPack === 'trial' ? null : 'trial')}
            className={`text-left p-3.5 rounded-xl bg-white/10 border transition-all cursor-pointer ${
              selectedPack === 'trial'
                ? 'border-[#F59E0B] ring-1 ring-[#F59E0B]'
                : 'border-[#F59E0B]/40 hover:bg-white/15'
            }`}
          >
            <div className="font-display text-2xl font-extrabold text-[#F59E0B] tabular-nums">₹49</div>
            <div className="text-xs font-bold text-white">Trial Pack</div>
            <div className="text-[11px] text-white/70">3 single-cook pouches</div>
          </button>
          <button
            type="button"
            onClick={() => setSelectedPack(selectedPack === 'box' ? null : 'box')}
            className={`text-left p-3.5 rounded-xl bg-[#9E1B1B]/80 border transition-all cursor-pointer ${
              selectedPack === 'box'
                ? 'border-[#F59E0B] ring-1 ring-[#F59E0B]'
                : 'border-[#E85D04]/60 hover:bg-[#9E1B1B]'
            }`}
          >
            <div className="font-display text-2xl font-extrabold text-white tabular-nums">₹199</div>
            <div className="text-xs font-bold text-white">Monthly Flat Box</div>
            <div className="text-[11px] text-white/80">15 single-cook pouches</div>
          </button>
        </div>

        <div className="col-span-7 bg-white/5 border border-white/10 rounded-xl p-3.5 flex flex-wrap gap-2 items-center justify-between">
          <span className="px-2.5 py-1 rounded-full bg-white/10 text-xs font-semibold text-[#FAF6F0]">
            ✓ No measuring
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/10 text-xs font-semibold text-[#FAF6F0]">
            ✓ No guesswork
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/10 text-xs font-semibold text-[#FAF6F0]">
            ✓ No leftover spice packets
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/10 text-xs font-semibold text-[#FAF6F0]">
            ✓ Zero spice-mix jargon
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#E85D04]/30 border border-[#E85D04] text-xs font-bold text-[#FDBA74]">
            Repeatable dish experience
          </span>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 flex items-center justify-between text-[11px] text-white/45 border-t border-white/10 pt-2.5 mt-2">
        <span>
          Note: Packaging renders and ₹49 / ₹199 SKUs are proposed product concepts, not existing
          commercial launches. Click any pouch for 60s QR recipe.
        </span>
        <span className="font-mono font-bold text-white/80 tabular-nums">04 / 12</span>
      </footer>

      {/* Interactive 60s Recipe QR Modal */}
      {selectedPouch && (
        <div
          className="absolute inset-0 z-30 bg-black/80 backdrop-blur-sm flex items-center justify-center p-8"
          onClick={handleCloseModal}
        >
          <div
            className="w-full max-w-[640px] rounded-2xl bg-[#1C1917] border border-[#F59E0B]/40 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`bg-gradient-to-r ${selectedPouch.gradientClass} p-5 flex items-center justify-between`}>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest bg-[#141210]/80 text-white px-2 py-0.5 rounded inline-block mb-1">
                  60-Second QR Video Recipe Guide
                </div>
                <h3
                  className={`font-display text-2xl font-extrabold ${
                    selectedPouch.textDark ? 'text-[#141210]' : 'text-white'
                  }`}
                >
                  {selectedPouch.fullName} — {selectedPouch.subtitle} ({selectedPouch.weight})
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                className="p-2 rounded-full bg-[#141210]/70 text-white hover:bg-[#141210] cursor-pointer"
                aria-label="Close recipe modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#F59E0B]" />
                  <div>
                    <div className="text-white/50 text-[10px] font-mono">COOK TIME</div>
                    <div className="font-bold text-white">{selectedPouch.prepTime}</div>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2.5">
                  <Flame className="w-4 h-4 text-[#E85D04]" />
                  <div>
                    <div className="text-white/50 text-[10px] font-mono">HEAT PROFILE</div>
                    <div className="font-bold text-white">{selectedPouch.spiceLevel}</div>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2.5">
                  <Users className="w-4 h-4 text-[#86EFAC]" />
                  <div>
                    <div className="text-white/50 text-[10px] font-mono">PORTION</div>
                    <div className="font-bold text-white">{selectedPouch.servings}</div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                {selectedPouch.steps.map((step) => (
                  <div
                    key={step.num}
                    className="flex items-start gap-3 p-3 rounded-xl bg-[#141210] border border-white/10"
                  >
                    <span className="px-2 py-0.5 rounded bg-[#E85D04] text-white font-mono text-[11px] font-bold shrink-0">
                      {step.label}
                    </span>
                    <p className="text-xs text-[#FAF6F0]/90 leading-relaxed">{step.detail}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                <div className="flex items-center gap-2 text-[#F59E0B]">
                  <ShoppingBag className="w-4 h-4" />
                  <span className="font-semibold">{selectedPouch.pairingNote}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-mono text-xs cursor-pointer"
                >
                  Back to Lineup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pack Breakdown Toast */}
      {selectedPack && (
        <div className="absolute bottom-20 left-10 z-20 bg-[#1C1917] border border-[#F59E0B] rounded-xl px-4 py-3 shadow-2xl max-w-md flex items-center justify-between gap-4">
          <div className="text-xs">
            <div className="font-mono text-[10px] uppercase text-[#F59E0B] font-bold">
              {selectedPack === 'trial' ? '₹49 Trial Pack Contents' : '₹199 Monthly Flat Box Contents'}
            </div>
            <div className="text-[#FAF6F0] mt-0.5">
              {selectedPack === 'trial'
                ? '3 single-cook pouches (Anda, Paneer, Maggi) · ₹16.33/dish · Impulse Q-comm add-on.'
                : '15 single-cook pouches (3×5 dishes) + Split-the-Bill Flat Card · ₹13.26/dish.'}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSelectedPack(null)}
            className="text-white/60 hover:text-white cursor-pointer"
            aria-label="Dismiss pack details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
