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

export interface AddOnPricingSpec {
  id: 'ai-receptionist' | 'operations-autopilot';
  name: string;
  setupFee: number;
  monthlyFee: number;
  billingNote: string;
}

export const LOCKED_ADDON_PRICING: readonly AddOnPricingSpec[] = [
  {
    id: 'ai-receptionist',
    name: '24/7 AI Receptionist',
    setupFee: 400,
    monthlyFee: 99,
    billingNote: 'Flat monthly rate — voice calling 100% optional',
  },
  {
    id: 'operations-autopilot',
    name: 'Operations Autopilot',
    setupFee: 500,
    monthlyFee: 149,
    billingNote: 'Flat monthly rate — unified SMS, email, pipeline & reviews',
  },
] as const;

export const TRAINING_PRICING_SPECS = [
  { id: 'small-team', label: 'Small Team (1–5 people)', sprintFee: 750, monthlyFee: 199 },
  { id: 'growing-team', label: 'Growing Team (6–15 people)', sprintFee: 1495, monthlyFee: 349 },
  { id: 'larger-team', label: 'Larger / Multi-Location (16+ people)', sprintFee: 2495, monthlyFee: 595 },
] as const;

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

export type PricingGroupTab = 'training' | 'addons';

export interface FitRecommendation {
  levelLabel: string;
  title: string;
  typicalCost: string;
  whyItFits: string;
  ctaLabel: string;
  pricingGroup: PricingGroupTab;
}

export interface FitSkipItem {
  title: string;
  reason: string;
}

export interface FitCheckResult {
  summaryHeadline: string;
  startWith: readonly FitRecommendation[];
  skipForNow: readonly FitSkipItem[];
}

/**
 * Pure deterministic evaluator for the 30-Second "What Do You Actually Need?" self-check.
 * Always recommends the leanest practical starting point and calls out what to skip.
 */
