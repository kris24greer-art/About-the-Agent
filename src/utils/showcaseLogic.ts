export type GuidePathId = 'path1' | 'path2';

export type PipelineStage = 'All' | 'New' | 'Quoted' | 'Booked' | 'Won';

export interface PipelineLead {
  id: string;
  customerName: string;
  jobSummary: string;
  channel: 'SMS' | 'Email';
  timestamp: string;
  stage: Exclude<PipelineStage, 'All'>;
  estimate: string;
  lastMessage: string;
  autoReply: string;
}

export const PATH1_TRAINING_SPECS = [
  { id: 'small-team', label: 'Small Team (1–5 people)', sprintFee: 750, monthlyFee: 199 },
  { id: 'growing-team', label: 'Growing Team (6–15 people)', sprintFee: 1495, monthlyFee: 349 },
  { id: 'larger-team', label: 'Larger / Multi-Location (16+ people)', sprintFee: 2495, monthlyFee: 595 },
] as const;

export const PATH2_WEBSITE_AUTOMATION_SPECS = [
  {
    id: 'tier-1-essential',
    name: 'Tier 1 — Essential Website',
    standardSetup: 1295,
    foundingSetup: 495,
    monthlyFee: 149,
  },
  {
    id: 'tier-2-growth',
    name: 'Tier 2 — Growth Website + Instant Lead Reply',
    standardSetup: 1995,
    foundingSetup: 995,
    monthlyFee: 349,
  },
  {
    id: 'operations-autopilot',
    name: 'Operations Autopilot (Optional Add-On)',
    standardSetup: 500,
    foundingSetup: 500,
    monthlyFee: 149,
  },
  {
    id: 'tier-3-authority',
    name: 'Tier 3 — Full Local Authority (Custom)',
    standardSetup: 3995,
    foundingSetup: 2995,
    monthlyFee: 895,
  },
] as const;

export const CLIENT_BUNDLE_PERK = {
  sprintDiscount: 250,
  smallTeamMonthlyRegular: 199,
  smallTeamMonthlyBundled: 149,
} as const;

export type TeamSizeOption = 'solo' | 'small-2-5' | 'growing-6-15' | 'larger-16-plus';
export type DailyHeadacheOption =
  | 'admin-paperwork'
  | 'missed-calls'
  | 'dropped-quotes'
  | 'scaling-ops';
export type TechComfortOption = 'dead-simple' | 'basic-apps' | 'connected-systems';

export interface FitCheckAnswers {
  teamSize: TeamSizeOption;
  headache: DailyHeadacheOption;
  comfort: TechComfortOption;
}

export interface FitBadgeItem {
  label: string;
  detail: string;
}

export interface FitCheckResult {
  recommendedPath: GuidePathId;
  recommendedPathTitle: string;
  summaryHeadline: string;
  useRightNow: readonly FitBadgeItem[];
  skipForNow: readonly FitBadgeItem[];
}

/**
 * Pure deterministic evaluator for the 30-Second Visual Fit Check.
 * Routes businesses cleanly to Path 1 (Team AI Training) or Path 2 (Websites & Automation),
 * highlighting what to use right now and what to skip for now.
 */
