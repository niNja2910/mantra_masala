import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  StickyNote,
} from 'lucide-react';
import { SLIDES } from './data/deckData';
import { SlideScaler } from './components/SlideScaler';
import { SlideOverviewGrid } from './components/SlideOverviewGrid';
import { Slide01Opening } from './slides/Slide01Opening';
import { Slide02MarketParadox } from './slides/Slide02MarketParadox';
import { Slide03UntappedCustomer } from './slides/Slide03UntappedCustomer';
import { Slide04ProductInnovation } from './slides/Slide04ProductInnovation';
import { Slide05StrategicBreakthrough } from './slides/Slide05StrategicBreakthrough';
import { Slide06MarketingEngine } from './slides/Slide06MarketingEngine';
import { Slide07ViralCampaign } from './slides/Slide07ViralCampaign';
import { Slide08DistributionFlywheel } from './slides/Slide08DistributionFlywheel';
import { Slide09FinancialCase } from './slides/Slide09FinancialCase';
import { Slide10ValidationPlan } from './slides/Slide10ValidationPlan';
import { Slide11InvestmentThesis } from './slides/Slide11InvestmentThesis';
import { Slide12Closing } from './slides/Slide12Closing';

const DEFAULT_TEAM_MEMBERS = [
  'Keshav Sahu',
  'Ninad Deshpande',
  'Rahul Sinha',
  'Ritika Gupta',
  'Shambhavi Gupta',
  'Yashwant Kumar',
];

const TEAM_STORAGE_KEY = 'mantra_masala_team_members_v2';
const AUTOPLAY_INTERVAL_MS = 8500;