export function evaluateFitCheck(answers: FitCheckAnswers): FitCheckResult {
  const { teamSize, headache, comfort } = answers;
  const isSmallOrSolo = teamSize === 'solo' || teamSize === 'small-2-5';
  const isGrowing = teamSize === 'growing-6-15';
  const isLarger = teamSize === 'larger-16-plus';

  const level1Training: FitRecommendation = isLarger
    ? {
        levelLabel: 'Level 1 · Team Rollout',
        title: 'Paid Business AI Plan + Multi-Department Launch Sprint',
        typicalCost: '$20–$200/mo software + from $2,495 sprint / from $595/mo',
        whyItFits:
          'Gets every department onto private business AI accounts with split-department workshops and clear rules on client data.',
        ctaLabel: 'See Training Pricing',
        pricingGroup: 'training',
      }
    : isGrowing
      ? {
          levelLabel: 'Level 1 · Recommended for 6–15 Staff',
          title: 'Paid Business AI Plan + Growing Team Launch Sprint',
          typicalCost: '$20–$200/mo software + $1,495 sprint / $349/mo advisory',
          whyItFits:
            'Trains your managers and AI champions on real estimates, PDFs, and emails in one week without pulling everyone off the floor all day.',
          ctaLabel: 'See Team Training',
          pricingGroup: 'training',
        }
      : {
          levelLabel: 'Level 1 · Start Lean',
          title: 'Paid Personal AI Plan + Small Team Launch Sprint',
          typicalCost: '$20–$200/mo software + $750 sprint (optional $199/mo)',
          whyItFits:
            'Keeps company and client info out of public model training while turning messy voice notes, PDFs, and client emails into 10-minute tasks.',
          ctaLabel: 'See Small Team Sprint',
          pricingGroup: 'training',
        };

  const level2Receptionist: FitRecommendation = {
    levelLabel: 'Level 2 · Lead Capture',
    title: '24/7 AI Receptionist & Instant Lead Reply',
    typicalCost: '$400 setup + $99/mo flat',
    whyItFits:
      'Answers after-hours web questions and sends plain-English missed-call replies in under 60 seconds—with voice bots kept off unless you ask.',
    ctaLabel: 'See Receptionist Details',
    pricingGroup: 'addons',
  };

  const level3Autopilot: FitRecommendation = {
    levelLabel: 'Level 3 · Pipeline & Follow-Up',
    title: 'Operations Autopilot',
    typicalCost: '$500 setup + $149/mo flat',
    whyItFits:
      'Puts every text, email, dormant quote nudge, and Google review request in one board so good bids stop disappearing in personal phones.',
    ctaLabel: 'See Operations Autopilot',
    pricingGroup: 'addons',
  };

  const level4Authority: FitRecommendation = {
    levelLabel: 'Level 4 · Connected Growth System',
    title: 'Tier 3 — Full Local Authority',
    typicalCost: 'From $2,995 Founding Setup + from $895/mo',
    whyItFits:
      'Connects your site, intake docs, staff SOP lookup, Operations Autopilot, and local SEO KPIs into one system so you scale without doubling admin payroll.',
    ctaLabel: 'See Full System Scope',
    pricingGroup: 'addons',
  };

  const startWith: FitRecommendation[] = [];
  const skipForNow: FitSkipItem[] = [];
  let summaryHeadline = 'Start with practical daily habits before buying heavy software.';

  if (headache === 'admin-paperwork') {
    startWith.push(level1Training);
    if (!isSmallOrSolo && comfort === 'connected-systems') {
      startWith.push(level3Autopilot);
      summaryHeadline = 'Fix daily paperwork first, then connect follow-up across the team.';
    } else {
      summaryHeadline = 'Keep it simple: a private paid AI plan and real team workflows will pay off fastest.';
    }
    skipForNow.push(
      {
        title: 'Skip autonomous AI cold-calling bots',
        reason: 'They sound pushy, annoy local customers, and do nothing to cut your evening admin work.',
      },
      {
        title: 'Skip building custom software right now',
        reason: 'Wait until your team uses a $20/seat paid business AI plan consistently every week.',
      },
    );
    if (isSmallOrSolo || comfort === 'dead-simple') {
      skipForNow.push({
        title: 'Skip complex enterprise CRMs',
        reason: 'Heavy 40-tab CRMs create more data entry than they save when you just need cleaner estimates and replies.',
      });
    }
  } else if (headache === 'missed-calls') {
    startWith.push(level2Receptionist);
    if (comfort === 'connected-systems' && !isSmallOrSolo) {
      startWith.push(level3Autopilot);
      summaryHeadline = 'Stop losing calls on the job, and route every reply straight into one team inbox.';
    } else {
      startWith.push(level1Training);
      summaryHeadline = 'Catch every missed call automatically, and save hours on back-office writing.';
    }
    skipForNow.push(
      {
        title: 'Skip pushy daytime AI voice bots',
        reason: 'Local callers prefer a quick, honest text or real callback over getting trapped in a synthetic phone tree.',
      },
      {
        title: 'Skip full custom dashboards for now',
        reason: 'Fix the front-door lead leak first before spending thousands on multi-system reporting.',
      },
    );
    if (isSmallOrSolo) {
      skipForNow.push({
        title: 'Skip multi-department software rollouts',
        reason: 'You do not need enterprise seat licenses when one clean inbox and instant text-back solves the leak.',
      });
    }
  } else if (headache === 'dropped-quotes') {
    startWith.push(level3Autopilot);
    if (comfort === 'dead-simple' && isSmallOrSolo) {
      startWith.push(level1Training);
      summaryHeadline = 'Put every quote in one four-stage board and let polite follow-ups run on schedule.';
    } else if (isLarger && comfort === 'connected-systems') {
      startWith.push(level4Authority);
      summaryHeadline = 'Unify quote tracking now and connect intake, SOPs, and reporting across locations.';
    } else {
      startWith.push(level2Receptionist);
      summaryHeadline = 'Capture leads fast and keep every quote moving from New to Won in one inbox.';
    }
    skipForNow.push(
      {
        title: 'Skip bloated enterprise CRMs',
        reason: 'If nobody updates a 15-field form in the truck, the data rots in a month. Stick to four plain stages.',
      },
      {
        title: 'Skip AI social media auto-posters',
        reason: 'Generic daily AI posts rarely bring local jobs—following up on the quotes already in your inbox pays immediately.',
      },
    );
    if (comfort !== 'connected-systems') {
      skipForNow.push({
        title: 'Skip custom API integrations for now',
        reason: 'Master one unified SMS/email inbox before wiring together five different apps.',
      });
    }
  } else {
    // scaling-ops
    startWith.push(level1Training);
    if (isLarger || (isGrowing && comfort === 'connected-systems')) {
      startWith.push(level4Authority);
      summaryHeadline = 'Standardize how your staff uses AI, then connect your core intake, SOPs, and KPIs.';
    } else {
      startWith.push(level3Autopilot);
      summaryHeadline = 'Get everyone on the same playbook first, then automate follow-up and reviews.';
    }
    skipForNow.push(
      {
        title: 'Skip free consumer AI accounts for staff',
        reason: 'Free tiers can train on pasted customer invoices and estimates—always use a paid business workspace.',
      },
      {
        title: 'Skip one-off "AI magic" tool subscriptions',
        reason: 'Most small businesses already juggle 10 disconnected apps; adding random shiny tools slows teams down.',
      },
    );
    if (comfort === 'dead-simple') {
      skipForNow.push({
        title: 'Skip full-stack custom automation on Day 1',
        reason: 'Run a 1-week team sprint first so your managers know which bottlenecks are actually worth automating.',
      });
    }
  }

  return {
    summaryHeadline,
    startWith: startWith.slice(0, 2),
    skipForNow: skipForNow.slice(0, 3),
  };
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

/**
 * Smooth cubic ease-out curve for scroll-triggered stat count-ups.
 */
export function easeOutCubic(progress: number): number {
  const clamped = Math.min(1, Math.max(0, progress));
  return 1 - Math.pow(1 - clamped, 3);
}

/**
 * Interpolates a display metric from 0 to target using easeOutCubic.
 */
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

/**
 * Formats an interpolated stat value with its unit suffix (e.g. "33%", "82%", "78%").
 */
export function formatStatDisplay(value: number, suffix: string): string {
  return `${value}${suffix}`;
}

/**
 * Oregon HB 3865 quiet-hours guard for automated promotional/follow-up SMS:
 * Permitted daytime window is 8:30 AM to 7:30 PM PT (510..1169 minutes).
 * Anything before 8:30 AM or at/after 7:30 PM PT is within quiet hours.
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

/**
 * Determines whether an automated follow-up SMS may send immediately,
 * must queue until 8:30 AM PT, or must remain permanently suppressed on STOP.
 */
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

/**
 * Filters pipeline leads by stage while preserving deterministic order.
 */
export function filterLeadsByStage(
  leads: readonly PipelineLead[],
  stage: PipelineStage,
): PipelineLead[] {
  if (stage === 'All') {
    return [...leads];
  }
  return leads.filter((lead) => lead.stage === stage);
}

/**
 * Computes exact per-stage lead counts for pipeline stage progress bars.
 */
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

/**
 * Toggles an accordion FAQ item open or closed.
 */
export function toggleFaqSelection(
  currentOpenId: string | null,
  clickedId: string,
): string | null {
  return currentOpenId === clickedId ? null : clickedId;
}

/**
 * Formats USD integer pricing consistently (e.g., 400 -> "$400").
 */
export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}
