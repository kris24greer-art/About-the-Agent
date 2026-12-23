import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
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
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEntered || progress >= 1) return;

    let rafId = 0;
    const durationMs = 1100;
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
      id="the-data"
      ref={sectionRef}
      aria-labelledby="the-data-heading"
      className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-2xl text-center">
        <Eyebrow label="Verified 2025–2026 Data" align="center" />
        <h2
          id="the-data-heading"
          className="heading-tight mt-4 text-[clamp(1.85rem,3.6vw,2.85rem)] font-medium leading-[1.12] text-white"
        >
          What small-business AI actually changes—backed by real numbers.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
          Skip the loud LinkedIn claims. Here is what federal labor data, national small-business surveys, and call benchmarks show right now.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PROOF_STATS.map((stat) => {
          const currentValue = interpolateStatValue(stat.target, progress);
          const display = formatStatDisplay(currentValue, stat.suffix);
          return (
            <article
              key={stat.id}
              data-testid={`stat-card-${stat.id}`}
              className="flex flex-col justify-between rounded-xl border border-white/[0.14] bg-[#12161E] p-6 sm:p-7"
            >
              <div>
                <p
                  className="heading-tight inline-block min-w-[3.5ch] tabular-nums text-[2.5rem] font-medium leading-none text-white sm:text-[2.85rem]"
                  aria-label={`${stat.target}${stat.suffix} ${stat.metricLabel}`}
                >
                  {display}
                </p>
                <p className="mt-2.5 text-sm font-medium text-[#E07A48]">
                  {stat.metricLabel}
                </p>
                <p className="mt-4 text-[13px] leading-relaxed text-[#D4D4D8]">
                  {stat.headline}
                </p>
              </div>
              <div className="mt-6 border-t border-white/[0.1] pt-4">
                <a
                  href={stat.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-1.5 text-xs leading-snug text-[#A1A1AA] underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white transition-colors"
                >
                  <span>Source: {stat.sourceLabel}</span>
                  <ExternalLink className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
