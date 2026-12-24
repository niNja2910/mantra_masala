import React, { useState } from 'react';
import { SlideImage } from '../components/SlideImage';
import { SLIDE_IMAGES } from '../data/deckData';

const JOURNEY_STEPS = [
  {
    code: '01 · ARRIVES LATE',
    title: 'Tired after work',
    desc: 'Wants a decent dinner fast without ordering pricey delivery again.',
    highlight: false,
    accent: 'text-[#E85D04]',
  },
  {
    code: '02 · FRIDGE CHECK',
    title: 'Eggs & paneer ready',
    desc: 'Already buys basic fresh ingredients regularly.',
    highlight: false,
    accent: 'text-[#E85D04]',
  },
  {
    code: '03 · OPENS Q-COMM',
    title: '10-minute delivery',
    desc: 'Searches for dinner staples, not spice brands.',
    highlight: false,
    accent: 'text-[#E85D04]',
  },
  {
    code: '04 · THE FRICTION',
    title: 'Spice confusion',
    desc: "Doesn't know which masala to buy or how much to add.",
    highlight: false,
    accent: 'text-[#9E1B1B]',
  },
  {
    code: '05 · SOCIAL STAKES',
    title: 'Impress flatmates',
    desc: 'Cooking in a shared flat is social—bland food gets roasted.',
    highlight: false,
    accent: 'text-[#9E1B1B]',
  },
  {
    code: '06 · MANTRA WIN',
    title: 'One dish-named pouch',
    desc: 'Turns raw eggs or paneer into a dish worth sharing.',
    highlight: true,
    accent: 'text-[#F59E0B]',
  },
];

export const Slide03UntappedCustomer: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(5);

  return (
    <div className="w-[1280px] h-[720px] overflow-hidden relative bg-[#FFFDF9] text-[#1C1917] flex flex-col justify-between p-11 select-none">
      {/* Header */}
      <header className="flex items-start justify-between anim-up">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span className="px-2.5 py-0.5 rounded bg-[#E85D04] text-white font-mono text-[11px] font-bold uppercase tracking-wider">
              02 · The Untapped Customer
            </span>
            <span className="font-mono text-[11px] text-[#78716C] uppercase tracking-wider">
              First-Time Independent Cook
            </span>
          </div>
          <h1 className="font-display text-[36px] leading-[1.08] font-extrabold text-[#1C1917] tracking-tight">
            Meet India&apos;s <span className="text-[#E85D04]">Forgotten</span> Food Consumer.
          </h1>
        </div>
        <div className="text-right font-mono text-xs text-[#78716C]">MANTRA MASALA</div>
      </header>

      {/* Main Content */}
      <main className="grid grid-cols-12 gap-7 my-auto">
        {/* Left: Persona Photo & Demographics */}
        <div className="col-span-5 flex flex-col gap-4 anim-up d3">
          <div className="relative rounded-2xl overflow-hidden h-[290px] border border-[#E7E0D6] shadow-md">
            <SlideImage
              src={SLIDE_IMAGES.personaGurugramCook}
              alt="23-year-old first-job professional in Gurugram kitchen"
              fallbackLabel="Core Persona · Gurugram"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/90 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#F59E0B] font-bold">
                Core Persona
              </div>
              <div className="text-lg font-extrabold leading-tight mt-0.5">
                23-Year-Old First-Job Professional · Gurugram
              </div>
            </div>
          </div>

          {/* Segment Profile Grid */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#E7E0D6]">
              <div className="font-mono text-[10px] text-[#9E1B1B] font-bold uppercase">
                Age &amp; Geography
              </div>
              <div className="text-xs font-bold text-[#1C1917] mt-0.5">
                18–30 yrs · Tier 1 &amp; Tier 2
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#E7E0D6]">
              <div className="font-mono text-[10px] text-[#9E1B1B] font-bold uppercase">
                Living Setup
              </div>
              <div className="text-xs font-bold text-[#1C1917] mt-0.5">
                Hostels, PGs, Shared Flats
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#E7E0D6]">
              <div className="font-mono text-[10px] text-[#9E1B1B] font-bold uppercase">
                Staple Basket
              </div>
              <div className="text-xs font-bold text-[#1C1917] mt-0.5">
                Eggs, Noodles, Dal, Paneer
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#E7E0D6]">
              <div className="font-mono text-[10px] text-[#9E1B1B] font-bold uppercase">
                Category Gap
              </div>
              <div className="text-xs font-bold text-[#1C1917] mt-0.5">
                Low Spice Confidence
              </div>
            </div>
          </div>
        </div>

        {/* Right: Late-Night Journey & Opportunity */}
        <div className="col-span-7 flex flex-col justify-between gap-4 anim-up d5">
          <div className="bg-[#FAF6F0] rounded-2xl p-6 border border-[#E7E0D6] flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#1C1917]">
                A Tuesday Night at 10:00 PM
              </h2>
              <span className="font-mono text-[11px] text-[#E85D04] font-bold">
                CUSTOMER JOURNEY
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {JOURNEY_STEPS.map((step, idx) => {
                const isSelected = activeStep === idx;
                const delayClass = `d${idx + 3}`;
                if (step.highlight) {
                  return (
                    <button
                      key={step.code}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`text-left bg-[#9E1B1B] text-white p-3.5 rounded-xl shadow-sm anim-up ${delayClass} anim-pulse-border transition-transform cursor-pointer ${
                        isSelected ? 'ring-2 ring-[#F59E0B] ring-offset-2 ring-offset-[#FAF6F0]' : ''
                      }`}
                    >
                      <div className={`font-mono text-[11px] font-bold ${step.accent} mb-1`}>
                        {step.code}
                      </div>
                      <div className="text-xs font-bold">{step.title}</div>
                      <p className="text-[11px] text-white/85 mt-1">{step.desc}</p>
                    </button>
                  );
                }
                return (
                  <button
                    key={step.code}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`text-left bg-white p-3.5 rounded-xl border transition-all cursor-pointer anim-up ${delayClass} ${
                      isSelected
                        ? 'border-[#E85D04] shadow-sm ring-1 ring-[#E85D04]'
                        : 'border-[#E7E0D6] hover:border-[#E85D04]/50'
                    }`}
                  >
                    <div className={`font-mono text-[11px] font-bold ${step.accent} mb-1`}>
                      {step.code}
                    </div>
                    <div className="text-xs font-bold text-[#1C1917]">{step.title}</div>
                    <p className="text-[11px] text-[#57534E] mt-1">{step.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Opportunity Highlight */}
          <div className="bg-[#141210] text-white rounded-2xl p-5 border-l-4 border-[#E85D04] shadow-md">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E85D04] font-bold mb-1">
              The Category White Space
            </div>
            <p className="text-[16px] font-bold leading-snug text-[#FAF6F0]">
              &ldquo;This customer doesn&apos;t have a masala brand loyalty problem.{' '}
              <span className="text-[#F59E0B]">
                He has never entered the category as an independent buyer.
              </span>
              &rdquo;
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="flex items-center justify-between text-[11px] text-[#78716C] border-t border-[#E7E0D6] pt-3">
        <span>Target Segment: Urban 18–30 Independent Cooks (Tier 1 &amp; Tier 2 Cities)</span>
        <span className="font-mono font-bold text-[#1C1917] tabular-nums">02 / 11</span>
      </footer>
    </div>
  );
};
