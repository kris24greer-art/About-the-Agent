import React, { useEffect, useRef, useState } from 'react';
import { PROOF_STATS } from '../data/showcaseContent';
import { formatStatDisplay, interpolateStatValue } from '../utils/showcaseLogic';
import { Eyebrow } from './BrandMark';

export const ProofStatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setHasEntered(true);
      setProgress(1);
      return;
    }

    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEntered || progress >= 1) return;

    let rafId = 0;
    const durationMs = 1150;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const next = Math.min(1, elapsed / durationMs);
      setProgress(next);
      if (next < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasEntered]);

  return (
    <section
      id="why-speed"
      ref={sectionRef}
      aria-labelledby="why-speed-heading"
      className="mx-auto max-w-5xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-2xl text-center">
        <Eyebrow label="Why Speed Matters" align="center" />
        <h2
          id="why-speed-heading"
          className="heading-tight mt-4 text-[clamp(1.85rem,3.6vw,2.9rem)] font-medium leading-[1.12] text-white"
        >
          The way locals hire{' '}
          <br />
          is changing. Speed wins.
        </h2>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
        {PROOF_STATS.map((stat) => {
          const currentValue = interpolateStatValue(stat.target, progress);
          const display = formatStatDisplay(currentValue, stat.suffix);
          return (
            <article
              key={stat.id}
              data-testid={`stat-card-${stat.id}`}
              className="flex flex-col justify-between rounded-xl border border-white/[0.14] bg-[#12161E] p-7 sm:p-8"
            >
              <div>
                <p
                  className="heading-tight inline-block min-w-[3.5ch] tabular-nums text-[2.65rem] font-medium leading-none text-white sm:text-[3rem]"
                  aria-label={`${stat.target}${stat.suffix}`}
                >
                  {display}
                </p>
                <p className="mt-8 text-[15px] leading-relaxed text-[#E4E4E7]">
                  {stat.headline}
                </p>
              </div>
              <p className="mt-6 border-t border-white/[0.07] pt-4 text-xs leading-relaxed text-[#A1A1AA]">
                {stat.source}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
};
