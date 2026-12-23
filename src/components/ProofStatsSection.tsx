import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { PROOF_STATS } from '../data/showcaseContent';
import { formatStatDisplay, interpolateStatValue } from '../utils/showcaseLogic';
import { Eyebrow } from './BrandMark';

export const ProofStatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setInView(true);
      setProgress(1);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    let rafId = 0;
    const durationMs = 850;
    const start = performance.now();

    const step = (now: number) => {
      const next = Math.min(1, (now - start) / durationMs);
      setProgress(next);
      if (next < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView]);

  const statValues = PROOF_STATS.map((stat) =>
    formatStatDisplay(interpolateStatValue(stat.target, progress), stat.suffix),
  );

  // Radial gauge circumference for r = 34
  const gaugeRadius = 34;
  const gaugeCircumference = 2 * Math.PI * gaugeRadius;
  const gaugeOffset = gaugeCircumference * (1 - 0.33 * progress);

  return (
    <section
      id="the-data"
      ref={sectionRef}
      aria-labelledby="the-data-heading"
      className="relative border-t border-white/[0.08] bg-[#0A0D12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Eyebrow>The Cited Data · 2025–2026</Eyebrow>
          <h2
            id="the-data-heading"
            className="heading-tight mt-3 text-3xl font-bold text-white sm:text-4xl"
          >
            What real small-business numbers show—minus the sales pitch.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
            Four independent studies explain why teams save hours on practical AI while losing real
            money to scattered apps and missed calls. Every chart links straight to its source.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {/* Card 1: Animated Radial Gauge (33% faster per AI hour) */}
          <article className="flex flex-col justify-between rounded-2xl border border-white/[0.14] bg-[#12161E] p-5 transition-colors hover:border-[#E07A48]/45">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="tabular-nums text-3xl font-extrabold text-white">{statValues[0]}</p>
                  <p className="mt-1 text-sm font-semibold text-[#E07A48]">
                    {PROOF_STATS[0].metricLabel}
                  </p>
                </div>

                <svg
                  viewBox="0 0 84 84"
                  className="h-20 w-20 shrink-0"
                  role="img"
                  aria-label="Radial gauge showing 33 percent faster work per AI hour"
                >
                  <circle
                    cx="42"
                    cy="42"
                    r={gaugeRadius}
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="7"
                  />
                  <circle
                    cx="42"
                    cy="42"
                    r={gaugeRadius}
                    fill="none"
                    stroke="#E07A48"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray={gaugeCircumference}
                    strokeDashoffset={gaugeOffset}
                    transform="rotate(-90 42 42)"
                  />
                  <text
                    x="42"
                    y="46"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="13"
                    fontWeight="700"
                    className="tabular-nums"
                  >
                    +33%
                  </text>
                </svg>
              </div>

              <div className="mt-4 space-y-2 rounded-xl border border-white/[0.08] bg-[#0D1118] p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#A1A1AA]">U.S. worker adoption (Q2 2026)</span>
                  <span className="tabular-nums font-semibold text-white">39.2%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#C25E2C]"
                    style={{ width: `${39.2 * progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between pt-1 text-xs">
                  <span className="text-[#A1A1AA]">Daily users saving 4+ hrs/wk</span>
                  <span className="tabular-nums font-semibold text-[#E07A48]">33.5%</span>
                </div>
              </div>

              <p className="mt-3.5 text-xs leading-relaxed text-[#A1A1AA]">
                {PROOF_STATS[0].summary}
              </p>
            </div>

            <a
              href={PROOF_STATS[0].sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#D4D4D8] underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
            >
              <span>Source: {PROOF_STATS[0].sourceLabel}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </article>

          {/* Card 2: Animated Split Bar (82% grew their team) */}
          <article className="flex flex-col justify-between rounded-2xl border border-white/[0.14] bg-[#12161E] p-5 transition-colors hover:border-[#E07A48]/45">
            <div>
              <p className="tabular-nums text-3xl font-extrabold text-white">{statValues[1]}</p>
              <p className="mt-1 text-sm font-semibold text-[#E07A48]">
                {PROOF_STATS[1].metricLabel}
              </p>

              <div className="mt-5 space-y-3 rounded-xl border border-white/[0.08] bg-[#0D1118] p-3.5">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="text-[#D4D4D8]">AI-using SMBs adding staff</span>
                    <span className="tabular-nums font-bold text-[#E07A48]">82%</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#C25E2C] to-[#E07A48]"
                      style={{ width: `${82 * progress}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="text-[#A1A1AA]">All U.S. SMBs using AI</span>
                    <span className="tabular-nums font-semibold text-white">58%</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-white/75"
                      style={{ width: `${58 * progress}%` }}
                    />
                  </div>
                </div>
              </div>

              <p className="mt-3.5 text-xs leading-relaxed text-[#A1A1AA]">
                {PROOF_STATS[1].summary}
              </p>
            </div>

            <a
              href={PROOF_STATS[1].sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#D4D4D8] underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
            >
              <span>Source: {PROOF_STATS[1].sourceLabel}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </article>

          {/* Card 3: Visual App Sprawl SVG Node Graphic (54% lack setup help) */}
          <article className="flex flex-col justify-between rounded-2xl border border-white/[0.14] bg-[#12161E] p-5 transition-colors hover:border-[#38BDF8]/45">
            <div>
              <p className="tabular-nums text-3xl font-extrabold text-white">{statValues[2]}</p>
              <p className="mt-1 text-sm font-semibold text-[#38BDF8]">
                {PROOF_STATS[2].metricLabel}
              </p>

              <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#0D1118] p-3">
                <svg
                  viewBox="0 0 240 82"
                  className="h-[82px] w-full"
                  role="img"
                  aria-label="Diagram comparing 10 disconnected apps against 3 connected business tools"
                >
                  {/* Left: 10 scattered app dots */}
                  <text x="6" y="13" fill="#A1A1AA" fontSize="9.5" fontWeight="600">
                    10 Scattered Apps
                  </text>
                  {[
                    [16, 30],
                    [36, 26],
                    [56, 34],
                    [74, 25],
                    [24, 48],
                    [46, 52],
                    [68, 46],
                    [18, 66],
                    [42, 69],
                    [66, 65],
                  ].map(([cx, cy], idx) => (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r="4.2"
                      fill="rgba(255,255,255,0.22)"
                      stroke="rgba(255,255,255,0.38)"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Center arrow */}
                  <path
                    d="M96 47H124M119 42L125 47L119 52"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Right: 3 connected tools */}
                  <text x="138" y="13" fill="#38BDF8" fontSize="9.5" fontWeight="700">
                    3 Connected Tools
                  </text>
                  <line
                    x1="156"
                    y1="58"
                    x2="188"
                    y2="34"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="188"
                    y1="34"
                    x2="220"
                    y2="58"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="156"
                    y1="58"
                    x2="220"
                    y2="58"
                    stroke="#2563EB"
                    strokeWidth="2"
                  />
                  <circle cx="188" cy="34" r="9" fill="#2563EB" stroke="#38BDF8" strokeWidth="1.5" />
                  <circle cx="156" cy="58" r="8" fill="#12161E" stroke="#38BDF8" strokeWidth="1.5" />
                  <circle cx="220" cy="58" r="8" fill="#12161E" stroke="#38BDF8" strokeWidth="1.5" />
                </svg>
              </div>

              <p className="mt-3.5 text-xs leading-relaxed text-[#A1A1AA]">
                {PROOF_STATS[2].summary}
              </p>
            </div>

            <a
              href={PROOF_STATS[2].sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#D4D4D8] underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
            >
              <span>Source: {PROOF_STATS[2].sourceLabel}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </article>

          {/* Card 4: Animated Missed-Call Drop Bar (78% walk away) */}
          <article className="flex flex-col justify-between rounded-2xl border border-white/[0.14] bg-[#12161E] p-5 transition-colors hover:border-[#38BDF8]/45">
            <div>
              <p className="tabular-nums text-3xl font-extrabold text-white">{statValues[3]}</p>
              <p className="mt-1 text-sm font-semibold text-[#38BDF8]">
                {PROOF_STATS[3].metricLabel}
              </p>

              <div className="mt-5 space-y-3 rounded-xl border border-white/[0.08] bg-[#0D1118] p-3.5">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="text-[#D4D4D8]">Calls answered live</span>
                    <span className="tabular-nums font-semibold text-white">56%</span>
                  </div>
                  <div className="flex h-2.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full bg-[#34D399]"
                      style={{ width: `${56 * progress}%` }}
                    />
                    <div
                      className="h-full bg-[#F87171]"
                      style={{ width: `${44 * progress}%` }}
                    />
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px] font-medium">
                    <span className="text-[#34D399]">56% live</span>
                    <span className="text-[#FCA5A5]">44% missed</span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/[0.08] pt-2.5 text-xs">
                  <span className="text-[#A1A1AA]">Avg web reply vs. Instant</span>
                  <span className="tabular-nums font-bold text-[#38BDF8]">42 hrs → &lt;1 min</span>
                </div>
              </div>

              <p className="mt-3.5 text-xs leading-relaxed text-[#A1A1AA]">
                {PROOF_STATS[3].summary}
              </p>
            </div>

            <a
              href={PROOF_STATS[3].sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#D4D4D8] underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
            >
              <span>Source: {PROOF_STATS[3].sourceLabel}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
};
