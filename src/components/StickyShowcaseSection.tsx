import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Flame,
  Lock,
  MessageSquareText,
  PhoneMissed,
  ShieldAlert,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  INSTANT_REPLY_SCENARIOS,
  PATH1_RETAINER_NODES,
  PATH1_ROLE_PRODUCTIVITY,
  PATH1_SPRINT_MILESTONES,
  PATH2_DECAY_POINTS,
  PATH2_HUB_SPOKES,
  PIPELINE_DEMO_LEADS,
} from '../data/showcaseContent';
import {
  computeScroll3DTransform,
  filterLeadsByStage,
  getPipelineStageCounts,
  type GuidePathId,
  type PipelineStage,
} from '../utils/showcaseLogic';
import { Eyebrow } from './BrandMark';

interface StickyShowcaseSectionProps {
  activePath: GuidePathId;
  onSelectPath: (path: GuidePathId) => void;
}

interface Scroll3DCardProps {
  stepNumber: string;
  accent: 'copper' | 'alpine';
  children: React.ReactNode;
}

const Scroll3DCard: React.FC<Scroll3DCardProps> = ({ stepNumber, accent, children }) => {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const [transformStyle, setTransformStyle] = useState<string>('none');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTransformStyle('none');
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = outerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportCenter = window.innerHeight * 0.5;
      const cardCenter = rect.top + rect.height * 0.5;
      const normalized = (cardCenter - viewportCenter) / Math.max(window.innerHeight * 0.75, 1);
      const { rotateXDeg, translateZPx, scale } = computeScroll3DTransform(normalized);
      setTransformStyle(
        `rotateX(${rotateXDeg}deg) translateZ(${translateZPx}px) scale(${scale})`,
      );
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const badgeClass =
    accent === 'copper'
      ? 'border-[#E07A48]/50 bg-[#1B1310] text-[#E07A48]'
      : 'border-[#38BDF8]/50 bg-[#0D1A2B] text-[#38BDF8]';

  const borderHover =
    accent === 'copper'
      ? 'border-[#C25E2C]/35 hover:border-[#E07A48]/60'
      : 'border-[#38BDF8]/30 hover:border-[#38BDF8]/60';

  return (
    <div ref={outerRef} className="perspective-stage relative pl-0 md:pl-14">
      {/* Node marker along vertical 3D track */}
      <div
        aria-hidden="true"
        className={`hidden md:flex absolute left-0 top-8 h-9 w-9 items-center justify-center rounded-full border text-xs font-bold tabular-nums ${badgeClass}`}
      >
        {stepNumber}
      </div>

      <div
        className={`scroll-3d-card rounded-2xl border bg-[#12161E] p-6 shadow-xl sm:p-8 ${borderHover}`}
        style={{ transform: transformStyle }}
      >
        {children}
      </div>
    </div>
  );
};

const PIPELINE_STAGES: readonly PipelineStage[] = ['All', 'New', 'Quoted', 'Booked', 'Won'];

