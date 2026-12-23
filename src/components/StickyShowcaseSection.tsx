import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Mail,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import {
  ASSETS,
  IMPACT_CHART_LEVELS,
  LEVEL1_ROLE_EXAMPLES,
  LEVEL4_CAPABILITIES,
  PIPELINE_DEMO_LEADS,
  RECEPTIONIST_SCENARIOS,
} from '../data/showcaseContent';
import {
  filterLeadsByStage,
  getPipelineStageCounts,
  type PipelineStage,
  type PricingGroupTab,
} from '../utils/showcaseLogic';
import { Eyebrow } from './BrandMark';

const PIPELINE_STAGES: readonly PipelineStage[] = ['All', 'New', 'Quoted', 'Booked', 'Won'];

interface StickyShowcaseSectionProps {
  onSelectPricingGroup?: (group: PricingGroupTab) => void;
}

export const StickyShowcaseSection: React.FC<StickyShowcaseSectionProps> = ({
  onSelectPricingGroup,
}) => {
  const [activeRoleId, setActiveRoleId] = useState(LEVEL1_ROLE_EXAMPLES[0].id);
  const [activeScenarioId, setActiveScenarioId] = useState(RECEPTIONIST_SCENARIOS[0].id);
  const [activeStage, setActiveStage] = useState<PipelineStage>('All');
  const [activeLevel4Id, setActiveLevel4Id] = useState(LEVEL4_CAPABILITIES[0].id);
  const [chartVisible, setChartVisible] = useState(false);
  const chartCardRef = useRef<HTMLDivElement | null>(null);

  const activeRole =
    LEVEL1_ROLE_EXAMPLES.find((r) => r.id === activeRoleId) ?? LEVEL1_ROLE_EXAMPLES[0];
  const activeScenario =
    RECEPTIONIST_SCENARIOS.find((s) => s.id === activeScenarioId) ??
    RECEPTIONIST_SCENARIOS[0];
  const activeLevel4 =
    LEVEL4_CAPABILITIES.find((c) => c.id === activeLevel4Id) ?? LEVEL4_CAPABILITIES[0];

  const filteredLeads = filterLeadsByStage(PIPELINE_DEMO_LEADS, activeStage);
  const stageCounts = getPipelineStageCounts(PIPELINE_DEMO_LEADS);
  const leadToHighlight = filteredLeads[0] ?? PIPELINE_DEMO_LEADS[0];

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setChartVisible(true);
      return;
    }
    const el = chartCardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setChartVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="ai-spectrum"
      aria-labelledby="ai-spectrum-heading"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="max-w-2xl">
        <Eyebrow label="4 Levels of Practical AI" />
        <h2
          id="ai-spectrum-heading"
          className="heading-tight mt-4 text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.12] text-white"
        >
          Start at the level that pays for itself—then grow only when ready.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
          Most local shops do not need custom software on day one. Walk up the four levels from everyday team habits to connected operations.
        </p>
      </div>

      {/* Signature CSS position: sticky vertical stack */}
      <div className="relative mt-14 space-y-8 lg:space-y-20 lg:pb-12">
        {/* STICKY CARD 1: Level 1 — Paid Personal AI Assistants & Team Training */}
        <article
          data-testid="sticky-card-level1"
          className="lg:sticky lg:top-20 z-10 grid grid-cols-1 gap-8 rounded-2xl border border-white/[0.16] bg-[#12161E] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.55)] sm:p-7 lg:min-h-[470px] lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-8"
        >
          {/* Left Interactive Role Switcher */}
          <div className="relative overflow-hidden rounded-xl border border-white/[0.18] dusk-fallback-card p-5 lg:col-span-6">
            <img
              src={ASSETS.heroDusk}
              alt=""
              aria-hidden="true"
              width={1376}
              height={768}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left opacity-55"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0D12]/65 via-[#0A0D12]/75 to-[#0A0D12]/94"
            />

            <div className="relative z-10">
              <div
                role="tablist"
                aria-label="Level 1 everyday AI tasks by role"
                className="flex flex-wrap items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-[#0A0D12]/90 p-1.5"
              >
                {LEVEL1_ROLE_EXAMPLES.map((role) => {
                  const selected = role.id === activeRole.id;
                  return (
                    <button
                      key={role.id}
                      id={`level1-tab-${role.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls="level1-role-panel"
                      onClick={() => setActiveRoleId(role.id)}
                      className={`min-h-[36px] flex-1 rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                        selected
                          ? 'border-white bg-white text-[#0A0D12]'
                          : 'border-transparent text-[#D4D4D8] hover:border-white/30 hover:bg-white/[0.08] hover:text-white'
                      }`}
                    >
                      {role.label}
                    </button>
                  );
                })}
              </div>

              <div
                id="level1-role-panel"
                role="tabpanel"
                aria-labelledby={`level1-tab-${activeRole.id}`}
                className="mt-4 flex min-h-[305px] flex-col justify-between rounded-xl border border-white/20 bg-[#0A0D12]/92 p-4 backdrop-blur-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="font-medium text-white">{activeRole.label}</span>
                    <span className="font-mono tabular-nums text-[#E07A48]">
                      {activeRole.weeklyHoursSaved}
                    </span>
                  </div>

                  <ul className="mt-3.5 space-y-2.5">
                    {activeRole.tasks.map((task) => (
                      <li
                        key={task.title}
                        className="rounded-lg border border-white/[0.12] bg-[#161B26]/90 px-3 py-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-white">{task.title}</span>
                          <span className="font-mono text-[10px] tabular-nums text-[#E07A48] shrink-0">
                            {task.beforeAfter}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#D4D4D8]">
                          {task.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-3 flex items-center gap-2 border-t border-white/[0.1] pt-2.5 text-[11px] text-[#A1A1AA]">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#C25E2C]" aria-hidden="true" />
                  <span>{activeRole.workspaceTools}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Copy */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:pr-2">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#A1A1AA]">
              <span className="text-[#E07A48]">Level 01</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-white">
                $20–$200/mo software + optional KCG Sprint
              </span>
            </div>
            <h3 className="heading-tight mt-3 text-[1.6rem] font-medium leading-[1.15] text-white sm:text-[1.95rem]">
              Paid Personal AI Assistants &amp; Team Training
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[#D4D4D8]">
              Use a paid business AI plan ($20–$200/mo directly to Google Workspace Gemini, ChatGPT Business, Claude Team, or Microsoft Copilot) instead of free consumer logins—keeping customer names, invoices, and estimates private and out of public model training.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              Pair it with KCG&apos;s <strong className="font-medium text-white">1-Week AI Launch Sprint + Monthly AI Advisory</strong> when you want self-paced Level 1 adoption backed by live local help.
            </p>
            <div className="mt-7">
              <a
                href="#pricing"
                onClick={() => onSelectPricingGroup?.('training')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0D12] hover:bg-white/90 transition-colors whitespace-nowrap"
              >
                <span>See Training &amp; Launch Sprint</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>

        {/* STICKY CARD 2: Level 2 — 24/7 AI Receptionist & Instant Lead Reply */}
        <article
          data-testid="sticky-card-receptionist"
          className="lg:sticky lg:top-24 z-20 grid grid-cols-1 gap-8 rounded-2xl border border-white/[0.16] bg-[#12161E] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.62)] sm:p-7 lg:min-h-[470px] lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-8"
        >
          {/* Left Dusk Visual UI Panel */}
          <div className="relative overflow-hidden rounded-xl border border-white/[0.18] dusk-fallback-card p-5 lg:col-span-6">
            <img
              src={ASSETS.ctaDusk}
              alt=""
              aria-hidden="true"
              width={1376}
              height={768}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-65"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0D12]/60 via-[#0A0D12]/70 to-[#0A0D12]/92"
            />

            <div className="relative z-10">
              {/* Interactive scenario selector */}
              <div
                role="tablist"
                aria-label="Sample AI Receptionist scenarios"
                className="flex flex-wrap items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-[#0A0D12]/90 p-1.5"
              >
                {RECEPTIONIST_SCENARIOS.map((scenario) => {
                  const selected = scenario.id === activeScenario.id;
                  return (
                    <button
                      key={scenario.id}
                      id={`receptionist-tab-${scenario.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls="receptionist-sample-panel"
                      onClick={() => setActiveScenarioId(scenario.id)}
                      className={`min-h-[34px] rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                        selected
                          ? 'border-white bg-white text-[#0A0D12]'
                          : 'border-transparent text-[#D4D4D8] hover:border-white/30 hover:bg-white/[0.08] hover:text-white'
                      }`}
                    >
                      {scenario.label}
                    </button>
                  );
                })}
              </div>

              {/* Frosted dark chat card */}
              <div
                id="receptionist-sample-panel"
                role="tabpanel"
                aria-labelledby={`receptionist-tab-${activeScenario.id}`}
                className="mt-4 flex min-h-[268px] sm:min-h-[330px] flex-col justify-between rounded-xl border border-white/20 bg-[#0A0D12]/90 p-4 backdrop-blur-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#A1A1AA]">
                    <span className="font-medium text-white">24/7 AI Receptionist (Web &amp; SMS)</span>
                    <span className="font-mono tabular-nums">{activeScenario.time}</span>
                  </div>

                  <div className="mt-3 space-y-2.5">
                    <div className="rounded-lg border border-white/[0.1] bg-white/[0.06] px-3 py-2.5 text-xs leading-relaxed text-[#E4E4E7]">
                      {activeScenario.visitorQuestion}
                    </div>
                    <div className="rounded-lg border border-white/20 bg-[#161B26] px-3 py-2.5 text-xs leading-relaxed text-white">
                      {activeScenario.aiReply}
                    </div>
                  </div>
                </div>

                {/* Warm summary routed to owner */}
                <div className="mt-3.5 border-t border-white/[0.12] pt-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.12em] text-[#E4E4E7]">
                    <span>Owner SMS Summary</span>
                    <span className="text-[#E07A48]">{activeScenario.capturedTag}</span>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#A1A1AA]">
                    {activeScenario.ownerSummary}
                  </p>
                  <p className="mt-2.5 border-t border-white/[0.1] pt-2 font-mono text-[10px] text-[#A1A1AA]">
                    Interactive Sample — No Live API Call · Voice bots off by default
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Copy */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:pr-2">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#A1A1AA]">
              <span className="text-[#E07A48]">Level 02</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-white">$400 setup + $99/mo flat</span>
            </div>
            <h3 className="heading-tight mt-3 text-[1.6rem] font-medium leading-[1.15] text-white sm:text-[1.95rem]">
              24/7 AI Receptionist &amp; Instant Lead Reply
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[#D4D4D8]">
              Answers evening web questions and missed calls with short, plain-English SMS and chat replies grounded in your real hours, service area, and FAQs.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              Voice calling is <strong className="font-medium text-white">100% optional</strong>—we do not drop pushy daytime AI voice bots onto your local callers by default.
            </p>
            <div className="mt-7">
              <a
                href="#pricing"
                onClick={() => onSelectPricingGroup?.('addons')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0D12] hover:bg-white/90 transition-colors whitespace-nowrap"
              >
                <span>See Receptionist Pricing</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>

        {/* STICKY CARD 3: Level 3 — Operations Autopilot */}
        <article
          data-testid="sticky-card-pipeline"
          className="lg:sticky lg:top-28 z-30 grid grid-cols-1 gap-8 rounded-2xl border border-white/[0.16] bg-[#12161E] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.68)] sm:p-7 lg:min-h-[470px] lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-8"
        >
          {/* Left Dusk Visual Board Mockup */}
          <div className="relative overflow-hidden rounded-xl border border-white/[0.18] dusk-fallback-card p-5 lg:col-span-6">
            <img
              src={ASSETS.heroDusk}
              alt=""
              aria-hidden="true"
              width={1376}
              height={768}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-60"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0D12]/60 via-[#0A0D12]/72 to-[#0A0D12]/94"
            />

            <div className="relative z-10">
              {/* Interactive pipeline stage filter */}
              <div
                role="tablist"
                aria-label="Filter Operations Autopilot preview by stage"
                className="flex flex-wrap items-center gap-1 rounded-lg border border-white/25 bg-[#0A0D12]/90 p-1"
              >
                {PIPELINE_STAGES.map((stage) => {
                  const isActive = activeStage === stage;
                  return (
                    <button
                      key={stage}
                      id={`pipeline-tab-${stage.toLowerCase()}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="pipeline-preview-panel"
                      onClick={() => setActiveStage(stage)}
                      className={`min-h-[34px] flex-1 rounded-md border px-2 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                        isActive
                          ? 'border-white bg-white text-[#0A0D12]'
                          : 'border-transparent text-[#D4D4D8] hover:border-white/30 hover:bg-white/[0.08] hover:text-white'
                      }`}
                    >
                      {stage}
                    </button>
                  );
                })}
              </div>

              {/* Stage progress bars */}
              <div
                id="pipeline-preview-panel"
                role="tabpanel"
                aria-labelledby={`pipeline-tab-${activeStage.toLowerCase()}`}
                className="mt-4 min-h-[225px] rounded-xl border border-white/20 bg-[#0A0D12]/90 p-4 backdrop-blur-md"
              >
                <div className="grid grid-cols-4 gap-2">
                  {(['New', 'Quoted', 'Booked', 'Won'] as const).map((stage) => {
                    const highlighted = activeStage === 'All' || activeStage === stage;
                    return (
                      <div key={stage} className="space-y-1.5">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className={highlighted ? 'text-white font-medium' : 'text-[#A1A1AA]'}>
                            {stage}
                          </span>
                          <span className="font-mono tabular-nums text-[#A1A1AA]">
                            {stageCounts[stage]}
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.16]">
                          <div
                            className={`h-full rounded-full transition-opacity duration-200 ${
                              highlighted
                                ? 'bg-gradient-to-r from-[#C25E2C] to-white opacity-100'
                                : 'bg-[#64748B] opacity-55'
                            }`}
                            style={{ width: '100%' }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Active unified SMS/Email thread */}
                <div className="mt-4 border-t border-white/[0.1] pt-3.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      {leadToHighlight.channel === 'SMS' ? (
                        <MessageSquare className="h-3.5 w-3.5 shrink-0 text-[#C25E2C]" aria-hidden="true" />
                      ) : (
                        <Mail className="h-3.5 w-3.5 shrink-0 text-[#C25E2C]" aria-hidden="true" />
                      )}
                      <span className="font-medium text-white truncate">
                        {leadToHighlight.customerName}
                      </span>
                      <span className="text-[#A1A1AA] truncate">
                        · {leadToHighlight.jobSummary}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] tabular-nums text-white shrink-0">
                      {leadToHighlight.estimate}
                    </span>
                  </div>
                  <p className="mt-2 rounded-lg bg-white/[0.06] px-3 py-2 text-[11px] leading-relaxed text-[#E4E4E7]">
                    &ldquo;{leadToHighlight.lastMessage}&rdquo;
                  </p>
                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#A1A1AA]">
                    <span className="inline-flex items-center gap-1.5 text-[#D4D4D8]">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C25E2C]" aria-hidden="true" />
                      {leadToHighlight.autoReply}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Copy */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:pr-2">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#A1A1AA]">
              <span className="text-[#E07A48]">Level 03</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-white">$500 setup + $149/mo flat</span>
            </div>
            <h3 className="heading-tight mt-3 text-[1.6rem] font-medium leading-[1.15] text-white sm:text-[1.95rem]">
              Operations Autopilot
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[#D4D4D8]">
              Keep every text and email in one shared two-way inbox with a four-stage deal board (New → Quoted → Booked → Won), polite dormant quote nudges, and automated Google review requests after completed jobs.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              Respects Oregon HB 3865 quiet hours (8:30 AM–7:30 PM PT) and instant STOP opt-outs automatically.
            </p>
            <div className="mt-7">
              <a
                href="#pricing"
                onClick={() => onSelectPricingGroup?.('addons')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0D12] hover:bg-white/90 transition-colors whitespace-nowrap"
              >
                <span>See Operations Autopilot Pricing</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>

        {/* STICKY CARD 4: Level 4 — Full-Stack Business Growth Systems */}
        <article
          data-testid="sticky-card-level4"
          className="lg:sticky lg:top-32 z-40 grid grid-cols-1 gap-8 rounded-2xl border border-white/[0.16] bg-[#12161E] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.72)] sm:p-7 lg:min-h-[470px] lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-8"
        >
          {/* Left Interactive Capability Tabs */}
          <div className="relative overflow-hidden rounded-xl border border-white/[0.18] dusk-fallback-card p-5 lg:col-span-6">
            <img
              src={ASSETS.bentoDusk}
              alt=""
              aria-hidden="true"
              width={896}
              height={1200}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0D12]/65 via-[#0A0D12]/76 to-[#0A0D12]/94"
            />

            <div className="relative z-10">
              <div
                role="tablist"
                aria-label="Level 4 growth system capabilities"
                className="flex flex-wrap items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-[#0A0D12]/90 p-1.5"
              >
                {LEVEL4_CAPABILITIES.map((cap) => {
                  const selected = cap.id === activeLevel4.id;
                  return (
                    <button
                      key={cap.id}
                      id={`level4-tab-${cap.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls="level4-capability-panel"
                      onClick={() => setActiveLevel4Id(cap.id)}
                      className={`min-h-[34px] rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                        selected
                          ? 'border-white bg-white text-[#0A0D12]'
                          : 'border-transparent text-[#D4D4D8] hover:border-white/30 hover:bg-white/[0.08] hover:text-white'
                      }`}
                    >
                      {cap.label}
                    </button>
                  );
                })}
              </div>

              <div
                id="level4-capability-panel"
                role="tabpanel"
                aria-labelledby={`level4-tab-${activeLevel4.id}`}
                className="mt-4 flex min-h-[290px] flex-col justify-between rounded-xl border border-white/20 bg-[#0A0D12]/92 p-4 backdrop-blur-md"
              >
                <div>
                  <div className="grid grid-cols-2 gap-3 border-b border-white/[0.1] pb-3">
                    {activeLevel4.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#A1A1AA]">
                          {metric.label}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-[#E07A48]">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <h4 className="mt-3.5 text-sm font-medium text-white">
                    {activeLevel4.headline}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#D4D4D8]">
                    {activeLevel4.summary}
                  </p>

                  <ul className="mt-3.5 space-y-2">
                    {activeLevel4.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-[11px] leading-relaxed text-[#D4D4D8]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C25E2C]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Copy */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:pr-2">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#A1A1AA]">
              <span className="text-[#E07A48]">Level 04</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-white">
                Tier 3 Custom · From $2,995 Founding + from $895/mo
              </span>
            </div>
            <h3 className="heading-tight mt-3 text-[1.6rem] font-medium leading-[1.15] text-white sm:text-[1.95rem]">
              Full-Stack Business Growth Systems
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[#D4D4D8]">
              When your team has outgrown scattered spreadsheets and disconnected apps, we connect your website, intake docs, private staff SOP bot, Operations Autopilot, and local SEO reporting into one clean system.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              Built so growing 6–25+ person and multi-location businesses handle higher volume without doubling administrative payroll.
            </p>
            <div className="mt-7">
              <a
                href="#pricing"
                onClick={() => onSelectPricingGroup?.('addons')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0D12] hover:bg-white/90 transition-colors whitespace-nowrap"
              >
                <span>See Tier 3 Scope</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>

        {/* STICKY CARD 5: Scroll-Triggered Weekly Hours Impact Chart */}
        <article
          ref={chartCardRef}
          data-testid="sticky-card-impact-chart"
          className="lg:sticky lg:top-36 z-50 grid grid-cols-1 gap-8 rounded-2xl border border-white/[0.16] bg-[#12161E] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.78)] sm:p-7 lg:min-h-[450px] lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-8"
        >
          {/* Left Animated Impact Comparison Visual */}
          <div className="relative overflow-hidden rounded-xl border border-white/[0.18] dusk-fallback-card p-5 lg:col-span-6">
            <img
              src={ASSETS.ctaDusk}
              alt=""
              aria-hidden="true"
              width={1376}
              height={768}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left opacity-60"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0D12]/62 via-[#0A0D12]/74 to-[#0A0D12]/94"
            />

            <div className="relative z-10 rounded-xl border border-white/20 bg-[#0A0D12]/92 p-5 backdrop-blur-md">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                    Illustrative Weekly Admin Time
                  </p>
                  <p className="heading-tight mt-1 text-xl font-medium text-white">
                    Manual Hours Lost vs. Reclaimed
                  </p>
                </div>
                <span className="font-mono text-[11px] tabular-nums text-[#E07A48]">
                  14 hr/wk manual baseline
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {IMPACT_CHART_LEVELS.map((row) => {
                  const pct = Math.round((row.reclaimedHours / row.manualHoursLost) * 100);
                  return (
                    <div key={row.id}>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-white">
                          {row.level}: <span className="font-normal text-[#D4D4D8]">{row.title}</span>
                        </span>
                        <span className="font-mono tabular-nums text-[#E07A48] shrink-0">
                          +{row.reclaimedHours} hrs/wk
                        </span>
                      </div>
                      <div className="mt-1.5 h-6 w-full overflow-hidden rounded-md border border-white/25 bg-white/[0.06] p-0.5">
                        <div
                          className="flex h-full origin-left items-center justify-end rounded-sm bg-gradient-to-r from-[#C25E2C] to-[#E07A48] pr-2 transition-transform duration-700 ease-out"
                          style={{
                            width: `${pct}%`,
                            transform: chartVisible ? 'scaleX(1)' : 'scaleX(0.08)',
                          }}
                        >
                          <span className="font-mono text-[10px] font-semibold tabular-nums text-[#0A0D12]">
                            {pct}%
                          </span>
                        </div>
                      </div>
                      <p className="mt-1 text-[11px] text-[#A1A1AA]">{row.note}</p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex items-start gap-2 border-t border-white/[0.1] pt-3 text-[11px] leading-relaxed text-[#A1A1AA]">
                <BarChart3 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C25E2C]" aria-hidden="true" />
                <span>
                  Illustrative small-business benchmark based on St. Louis Fed 4+ hr/week personal savings plus missed-call and quote follow-up recovery.
                </span>
              </div>
            </div>
          </div>

          {/* Right Copy */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:pr-2">
            <div className="font-mono text-xs text-[#E07A48]">
              Cumulative Time Reclaimed
            </div>
            <h3 className="heading-tight mt-3 text-[1.6rem] font-medium leading-[1.15] text-white sm:text-[1.95rem]">
              Every level stacks cleanly on the last—no throwaway work.
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[#D4D4D8]">
              You do not have to buy all four levels at once. Start where the hours hurt most—whether that&apos;s evening paperwork at Level 1 or missed phone calls at Level 2—and layer in Operations Autopilot only when your quote volume calls for it.
            </p>
            <div className="mt-7">
              <a
                href="#use-or-skip"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0D12] hover:bg-white/90 transition-colors whitespace-nowrap"
              >
                <span>Compare Use vs. Skip</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