export function evaluateFitCheck(answers: FitCheckAnswers): FitCheckResult {
  const { teamSize, headache, comfort } = answers;
  const isSmallOrSolo = teamSize === 'solo' || teamSize === 'small-2-5';
  const isLarger = teamSize === 'larger-16-plus';

  if (headache === 'admin-paperwork') {
    const sprintTier = isLarger
      ? 'Multi-Department Launch Sprint (from $2,495 + from $595/mo)'
      : teamSize === 'growing-6-15'
        ? 'Growing Team Launch Sprint ($1,495 + $349/mo)'
        : 'Small Team Launch Sprint ($750 + $199/mo)';

    return {
      recommendedPath: 'path1',
      recommendedPathTitle: 'Path 1 · AI Team Training & Monthly Advisory',
      summaryHeadline:
        'Keep your current site. Start with private paid AI accounts and hands-on team workflows.',
      useRightNow: [
        {
          label: 'Paid Business AI Plan ($20–$200/mo)',
          detail: 'Keeps client names, estimates, and invoices private and out of public training.',
        },
        {
          label: sprintTier,
          detail: 'Trains your crew on real voice-to-estimate, PDF summary, and reply habits in 1 week.',
        },
      ],
      skipForNow: [
        {
          label: 'Full website rebuild',
          detail: 'Do not rebuild a working site when evening paperwork is your main bottleneck.',
        },
        {
          label: 'Autonomous AI cold-calling bots',
          detail: 'Pushy voice bots annoy local customers and save zero office admin time.',
        },
        {
          label: 'Complex enterprise CRMs',
          detail: 'Wait until your team uses a $20/seat paid AI plan consistently each week.',
        },
      ],
    };
  }

  if (headache === 'missed-calls') {
    return {
      recommendedPath: 'path2',
      recommendedPathTitle: 'Path 2 · Done-For-You Websites & Automation',
      summaryHeadline:
        'Stop losing calls on the job with a conversion site and 60-second Instant Lead Reply.',
      useRightNow: [
        {
          label: 'Tier 2 — Growth Website + Instant Lead Reply',
          detail: 'Answers missed calls and web forms in under 60 seconds with plain-English SMS (voice bots OFF).',
        },
        {
          label: isSmallOrSolo
            ? 'Paid Personal AI Plan ($20/mo)'
            : 'Operations Autopilot Add-On (+$149/mo)',
          detail: isSmallOrSolo
            ? 'Clean up job notes and quotes between stops without adding complex apps.'
            : 'Keep every missed-call text and email reply inside one shared team inbox.',
        },
      ],
      skipForNow: [
        {
          label: 'Pushy daytime AI voice bots',
          detail: 'Local callers prefer a fast, honest text or real callback over a synthetic voice menu.',
        },
        {
          label: 'Custom multi-location dashboards',
          detail: 'Plug the missed-call leak first before investing in executive reporting.',
        },
      ],
    };
  }

  if (headache === 'dropped-quotes') {
    return {
      recommendedPath: 'path2',
      recommendedPathTitle: 'Path 2 · Done-For-You Websites & Automation',
      summaryHeadline:
        'Put every open quote in one visual funnel so polite follow-ups run automatically.',
      useRightNow: [
        {
          label: 'Operations Autopilot ($500 setup + $149/mo)',
          detail: 'Visual New → Quoted → Booked → Won pipeline, unified SMS/email inbox, and dormant quote revival.',
        },
        {
          label:
            isLarger && comfort === 'connected-systems'
              ? 'Tier 3 — Full Local Authority'
              : 'Tier 2 — Growth Website + Instant Lead Reply',
          detail:
            isLarger && comfort === 'connected-systems'
              ? 'Connects multi-location intake, SOP lookup, and executive KPIs under one roof.'
              : 'Pairs instant lead capture with quote nudges and automated Google review requests.',
        },
      ],
      skipForNow: [
        {
          label: 'Bloated 40-tab enterprise CRMs',
          detail: 'If field staff will not update it from the truck, stick to four clean deal stages.',
        },
        {
          label: 'AI social media auto-posters',
          detail: 'Following up on quotes already in your inbox pays back far faster than daily generic posts.',
        },
      ],
    };
  }

  // scaling-ops
  const recommendPath2 = comfort === 'connected-systems' && isLarger;
  if (recommendPath2) {
    return {
      recommendedPath: 'path2',
      recommendedPathTitle: 'Path 2 · Done-For-You Websites & Automation',
      summaryHeadline:
        'Connect your website, Operations Autopilot, internal SOP bot, and KPI dashboard.',
      useRightNow: [
        {
          label: 'Tier 3 — Full Local Authority (Custom)',
          detail: 'Ties multi-location intake, Staff SOP/Pricing Bot, Operations Autopilot, and local SEO together.',
        },
        {
          label: 'Client Bundle Perk: $250 Off Launch Sprint',
          detail: 'Layer Path 1 team training at a client discount so staff actually use the new tools.',
        },
      ],
      skipForNow: [
        {
          label: 'Free consumer AI logins for staff',
          detail: 'Free tiers risk exposing private customer records to public model training.',
        },
        {
          label: '10 disconnected single-purpose apps',
          detail: 'Consolidate into one connected hub instead of paying for overlapping subscriptions.',
        },
      ],
    };
  }

  return {
    recommendedPath: 'path1',
    recommendedPathTitle: 'Path 1 · AI Team Training & Monthly Advisory',
    summaryHeadline:
      'Get managers and staff on one shared AI playbook before wiring complex custom systems.',
    useRightNow: [
      {
        label:
          teamSize === 'growing-6-15'
            ? 'Growing Team Launch Sprint ($1,495 + $349/mo)'
            : isLarger
              ? 'Multi-Department Launch Sprint (from $2,495 + from $595/mo)'
              : 'Small Team Launch Sprint ($750 + $199/mo)',
        detail: 'Live hands-on team workshops + Company Prompt Playbook + monthly AI updates.',
      },
      {
        label: 'Paid Business AI Workspace ($20–$200/mo)',
        detail: 'Standardizes company prompts and keeps sensitive estimates inside a private vault.',
      },
    ],
    skipForNow: [
      {
        label: 'Custom software builds on Day 1',
        detail: 'Run a 1-week sprint first so managers know which bottlenecks are truly worth automating.',
      },
      {
        label: 'Random shiny AI subscriptions',
        detail: 'Use KCG "Before You Buy" veto power instead of stacking 10 disconnected apps.',
      },
    ],
  };
}

