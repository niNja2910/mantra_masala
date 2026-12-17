import React from 'react';
import { SlideImage } from '../components/SlideImage';
import { POUCHES, SLIDE_IMAGES } from '../data/deckData';

interface Slide12ClosingProps {
  onJumpToSlide: (slideNum: number) => void;
  onOpenOverview: () => void;
}

export const Slide12Closing: React.FC<Slide12ClosingProps> = ({
  onJumpToSlide,
  onOpenOverview,
}) => {
  const pillStyles: Record<string, string> = {
    anda: 'bg-[#EAB308] text-[#141210]',
    paneer: 'bg-[#E85D04] text-white',
    chicken: 'bg-[#9E1B1B] text-white',
    maggi: 'bg-[#F59E0B] text-[#141210]',
    dal: 'bg-[#15803D] text-white',
  };

  return (
    <div className="w-[1280px] h-[720px] overflow-hidden relative bg-[#141210] text-[#FAF6F0] flex flex-col justify-between p-12 select-none">
      {/* Background Feast Spread */}
      <SlideImage
        src={SLIDE_IMAGES.closingFeastSpread}
        alt="Five Indian dishes prepared with Mantra Masala"
        fallbackLabel="Mantra Masala Feast Spread"
        className="absolute inset-0 w-full h-full object-cover opacity-35 anim-kb"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#141210]/95 via-[#141210]/80 to-[#450A0A]/85 pointer-events-none" />

      {/* Top Bar */}
      <header className="relative z-10 flex items-center justify-between anim-up">
        <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#F59E0B] font-bold">
          Mantra Masala · Selling the Unsellable
        </div>
        <div className="px-3.5 py-1 rounded-full bg-white/10 border border-white/15 font-mono text-[11px] text-white/80">
          IIM Rohtak · Marketing Management II
        </div>
      </header>

      {/* Main Closing Composition */}
      <main className="relative z-10 grid grid-cols-12 gap-8 items-center my-auto">
        <div className="col-span-7 anim-up d3">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-[#E85D04] font-bold mb-3">
            Thank You
          </div>
          <h1 className="font-display text-[44px] leading-[1.06] font-extrabold text-white tracking-tight">
            THE FUTURE OF MASALA ISN&apos;T JUST WHAT GOES INTO THE PAN.
          </h1>
          <div className="mt-3 font-display text-[38px] leading-none font-extrabold text-[#F59E0B]">
            IT&apos;S WHAT COMES OUT OF IT.
          </div>

          <div className="mt-6 flex items-center gap-4">
            <button
              type="button"
              onClick={() => onJumpToSlide(1)}
              title="Restart presentation from Slide 01"
              className="px-4 py-2 rounded-xl bg-[#9E1B1B] hover:bg-[#b91c1c] border border-[#E85D04]/60 font-mono text-sm font-bold text-white transition-colors cursor-pointer"
            >
              MANTRA MASALA – SELLING THE UNSELLABLE
            </button>
            <div className="text-lg font-extrabold italic text-[#FDE047]">
              &ldquo;Bhai, kuch toh daal.&rdquo;
            </div>
          </div>
        </div>

        {/* Right: Final 5-Pouch Lineup Card */}
        <div className="col-span-5 anim-up d6">
          <button
            type="button"
            onClick={onOpenOverview}
            title="View all 12 slides"
            className="w-full text-left rounded-2xl overflow-hidden border border-[#F59E0B]/40 shadow-[0_24px_60px_rgba(0,0,0,0.8)] bg-[#1C1917] hover:border-[#F59E0B] transition-colors cursor-pointer"
          >
            <SlideImage
              src={SLIDE_IMAGES.pouchLineup5}
              alt="Five proposed Mantra dish pouches"
              fallbackLabel="5 Proposed Dish Pouches"
              className="w-full h-[270px] object-cover"
            />
            <div className="p-4 bg-[#141210] border-t border-white/10">
              <div className="flex flex-wrap gap-1.5 justify-center">
                {POUCHES.map((p) => (
                  <span
                    key={p.id}
                    className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${pillStyles[p.id]}`}
                  >
                    {p.fullName}
                  </span>
                ))}
              </div>
              <div className="text-center font-mono text-[9.5px] text-white/50 mt-2 uppercase tracking-widest">
                Proposed Dish-Led Concept Range · Emami Agrotech Ltd.
              </div>
            </div>
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 flex items-center justify-between text-[11px] text-white/55 border-t border-white/10 pt-3 anim-up d9">
        <span>
          &ldquo;We are creating a new reason for a new generation to buy masala in the first
          place.&rdquo;
        </span>
        <span className="font-mono font-bold text-white tabular-nums">12 / 12</span>
      </footer>
    </div>
  );
};
