import React, { useState } from 'react';
import { SlideImage } from '../components/SlideImage';
import { CAMPAIGN_CONCEPTS, CampaignConcept } from '../data/deckData';
import { Film, X } from 'lucide-react';

export const Slide07ViralCampaign: React.FC = () => {
  const [selectedConcept, setSelectedConcept] = useState<CampaignConcept | null>(null);

  return (
    <div className="w-[1280px] h-[720px] overflow-hidden relative bg-[#141210] text-[#FAF6F0] flex flex-col justify-between p-10 select-none">
      {/* Header */}
      <header className="flex items-start justify-between anim-up">
        <div>
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="px-2.5 py-0.5 rounded bg-[#9E1B1B] text-white font-mono text-[11px] font-bold uppercase tracking-wider">
              07 · The Viral Campaign
            </span>
            <span className="font-mono text-[11px] text-[#F59E0B] uppercase tracking-wider font-bold">
              Campaign: &ldquo;SWAD FOLLOWS MY BROTHER&rdquo; · &ldquo;Bhai, kuch toh daal.&rdquo;
            </span>
          </div>
          <h1 className="font-display text-[35px] leading-[1.08] font-extrabold text-white tracking-tight">
            From a Masala Packet to a{' '}
            <span className="text-[#F59E0B]">Cultural Conversation.</span>
          </h1>
        </div>
        <div className="text-right font-mono text-xs text-white/50">MANTRA MASALA</div>
      </header>

      {/* 3 Cinematic Storyboard Frames */}
      <main className="grid grid-cols-3 gap-5 my-auto">
        {CAMPAIGN_CONCEPTS.map((concept, idx) => (
          <button
            key={concept.id}
            type="button"
            onClick={() => setSelectedConcept(concept)}
            title="Click to inspect full 25s storyboard script"
            className={`text-left bg-[#1C1917] rounded-2xl overflow-hidden border border-white/10 shadow-xl flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F59E0B]/50 cursor-pointer anim-up d${
              idx * 2 + 3
            }`}
          >
            <div className="relative h-[195px] w-full">
              <SlideImage
                src={concept.image}
                alt={concept.alt}
                fallbackLabel={concept.title}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#141210]/85 border font-mono text-[10px] font-bold"
                style={{
                  borderColor: `${concept.badgeColor}66`,
                  color: concept.badgeColor,
                }}
              >
                {concept.badge}
              </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between w-full">
              <div>
                <h3 className="text-sm font-extrabold text-white">{concept.title}</h3>
                <p className="text-xs text-[#D6D3D1] mt-1.5 leading-relaxed">
                  {concept.id === 'podcast' && (
                    <>
                      Host asks:{' '}
                      <span className="text-[#F59E0B] font-semibold">&ldquo;Paisa ya swaad?&rdquo;</span>
                      <br />
                      Response:{' '}
                      <span className="text-white font-bold">
                        &ldquo;Swaad. Flatmates follow my brother.&rdquo;
                      </span>{' '}
                      Friends walk in holding steaming plates.
                    </>
                  )}
                  {concept.id === 'courtroom' && (
                    <>
                      A flatmate tastes a pale, bland omelette. Dramatic courtroom freeze-frame:{' '}
                      <span className="text-[#E85D04] font-semibold">
                        &ldquo;Charges: felony blandness.&rdquo;
                      </span>{' '}
                      Mantra pouch drops in as the verdict.
                    </>
                  )}
                  {concept.id === 'receipt' && (
                    <>
                      A pricey food-delivery bill sits beside the exact same dish cooked at home.
                      Side-by-side receipt comparison. Closing line:{' '}
                      <span className="text-[#F59E0B] font-bold">
                        &ldquo;Difference rakh le, bhai.&rdquo;
                      </span>
                    </>
                  )}
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-white/10 font-mono text-[10px] text-white/50 flex items-center justify-between">
                <span>{concept.hook}</span>
                <span className="text-[#F59E0B] font-bold">Script →</span>
              </div>
            </div>
          </button>
        ))}
      </main>

      {/* Strategic Logic + Execution Caveat */}
      <section className="grid grid-cols-12 gap-4 items-stretch anim-up d9">
        <div className="col-span-7 bg-white/5 border border-white/10 rounded-xl p-3.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#F59E0B] font-bold mb-2">
            Strategic Logic
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-medium">
              Breaks mother-and-kitchen cliché
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-medium">
              Humor &amp; cultural relevance
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-medium">
              Audience UGC participation
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-medium">
              Memorable dish names
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-medium">
              Turns spice into social banter
            </span>
          </div>
        </div>

        <div className="col-span-5 bg-[#9E1B1B]/25 border border-[#EF4444]/50 rounded-xl p-3.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#FCA5A5] font-bold mb-1">
            ⚠ Campaign Execution Consideration
          </div>
          <p className="text-[11px] text-[#FAF6F0]/90 leading-snug">
            Launch <span className="font-bold text-white">after the 2027 UP election</span> as the
            original viral phrase has political associations and prior use. Deploy an{' '}
            <span className="font-bold text-white">original Mantra character</span>; secure a paid
            contract before using Ravi Kishan&apos;s face or voice.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex items-center justify-between text-[11px] text-white/45 border-t border-white/10 pt-2.5 mt-1">
        <span>Creative Direction: Meme-native social video + creator/UGC amplification (click any frame for script)</span>
        <span className="font-mono font-bold text-white/80 tabular-nums">07 / 12</span>
      </footer>

      {/* Storyboard Script Modal */}
      {selectedConcept && (
        <div
          className="absolute inset-0 z-30 bg-black/80 backdrop-blur-sm flex items-center justify-center p-8"
          onClick={() => setSelectedConcept(null)}
        >
          <div
            className="w-full max-w-[640px] rounded-2xl bg-[#1C1917] border border-[#F59E0B]/40 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-44">
              <SlideImage
                src={selectedConcept.image}
                alt={selectedConcept.alt}
                fallbackLabel={selectedConcept.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917] via-[#1C1917]/40 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedConcept(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/70 text-white hover:bg-black cursor-pointer"
                aria-label="Close storyboard modal"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-3 left-6">
                <span
                  className="font-mono text-[10px] font-bold uppercase tracking-wider"
                  style={{ color: selectedConcept.badgeColor }}
                >
                  {selectedConcept.badge}
                </span>
                <h3 className="font-display text-2xl font-extrabold text-white">
                  {selectedConcept.title}
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-white/60">
                <Film className="w-4 h-4 text-[#F59E0B]" />
                <span>{selectedConcept.format}</span>
              </div>

              <div className="space-y-2.5 pt-1">
                <div className="p-3 rounded-xl bg-[#141210] border border-white/10 text-xs text-[#FAF6F0]">
                  {selectedConcept.scriptBeat1}
                </div>
                <div className="p-3 rounded-xl bg-[#141210] border border-white/10 text-xs text-[#FAF6F0]">
                  {selectedConcept.scriptBeat2}
                </div>
                <div className="p-3 rounded-xl bg-[#141210] border border-[#F59E0B]/30 text-xs text-[#FAF6F0]">
                  {selectedConcept.scriptBeat3}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                <span className="font-mono text-[11px] text-[#F59E0B]">{selectedConcept.hook}</span>
                <button
                  type="button"
                  onClick={() => setSelectedConcept(null)}
                  className="px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-mono text-xs cursor-pointer"
                >
                  Close Script
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
