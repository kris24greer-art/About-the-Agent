import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Bot,
  CalendarClock,
  CheckCircle2,
  FileInput,
  FileText,
  Globe,
  Layers,
  Lock,
  MessageSquareText,
  PhoneMissed,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Video,
  Workflow,
} from 'lucide-react';
import {
  INSTANT_REPLY_SCENARIOS,
  PATH1_RETAINER_NODES,
  PATH1_ROLE_PRODUCTIVITY,
  PATH1_SPRINT_MILESTONES,
  PATH2_HUB_SPOKES,
  PATH2_RESPONSE_BARS,
  PIPELINE_DEMO_LEADS,
  PIPELINE_FUNNEL_SAMPLE_COUNTS,
} from '../data/showcaseContent';
import {
  DEFAULT_STOP_THRESHOLDS,
  computeLiquidConduitState,
  filterLeadsByStage,
  getPipelineFunnelMetrics,
  getPipelineStageCounts,
  type GuidePathId,
  type PipelineStage,
} from '../utils/showcaseLogic';
import { Eyebrow } from './BrandMark';

interface StickyShowcaseSectionProps {
  activePath: GuidePathId;
  onSelectPath: (path: GuidePathId) => void;
}

interface LiquidStopCardProps {
  stepNumber: string;
  accent: 'copper' | 'alpine';
  ignited: boolean;
  reducedMotion: boolean;
  children: React.ReactNode;
}

const LiquidStopCard: React.FC<LiquidStopCardProps> = ({
  stepNumber,
  accent,
  ignited,
  reducedMotion,
  children,
}) => {
  const isCopper = accent === 'copper';

  const ringClass = ignited
    ? isCopper
      ? 'border-[#FDBA74] bg-[#26140C] text-[#FDBA74] shadow-[0_0_22px_rgba(224,122,72,0.75),inset_0_0_8px_rgba(253,186,116,0.35)]'
      : 'border-[#7DD3FC] bg-[#0B1F38] text-[#7DD3FC] shadow-[0_0_22px_rgba(56,189,248,0.75),inset_0_0_8px_rgba(125,211,252,0.35)]'
    : 'border-white/25 bg-[#0A0D12] text-[#A1A1AA] shadow-[inset_0_0_8px_rgba(0,0,0,0.85)]';

  const cardBorder = ignited
    ? isCopper
      ? 'border-[#E07A48]/55 shadow-[0_24px_60px_rgba(0,0,0,0.55),0_0_32px_rgba(194,94,44,0.14)]'
      : 'border-[#38BDF8]/55 shadow-[0_24px_60px_rgba(0,0,0,0.55),0_0_32px_rgba(56,189,248,0.14)]'
    : 'border-white/[0.11] shadow-xl';

  const transformValue = reducedMotion
    ? 'none'
    : ignited
      ? 'rotateX(0deg) translateZ(0px) scale(1)'
      : 'rotateX(3deg) translateZ(-26px) scale(0.975)';

  return (
    <div className="perspective-stage relative z-20 pl-0 md:pl-20">
      {/* Frosted glass junction ring mounted along the vertical glass tube */}
      <div
        aria-hidden="true"
        data-ignited={ignited ? 'true' : 'false'}
        className={`hidden md:flex absolute left-[6px] top-8 z-20 h-11 w-11 items-center justify-center rounded-full border-2 text-xs font-extrabold tabular-nums transition-all duration-500 ${ringClass}`}
      >
        {stepNumber}
      </div>

      {/* Horizontal glass branch connector from junction node to card */}
      <div
        aria-hidden="true"
        className={`hidden md:block absolute left-[50px] top-[53px] h-[2px] w-7 transition-all duration-500 ${
          ignited
            ? isCopper
              ? 'bg-gradient-to-r from-[#FDBA74] to-[#C25E2C]/30 opacity-100'
              : 'bg-gradient-to-r from-[#7DD3FC] to-[#2563EB]/30 opacity-100'
            : 'bg-white/15 opacity-50'
        }`}
      />

      <div
        className={`scroll-3d-card rounded-2xl border bg-[#12161E] p-6 transition-all duration-500 sm:p-8 ${cardBorder}`}
        style={{
          transform: transformValue,
          opacity: reducedMotion || ignited ? 1 : 0.78,
        }}
      >
        {children}
      </div>
    </div>
  );
};

const PIPELINE_STAGES: readonly PipelineStage[] = ['All', 'New', 'Quoted', 'Booked', 'Won'];

const RETAINER_ICONS = [Video, FileText, Workflow, ShieldCheck] as const;

const HUB_SPOKE_ICONS = {
  site: Globe,
  ops: Layers,
  sop: Bot,
  intake: FileInput,
  seo: Search,
  kpi: BarChart3,
} as const;