/**
 * Computes subtle 3D CSS perspective transform values from a card's normalized viewport offset (-1..1).
 * Keeps tilts restrained (max ±3.5deg rotateX) so text stays razor-sharp and scroll stays native.
 */
export function computeScroll3DTransform(normalizedOffset: number): {
  rotateXDeg: number;
  translateZPx: number;
  scale: number;
} {
  const clamped = Math.max(-1, Math.min(1, normalizedOffset));
  const absOffset = Math.abs(clamped);
  const rotateXDeg = Number((-clamped * 3.2).toFixed(2));
  const translateZPx = Number((-absOffset * 18).toFixed(1));
  const scale = Number((1 - absOffset * 0.025).toFixed(4));
  return { rotateXDeg, translateZPx, scale };
}

export interface LiquidConduitState {
  fillProgress: number;
  ignitedStops: readonly boolean[];
}

export const DEFAULT_STOP_THRESHOLDS = [0.06, 0.34, 0.62, 0.88] as const;

/**
 * Maps container scroll position inside the viewport to a clamped 0..1 liquid fill ratio
 * and determines which junction rings have been ignited by the flowing liquid column.
 */
export function computeLiquidConduitState(
  containerTop: number,
  containerHeight: number,
  viewportHeight: number,
  thresholds: readonly number[] = DEFAULT_STOP_THRESHOLDS,
): LiquidConduitState {
  const safeHeight = Math.max(containerHeight, 1);
  const triggerLine = viewportHeight * 0.56;
  const raw = (triggerLine - containerTop) / (safeHeight * 0.86);
  const fillProgress = Math.max(0, Math.min(1, Number(raw.toFixed(4))));
  const ignitedStops = thresholds.map((threshold) => fillProgress >= threshold);
  return { fillProgress, ignitedStops };
}

export interface FunnelStageMetric {
  stage: Exclude<PipelineStage, 'All'>;
  count: number;
  widthPercent: number;
}

/**
 * Computes honest proportional bar widths strictly from real lead counts.
 */
export function getPipelineFunnelMetrics(
  counts: Record<Exclude<PipelineStage, 'All'>, number>,
): FunnelStageMetric[] {
  const stages: readonly Exclude<PipelineStage, 'All'>[] = ['New', 'Quoted', 'Booked', 'Won'];
  const maxCount = Math.max(1, ...stages.map((s) => counts[s]));
  return stages.map((stage) => ({
    stage,
    count: counts[stage],
    widthPercent: Math.round((counts[stage] / maxCount) * 100),
  }));
}

export interface ContactCheckFormValues {
  name: string;
  businessAndTeam: string;
  biggestTimeWaster: string;
}

export interface ContactCheckFormErrors {
  name?: string;
  businessAndTeam?: string;
  biggestTimeWaster?: string;
}

export function validateContactCheckForm(
  values: ContactCheckFormValues,
): ContactCheckFormErrors {
  const errors: ContactCheckFormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (values.businessAndTeam.trim().length < 2) {
    errors.businessAndTeam = 'Share your business name and approximate team size.';
  }
  if (values.biggestTimeWaster.trim().length < 8) {
    errors.biggestTimeWaster = 'Tell us briefly what eats up the most time each week.';
  }
  return errors;
}

export function isContactCheckValid(errors: ContactCheckFormErrors): boolean {
  return !errors.name && !errors.businessAndTeam && !errors.biggestTimeWaster;
}

export function easeOutCubic(progress: number): number {
  const clamped = Math.min(1, Math.max(0, progress));
  return 1 - Math.pow(1 - clamped, 3);
}

