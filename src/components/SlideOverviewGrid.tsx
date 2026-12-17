import React from 'react';
import { SLIDES } from '../data/deckData';
import { X } from 'lucide-react';

interface SlideOverviewGridProps {
  currentSlide: number;
  renderSlide: (slideId: number) => React.ReactNode;
  onSelectSlide: (slideId: number) => void;
  onClose: () => void;
}

export const SlideOverviewGrid: React.FC<SlideOverviewGridProps> = ({
  currentSlide,
  renderSlide,
  onSelectSlide,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-[#0C0A09]/95 backdrop-blur-md flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-8 py-4 border-b border-white/10 shrink-0">
        <div>
          <h2 className="font-display text-lg font-extrabold text-white">
            All Slides Overview
          </h2>
          <p className="font-mono text-[11px] text-white/50">
            Select any slide to jump directly · Press Esc or G to return
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono font-bold text-white whitespace-nowrap shrink-0 cursor-pointer"
        >
          <X className="w-4 h-4" />
          <span>Back to Deck</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SLIDES.map((slide) => {
            const isActive = currentSlide === slide.id;
            const handleSelect = () => {
              onSelectSlide(slide.id);
              onClose();
            };
            return (
              <div
                key={slide.id}
                role="button"
                tabIndex={0}
                aria-label={`Jump to Slide ${slide.code}: ${slide.title}`}
                onClick={handleSelect}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelect();
                  }
                }}
                className={`group text-left rounded-xl overflow-hidden border transition-all cursor-pointer bg-[#141210] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                  isActive
                    ? 'border-[#F59E0B] ring-2 ring-[#F59E0B]/40'
                    : 'border-white/10 hover:border-[#E85D04]/70'
                }`}
              >
                {/* Live scaled miniature preview of the 1280x720 slide */}
                <div
                  className="relative w-full aspect-video overflow-hidden bg-[#141210]"
                  aria-hidden="true"
                >
                  <div
                    className="pointer-events-none origin-top-left"
                    style={{
                      width: '1280px',
                      height: '720px',
                      transform: 'scale(0.24)',
                    }}
                  >
                    {renderSlide(slide.id)}
                  </div>
                </div>

                <div className="px-3.5 py-2.5 border-t border-white/10 flex items-center justify-between gap-2 bg-[#141210]">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-[11px] font-bold tabular-nums ${
                          isActive ? 'text-[#F59E0B]' : 'text-[#E85D04]'
                        }`}
                      >
                        {slide.code}
                      </span>
                      <span className="text-xs font-bold text-white truncate">
                        {slide.title}
                      </span>
                    </div>
                    <div className="text-[11px] text-white/50 truncate">{slide.subtitle}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