export const StickyShowcaseSection: React.FC<StickyShowcaseSectionProps> = ({
  activePath,
  onSelectPath,
}) => {
  const trackContainerRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [conduitState, setConduitState] = useState<{
    fillProgress: number;
    ignitedStops: readonly boolean[];
  }>({
    fillProgress: 0.14,
    ignitedStops: [true, false, false, false],
  });

  const [selectedRoleId, setSelectedRoleId] = useState<'owner' | 'office-admin' | 'field-tech'>(
    'owner',
  );
  const [selectedReplyId, setSelectedReplyId] = useState<string>(INSTANT_REPLY_SCENARIOS[0].id);
  const [selectedStage, setSelectedStage] = useState<PipelineStage>('All');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);

    if (prefersReduced) {
      setConduitState({ fillProgress: 1, ignitedStops: [true, true, true, true] });
      return;
    }

    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const el = trackContainerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const next = computeLiquidConduitState(
        rect.top,
        rect.height,
        window.innerHeight,
        DEFAULT_STOP_THRESHOLDS,
      );
      setConduitState((prev) => {
        if (
          Math.abs(prev.fillProgress - next.fillProgress) < 0.002 &&
          prev.ignitedStops.every((flag, idx) => flag === next.ignitedStops[idx])
        ) {
          return prev;
        }
        return next;
      });
    };

    const scheduleMeasure = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });
    return () => {
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [activePath]);

  const activeRole =
    PATH1_ROLE_PRODUCTIVITY.find((role) => role.id === selectedRoleId) ??
    PATH1_ROLE_PRODUCTIVITY[0];
  const activeScenario =
    INSTANT_REPLY_SCENARIOS.find((item) => item.id === selectedReplyId) ??
    INSTANT_REPLY_SCENARIOS[0];
  const filteredLeads = filterLeadsByStage(PIPELINE_DEMO_LEADS, selectedStage);
  const sampleInboxCounts = getPipelineStageCounts(PIPELINE_DEMO_LEADS);
  const funnelMetrics = useMemo(
    () => getPipelineFunnelMetrics(PIPELINE_FUNNEL_SAMPLE_COUNTS),
    [],
  );

  const isPath1 = activePath === 'path1';
  const liquidHeightPct = Math.max(4, Math.min(100, Math.round(conduitState.fillProgress * 1000) / 10));

  const liquidGradient = isPath1
    ? 'linear-gradient(180deg, #8F3714 0%, #C25E2C 52%, #E07A48 86%, #FDBA74 100%)'
    : 'linear-gradient(180deg, #1E3A8A 0%, #2563EB 52%, #38BDF8 86%, #BAE6FD 100%)';

  const liquidGlowShadow = isPath1
    ? '0 0 18px rgba(224,122,72,0.55)'
    : '0 0 18px rgba(56,189,248,0.55)';

  return (
    <section
      id="path-journey"
      aria-labelledby="path-journey-heading"
      className="relative border-t border-white/10 bg-[#0A0D12] py-24 sm:py-32"
    >
      {/* Subtle path ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-70"
        style={{
          background: isPath1
            ? 'radial-gradient(60% 80% at 50% 0%, rgba(194,94,44,0.16) 0%, transparent 75%)'
            : 'radial-gradient(60% 80% at 50% 0%, rgba(56,189,248,0.15) 0%, transparent 75%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Path Journey Header + Inline Switcher */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <Eyebrow accent={isPath1 ? 'copper' : 'alpine'}>
              {isPath1
                ? '(03) — INSIDE THE FLOW · AI TEAM TRAINING'
                : '(03) — INSIDE THE FLOW · WEBSITES & AUTOMATION'}
            </Eyebrow>
            <h2
              id="path-journey-heading"
              className="heading-tight mt-3 text-3xl font-bold text-white sm:text-4xl"
            >
              {isPath1
                ? 'AI Team Training & Monthly Advisory—visualized.'
                : 'Done-For-You Websites & Automation—visualized.'}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
              {isPath1
                ? 'Keep your current site. Four clear steps take your crew from risky free logins to private business AI habits and a monthly local advisor.'
                : 'Four connected systems stop missed calls from leaking to competitors, revive untouched quotes, and keep your crew focused on billable jobs.'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Switch field guide path"
            className="inline-flex shrink-0 rounded-xl border border-white/[0.14] bg-[#12161E] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isPath1}
              onClick={() => onSelectPath('path1')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                isPath1 ? 'bg-[#B35224] text-white' : 'text-[#D4D4D8] hover:text-white'
              }`}
            >
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Path 1: AI Team Training</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isPath1}
              onClick={() => onSelectPath('path2')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                !isPath1 ? 'bg-[#2563EB] text-white' : 'text-[#D4D4D8] hover:text-white'
              }`}
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Path 2: Websites &amp; Auto</span>
            </button>
          </div>
        </div>

        {/* Mobile compact liquid progress bar */}
        <div className="mt-6 md:hidden" aria-hidden="true">
          <div className="glass-conduit-tube relative h-3 w-full overflow-hidden rounded-full">
            <div
              className="h-full rounded-full transition-all duration-150"
              style={{
                width: `${liquidHeightPct}%`,
                background: isPath1
                  ? 'linear-gradient(90deg, #9A3F18 0%, #E07A48 80%, #FDBA74 100%)'
                  : 'linear-gradient(90deg, #1D4ED8 0%, #38BDF8 80%, #BAE6FD 100%)',
                boxShadow: liquidGlowShadow,
              }}
            />
          </div>
        </div>

        {/* Scroll-Driven 3D Translucent Glass Tube + Stops */}
        <div ref={trackContainerRef} className="relative mt-8 md:mt-12">
          {/* Vertical 3D Frosted Glass Conduit (desktop spine) */}
          <div
            aria-hidden="true"
            data-testid="liquid-glass-conduit"
            data-fill={Math.round(liquidHeightPct)}
            className="glass-conduit-tube hidden md:block absolute bottom-8 left-[19px] top-6 z-0 w-[18px] overflow-hidden rounded-full"
          >
            {/* Scroll-driven glowing liquid column inside the glass tube */}
            <div
              className="relative w-full rounded-b-full transition-[height] duration-100 ease-out"
              style={{
                height: `${liquidHeightPct}%`,
                background: liquidGradient,
                boxShadow: liquidGlowShadow,
              }}
            >
              {/* Subtle animated light bubbles drifting down inside the liquid */}
              {!reducedMotion && (
                <>
                  <span
                    className="animate-liquid-bubble absolute left-[4px] top-0 h-2.5 w-1.5 rounded-full bg-white/55 blur-[0.5px]"
                    style={{ animationDelay: '0s' }}
                  />
                  <span
                    className="animate-liquid-bubble absolute right-[4px] top-0 h-2 w-1 rounded-full bg-white/45 blur-[0.5px]"
                    style={{ animationDelay: '1.35s' }}
                  />
                  <span
                    className="animate-liquid-bubble absolute left-[6px] top-0 h-3 w-1 rounded-full bg-white/40 blur-[0.5px]"
                    style={{ animationDelay: '2.5s' }}
                  />
                </>
              )}

              {/* Luminous meniscus crest wave at the bottom leading edge of the liquid */}
              <div
                className="animate-meniscus absolute inset-x-0 bottom-0 h-2.5 rounded-full"
                style={{
                  background: isPath1
                    ? 'radial-gradient(ellipse at center, #FFF7ED 0%, #FDBA74 55%, transparent 100%)'
                    : 'radial-gradient(ellipse at center, #F0F9FF 0%, #7DD3FC 55%, transparent 100%)',
                }}
              />
            </div>

            {/* Crisp vertical white specular glass-reflection strip on left edge of tube */}
            <div className="glass-conduit-specular pointer-events-none absolute inset-y-2 left-[2.5px] w-[2px] rounded-full" />
          </div>

          {isPath1 ? (
            /* ================= PATH 1: AI TEAM TRAINING — 4 VISUAL STOPS ================= */
            <div className="relative z-10 space-y-8">
              {/* Stop 01: Visual Privacy Comparison */}
              <LiquidStopCard
                stepNumber="01"
                accent="copper"
                ignited={conduitState.ignitedStops[0]}
                reducedMotion={reducedMotion}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Eyebrow accent="copper">Stop 01 · Privacy Foundation</Eyebrow>
                  <span className="text-xs font-semibold text-[#A1A1AA]">
                    Paid direct to your AI provider · $20–$200/mo
                  </span>
                </div>
                <h3 className="heading-tight mt-3 text-2xl font-bold text-white">
                  Free Consumer AI vs. Paid Business AI Workspace
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A1A1AA]">
                  Before anyone pastes customer names, invoices, or bid PDFs into an AI chat, move
                  your crew off free personal logins into a private business vault.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
                  {/* Free AI Risk Card */}
                  <div className="rounded-xl border border-[#F87171]/35 bg-[#0D1118] p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F87171]/15 text-[#FCA5A5]">
                          <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">Free Consumer AI ($0)</p>
                          <p className="text-xs text-[#FCA5A5]">Public training exposure risk</p>
                        </div>
                      </div>
                      <span className="rounded-full border border-[#F87171]/35 bg-[#F87171]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#FCA5A5]">
                        Skip For Now
                      </span>
                    </div>

                    <svg
                      viewBox="0 0 320 66"
                      className="mt-4 h-[66px] w-full"
                      role="img"
                      aria-label="Diagram showing client data leaking out of a free consumer AI account into public training pools"
                    >
                      <rect
                        x="4"
                        y="16"
                        width="92"
                        height="34"
                        rx="8"
                        fill="#12161E"
                        stroke="rgba(255,255,255,0.2)"
                      />
                      <text
                        x="50"
                        y="37"
                        textAnchor="middle"
                        fill="#D4D4D8"
                        fontSize="10"
                        fontWeight="600"
                      >
                        Client Bids
                      </text>
                      <path
                        d="M100 33H204"
                        stroke="#F87171"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                      <path
                        d="M198 28L206 33L198 38"
                        fill="none"
                        stroke="#F87171"
                        strokeWidth="2"
                      />
                      <rect
                        x="212"
                        y="16"
                        width="104"
                        height="34"
                        rx="8"
                        fill="#2A1215"
                        stroke="#F87171"
                        strokeOpacity="0.55"
                      />
                      <text
                        x="264"
                        y="37"
                        textAnchor="middle"
                        fill="#FCA5A5"
                        fontSize="10"
                        fontWeight="600"
                      >
                        Public Model Pool
                      </text>
                    </svg>

                    <ul className="mt-2 space-y-1.5 text-xs text-[#A1A1AA]">
                      <li>• Default settings may use pasted estimates to train public models</li>
                      <li>• Personal Gmail logins leave zero company control when staff leaves</li>
                    </ul>
                  </div>

                  {/* Paid Business Vault Card */}
                  <div className="rounded-xl border border-[#E07A48]/55 bg-[#0D1118] p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C25E2C]/20 text-[#E07A48]">
                          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">
                            Paid Business AI ($20–$200/mo)
                          </p>
                          <p className="text-xs text-[#E07A48]">Private workspace vault</p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#B35224] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        <span>Recommended</span>
                      </span>
                    </div>

                    <svg
                      viewBox="0 0 320 66"
                      className="mt-4 h-[66px] w-full"
                      role="img"
                      aria-label="Diagram showing client bids locked inside a private business AI vault shielded from public training"
                    >
                      <rect
                        x="4"
                        y="16"
                        width="92"
                        height="34"
                        rx="8"
                        fill="#12161E"
                        stroke="#E07A48"
                        strokeOpacity="0.55"
                      />
                      <text
                        x="50"
                        y="37"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="10"
                        fontWeight="600"
                      >
                        Client Bids
                      </text>
                      <path d="M100 33H140" stroke="#E07A48" strokeWidth="2.2" />
                      <rect
                        x="144"
                        y="10"
                        width="110"
                        height="46"
                        rx="10"
                        fill="#1B1310"
                        stroke="#E07A48"
                        strokeWidth="1.6"
                      />
                      <text
                        x="199"
                        y="31"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="10"
                        fontWeight="700"
                      >
                        Private Vault
                      </text>
                      <text
                        x="199"
                        y="45"
                        textAnchor="middle"
                        fill="#E07A48"
                        fontSize="9"
                        fontWeight="600"
                      >
                        Zero Public Training
                      </text>
                      <line x1="264" y1="14" x2="264" y2="52" stroke="#34D399" strokeWidth="2.5" />
                      <text x="292" y="36" textAnchor="middle" fill="#A1A1AA" fontSize="9">
                        Blocked
                      </text>
                    </svg>

                    <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-semibold text-[#D4D4D8]">
                      <span className="rounded-md border border-white/[0.12] bg-[#12161E] px-2 py-1">
                        Google Workspace Gemini
                      </span>
                      <span className="rounded-md border border-white/[0.12] bg-[#12161E] px-2 py-1">
                        ChatGPT Business
                      </span>
                      <span className="rounded-md border border-white/[0.12] bg-[#12161E] px-2 py-1">
                        Claude Team
                      </span>
                      <span className="rounded-md border border-white/[0.12] bg-[#12161E] px-2 py-1">
                        Microsoft Copilot
                      </span>
                    </div>
                  </div>
                </div>
              </LiquidStopCard>

              {/* Stop 02: Interactive Role Productivity Bar Chart */}
              <LiquidStopCard
                stepNumber="02"
                accent="copper"
                ignited={conduitState.ignitedStops[1]}
                reducedMotion={reducedMotion}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <Eyebrow accent="copper">Stop 02 · Role-by-Role Time Back</Eyebrow>
                    <h3 className="heading-tight mt-3 text-2xl font-bold text-white">
                      Interactive Role Productivity Bar Chart
                    </h3>
                    <p className="mt-2 text-sm text-[#A1A1AA]">
                      Tap a role to compare weekly paperwork hours before vs. after practical AI
                      habits.
                    </p>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Select business role"
                    className="inline-flex flex-wrap gap-1.5 rounded-xl border border-white/[0.12] bg-[#0D1118] p-1"
                  >
                    {PATH1_ROLE_PRODUCTIVITY.map((role) => {
                      const active = role.id === activeRole.id;
                      return (
                        <button
                          key={role.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSelectedRoleId(role.id)}
                          className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                            active ? 'bg-[#B35224] text-white' : 'text-[#D4D4D8] hover:text-white'
                          }`}
                        >
                          {role.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-white/[0.1] bg-[#0D1118] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                    <div>
                      <p className="text-sm font-bold text-white">{activeRole.label}</p>
                      <p className="text-xs text-[#A1A1AA]">
                        Weekly admin load drops from{' '}
                        <span className="tabular-nums font-semibold text-white">
                          {activeRole.beforeTotalHrs} hrs
                        </span>{' '}
                        to{' '}
                        <span className="tabular-nums font-semibold text-[#34D399]">
                          {activeRole.afterTotalHrs} hrs
                        </span>
                      </p>
                    </div>
                    <span className="rounded-lg border border-[#34D399]/40 bg-[#0D1F1A] px-3 py-1.5 text-xs font-bold tabular-nums text-[#34D399]">
                      {activeRole.weeklyHoursSaved}
                    </span>
                  </div>

                  <div className="mt-5 space-y-4">
                    {activeRole.bars.map((bar) => {
                      const maxVal = 4.2;
                      const beforePct = Math.min(100, (bar.beforeHrs / maxVal) * 100);
                      const afterPct = Math.min(100, (bar.afterHrs / maxVal) * 100);
                      return (
                        <div key={bar.task}>
                          <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                            <span className="font-medium text-white">{bar.task}</span>
                            <span className="tabular-nums text-[#A1A1AA]">
                              {bar.beforeHrs}h →{' '}
                              <strong className="text-[#34D399]">{bar.afterHrs}h</strong>
                            </span>
                          </div>
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2">
                              <span className="w-12 text-[11px] text-[#A1A1AA]">Before</span>
                              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/10">
                                <div
                                  className="h-full rounded-full bg-[#52525B] transition-all duration-500"
                                  style={{ width: `${beforePct}%` }}
                                />
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="w-12 text-[11px] font-semibold text-[#34D399]">
                                After
                              </span>
                              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/10">
                                <div
                                  className="h-full rounded-full bg-[#34D399] transition-all duration-500"
                                  style={{ width: `${afterPct}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </LiquidStopCard>

              {/* Stop 03: Visual 5-Day Timeline (1-Week AI Launch Sprint — 3.5-4 live hours math fixed) */}
              <LiquidStopCard
                stepNumber="03"
                accent="copper"
                ignited={conduitState.ignitedStops[2]}
                reducedMotion={reducedMotion}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Eyebrow accent="copper">Stop 03 · 1-Week AI Launch Sprint</Eyebrow>
                  <span className="text-xs font-semibold text-[#E07A48]">
                    ~3.5–4 live hours across 5 days · Zero lost workdays
                  </span>
                </div>
                <h3 className="heading-tight mt-3 text-2xl font-bold text-white">
                  From scattered guesses to a shared Company Prompt Playbook in 5 days.
                </h3>

                <div className="relative mt-7">
                  <div
                    aria-hidden="true"
                    className="hidden lg:block absolute left-10 right-10 top-6 h-[2px] bg-gradient-to-r from-[#C25E2C] via-[#E07A48] to-[#C25E2C]/40"
                  />

                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                    {PATH1_SPRINT_MILESTONES.map((milestone) => (
                      <div
                        key={milestone.day}
                        className="relative rounded-xl border border-white/[0.12] bg-[#0D1118] p-5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex h-10 items-center rounded-lg bg-[#B35224] px-3 text-xs font-bold text-white">
                            {milestone.day}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold tabular-nums text-[#E07A48]">
                            <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{milestone.duration}</span>
                          </span>
                        </div>
                        <h4 className="mt-4 text-base font-bold text-white">{milestone.title}</h4>
                        <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                          {milestone.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </LiquidStopCard>

              {/* Stop 04: Spacious, Readable 4-Step Connected Monthly Advisory Flow */}
              <LiquidStopCard
                stepNumber="04"
                accent="copper"
                ignited={conduitState.ignitedStops[3]}
                reducedMotion={reducedMotion}
              >
                <Eyebrow accent="copper">Stop 04 · Your Monthly AI Department</Eyebrow>
                <h3 className="heading-tight mt-3 text-2xl font-bold text-white">
                  Stay current every month without chasing AI headlines.
                </h3>
                <p className="mt-2 max-w-2xl text-sm text-[#A1A1AA]">
                  Instead of hiring an internal specialist—or falling for another shiny software
                  pitch—your team runs on a steady 4-step monthly rhythm.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {PATH1_RETAINER_NODES.map((node, index) => {
                    const IconComponent = RETAINER_ICONS[index];
                    return (
                      <div
                        key={node.step}
                        className="relative flex flex-col justify-between rounded-xl border border-[#C25E2C]/35 bg-[#0D1118] p-5"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E07A48]/40 bg-[#1B1310] text-[#E07A48]">
                              <IconComponent className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <span className="text-xs font-extrabold tabular-nums text-[#E07A48]">
                              Step {node.step}
                            </span>
                          </div>

                          <h4 className="mt-4 text-[14px] font-bold leading-snug text-white">
                            {node.title}
                          </h4>
                          <p className="mt-2 text-[13px] leading-relaxed text-[#A1A1AA]">
                            {node.detail}
                          </p>
                        </div>

                        {index < PATH1_RETAINER_NODES.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="hidden lg:flex absolute -right-3 top-1/2 z-10 h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-[#E07A48]/50 bg-[#12161E] text-[#E07A48]"
                          >
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </LiquidStopCard>
            </div>
          ) : (
            /* ================= PATH 2: WEBSITES & AUTOMATION — 4 VISUAL STOPS ================= */
            <div className="relative z-10 space-y-8">
              {/* Stop 01: Honest 3-Bar Cited Response Comparison (replaces confusing Speed-to-Lead curve) */}
              <LiquidStopCard
                stepNumber="01"
                accent="alpine"
                ignited={conduitState.ignitedStops[0]}
                reducedMotion={reducedMotion}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Eyebrow accent="alpine">Stop 01 · Cited Response Comparison</Eyebrow>
                  <span className="text-xs font-semibold text-[#38BDF8]">
                    Grounded in Invoca 2026 · HBR · CallRail
                  </span>
                </div>
                <h3 className="heading-tight mt-3 text-2xl font-bold text-white">
                  Why Fast Replies Beat Voicemail &amp; 42-Hour Web Forms
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A1A1AA]">
                  Most local callers do not leave a second voicemail. Compare instant plain-English
                  response speed against what actually happens across small businesses today.
                </p>

                <div className="mt-6 space-y-4 rounded-xl border border-white/[0.1] bg-[#0D1118] p-5 sm:p-6">
                  {PATH2_RESPONSE_BARS.map((bar) => {
                    const barColor =
                      bar.tone === 'emerald'
                        ? 'bg-gradient-to-r from-[#2563EB] to-[#34D399]'
                        : bar.tone === 'alpine'
                          ? 'bg-[#38BDF8]'
                          : 'bg-[#F87171]';
                    const badgeStyle =
                      bar.tone === 'emerald'
                        ? 'border-[#34D399]/40 bg-[#0D1F1A] text-[#34D399]'
                        : bar.tone === 'alpine'
                          ? 'border-[#38BDF8]/40 bg-[#0D1A2B] text-[#38BDF8]'
                          : 'border-[#F87171]/40 bg-[#2A1417] text-[#FCA5A5]';

                    return (
                      <div key={bar.id}>
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[13px] font-bold text-white sm:text-sm">
                            {bar.label}
                          </span>
                          <span
                            className={`rounded-md border px-2.5 py-0.5 text-xs font-bold tabular-nums ${badgeStyle}`}
                          >
                            {bar.metricBadge}
                          </span>
                        </div>
                        <div className="h-3.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                            style={{ width: `${bar.barPercent}%` }}
                          />
                        </div>
                        <p className="mt-1.5 text-xs text-[#A1A1AA]">{bar.note}</p>
                      </div>
                    );
                  })}

                  {/* Concise CallRail Callout */}
                  <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#F87171]/35 bg-[#1B1215] px-4 py-3.5">
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#FCA5A5]"
                      aria-hidden="true"
                    />
                    <p className="text-[13px] font-semibold text-white">
                      <span className="text-[#FCA5A5]">78% of consumers</span> walk away after an
                      unanswered call <span className="font-normal text-[#A1A1AA]">(CallRail)</span>
                      .
                    </p>
                  </div>
                </div>
              </LiquidStopCard>

              {/* Stop 02: Interactive Instant Lead Reply Flow */}
              <LiquidStopCard
                stepNumber="02"
                accent="alpine"
                ignited={conduitState.ignitedStops[1]}
                reducedMotion={reducedMotion}
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <Eyebrow accent="alpine">
                      Stop 02 · Tier 2 Growth Website + Instant Lead Reply
                    </Eyebrow>
                    <h3 className="heading-tight mt-3 text-2xl font-bold text-white">
                      Interactive Instant Lead Reply Flow
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm text-[#A1A1AA]">
                      Plain-English SMS &amp; email replies go out in under 60 seconds—with AI
                      voice bots turned OFF by default so local callers never argue with a synthetic
                      phone tree.
                    </p>
                  </div>

                  <span className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-[#38BDF8]/40 bg-[#0D1A2B] px-3 py-1.5 text-[11px] font-semibold text-[#38BDF8]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Interactive preview — no live texts sent</span>
                  </span>
                </div>

                {/* Universal Scenario Pills */}
                <div
                  role="tablist"
                  aria-label="Choose Instant Lead Reply scenario"
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {INSTANT_REPLY_SCENARIOS.map((scenario) => {
                    const active = scenario.id === activeScenario.id;
                    return (
                      <button
                        key={scenario.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedReplyId(scenario.id)}
                        className={`min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-[#38BDF8] bg-[#2563EB] text-white'
                            : 'border-white/[0.14] bg-[#0D1118] text-[#D4D4D8] hover:border-white/35 hover:text-white'
                        }`}
                      >
                        {scenario.label}
                      </button>
                    );
                  })}
                </div>

                {/* 4-Step Visual Flow */}
                <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-4">
                  <div className="rounded-xl border border-white/[0.12] bg-[#0D1118] p-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1.5 font-bold text-[#FCA5A5]">
                        <PhoneMissed className="h-4 w-4" aria-hidden="true" />
                        <span>1. Trigger</span>
                      </span>
                      <span className="text-[11px] text-[#A1A1AA]">
                        {activeScenario.triggerLabel}
                      </span>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#D4D4D8]">
                      {activeScenario.customerPrompt}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#38BDF8]/50 bg-[#0D1A2B]/80 p-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1.5 font-bold text-[#38BDF8]">
                        <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                        <span>2. 60-Sec Text-Back</span>
                      </span>
                      <span className="tabular-nums text-[11px] font-semibold text-[#38BDF8]">
                        {activeScenario.time}
                      </span>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-white">
                      “{activeScenario.instantSmsReply}”
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/[0.12] bg-[#0D1118] p-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#38BDF8]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>3. Polite Quote Nudge</span>
                    </span>
                    <p className="mt-3 text-xs leading-relaxed text-[#D4D4D8]">
                      {activeScenario.quoteNudge}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/[0.12] bg-[#0D1118] p-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#34D399]">
                      <Star className="h-4 w-4" aria-hidden="true" />
                      <span>4. Google Review Ask</span>
                    </span>
                    <p className="mt-3 text-xs leading-relaxed text-[#D4D4D8]">
                      {activeScenario.reviewStep}
                    </p>
                  </div>
                </div>
              </LiquidStopCard>

              {/* Stop 03: Interactive Operations Autopilot Funnel with Honest Dynamic Bar Math */}
              <LiquidStopCard
                stepNumber="03"
                accent="alpine"
                ignited={conduitState.ignitedStops[2]}
                reducedMotion={reducedMotion}
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <Eyebrow accent="alpine">Stop 03 · Operations Autopilot Add-On</Eyebrow>
                    <h3 className="heading-tight mt-3 text-2xl font-bold text-white">
                      Visual Deal Funnel &amp; Unified Two-Way Inbox
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm text-[#A1A1AA]">
                      Track every SMS and email thread on one clean board—with dormant quote
                      revival and Oregon HB 3865 quiet hours (8:30 AM–7:30 PM PT) built in.
                    </p>
                  </div>

                  {/* Interactive Stage Filter for Sample Inbox */}
                  <div
                    role="tablist"
                    aria-label="Filter Operations Autopilot funnel stage"
                    className="flex flex-wrap gap-1.5"
                  >
                    {PIPELINE_STAGES.map((stage) => {
                      const active = stage === selectedStage;
                      const count =
                        stage === 'All'
                          ? PIPELINE_DEMO_LEADS.length
                          : sampleInboxCounts[stage];
                      return (
                        <button
                          key={stage}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSelectedStage(stage)}
                          className={`min-h-[36px] rounded-lg border px-3 text-xs font-semibold tabular-nums transition-colors ${
                            active
                              ? 'border-[#38BDF8] bg-[#2563EB] text-white'
                              : 'border-white/[0.14] bg-[#0D1118] text-[#D4D4D8] hover:border-white/35 hover:text-white'
                          }`}
                        >
                          {stage} ({count})
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Honest Proportional Funnel Bars (12 New → 8 Quoted → 5 Booked → 4 Won) */}
                <div className="mt-6 rounded-xl border border-white/[0.1] bg-[#0D1118] p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-white">
                      Sample Monthly Deal Funnel (Proportional to Lead Count)
                    </span>
                    <span className="tabular-nums text-[#A1A1AA]">
                      12 New → 8 Quoted → 5 Booked → 4 Won
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {funnelMetrics.map((metric) => {
                      const barColor =
                        metric.stage === 'Won'
                          ? '#34D399'
                          : metric.stage === 'Booked'
                            ? '#2563EB'
                            : metric.stage === 'Quoted'
                              ? '#60A5FA'
                              : '#38BDF8';
                      return (
                        <button
                          key={metric.stage}
                          type="button"
                          onClick={() =>
                            setSelectedStage((prev) =>
                              prev === metric.stage ? 'All' : metric.stage,
                            )
                          }
                          className={`rounded-xl border p-3 text-left transition-colors ${
                            selectedStage === metric.stage
                              ? 'border-[#38BDF8] bg-[#0D1A2B]'
                              : 'border-white/[0.1] bg-[#12161E] hover:border-white/25'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-white">{metric.stage}</span>
                            <span className="tabular-nums font-bold text-[#38BDF8]">
                              {metric.count}
                            </span>
                          </div>
                          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{
                                width: `${metric.widthPercent}%`,
                                backgroundColor: barColor,
                              }}
                            />
                          </div>
                          <p className="mt-1.5 text-[11px] tabular-nums text-[#A1A1AA]">
                            {metric.widthPercent}% of incoming leads
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Filtered Sample Inbox Cards */}
                <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {filteredLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="rounded-xl border border-white/[0.12] bg-[#0D1118] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-white">{lead.customerName}</span>
                          <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-[#D4D4D8]">
                            {lead.channel}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="tabular-nums font-bold text-white">{lead.estimate}</span>
                          <span className="rounded-md border border-[#38BDF8]/40 bg-[#0D1A2B] px-2 py-0.5 text-[11px] font-semibold text-[#38BDF8]">
                            {lead.stage}
                          </span>
                        </div>
                      </div>
                      <p className="mt-1.5 text-xs font-medium text-[#A1A1AA]">
                        {lead.jobSummary} · {lead.timestamp}
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#D4D4D8]">
                        “{lead.lastMessage}”
                      </p>
                      <p className="mt-2.5 border-t border-white/[0.08] pt-2 text-[11px] font-medium text-[#38BDF8]">
                        {lead.autoReply}
                      </p>
                    </div>
                  ))}
                </div>
              </LiquidStopCard>

              {/* Stop 04: Spacious Responsive Visual Hub Grid (Tier 3 Full Local Authority — zero tight edges) */}
              <LiquidStopCard
                stepNumber="04"
                accent="alpine"
                ignited={conduitState.ignitedStops[3]}
                reducedMotion={reducedMotion}
              >
                <Eyebrow accent="alpine">Stop 04 · Tier 3 Full Local Authority</Eyebrow>
                <h3 className="heading-tight mt-3 text-2xl font-bold text-white">
                  One Connected Hub for Multi-Location &amp; High-Volume Crews
                </h3>
                <p className="mt-2 max-w-2xl text-sm text-[#A1A1AA]">
                  Instead of duct-taping 10 disconnected subscriptions, Tier 3 wires your website,
                  inbox, private staff SOP bot, document intake, local SEO, and KPIs into one hub.
                </p>

                <div className="mt-6 rounded-2xl border border-[#38BDF8]/30 bg-[#0D1118] p-5 sm:p-6">
                  {/* Central Hub Anchor Banner */}
                  <div className="mx-auto flex max-w-md flex-col items-center rounded-xl border border-[#38BDF8]/60 bg-[#0D1A2B] px-5 py-4 text-center shadow-[0_0_28px_rgba(56,189,248,0.16)]">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#38BDF8]">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Central Command · Tier 3</span>
                    </span>
                    <p className="mt-1 text-base font-bold text-white">
                      KCG Connected Business Hub
                    </p>
                    <p className="mt-1 text-xs text-[#D4D4D8]">
                      All 6 core local growth and internal crew tools sharing one clean data spine.
                    </p>
                  </div>

                  {/* Connector stem */}
                  <div className="mx-auto my-3 h-5 w-[2px] bg-gradient-to-b from-[#38BDF8] to-[#38BDF8]/25" aria-hidden="true" />

                  {/* 6 Generously Spaced Connected Spoke Cards */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                    {PATH2_HUB_SPOKES.map((spoke) => {
                      const SpokeIcon = HUB_SPOKE_ICONS[spoke.id];
                      return (
                        <div
                          key={spoke.id}
                          className="flex items-start gap-3 rounded-xl border border-white/[0.12] bg-[#12161E] p-4 transition-colors hover:border-[#38BDF8]/50"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#38BDF8]/35 bg-[#0D1A2B] text-[#38BDF8]">
                            <SpokeIcon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[13px] font-bold text-white">{spoke.label}</p>
                            <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                              {spoke.short}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </LiquidStopCard>
            </div>
          )}

          {/* Path Cross-Link Footer */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.12] bg-[#12161E] p-5 sm:flex-row sm:items-center md:ml-20">
            <p className="text-sm text-[#D4D4D8]">
              {isPath1
                ? 'Want to see how KCG builds conversion websites, 60-second lead replies, and visual funnels?'
                : 'Already love your website and just want private paid AI training for your team?'}
            </p>
            <button
              type="button"
              onClick={() => onSelectPath(isPath1 ? 'path2' : 'path1')}
              className={`inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white transition-colors ${
                isPath1 ? 'bg-[#2563EB] hover:bg-[#1D4ED8]' : 'bg-[#B35224] hover:bg-[#9E461D]'
              }`}
            >
              <span>{isPath1 ? 'Switch to Path 2 Roadmap' : 'Switch to Path 1 Roadmap'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