type TransitionDirection = 'next' | 'prev' | 'jump';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState<number>(1);
  const [transitionDir, setTransitionDir] = useState<TransitionDirection>('jump');
  const [replayKey, setReplayKey] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [autoProgress, setAutoProgress] = useState<number>(0);
  const [overviewOpen, setOverviewOpen] = useState<boolean>(false);
  const [notesOpen, setNotesOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [highlightedPouchId, setHighlightedPouchId] = useState<string | null>(null);
  const [teamMembers, setTeamMembers] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(TEAM_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === DEFAULT_TEAM_MEMBERS.length) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_TEAM_MEMBERS;
  });

  const touchStartX = useRef<number | null>(null);
  const deckWrapperRef = useRef<HTMLDivElement>(null);

  const handleUpdateTeamMember = useCallback((index: number, name: string) => {
    setTeamMembers((prev) => {
      const next = [...prev];
      next[index] = name;
      try {
        localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const navigateToSlide = useCallback((target: number, forcedDir?: TransitionDirection) => {
    setCurrentSlide((prev) => {
      const clamped = Math.max(1, Math.min(SLIDES.length, target));
      if (forcedDir) {
        setTransitionDir(forcedDir);
      } else if (clamped > prev) {
        setTransitionDir('next');
      } else if (clamped < prev) {
        setTransitionDir('prev');
      } else {
        setTransitionDir('jump');
      }
      return clamped;
    });
    setAutoProgress(0);
  }, []);

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => {
      if (prev >= SLIDES.length) return prev;
      setTransitionDir('next');
      return prev + 1;
    });
    setAutoProgress(0);
  }, []);

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => {
      if (prev <= 1) return prev;
      setTransitionDir('prev');
      return prev - 1;
    });
    setAutoProgress(0);
  }, []);

  const replayCurrentSlide = useCallback(() => {
    setTransitionDir('jump');
    setReplayKey((k) => k + 1);
    setAutoProgress(0);
  }, []);

  const toggleAutoPlay = useCallback(() => {
    setIsAutoPlaying((prev) => {
      if (!prev && currentSlide === SLIDES.length) {
        setTransitionDir('jump');
        setCurrentSlide(1);
      }
      return !prev;
    });
    setAutoProgress(0);
  }, [currentSlide]);

  const jumpToPouch = useCallback((pouchId: string) => {
    setIsAutoPlaying(false);
    setHighlightedPouchId(pouchId);
    setTransitionDir('next');
    setCurrentSlide(4);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement && deckWrapperRef.current) {
        await deckWrapperRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in embedded sandboxes
    }
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || overviewOpen) {
      setAutoProgress(0);
      return;
    }

    const start = performance.now();
    const timer = window.setInterval(() => {
      const elapsed = performance.now() - start;
      const pct = Math.min(100, (elapsed / AUTOPLAY_INTERVAL_MS) * 100);
      setAutoProgress(pct);

      if (elapsed >= AUTOPLAY_INTERVAL_MS) {
        if (currentSlide < SLIDES.length) {
          goNext();
        } else {
          setIsAutoPlaying(false);
          setAutoProgress(0);
        }
      }
    }, 50);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, overviewOpen, currentSlide, goNext]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        if (!overviewOpen) {
          e.preventDefault();
          setIsAutoPlaying(false);
          goNext();
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        if (!overviewOpen) {
          e.preventDefault();
          setIsAutoPlaying(false);
          goPrev();
        }
      } else if (e.key === 'Home') {
        e.preventDefault();
        setIsAutoPlaying(false);
        navigateToSlide(1, 'jump');
      } else if (e.key === 'End') {
        e.preventDefault();
        setIsAutoPlaying(false);
        navigateToSlide(SLIDES.length, 'jump');
      } else if (e.key.toLowerCase() === 'p') {
        e.preventDefault();
        toggleAutoPlay();
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault();
        replayCurrentSlide();
      } else if (e.key.toLowerCase() === 'g') {
        e.preventDefault();
        setOverviewOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setNotesOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'Escape' && overviewOpen) {
        setOverviewOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, navigateToSlide, overviewOpen, replayCurrentSlide, toggleAutoPlay, toggleFullscreen]);

  const renderSlide = useCallback(
    (slideId: number) => {
      switch (slideId) {
        case 1:
          return (
            <Slide01Opening
              teamMembers={teamMembers}
              onUpdateTeamMember={handleUpdateTeamMember}
              onJumpToPouch={jumpToPouch}
            />
          );
        case 2:
          return <Slide02MarketParadox />;
        case 3:
          return <Slide03UntappedCustomer />;
        case 4:
          return (
            <Slide04ProductInnovation
              initialPouchId={highlightedPouchId}
              onClearInitialPouch={() => setHighlightedPouchId(null)}
            />
          );
        case 5:
          return <Slide05StrategicBreakthrough />;
        case 6:
          return <Slide06MarketingEngine />;
        case 7:
          return <Slide07ViralCampaign />;
        case 8:
          return <Slide08DistributionFlywheel />;
        case 9:
          return <Slide09FinancialCase />;
        case 10:
          return <Slide10ValidationPlan />;
        case 11:
          return <Slide11InvestmentThesis />;
        case 12:
          return (
            <Slide12Closing
              onJumpToSlide={(num) => navigateToSlide(num, 'jump')}
              onOpenOverview={() => setOverviewOpen(true)}
            />
          );
        default:
          return null;
      }
    },
    [teamMembers, handleUpdateTeamMember, jumpToPouch, highlightedPouchId, navigateToSlide],
  );

  const activeSlideMeta = SLIDES[currentSlide - 1];
  const progressPct = (currentSlide / SLIDES.length) * 100;
  const transitionClass =
    transitionDir === 'next'
      ? 'slide-enter-next'
      : transitionDir === 'prev'
        ? 'slide-enter-prev'
        : 'slide-enter-jump';

  return (
    <div
      ref={deckWrapperRef}
      className="h-screen w-screen overflow-hidden bg-[#0C0A09] text-[#FAF6F0] flex flex-col"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const deltaX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        if (deltaX < -48) {
          setIsAutoPlaying(false);
          goNext();
        }
        if (deltaX > 48) {
          setIsAutoPlaying(false);
          goPrev();
        }
        touchStartX.current = null;
      }}
    >
      {/* Top Bar (Clean 3-Zone Contract) */}
      <header className="h-12 px-5 border-b border-white/10 bg-[#141210] flex items-center justify-between gap-6 shrink-0">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => {
            setIsAutoPlaying(false);
            navigateToSlide(1, 'jump');
          }}
          className="font-display text-sm font-extrabold tracking-tight text-white hover:text-[#F59E0B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Mantra Masala
        </button>

        {/* Zone 2: Clean Slide Navigation & Playback */}
        <nav className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => {
              setIsAutoPlaying(false);
              goPrev();
            }}
            disabled={currentSlide === 1}
            aria-label="Previous slide"
            className="p-1.5 rounded-md border border-white/10 text-white/80 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <select
            aria-label="Select slide"
            value={currentSlide}
            onChange={(e) => {
              setIsAutoPlaying(false);
              navigateToSlide(Number(e.target.value));
            }}
            className="bg-[#1C1917] border border-white/15 rounded-md px-2.5 py-1 text-xs font-mono text-[#FAF6F0] outline-none focus:border-[#F59E0B] max-w-[260px] truncate cursor-pointer"
          >
            {SLIDES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.code} / 12 · {s.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setIsAutoPlaying(false);
              goNext();
            }}
            disabled={currentSlide === SLIDES.length}
            aria-label="Next slide"
            className="p-1.5 rounded-md border border-white/10 text-white/80 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={toggleAutoPlay}
            title={isAutoPlaying ? 'Pause Presentation (P)' : 'Auto-Play Presentation (P)'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
              isAutoPlaying
                ? 'bg-[#9E1B1B] border-[#E85D04] text-white font-bold'
                : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10'
            }`}
          >
            {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isAutoPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={replayCurrentSlide}
            title="Replay Slide Animations (R)"
            aria-label="Replay slide animations"
            className="p-1.5 rounded-md border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </nav>

        {/* Zone 3: Presenter Tools & Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setNotesOpen((prev) => !prev)}
            title="Toggle Speaker Notes (N)"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              notesOpen
                ? 'bg-[#F59E0B] text-[#141210] font-bold'
                : 'bg-white/5 text-white/80 hover:bg-white/10 border border-white/10'
            }`}
          >
            <StickyNote className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Notes</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            title="Toggle Fullscreen (F)"
            aria-label="Toggle Fullscreen"
            className="p-1.5 rounded-md bg-white/5 text-white/80 hover:bg-white/10 border border-white/10 transition-colors shrink-0 cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setOverviewOpen(true)}
            title="All Slides Grid (G)"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#E85D04] hover:bg-[#d95403] text-white text-xs font-mono font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>All Slides</span>
          </button>
        </div>
      </header>

      {/* Progress Line (plus active auto-play timer sweep) */}
      <div className="relative w-full h-0.5 bg-white/10 shrink-0 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#9E1B1B] via-[#E85D04] to-[#F59E0B] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
        {isAutoPlaying && (
          <div
            className="absolute top-0 left-0 h-full bg-white/75 transition-[width] duration-75"
            style={{ width: `${autoProgress}%` }}
          />
        )}
      </div>

      {/* Main Slide Stage */}
      <div className="flex-1 min-h-0 flex flex-col">
        <div className="flex-1 min-h-0 p-2 sm:p-4 lg:p-5 flex items-center justify-center">
          <div
            key={`${currentSlide}-${replayKey}`}
            className={`w-full h-full flex items-center justify-center ${transitionClass}`}
          >
            <SlideScaler>{renderSlide(currentSlide)}</SlideScaler>
          </div>
        </div>

        {/* Optional Presenter Notes Drawer */}
        {notesOpen && (
          <div className="border-t border-white/10 bg-[#141210] px-6 py-3 shrink-0">
            <div className="max-w-5xl mx-auto flex items-start justify-between gap-6">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#F59E0B] font-bold">
                  Speaker Notes · Slide {activeSlideMeta.code} ({activeSlideMeta.title})
                </div>
                <p className="text-xs text-[#FAF6F0]/90 mt-1 leading-relaxed">
                  {activeSlideMeta.speakerNotes}
                </p>
              </div>
              <div className="hidden md:flex items-center gap-1.5 shrink-0 pt-1">
                {SLIDES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setIsAutoPlaying(false);
                      navigateToSlide(s.id);
                    }}
                    className={`w-6 h-6 rounded font-mono text-[10px] font-bold tabular-nums transition-colors cursor-pointer ${
                      s.id === currentSlide
                        ? 'bg-[#E85D04] text-white'
                        : 'bg-white/5 text-white/60 hover:bg-white/15'
                    }`}
                  >
                    {s.code}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Slide Overview Grid Modal */}
      {overviewOpen && (
        <SlideOverviewGrid
          currentSlide={currentSlide}
          renderSlide={renderSlide}
          onSelectSlide={(id) => {
            setIsAutoPlaying(false);
            navigateToSlide(id, 'jump');
          }}
          onClose={() => setOverviewOpen(false)}
        />
      )}
    </div>
  );
}
