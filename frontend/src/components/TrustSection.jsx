import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { TRUST_STATS, TRUSTED_BRANDS } from '../data/siteData';
import { AnimatedSection, StaggerCard, StaggerGrid } from '../animations';

/**
 * Animated counter that counts up once from 0 when scrolled into view.
 */
function AnimatedCounter({ target, suffix = '' }) {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        observer.unobserve(el);

        if (reduced) {
          setCount(target);
          return;
        }

        const duration = 900;
        const start = performance.now();

        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(eased * target));
          if (progress < 1) requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, reduced]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function TrustSection() {
  return (
    <section className="border-b border-gray-100 bg-gray-50/70 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          {/* Trusted By Strip */}
          <div className="flex flex-col items-center justify-between gap-5 border-b border-gray-200/80 pb-8 lg:flex-row">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500">
              Trusted by growing brands &amp; ventures
            </p>
            <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 lg:w-auto">
              {TRUSTED_BRANDS.map((brand) => (
                <div
                  key={brand.name}
                  className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-center shadow-2xs transition-colors duration-300 hover:border-[#E31E24]/40"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#E31E24]" />
                  <span className="text-xs font-bold text-[#1A1A1A] sm:text-sm">
                    {brand.name}
                  </span>
                  <span className="hidden text-[11px] font-medium text-gray-400 sm:inline">
                    • {brand.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Animated Stats Counters */}
          <StaggerGrid className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {TRUST_STATS.map((stat) => (
              <StaggerCard
                key={stat.label}
                className="rounded-xl border border-gray-200/70 bg-white p-5 text-center shadow-2xs transition-colors duration-300 hover:border-[#E31E24]/40 hover:shadow-md"
              >
                <p className="text-3xl font-extrabold text-[#E31E24] sm:text-4xl">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#4A4A4A] sm:text-sm">
                  {stat.label}
                </p>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </AnimatedSection>
      </div>
    </section>
  );
}