export const StickyShowcaseSection: React.FC<StickyShowcaseSectionProps> = ({
  activePath,
  onSelectPath,
}) => {
  const [selectedRoleId, setSelectedRoleId] = useState<'owner' | 'office-admin' | 'field-tech'>(
    'owner',
  );
  const [selectedReplyId, setSelectedReplyId] = useState<string>(INSTANT_REPLY_SCENARIOS[0].id);
  const [selectedStage, setSelectedStage] = useState<PipelineStage>('All');

  const activeRole =
    PATH1_ROLE_PRODUCTIVITY.find((role) => role.id === selectedRoleId) ??
    PATH1_ROLE_PRODUCTIVITY[0];
  const activeScenario =
    INSTANT_REPLY_SCENARIOS.find((item) => item.id === selectedReplyId) ??
    INSTANT_REPLY_SCENARIOS[0];
  const filteredLeads = filterLeadsByStage(PIPELINE_DEMO_LEADS, selectedStage);
  const stageCounts = getPipelineStageCounts(PIPELINE_DEMO_LEADS);

  const isPath1 = activePath === 'path1';

  return (
    <section
      id="path-journey"
      aria-labelledby="path-journey-heading"
      className="relative border-t border-white/[0.08] bg-[#0A0D12] py-20 sm:py-24"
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
                ? 'Path 1 · Ember Copper Roadmap'
                : 'Path 2 · Alpine Blue Roadmap'}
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
                ? 'Keep your current site. Four clear visual steps take your crew from risky free logins to private business AI habits and a monthly local advisor.'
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
                isPath1
                  ? 'bg-[#B35224] text-white'
                  : 'text-[#D4D4D8] hover:text-white'
              }`}
            >
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Path 1: Team Training</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isPath1}
              onClick={() => onSelectPath('path2')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                !isPath1
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#D4D4D8] hover:text-white'
              }`}
            >
              <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Path 2: Websites &amp; Auto</span>
            </button>
          </div>
        </div>

        {/* Glowing Vertical 3D Track + Stops */}
        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="hidden md:block absolute bottom-8 left-[17px] top-8 w-[2px]"
            style={{
              background: isPath1
                ? 'linear-gradient(180deg, #E07A48 0%, rgba(194,94,44,0.45) 60%, rgba(194,94,44,0.12) 100%)'
                : 'linear-gradient(180deg, #38BDF8 0%, rgba(37,99,235,0.5) 60%, rgba(56,189,248,0.12) 100%)',
            }}
          />

          {isPath1 ? (
            /* ================= PATH 1 (EMBER COPPER) 4 VISUAL STOPS ================= */
            <div className="space-y-8">
              {/* Stop 01: Visual Privacy Comparison */}
              <Scroll3DCard stepNumber="01" accent="copper">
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
                      <span className="rounded-md border border-[#F87171]/40 px-2 py-0.5 text-[11px] font-semibold text-[#FCA5A5]">
                        Skip for Work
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
                      <text x="50" y="37" textAnchor="middle" fill="#D4D4D8" fontSize="10" fontWeight="600">
                        Client Bids
                      </text>
                      <path
                        d="M100 33H204"
                        stroke="#F87171"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                      <path d="M198 28L206 33L198 38" fill="none" stroke="#F87171" strokeWidth="2" />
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
                      <text x="264" y="37" textAnchor="middle" fill="#FCA5A5" fontSize="10" fontWeight="600">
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
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#B35224] px-2.5 py-0.5 text-[11px] font-semibold text-white">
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
                      <text x="50" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600">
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
                      <text x="199" y="31" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
                        Private Vault
                      </text>
                      <text x="199" y="45" textAnchor="middle" fill="#E07A48" fontSize="9" fontWeight="600">
                        Zero Public Training
                      </text>
                      <line
                        x1="264"
                        y1="14"
                        x2="264"
                        y2="52"
                        stroke="#34D399"
                        strokeWidth="2.5"
                      />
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
              </Scroll3DCard>

              {/* Stop 02: Interactive Role Productivity Bar Chart */}
              <Scroll3DCard stepNumber="02" accent="copper">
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
                            active
                              ? 'bg-[#B35224] text-white'
                              : 'text-[#D4D4D8] hover:text-white'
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
                        <span className="tabular-nums font-semibold text-[#E07A48]">
                          {activeRole.afterTotalHrs} hrs
                        </span>
                      </p>
                    </div>
                    <span className="rounded-lg border border-[#E07A48]/45 bg-[#1B1310] px-3 py-1.5 text-xs font-bold tabular-nums text-[#E07A48]">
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
                              <strong className="text-[#E07A48]">{bar.afterHrs}h</strong>
                            </span>
                          </div>
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2">
                              <span className="w-12 text-[11px] text-[#A1A1AA]">Before</span>
                              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/10">
                                <div
                                  className="h-full rounded-full bg-white/35 transition-all duration-500"
                                  style={{ width: `${beforePct}%` }}
                                />
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="w-12 text-[11px] font-semibold text-[#E07A48]">
                                After
                              </span>
                              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/10">
                                <div
                                  className="h-full rounded-full bg-gradient-to-r from-[#C25E2C] to-[#E07A48] transition-all duration-500"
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
              </Scroll3DCard>

              {/* Stop 03: Visual 5-Day Timeline (1-Week AI Launch Sprint) */}
              <Scroll3DCard stepNumber="03" accent="copper">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Eyebrow accent="copper">Stop 03 · 1-Week AI Launch Sprint</Eyebrow>
                  <span className="text-xs font-semibold text-[#E07A48]">
                    ~4–5 live hours total · Zero lost workdays
                  </span>
                </div>
                <h3 className="heading-tight mt-3 text-2xl font-bold text-white">
                  From scattered guesses to a shared Company Prompt Playbook in 5 days.
                </h3>

                <div className="relative mt-7">
                  {/* Horizontal connector line on desktop */}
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
              </Scroll3DCard>

              {/* Stop 04: Visual 4-Node Retainer Loop (Your Monthly AI Department) */}
              <Scroll3DCard stepNumber="04" accent="copper">
                <Eyebrow accent="copper">Stop 04 · Your Monthly AI Department</Eyebrow>
                <h3 className="heading-tight mt-3 text-2xl font-bold text-white">
                  Stay current every month without chasing AI headlines.
                </h3>
                <p className="mt-2 max-w-2xl text-sm text-[#A1A1AA]">
                  Instead of hiring an internal specialist—or falling for another shiny software
                  pitch—your team runs on a steady 4-step monthly rhythm.
                </p>

                <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                  {/* Animated SVG 4-Node Retainer Loop */}
                  <div className="flex justify-center lg:col-span-5">
                    <svg
                      viewBox="0 0 260 260"
                      className="h-60 w-60 max-w-full"
                      role="img"
                      aria-label="4-node monthly advisory loop connecting Monthly 1-Hr Zoom, 1-Page Brief, 1-2 Workflows, and Before You Buy Veto Power"
                    >
                      <circle
                        cx="130"
                        cy="130"
                        r="86"
                        fill="none"
                        stroke="#C25E2C"
                        strokeOpacity="0.4"
                        strokeWidth="2.5"
                        strokeDasharray="6 6"
                        className="animate-dash-flow"
                      />
                      <circle
                        cx="130"
                        cy="130"
                        r="42"
                        fill="#1B1310"
                        stroke="#E07A48"
                        strokeWidth="1.5"
                      />
                      <text
                        x="130"
                        y="126"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="11"
                        fontWeight="700"
                      >
                        Monthly
                      </text>
                      <text
                        x="130"
                        y="141"
                        textAnchor="middle"
                        fill="#E07A48"
                        fontSize="10"
                        fontWeight="600"
                      >
                        AI Rhythm
                      </text>

                      {[
                        { x: 130, y: 44, num: '01', label: '1-Hr Zoom' },
                        { x: 216, y: 130, num: '02', label: '1-Pg Brief' },
                        { x: 130, y: 216, num: '03', label: 'Workflows' },
                        { x: 44, y: 130, num: '04', label: 'Veto Power' },
                      ].map((node) => (
                        <g key={node.num}>
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r="24"
                            fill="#12161E"
                            stroke="#E07A48"
                            strokeWidth="2"
                          />
                          <text
                            x={node.x}
                            y={node.y - 2}
                            textAnchor="middle"
                            fill="#E07A48"
                            fontSize="9.5"
                            fontWeight="800"
                          >
                            {node.num}
                          </text>
                          <text
                            x={node.x}
                            y={node.y + 10}
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize="8"
                            fontWeight="600"
                          >
                            {node.label}
                          </text>
                        </g>
                      ))}
                    </svg>
                  </div>

                  {/* 4 Node Cards */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
                    {PATH1_RETAINER_NODES.map((node) => (
                      <div
                        key={node.step}
                        className="rounded-xl border border-white/[0.12] bg-[#0D1118] p-4"
                      >
                        <span className="text-xs font-bold tabular-nums text-[#E07A48]">
                          {node.step}
                        </span>
                        <h4 className="mt-1.5 text-sm font-bold text-white">{node.title}</h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                          {node.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Scroll3DCard>
            </div>
          ) : (
            /* ================= PATH 2 (ALPINE BLUE) 4 VISUAL STOPS ================= */
            <div className="space-y-8">
              {/* Stop 01: Animated Speed-to-Lead Decay Curve */}
              <Scroll3DCard stepNumber="01" accent="alpine">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Eyebrow accent="alpine">Stop 01 · Why Response Speed Wins Local Jobs</Eyebrow>
                  <span className="text-xs font-semibold text-[#38BDF8]">
                    21× higher qualify odds at 5 min vs. 30 min
                  </span>
                </div>
                <h3 className="heading-tight mt-3 text-2xl font-bold text-white">
                  Speed-to-Lead Decay Curve
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A1A1AA]">
                  Most local callers do not leave a second voicemail. Answering within 60 seconds
                  keeps the job in your queue before they dial shop #2.
                </p>

                <div className="mt-6 rounded-xl border border-white/[0.1] bg-[#0D1118] p-4 sm:p-6">
                  <svg
                    viewBox="0 0 640 220"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Speed-to-lead decay curve showing 100 percent capture odds under 1 minute, 78 percent at 5 minutes, 21 percent at 30 minutes, and 5 percent at the 42-hour small business average"
                  >
                    <defs>
                      <linearGradient id="decayFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
                        <stop offset="100%" stopColor="#2563EB" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>

                    {/* Grid lines */}
                    {[35, 85, 135, 185].map((y) => (
                      <line
                        key={y}
                        x1="46"
                        y1={y}
                        x2="608"
                        y2={y}
                        stroke="rgba(255,255,255,0.08)"
                        strokeDasharray="3 4"
                      />
                    ))}

                    {/* Area under curve */}
                    <path
                      d="M 70 35 C 145 35, 185 68, 240 68 C 310 68, 360 153, 420 153 C 490 153, 535 177, 585 177 L 585 185 L 70 185 Z"
                      fill="url(#decayFill)"
                    />

                    {/* Main curve */}
                    <path
                      d="M 70 35 C 145 35, 185 68, 240 68 C 310 68, 360 153, 420 153 C 490 153, 535 177, 585 177"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />

                    {/* Data points */}
                    {[
                      { x: 70, y: 35, pct: '100%', label: '< 1 min', highlight: true },
                      { x: 240, y: 68, pct: '78%', label: '5 min', highlight: false },
                      { x: 420, y: 153, pct: '21%', label: '30 min', highlight: false },
                      { x: 585, y: 177, pct: '5%', label: '42-hr avg', highlight: false },
                    ].map((pt) => (
                      <g key={pt.label}>
                        {pt.highlight && (
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="13"
                            fill="#38BDF8"
                            fillOpacity="0.22"
                          />
                        )}
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="6"
                          fill={pt.highlight ? '#38BDF8' : '#12161E'}
                          stroke={pt.highlight ? '#FFFFFF' : '#38BDF8'}
                          strokeWidth="2.2"
                        />
                        <text
                          x={pt.x}
                          y={pt.y - 14}
                          textAnchor="middle"
                          fill={pt.highlight ? '#38BDF8' : '#FFFFFF'}
                          fontSize="12"
                          fontWeight="800"
                        >
                          {pt.pct}
                        </text>
                        <text
                          x={pt.x}
                          y="207"
                          textAnchor="middle"
                          fill="#D4D4D8"
                          fontSize="11.5"
                          fontWeight="600"
                        >
                          {pt.label}
                        </text>
                      </g>
                    ))}
                  </svg>

                  <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-4 sm:grid-cols-4">
                    {PATH2_DECAY_POINTS.map((point) => (
                      <div key={point.label} className="text-xs">
                        <span className="font-bold text-white">{point.label}</span>
                        <span className="mt-0.5 block text-[#A1A1AA]">{point.note}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Scroll3DCard>

              {/* Stop 02: Interactive Instant Lead Reply Flow */}
              <Scroll3DCard stepNumber="02" accent="alpine">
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
                    <span>Interactive Sample — No Live API Call</span>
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
                      <span className="inline-flex items-center gap-1.5 font-bold text-[#E07A48]">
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
              </Scroll3DCard>

              {/* Stop 03: Interactive Operations Autopilot Funnel */}
              <Scroll3DCard stepNumber="03" accent="alpine">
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

                  {/* Interactive Stage Filter */}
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
                          : stageCounts[stage];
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

                {/* Visual Funnel Bar Overview */}
                <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {(
                    [
                      { stage: 'New', pct: 100, color: '#38BDF8' },
                      { stage: 'Quoted', pct: 76, color: '#60A5FA' },
                      { stage: 'Booked', pct: 54, color: '#2563EB' },
                      { stage: 'Won', pct: 40, color: '#34D399' },
                    ] as const
                  ).map((item) => (
                    <div
                      key={item.stage}
                      className={`rounded-xl border p-3 transition-colors ${
                        selectedStage === item.stage
                          ? 'border-[#38BDF8] bg-[#0D1A2B]'
                          : 'border-white/[0.1] bg-[#0D1118]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-white">{item.stage}</span>
                        <span className="tabular-nums font-bold text-[#38BDF8]">
                          {stageCounts[item.stage]}
                        </span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${item.pct}%`, backgroundColor: item.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Filtered Inbox Cards */}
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
              </Scroll3DCard>

              {/* Stop 04: Connected Hub Diagram (Tier 3 Full Local Authority) */}
              <Scroll3DCard stepNumber="04" accent="alpine">
                <Eyebrow accent="alpine">Stop 04 · Tier 3 Full Local Authority</Eyebrow>
                <h3 className="heading-tight mt-3 text-2xl font-bold text-white">
                  One Connected Hub for Multi-Location &amp; High-Volume Crews
                </h3>
                <p className="mt-2 max-w-2xl text-sm text-[#A1A1AA]">
                  Instead of duct-taping 10 disconnected subscriptions, Tier 3 wires your website,
                  inbox, private staff SOP bot, document intake, local SEO, and KPIs into one hub.
                </p>

                <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                  {/* Animated Hub & Spoke SVG */}
                  <div className="flex justify-center lg:col-span-5">
                    <svg
                      viewBox="0 0 280 240"
                      className="h-60 w-full max-w-[280px]"
                      role="img"
                      aria-label="Hub and spoke diagram showing KCG Hub connected to 6 core business systems"
                    >
                      {[
                        { x: 54, y: 42, label: 'Website' },
                        { x: 226, y: 42, label: 'Autopilot' },
                        { x: 34, y: 120, label: 'SOP Bot' },
                        { x: 246, y: 120, label: 'Intake' },
                        { x: 54, y: 198, label: 'Local SEO' },
                        { x: 226, y: 198, label: 'KPIs' },
                      ].map((spoke) => (
                        <g key={spoke.label}>
                          <line
                            x1="140"
                            y1="120"
                            x2={spoke.x}
                            y2={spoke.y}
                            stroke="#38BDF8"
                            strokeOpacity="0.55"
                            strokeWidth="2"
                            strokeDasharray="4 4"
                            className="animate-dash-flow"
                          />
                          <rect
                            x={spoke.x - 32}
                            y={spoke.y - 14}
                            width="64"
                            height="28"
                            rx="8"
                            fill="#12161E"
                            stroke="#38BDF8"
                            strokeOpacity="0.65"
                            strokeWidth="1.4"
                          />
                          <text
                            x={spoke.x}
                            y={spoke.y + 4}
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize="9.5"
                            fontWeight="700"
                          >
                            {spoke.label}
                          </text>
                        </g>
                      ))}

                      <circle
                        cx="140"
                        cy="120"
                        r="36"
                        fill="#2563EB"
                        stroke="#38BDF8"
                        strokeWidth="2.5"
                      />
                      <text
                        x="140"
                        y="117"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="11"
                        fontWeight="800"
                      >
                        KCG Hub
                      </text>
                      <text
                        x="140"
                        y="131"
                        textAnchor="middle"
                        fill="#DBEAFE"
                        fontSize="9"
                        fontWeight="600"
                      >
                        Tier 3
                      </text>
                    </svg>
                  </div>

                  {/* 6 Spoke Detail Cards */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
                    {PATH2_HUB_SPOKES.map((spoke) => (
                      <div
                        key={spoke.id}
                        className="rounded-xl border border-white/[0.12] bg-[#0D1118] p-3.5"
                      >
                        <p className="text-sm font-bold text-white">{spoke.label}</p>
                        <p className="mt-1 text-xs text-[#A1A1AA]">{spoke.short}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Scroll3DCard>
            </div>
          )}

          {/* Path Cross-Link Footer */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.12] bg-[#12161E] p-5 sm:flex-row sm:items-center md:ml-14">
            <p className="text-sm text-[#D4D4D8]">
              {isPath1
                ? 'Want to see how KCG builds conversion websites, 60-second lead replies, and visual funnels?'
                : 'Already love your website and just want private paid AI training for your team?'}
            </p>
            <button
              type="button"
              onClick={() => onSelectPath(isPath1 ? 'path2' : 'path1')}
              className={`inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white transition-colors ${
                isPath1
                  ? 'bg-[#2563EB] hover:bg-[#1D4ED8]'
                  : 'bg-[#B35224] hover:bg-[#9E461D]'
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
