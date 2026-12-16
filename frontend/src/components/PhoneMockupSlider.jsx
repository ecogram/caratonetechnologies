import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Reusable auto-sliding mobile mockup carousel for flagship app screenshots.
 * Supports `compact` (Home Flagship cards) and `full` (dedicated app showcase pages).
 */
export default function PhoneMockupSlider({
  slides,
  appName,
  variant = 'full',
  aspectClass = 'aspect-[9/19]',
  bgClass = 'bg-white',
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const isCompact = variant === 'compact';

  useEffect(() => {
    if (isPaused || slides.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const goPrev = (e) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = (e) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const currentSlide = slides[activeIndex];

  if (isCompact) {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center gap-4 px-3"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <button
          type="button"
          onClick={goPrev}
          aria-label={`Previous ${appName} screen`}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-[#1A1A1A] shadow-xs transition hover:border-[#E31E24] hover:text-[#E31E24]"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex flex-col items-center">
          <div
            className={`${aspectClass} h-52 overflow-hidden rounded-2xl border-[3px] border-[#1A1A1A] ${bgClass} shadow-lg`}
          >
            <img
              src={currentSlide.image}
              alt={`${appName} — ${currentSlide.label}`}
              className="h-full w-full object-cover transition-opacity duration-300"
            />
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(idx);
                }}
                aria-label={`Show ${slide.label}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activeIndex ? 'w-4 bg-[#E31E24]' : 'w-1.5 bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label={`Next ${appName} screen`}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-[#1A1A1A] shadow-xs transition hover:border-[#E31E24] hover:text-[#E31E24]"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div
      className="flex flex-col items-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mb-3 text-center">
        <span className="inline-block rounded-full bg-[#E31E24]/10 px-3 py-1 text-xs font-bold text-[#E31E24]">
          {activeIndex + 1} / {slides.length} • {currentSlide.label}
        </span>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous screen"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-[#1A1A1A] shadow-sm transition hover:border-[#E31E24] hover:text-[#E31E24]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="relative rounded-[2.2rem] border-[6px] border-[#1A1A1A] bg-[#1A1A1A] p-1.5 shadow-2xl">
          <div className="mx-auto mb-1.5 h-1.5 w-14 rounded-full bg-gray-700" />
          <div
            className={`${aspectClass} w-[215px] overflow-hidden rounded-[1.7rem] ${bgClass} sm:w-[235px]`}
          >
            <img
              src={currentSlide.image}
              alt={`${appName} — ${currentSlide.label}`}
              className="h-full w-full object-cover transition-opacity duration-300"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next screen"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-[#1A1A1A] shadow-sm transition hover:border-[#E31E24] hover:text-[#E31E24]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {slides.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              idx === activeIndex
                ? 'bg-[#E31E24] text-white shadow-xs'
                : 'border border-gray-200 bg-white text-[#4A4A4A] hover:border-[#E31E24]/40 hover:text-[#E31E24]'
            }`}
          >
            {slide.shortLabel}
          </button>
        ))}
      </div>
      <p className="mt-2 text-center text-xs text-[#4A4A4A]">{currentSlide.subtitle}</p>
    </div>
  );
}
