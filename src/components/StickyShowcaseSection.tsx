import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Mail, MessageSquare } from 'lucide-react';
import {
  ASSETS,
  PIPELINE_DEMO_LEADS,
  RECEPTIONIST_SCENARIOS,
} from '../data/showcaseContent';
import {
  filterLeadsByStage,
  getPipelineStageCounts,
  type PipelineStage,
} from '../utils/showcaseLogic';
import { Eyebrow } from './BrandMark';

const PIPELINE_STAGES: readonly PipelineStage[] = ['All', 'New', 'Quoted', 'Booked', 'Won'];

export const StickyShowcaseSection: React.FC = () => {
  const [activeScenarioId, setActiveScenarioId] = useState(RECEPTIONIST_SCENARIOS[0].id);
  const [activeStage, setActiveStage] = useState<PipelineStage>('All');
  const [chartVisible, setChartVisible] = useState(false);
  const chartCardRef = useRef<HTMLDivElement | null>(null);

  const activeScenario =
    RECEPTIONIST_SCENARIOS.find((s) => s.id === activeScenarioId) ??
    RECEPTIONIST_SCENARIOS[0];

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
      id="built-for-speed"
      aria-labelledby="built-for-speed-heading"
      className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="max-w-2xl">
        <Eyebrow label="Built For Speed" />
        <h2
          id="built-for-speed-heading"
          className="heading-tight mt-4 text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.12] text-white"
        >
          Two optional add-ons{' '}
          <br />
          engineered to answer first.
        </h2>
      </div>

      {/* Signature CSS position: sticky vertical stack */}
      <div className="relative mt-14 space-y-8 lg:space-y-24 lg:pb-12">
        {/* STICKY CARD 1: 24/7 AI Receptionist */}
        <article
          data-testid="sticky-card-receptionist"
          className="lg:sticky lg:top-24 z-10 grid grid-cols-1 gap-8 rounded-2xl border border-white/[0.16] bg-[#12161E] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.55)] sm:p-7 lg:min-h-[450px] lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-8"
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
                className="mt-4 flex min-h-[268px] sm:min-h-[396px] flex-col justify-between rounded-xl border border-white/20 bg-[#0A0D12]/90 p-4 backdrop-blur-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#A1A1AA]">
                    <span className="font-medium text-white">24/7 AI Receptionist</span>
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
                    Interactive Sample — No Live API Call
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Copy */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:pr-4">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#A1A1AA]">
              <span>Add-On 01</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-white">$400 setup + $99/mo</span>
            </div>
            <h3 className="heading-tight mt-3 text-[1.65rem] font-medium leading-[1.15] text-white sm:text-[2rem]">
              24/7 AI Receptionist
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[#A1A1AA]">
              Trained directly on your real services, hours, service area, and FAQs. It answers late-night questions with plain-spoken accuracy, qualifies the job, and sends you a warm summary so you call back first.
            </p>
            <div className="mt-7">
              <a
                href="#pricing"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0D12] hover:bg-white/90 transition-colors whitespace-nowrap"
              >
                <span>See Receptionist Pricing</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>

        {/* STICKY CARD 2: Lead Pipeline & Two-Way Inbox */}
        <article
          data-testid="sticky-card-pipeline"
          className="lg:sticky lg:top-32 z-20 grid grid-cols-1 gap-8 rounded-2xl border border-white/[0.16] bg-[#12161E] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:p-7 lg:min-h-[450px] lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-8"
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
                aria-label="Filter pipeline preview by stage"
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
                className="mt-4 min-h-[208px] rounded-xl border border-white/20 bg-[#0A0D12]/90 p-4 backdrop-blur-md"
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
                <div className="mt-4 border-t border-white/[0.08] pt-3.5">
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
                  <div className="mt-2 flex items-center justify-between text-[11px] text-[#A1A1AA]">
                    <span className="inline-flex items-center gap-1.5 text-[#D4D4D8]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#C25E2C]" aria-hidden="true" />
                      {leadToHighlight.autoReply}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Copy */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:pr-4">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#A1A1AA]">
              <span>Add-On 02</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-white">$500 setup + $149/mo</span>
            </div>
            <h3 className="heading-tight mt-3 text-[1.65rem] font-medium leading-[1.15] text-white sm:text-[2rem]">
              Lead Pipeline &amp; Two-Way Inbox
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[#A1A1AA]">
              Keep every text and email in one clean thread with a visual New → Quoted → Booked → Won pipeline. Instant missed-call replies and gentle quote nudges run automatically inside Oregon quiet hours.
            </p>
            <div className="mt-7">
              <a
                href="#pricing"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0D12] hover:bg-white/90 transition-colors whitespace-nowrap"
              >
                <span>See Pipeline Pricing</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>

        {/* STICKY CARD 3: Beat the 42-Hour Gap */}
        <article
          ref={chartCardRef}
          data-testid="sticky-card-speed-gap"
          className="lg:sticky lg:top-40 z-30 grid grid-cols-1 gap-8 rounded-2xl border border-white/[0.16] bg-[#12161E] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.75)] sm:p-7 lg:min-h-[450px] lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-8"
        >
          {/* Left Animated Speed Comparison Visual */}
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
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left opacity-65"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0D12]/60 via-[#0A0D12]/72 to-[#0A0D12]/94"
            />

            <div className="relative z-10 rounded-xl border border-white/20 bg-[#0A0D12]/90 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                    First Response Time
                  </p>
                  <p className="heading-tight mt-1 text-2xl font-medium tabular-nums text-white">
                    &lt; 60 sec
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[#E4E4E7] tabular-nums">
                  vs. 24+ hrs typical
                </span>
              </div>

              {/* Animated comparison bar chart */}
              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#A1A1AA]">24+ hr typical reply</span>
                    <span className="font-mono tabular-nums text-[#A1A1AA]">42 hr avg</span>
                  </div>
                  <div className="mt-2 h-8 w-full overflow-hidden rounded-lg border border-white/25 bg-white/[0.06] p-1">
                    <div
                      className="h-full origin-left rounded-md bg-gradient-to-r from-[#475569] to-[#94A3B8] transition-transform duration-1000 ease-out"
                      style={{
                        transform: chartVisible ? 'scaleX(1)' : 'scaleX(0.08)',
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-white">&lt; 60 sec automated reply</span>
                    <span className="font-mono tabular-nums text-white">KCG Add-Ons</span>
                  </div>
                  <div className="mt-2 h-8 w-full overflow-hidden rounded-lg border border-white/30 bg-white/[0.06] p-1">
                    <div
                      className="flex h-full w-[18%] min-w-[54px] origin-left items-center justify-center rounded-md bg-gradient-to-r from-[#E07A48] to-white transition-transform duration-700 ease-out"
                      style={{
                        transform: chartVisible ? 'scaleX(1)' : 'scaleX(0.2)',
                      }}
                    >
                      <span className="font-mono text-[10px] font-semibold text-[#0A0D12]">
                        &lt;60s
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-2.5 border-t border-white/[0.08] pt-3.5 text-[11px] leading-relaxed text-[#A1A1AA]">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C25E2C]" aria-hidden="true" />
                <span>
                  79% of consumers switch to a faster competitor (Invoca 2026 B2C Buyer Experience Report).
                </span>
              </div>
            </div>
          </div>

          {/* Right Copy */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:pr-4">
            <div className="font-mono text-xs text-[#A1A1AA]">
              Speed-to-Lead Advantage
            </div>
            <h3 className="heading-tight mt-3 text-[1.65rem] font-medium leading-[1.15] text-white sm:text-[2rem]">
              Beat the 42-Hour Gap
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[#A1A1AA]">
              Most local inquiries wait over a day for a callback—and by then the homeowner has already hired whoever replied first. Responding in under 60 seconds puts your business at the front of the line without gluing you to your phone.
            </p>
            <div className="mt-7">
              <a
                href="#compare"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0D12] hover:bg-white/90 transition-colors whitespace-nowrap"
              >
                <span>Compare Before &amp; After</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
