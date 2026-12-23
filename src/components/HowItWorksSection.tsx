import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, MinusCircle } from 'lucide-react';
import {
  FIT_CHECK_COMFORT_OPTIONS,
  FIT_CHECK_HEADACHE_OPTIONS,
  FIT_CHECK_TEAM_OPTIONS,
} from '../data/showcaseContent';
import {
  evaluateFitCheck,
  type DailyHeadacheOption,
  type PricingGroupTab,
  type TeamSizeOption,
  type TechComfortOption,
} from '../utils/showcaseLogic';
import { Eyebrow } from './BrandMark';

interface HowItWorksSectionProps {
  onSelectPricingGroup?: (group: PricingGroupTab) => void;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({
  onSelectPricingGroup,
}) => {
  const [teamSize, setTeamSize] = useState<TeamSizeOption>('small-2-5');
  const [headache, setHeadache] = useState<DailyHeadacheOption>('admin-paperwork');
  const [comfort, setComfort] = useState<TechComfortOption>('dead-simple');

  const result = useMemo(
    () => evaluateFitCheck({ teamSize, headache, comfort }),
    [teamSize, headache, comfort],
  );

  return (
    <section
      id="fit-check"
      aria-labelledby="fit-check-heading"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="max-w-2xl">
        <Eyebrow label="30-Second Self-Check · Zero Email Gate" />
        <h2
          id="fit-check-heading"
          className="heading-tight mt-4 text-[clamp(1.85rem,3.5vw,2.7rem)] font-medium leading-[1.12] text-white"
        >
          What do you actually need?
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
          Pick three quick answers below. We&apos;ll show you the leanest place to start—and which shiny AI tools you can safely skip right now.
        </p>
      </div>

      {/* 3-step interactive selector */}
      <div className="mt-10 rounded-2xl border border-white/[0.16] bg-[#12161E] p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Q1: Team Size */}
          <fieldset className="space-y-3">
            <legend className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#E07A48]">
              01 · Team Size
            </legend>
            <div className="flex flex-col gap-2" role="radiogroup" aria-label="Team Size">
              {FIT_CHECK_TEAM_OPTIONS.map((option) => {
                const selected = teamSize === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setTeamSize(option.value)}
                    className={`min-h-[44px] w-full rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                      selected
                        ? 'border-white bg-white text-[#0A0D12]'
                        : 'border-white/20 bg-[#0A0D12]/70 text-[#E4E4E7] hover:border-white/45 hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Q2: Biggest Daily Headache */}
          <fieldset className="space-y-3">
            <legend className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#E07A48]">
              02 · Biggest Daily Headache
            </legend>
            <div
              className="flex flex-col gap-2"
              role="radiogroup"
              aria-label="Biggest Daily Headache"
            >
              {FIT_CHECK_HEADACHE_OPTIONS.map((option) => {
                const selected = headache === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setHeadache(option.value)}
                    className={`min-h-[44px] w-full rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                      selected
                        ? 'border-white bg-white text-[#0A0D12]'
                        : 'border-white/20 bg-[#0A0D12]/70 text-[#E4E4E7] hover:border-white/45 hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Q3: Tech Comfort */}
          <fieldset className="space-y-3">
            <legend className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#E07A48]">
              03 · Tech Comfort
            </legend>
            <div className="flex flex-col gap-2" role="radiogroup" aria-label="Tech Comfort">
              {FIT_CHECK_COMFORT_OPTIONS.map((option) => {
                const selected = comfort === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setComfort(option.value)}
                    className={`min-h-[44px] w-full rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                      selected
                        ? 'border-white bg-white text-[#0A0D12]'
                        : 'border-white/20 bg-[#0A0D12]/70 text-[#E4E4E7] hover:border-white/45 hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* Instant honest two-column recommendation panels */}
        <div
          aria-live="polite"
          data-testid="fit-check-results"
          className="mt-8 border-t border-white/[0.12] pt-8"
        >
          <p className="text-base font-medium text-white sm:text-lg">
            {result.summaryHeadline}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Left panel: Worth Starting With Right Now */}
            <div
              data-testid="fit-check-start-panel"
              className="flex flex-col justify-between rounded-xl border border-white/25 bg-[#0A0D12]/80 p-6"
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#E07A48]">
                  <CheckCircle2 className="h-4 w-4 text-[#C25E2C]" aria-hidden="true" />
                  <span>Worth Starting With Right Now</span>
                </div>

                <div className="mt-5 space-y-5">
                  {result.startWith.map((rec) => (
                    <div
                      key={rec.title}
                      className="border-b border-white/[0.1] pb-5 last:border-b-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A1A1AA]">
                        <span className="font-mono text-[#E07A48]">{rec.levelLabel}</span>
                        <span className="font-mono tabular-nums text-[#E4E4E7]">
                          {rec.typicalCost}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-base font-medium text-white">
                        {rec.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                        <strong className="font-medium text-white">Why this fits:</strong>{' '}
                        {rec.whyItFits}
                      </p>
                      <div className="mt-4">
                        <a
                          href="#pricing"
                          onClick={() => onSelectPricingGroup?.(rec.pricingGroup)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white transition-colors"
                        >
                          <span>{rec.ctaLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right panel: Skip These For Now */}
            <div
              data-testid="fit-check-skip-panel"
              className="rounded-xl border border-white/[0.14] bg-[#0D1016] p-6"
            >
              <div className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#A1A1AA]">
                <MinusCircle className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
                <span>Skip These For Now</span>
              </div>

              <ul className="mt-5 space-y-4">
                {result.skipForNow.map((item) => (
                  <li
                    key={item.title}
                    className="border-b border-white/[0.08] pb-4 last:border-b-0 last:pb-0"
                  >
                    <p className="text-sm font-medium text-white">{item.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                      {item.reason}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
