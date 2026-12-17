import React, { useState } from 'react';
import { SlideImage } from '../components/SlideImage';
import { POUCHES, SLIDE_IMAGES } from '../data/deckData';
import { Check, Pencil } from 'lucide-react';

interface Slide01OpeningProps {
  teamMembers: string[];
  onUpdateTeamMember: (index: number, name: string) => void;
  onJumpToPouch: (pouchId: string) => void;
}

export const Slide01Opening: React.FC<Slide01OpeningProps> = ({
  teamMembers,
  onUpdateTeamMember,
  onJumpToPouch,
}) => {
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [draftName, setDraftName] = useState('');

  const startEdit = (idx: number) => {
    setEditingIdx(idx);
    setDraftName(teamMembers[idx]);
  };

  const commitEdit = () => {
    if (editingIdx !== null) {
      const trimmed = draftName.trim();
      onUpdateTeamMember(editingIdx, trimmed || `[Group Member ${editingIdx + 1}]`);
      setEditingIdx(null);
    }
  };

  const pillStyles: Record<string, string> = {
    anda: 'bg-[#EAB308] text-[#141210] hover:brightness-110',
    paneer: 'bg-[#E85D04] text-white hover:brightness-110',
    chicken: 'bg-[#9E1B1B] text-white hover:brightness-110',
    maggi: 'bg-[#F59E0B] text-[#141210] hover:brightness-110',
    dal: 'bg-[#15803D] text-white hover:brightness-110',
  };

  return (
    <div className="w-[1280px] h-[720px] overflow-hidden relative bg-[#141210] text-white select-none">
      {/* Background Split-World Hero Image */}
      <SlideImage
        src={SLIDE_IMAGES.heroSplitMasala}
        alt="Traditional Indian kitchen vs modern shared apartment"
        fallbackLabel="Mantra Masala Brand Strategy"
        className="absolute inset-0 w-full h-full object-cover opacity-55 anim-kb"
      />

      {/* Cinematic Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#141210]/95 via-[#141210]/65 to-[#141210]/90 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-transparent to-[#141210]/85 pointer-events-none" />

      {/* Top Bar */}
      <header className="relative z-10 flex items-center justify-between px-12 pt-8 anim-up d1">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-[#E85D04] shadow-[0_0_14px_#E85D04] animate-pulse" />
          <span className="font-mono text-xs tracking-[0.22em] uppercase text-[#F59E0B] font-bold">
            Emami Agrotech Limited · Brand Strategy Pitch
          </span>
        </div>
        <div className="px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-md font-mono text-[11px] tracking-wider uppercase text-[#FAF6F0]/80">
          Marketing Management II · IIM Rohtak · Group Project
        </div>
      </header>

      {/* Main Hero Composition */}
      <main className="relative z-10 flex flex-col justify-center items-center text-center px-14 pt-7 pb-4">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#9E1B1B]/90 border border-[#E85D04]/50 text-[#FAF6F0] font-mono text-xs tracking-[0.2em] uppercase mb-4 shadow-lg anim-up d1">
          Investor Pitch Deck
        </div>

        <h1 className="font-display text-[68px] leading-[0.95] font-extrabold tracking-tight text-white drop-shadow-2xl anim-up d2">
          MANTRA MASALA
        </h1>
        <div className="mt-2 font-display text-[32px] font-extrabold tracking-[0.06em] text-transparent bg-clip-text bg-gradient-to-r from-[#F59E0B] via-[#E85D04] to-[#EF4444] anim-shimmer-text">
          SELLING THE UNSELLABLE.
        </div>

        <p className="mt-3 text-xl text-[#FAF6F0]/90 font-medium max-w-2xl leading-snug anim-up d3">
          &ldquo;What if we stopped selling spices and started selling dinner?&rdquo;
        </p>

        {/* Prominent Center Product Showcase */}
        <div className="mt-6 relative w-[760px] h-[250px] rounded-2xl overflow-hidden border border-[#F59E0B]/35 shadow-[0_24px_60px_rgba(0,0,0,0.85)] bg-[#1C1917] anim-up d4">
          <SlideImage
            src={SLIDE_IMAGES.pouchLineup5}
            alt="Mantra Masala Dish-Specific Pouches"
            fallbackLabel="Mantra Dish-Specific Pouch Lineup"
            className="w-full h-full object-cover object-center scale-105 anim-float"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/95 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {POUCHES.map((pouch, idx) => (
                <button
                  key={pouch.id}
                  type="button"
                  onClick={() => onJumpToPouch(pouch.id)}
                  title={`Inspect ${pouch.fullName} recipe`}
                  className={`px-2.5 py-1 rounded font-mono text-[11px] font-bold transition-transform hover:-translate-y-0.5 cursor-pointer anim-pop d${idx + 5} ${pillStyles[pouch.id]}`}
                >
                  {pouch.fullName}
                </button>
              ))}
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#FAF6F0]/75">
              Proposed Concept Range
            </span>
          </div>
        </div>
      </main>

      {/* Footer: Team Members */}
      <footer className="absolute bottom-0 inset-x-0 z-10 px-10 py-5 border-t border-white/10 bg-[#141210]/85 backdrop-blur-md flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#F59E0B] font-bold whitespace-nowrap shrink-0">
            Presented By
          </span>
          <span className="text-xs text-white/40 shrink-0">|</span>
          <div className="flex items-center gap-2 text-xs text-[#FAF6F0]/85 font-medium">
            {teamMembers.map((member, idx) =>
              editingIdx === idx ? (
                <div key={idx} className="flex items-center gap-1 bg-white/10 border border-[#F59E0B] rounded px-2 py-0.5">
                  <input
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') commitEdit();
                      if (e.key === 'Escape') setEditingIdx(null);
                    }}
                    onBlur={commitEdit}
                    autoFocus
                    className="bg-transparent text-xs text-white outline-none w-28"
                    aria-label={`Edit presenter ${idx + 1} name`}
                  />
                  <button
                    type="button"
                    onClick={commitEdit}
                    className="text-[#F59E0B] hover:text-white cursor-pointer"
                    aria-label="Save name"
                  >
                    <Check className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <button
                  key={idx}
                  type="button"
                  onClick={() => startEdit(idx)}
                  title="Click to customize presenter name"
                  className="group inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 border border-white/10 hover:border-[#F59E0B]/50 hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{member}</span>
                  <Pencil className="w-2.5 h-2.5 text-white/30 group-hover:text-[#F59E0B] transition-colors" />
                </button>
              ),
            )}
          </div>
        </div>
        <div className="font-mono text-xs text-white/50 tabular-nums whitespace-nowrap shrink-0">01 / 12</div>
      </footer>
    </div>
  );
};
