import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Ban,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Globe,
  SlidersHorizontal,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  FIT_CHECK_COMFORT_OPTIONS,
  FIT_CHECK_HEADACHE_OPTIONS,
  FIT_CHECK_TEAM_OPTIONS,
} from '../data/showcaseContent';
import {
  evaluateFitCheck,
  type DailyHeadacheOption,
  type GuidePathId,
  type TeamSizeOption,
  type TechComfortOption,
} from '../utils/showcaseLogic';
import { Eyebrow } from './BrandMark';

interface HowItWorksSectionProps {
  activePath: GuidePathId;
  onSelectPath: (path: GuidePathId, scrollToJourney?: boolean) => void;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({
  activePath,
  onSelectPath,
}) => {
  const [fitCheckOpen, setFitCheckOpen] = useState(false);
  const [teamSize, setTeamSize] = useState<TeamSizeOption>('small-2-5');
  const [headache, setHeadache] = useState<DailyHeadacheOption>('admin-paperwork');
  const [comfort, setComfort] = useState<TechComfortOption>('basic-apps');

  const fitResult = useMemo(
    () => evaluateFitCheck({ teamSize, headache, comfort }),
    [teamSize, headache, comfort],
  );

  return (
    <section
      id="choose-path"
      aria-labelledby="choose-path-heading"
      className="relative border-t border-white/[0.08] bg-[#0A0D12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Compact Fit Check Toggle */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow accent={activePath === 'path2' ? 'alpine' : 'copper'}>
              The Fork in the Road
            </Eyebrow>
            <h2
              id="choose-path-heading"
              className="heading-tight mt-3 text-3xl font-bold text-white sm:text-4xl"
            >
              Pick the path that solves your actual bottleneck first.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
              You do not need to rebuild your website to train your crew on AI—and you do not need
              team workshops if missed calls are your biggest leak. Choose a path below to explore
              its visual roadmap.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setFitCheckOpen((prev) => !prev)}
            aria-expanded={fitCheckOpen}
            aria-controls="visual-fit-check-panel"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl border border-white/25 bg-[#12161E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-[#19202C]"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#E07A48]" aria-hidden="true" />
            <span>{fitCheckOpen ? 'Hide 30-Second Fit Check' : 'Not sure? Take the 30-Second Fit Check'}</span>
            {fitCheckOpen ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Optional Toggleable 30-Second Visual Fit Check */}
        {fitCheckOpen && (
          <div
            id="visual-fit-check-panel"
            className="mt-8 rounded-2xl border border-white/[0.16] bg-[#12161E] p-5 sm:p-7"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Q1: Team Size */}
              <div>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#D4D4D8]">
                  <Users className="h-3.5 w-3.5 text-[#E07A48]" aria-hidden="true" />
                  <span>1. Team Size</span>
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                  {FIT_CHECK_TEAM_OPTIONS.map((opt) => {
                    const selected = teamSize === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setTeamSize(opt.value)}
                        aria-pressed={selected}
                        className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-left text-xs font-semibold transition-colors ${
                          selected
                            ? 'border-white bg-white text-[#0A0D12]'
                            : 'border-white/[0.14] bg-[#0D1118] text-[#D4D4D8] hover:border-white/35 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Q2: Biggest Bottleneck */}
              <div>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#D4D4D8]">
                  <Zap className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span>2. Biggest Bottleneck</span>
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                  {FIT_CHECK_HEADACHE_OPTIONS.map((opt) => {
                    const selected = headache === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setHeadache(opt.value)}
                        aria-pressed={selected}
                        className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-left text-xs font-semibold transition-colors ${
                          selected
                            ? 'border-white bg-white text-[#0A0D12]'
                            : 'border-white/[0.14] bg-[#0D1118] text-[#D4D4D8] hover:border-white/35 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Q3: Tech Comfort */}
              <div>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#D4D4D8]">
                  <Wrench className="h-3.5 w-3.5 text-[#E07A48]" aria-hidden="true" />
                  <span>3. Tech Comfort</span>
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2">
                  {FIT_CHECK_COMFORT_OPTIONS.map((opt) => {
                    const selected = comfort === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setComfort(opt.value)}
                        aria-pressed={selected}
                        className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-left text-xs font-semibold transition-colors ${
                          selected
                            ? 'border-white bg-white text-[#0A0D12]'
                            : 'border-white/[0.14] bg-[#0D1118] text-[#D4D4D8] hover:border-white/35 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Recommendation Strip */}
            <div
              className={`mt-6 rounded-xl border p-5 ${
                fitResult.recommendedPath === 'path1'
                  ? 'border-[#C25E2C]/50 bg-[#0D1118]'
                  : 'border-[#38BDF8]/50 bg-[#0D1118]'
              }`}
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] ${
                      fitResult.recommendedPath === 'path1' ? 'text-[#E07A48]' : 'text-[#38BDF8]'
                    }`}
                  >
                    {fitResult.recommendedPath === 'path1' ? (
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>Recommended: {fitResult.recommendedPathTitle}</span>
                  </span>
                  <p className="mt-1.5 text-base font-semibold text-white">
                    {fitResult.summaryHeadline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPath(fitResult.recommendedPath, true)}
                  className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-white transition-colors ${
                    fitResult.recommendedPath === 'path1'
                      ? 'bg-[#B35224] hover:bg-[#9E461D]'
                      : 'bg-[#2563EB] hover:bg-[#1D4ED8]'
                  }`}
                >
                  <span>
                    Jump to {fitResult.recommendedPath === 'path1' ? 'Path 1' : 'Path 2'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 border-t border-white/[0.1] pt-4 md:grid-cols-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34D399]/35 bg-[#34D399]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#34D399]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Use Right Now</span>
                  </span>
                  <ul className="mt-2.5 space-y-2">
                    {fitResult.useRightNow.map((item) => (
                      <li
                        key={item.label}
                        className="rounded-lg border border-white/[0.08] bg-[#12161E] px-3 py-2 text-xs"
                      >
                        <span className="font-semibold text-white">{item.label}</span>
                        <span className="mt-0.5 block text-[#A1A1AA]">{item.detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F87171]/35 bg-[#F87171]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FCA5A5]">
                    <Ban className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Skip For Now</span>
                  </span>
                  <ul className="mt-2.5 space-y-2">
                    {fitResult.skipForNow.map((item) => (
                      <li
                        key={item.label}
                        className="rounded-lg border border-white/[0.08] bg-[#12161E] px-3 py-2 text-xs"
                      >
                        <span className="font-semibold text-white">{item.label}</span>
                        <span className="mt-0.5 block text-[#A1A1AA]">{item.detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Glowing Center SVG Split Track */}
        <div className="hidden justify-center pt-8 md:flex" aria-hidden="true">
          <svg viewBox="0 0 640 72" className="h-[72px] w-full max-w-2xl overflow-visible">
            <defs>
              <linearGradient id="forkCopper" x1="50%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#E07A48" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient id="forkAlpine" x1="50%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            {/* Left copper branch */}
            <path
              d="M 320 4 C 320 38, 150 28, 150 70"
              fill="none"
              stroke="url(#forkCopper)"
              strokeWidth={activePath === 'path1' ? '3' : '1.75'}
              strokeOpacity={activePath === 'path1' ? '1' : '0.45'}
              strokeDasharray={activePath === 'path1' ? '6 5' : undefined}
              className={activePath === 'path1' ? 'animate-dash-flow' : undefined}
            />
            {/* Right alpine branch */}
            <path
              d="M 320 4 C 320 38, 490 28, 490 70"
              fill="none"
              stroke="url(#forkAlpine)"
              strokeWidth={activePath === 'path2' ? '3' : '1.75'}
              strokeOpacity={activePath === 'path2' ? '1' : '0.45'}
              strokeDasharray={activePath === 'path2' ? '6 5' : undefined}
              className={activePath === 'path2' ? 'animate-dash-flow' : undefined}
            />
            <circle cx="320" cy="6" r="5" fill="#FFFFFF" />
            <circle cx="150" cy="68" r="5" fill="#E07A48" />
            <circle cx="490" cy="68" r="5" fill="#38BDF8" />
          </svg>
        </div>

        {/* Split-Path 3D Depth Selector Cards */}
        <div className="perspective-stage mt-6 grid grid-cols-1 gap-6 md:mt-2 md:grid-cols-2">
          {/* Path 1 Card — Ember Copper */}
          <button
            type="button"
            onClick={() => onSelectPath('path1', true)}
            aria-pressed={activePath === 'path1'}
            className={`group relative flex flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-300 sm:p-8 ${
              activePath === 'path1'
                ? 'path-copper-glow border-[#E07A48] bg-[#151A24]'
                : 'border-white/[0.14] bg-[#12161E] hover:border-[#C25E2C]/65 hover:bg-[#151A24]'
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#E07A48]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span>Path 1 · AI Team Training</span>
                </span>
                {activePath === 'path1' && (
                  <span className="rounded-md bg-[#B35224] px-2.5 py-1 text-[11px] font-semibold text-white">
                    Active Path
                  </span>
                )}
              </div>

              <h3 className="heading-tight mt-4 text-2xl font-bold text-white sm:text-[1.7rem]">
                AI Team Training &amp; Monthly Advisory
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                Keep your current website. Equip your team with paid AI tools and a monthly AI
                department.
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/[0.1] pt-4 text-xs">
                <div>
                  <span className="block font-bold text-[#E07A48]">$20–$200/mo</span>
                  <span className="text-[#A1A1AA]">Private paid AI</span>
                </div>
                <div>
                  <span className="block font-bold text-white">5 Days</span>
                  <span className="text-[#A1A1AA]">Launch Sprint</span>
                </div>
                <div>
                  <span className="block font-bold text-white">From $199/mo</span>
                  <span className="text-[#A1A1AA]">Monthly advisor</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4 text-sm font-semibold text-[#E07A48]">
              <span>Explore Path 1 Visual Roadmap</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </button>

          {/* Path 2 Card */}
          <button
            type="button"
            onClick={() => onSelectPath('path2', true)}
            aria-pressed={activePath === 'path2'}
            className={`group relative flex flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-300 sm:p-8 ${
              activePath === 'path2'
                ? 'path-alpine-glow border-[#38BDF8] bg-[#151A24]'
                : 'border-white/[0.14] bg-[#12161E] hover:border-[#38BDF8]/65 hover:bg-[#151A24]'
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#38BDF8]">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <span>Path 2 · Websites &amp; Automation</span>
                </span>
                {activePath === 'path2' && (
                  <span className="rounded-md bg-[#2563EB] px-2.5 py-1 text-[11px] font-semibold text-white">
                    Active Path
                  </span>
                )}
              </div>

              <h3 className="heading-tight mt-4 text-2xl font-bold text-white sm:text-[1.7rem]">
                Done-For-You Websites &amp; Automation
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                Let KCG build your conversion website, Instant Lead Reply, and Operations
                Autopilot.
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/[0.1] pt-4 text-xs">
                <div>
                  <span className="block font-bold text-[#38BDF8]">&lt; 60 sec</span>
                  <span className="text-[#A1A1AA]">Instant SMS reply</span>
                </div>
                <div>
                  <span className="block font-bold text-white">4 Stages</span>
                  <span className="text-[#A1A1AA]">Visual deal funnel</span>
                </div>
                <div>
                  <span className="block font-bold text-white">Voice Bots OFF</span>
                  <span className="text-[#A1A1AA]">Built for real people</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4 text-sm font-semibold text-[#38BDF8]">
              <span>Explore Path 2 Visual Roadmap</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