export function interpolateStatValue(
  target: number,
  rawProgress: number,
  decimals = 0,
): number {
  const eased = easeOutCubic(rawProgress);
  const value = target * eased;
  if (decimals <= 0) {
    return Math.round(value);
  }
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

export function formatStatDisplay(value: number, suffix: string): string {
  return `${value}${suffix}`;
}

/**
 * Oregon HB 3865 quiet-hours guard for automated follow-up SMS:
 * Permitted daytime window is 8:30 AM to 7:30 PM PT (510..1169 minutes).
 */
export function isWithinOregonQuietHours(
  localHour24: number,
  localMinute = 0,
): boolean {
  const normalizedHour = ((Math.floor(localHour24) % 24) + 24) % 24;
  const normalizedMinute = Math.min(59, Math.max(0, Math.floor(localMinute)));
  const totalMinutes = normalizedHour * 60 + normalizedMinute;
  return totalMinutes < 8 * 60 + 30 || totalMinutes >= 19 * 60 + 30;
}

export type SmsDispatchDecision = 'blocked-stop' | 'queued-quiet-hours' | 'send-now';

export function getSmsDispatchDecision(
  localHour24: number,
  recipientOptedOut: boolean,
  localMinute = 0,
): SmsDispatchDecision {
  if (recipientOptedOut) {
    return 'blocked-stop';
  }
  if (isWithinOregonQuietHours(localHour24, localMinute)) {
    return 'queued-quiet-hours';
  }
  return 'send-now';
}

export function filterLeadsByStage(
  leads: readonly PipelineLead[],
  stage: PipelineStage,
): PipelineLead[] {
  if (stage === 'All') {
    return [...leads];
  }
  return leads.filter((lead) => lead.stage === stage);
}

export function getPipelineStageCounts(
  leads: readonly PipelineLead[],
): Record<Exclude<PipelineStage, 'All'>, number> {
  const counts: Record<Exclude<PipelineStage, 'All'>, number> = {
    New: 0,
    Quoted: 0,
    Booked: 0,
    Won: 0,
  };
  for (const lead of leads) {
    counts[lead.stage] += 1;
  }
  return counts;
}

export function toggleFaqSelection(
  currentOpenId: string | null,
  clickedId: string,
): string | null {
  return currentOpenId === clickedId ? null : clickedId;
}

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

/**
 * Maps an editorial band's top edge and height inside the viewport to a 0..1 reveal ratio.
 */
export function computeManifestoScrollProgress(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number,
): number {
  const safeViewport = Math.max(viewportHeight, 1);
  const startTop = safeViewport * 0.88;
  const endTop = safeViewport * 0.22 - Math.min(rectHeight * 0.25, 160);
  const span = Math.max(startTop - endTop, 1);
  const raw = (startTop - rectTop) / span;
  return Math.max(0, Math.min(1, Number(raw.toFixed(4))));
}

/**
 * Returns a 0..1 illumination intensity for a single word inside the scroll-illuminated manifesto.
 */
export function computeWordIllumination(
  wordIndex: number,
  totalWords: number,
  progress: number,
): number {
  const safeTotal = Math.max(totalWords, 1);
  const clampedProgress = Math.max(0, Math.min(1, progress));
  const wordStart = (wordIndex / safeTotal) * 0.82;
  const wordWindow = Math.max(0.18, 2.2 / safeTotal);
  const raw = (clampedProgress - wordStart) / wordWindow;
  return Math.max(0, Math.min(1, Number(raw.toFixed(3))));
}

export interface OpticalDofCardState {
  translateZPx: number;
  translateYPx: number;
  rotateXDeg: number;
  blurPx: number;
  opacity: number;
}

/**
 * Computes staggered 3D Z-depth and optical depth-of-field blur for the 4 preview artifact cards.
 * Outer cards sit recessed and gently blurred until scroll focus pulls all 4 into sharp alignment.
 */
export function computeOpticalDofCardState(
  cardIndex: number,
  totalCards: number,
  focusProgress: number,
): OpticalDofCardState {
  const clamped = Math.max(0, Math.min(1, focusProgress));
  const eased = easeOutCubic(clamped);
  const remaining = 1 - eased;
  const centerIndex = (Math.max(totalCards, 1) - 1) / 2;
  const distFromCenter = Math.abs(cardIndex - centerIndex);
  const depthFactor = 0.45 + distFromCenter * 0.55;

  return {
    translateZPx: Number((-72 * depthFactor * remaining).toFixed(1)),
    translateYPx: Number((26 * depthFactor * remaining).toFixed(1)),
    rotateXDeg: Number((5.5 * depthFactor * remaining).toFixed(2)),
    blurPx: Number((Math.min(3.2, 2.6 * distFromCenter) * remaining).toFixed(2)),
    opacity: Number((1 - 0.36 * depthFactor * remaining).toFixed(3)),
  };
}
