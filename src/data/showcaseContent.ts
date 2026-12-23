import type {
  DailyHeadacheOption,
  PipelineLead,
  TeamSizeOption,
  TechComfortOption,
} from '../utils/showcaseLogic';
import heroDuskImg from '../assets/images/hero_dusk_ridge.webp';
import bentoDuskImg from '../assets/images/bento_dusk_portrait.webp';
import ctaDuskImg from '../assets/images/cta_dusk_horizon.webp';

export const ASSETS = {
  heroDusk: heroDuskImg,
  bentoDusk: bentoDuskImg,
  ctaDusk: ctaDuskImg,
} as const;

export const CONTACT_LINKS = {
  mainSite: 'https://kcgconsultingor.com',
  contactSection: 'https://kcgconsultingor.com/#contact',
  ownerName: 'Kris Greer',
  companyName: 'KCG Consulting',
  guideName: 'KCG AI Field Guide',
  phoneHref: 'tel:+15414145546',
  phoneDisplay: '(541) 414-5546',
  email: 'Kris@kcgconsultingor.com',
  location: 'Central Point, OR',
} as const;

export interface ProofStat {
  id: 'productive-hour' | 'workforce-growth' | 'lack-setup-help' | 'walk-away-missed-call';
  target: number;
  suffix: string;
  metricLabel: string;
  summary: string;
  sourceLabel: string;
  sourceUrl: string;
}

export const PROOF_STATS: readonly ProofStat[] = [
  {
    id: 'productive-hour',
    target: 33,
    suffix: '%',
    metricLabel: 'faster per AI hour',
    summary: '39.2% U.S. worker adoption by Q2 2026 · 33.5% of daily users save 4+ hrs/week.',
    sourceLabel: 'St. Louis Fed / FRED',
    sourceUrl: 'https://fred.stlouisfed.org/blog/2026/08/does-generative-ai-save-time-at-work',
  },
  {
    id: 'workforce-growth',
    target: 82,
    suffix: '%',
    metricLabel: 'grew their team',
    summary: '58% of U.S. small businesses use AI · 82% of AI-using SMBs increased headcount.',
    sourceLabel: 'U.S. Chamber of Commerce',
    sourceUrl:
      'https://www.uschamber.com/technology/empowering-small-business-the-impact-of-technology-on-u-s-small-business',
  },
  {
    id: 'lack-setup-help',
    target: 54,
    suffix: '%',
    metricLabel: 'lack setup help',
    summary: 'Average SMB juggles 10 disconnected apps · 85% say AI keeps them competitive.',
    sourceLabel: 'Salesforce SMB Trends (Dec 2026)',
    sourceUrl: 'https://www.salesforce.com/news/stories/smb-ai-trends/',
  },
  {
    id: 'walk-away-missed-call',
    target: 78,
    suffix: '%',
    metricLabel: 'walk away after a missed call',
    summary: 'Only 56% of calls answered live (Invoca 2026) · 42-hr average web reply lag (HBR).',
    sourceLabel: 'Vendasta / CallRail / HBR',
    sourceUrl: 'https://www.vendasta.com/blog/lead-response-time/',
  },
];

export const FIT_CHECK_TEAM_OPTIONS: readonly {
  value: TeamSizeOption;
  label: string;
}[] = [
  { value: 'solo', label: 'Just Me (Solo)' },
  { value: 'small-2-5', label: 'Small Team (2–5)' },
  { value: 'growing-6-15', label: 'Growing Team (6–15)' },
  { value: 'larger-16-plus', label: 'Larger / Multi-Location (16+)' },
];

export const FIT_CHECK_HEADACHE_OPTIONS: readonly {
  value: DailyHeadacheOption;
  label: string;
}[] = [
  { value: 'admin-paperwork', label: 'Emails, estimates & paperwork' },
  { value: 'missed-calls', label: 'Missing calls while working' },
  { value: 'dropped-quotes', label: 'Quotes falling through the cracks' },
  { value: 'scaling-ops', label: 'Scaling ops & staff training' },
];

export const FIT_CHECK_COMFORT_OPTIONS: readonly {
  value: TechComfortOption;
  label: string;
}[] = [
  { value: 'dead-simple', label: 'Keep it dead simple' },
  { value: 'basic-apps', label: 'Comfortable with basic apps' },
  { value: 'connected-systems', label: 'Ready for connected systems' },
];

/* ================= PATH 1 (EMBER COPPER) VISUAL DATA ================= */

export interface RoleProductivityData {
  id: 'owner' | 'office-admin' | 'field-tech';
  label: string;
  weeklyHoursSaved: string;
  beforeTotalHrs: number;
  afterTotalHrs: number;
  bars: readonly {
    task: string;
    beforeHrs: number;
    afterHrs: number;
  }[];
}

export const PATH1_ROLE_PRODUCTIVITY: readonly RoleProductivityData[] = [
  {
    id: 'owner',
    label: 'Owner / Estimator',
    weeklyHoursSaved: '5.5 hrs/week saved',
    beforeTotalHrs: 8.0,
    afterTotalHrs: 2.5,
    bars: [
      { task: 'Voice notes → clean estimates', beforeHrs: 3.5, afterHrs: 1.0 },
      { task: '20-page PDF & vendor quote summaries', beforeHrs: 2.5, afterHrs: 0.7 },
      { task: 'Drafting tough client replies', beforeHrs: 2.0, afterHrs: 0.8 },
    ],
  },
  {
    id: 'office-admin',
    label: 'Office Admin',
    weeklyHoursSaved: '6.2 hrs/week saved',
    beforeTotalHrs: 9.0,
    afterTotalHrs: 2.8,
    bars: [
      { task: 'Daily inbox & prep-sheet replies', beforeHrs: 4.0, afterHrs: 1.2 },
      { task: 'Invoice checks & renewal dates', beforeHrs: 2.8, afterHrs: 0.9 },
      { task: 'Turning call notes into SOP checklists', beforeHrs: 2.2, afterHrs: 0.7 },
    ],
  },
  {
    id: 'field-tech',
    label: 'Field Tech',
    weeklyHoursSaved: '3.6 hrs/week saved',
    beforeTotalHrs: 5.0,
    afterTotalHrs: 1.4,
    bars: [
      { task: 'End-of-job completion recaps', beforeHrs: 2.2, afterHrs: 0.6 },
      { task: 'Searching equipment manuals on site', beforeHrs: 1.6, afterHrs: 0.4 },
      { task: 'Plain-English customer wrap-up texts', beforeHrs: 1.2, afterHrs: 0.4 },
    ],
  },
];

export const PATH1_SPRINT_MILESTONES = [
  {
    day: 'Day 1',
    duration: '60 min',
    title: 'Owner Audit',
    detail: 'Pinpoint your top 3 weekly time-wasters and lock in private paid business AI workspaces.',
  },
  {
    day: 'Day 3',
    duration: '90 min',
    title: 'Live Hands-On Team Workshop',
    detail: 'Practice live on your real estimates, PDFs, and customer emails—zero slide-deck fluff.',
  },
  {
    day: 'Day 5',
    duration: '60 min',
    title: 'Q&A + Company Prompt Playbook',
    detail: 'Tune workflows together and hand over a reusable playbook your staff actually opens.',
  },
] as const;

export const PATH1_RETAINER_NODES = [
  {
    step: '01',
    title: '1-Hr Monthly Zoom',
    detail: 'Whole team for 1–5 staff; Managers + AI Champions + full recording & recap for 6+.',
  },
  {
    step: '02',
    title: 'Monthly AI Brief',
    detail: 'Only what changed this month that matters for local businesses—skip the daily noise.',
  },
  {
    step: '03',
    title: '1–2 New Workflows',
    detail: 'Fresh templates, prompt upgrades, and office checklists built around real jobs.',
  },
  {
    step: '04',
    title: 'Before-You-Buy Veto',
    detail: 'Text or email Kris before signing any software pitch so you never pay for hype.',
  },
] as const;

export const PATH1_SKIP_ITEMS = [
  {
    title: 'Skip rebuilding a website that already works',
    detail: 'Path 1 keeps your existing site intact—fix team speed and paperwork first.',
  },
  {
    title: 'Skip free consumer AI accounts for work',
    detail: 'Always pay $20–$200/mo direct to a business workspace so client info stays private.',
  },
  {
    title: 'Skip custom software or enterprise CRMs',
    detail: 'Build repeatable weekly AI habits before wiring heavy multi-app automations.',
  },
] as const;

/* ================= PATH 2 VISUAL DATA ================= */

export interface ResponseComparisonBar {
  id: string;
  label: string;
  metricBadge: string;
  barPercent: number;
  tone: 'emerald' | 'alpine' | 'coral';
  note: string;
}

export const PATH2_RESPONSE_BARS: readonly ResponseComparisonBar[] = [
  {
    id: 'instant-reply',
    label: 'Under 1 Min — Instant Lead Reply (KCG Tier 2)',
    metricBadge: '< 1 min',
    barPercent: 100,
    tone: 'emerald',
    note: 'Plain-English SMS & email confirmation sent automatically while you stay on the job.',
  },
  {
    id: 'live-calls',
    label: '56% — Calls Answered Live (Invoca 2026)',
    metricBadge: '56% live',
    barPercent: 56,
    tone: 'alpine',
    note: '44% of inbound local business calls go unanswered during busy workdays.',
  },
  {
    id: 'avg-web-reply',
    label: '42 Hours — Average Company Web Reply (HBR)',
    metricBadge: '42 hrs lag',
    barPercent: 18,
    tone: 'coral',
    note: 'Waiting nearly two days hands warm local quotes straight to the first shop that replies.',
  },
];

export const PIPELINE_FUNNEL_SAMPLE_COUNTS = {
  New: 12,
  Quoted: 8,
  Booked: 5,
  Won: 4,
} as const;

export interface InstantReplyScenario {
  id: string;
  label: string;
  triggerLabel: string;
  time: string;
  customerPrompt: string;
  instantSmsReply: string;
  quoteNudge: string;
  reviewStep: string;
}

export const INSTANT_REPLY_SCENARIOS: readonly InstantReplyScenario[] = [
  {
    id: 'hours-availability',
    label: 'Hours & Availability',
    triggerLabel: 'Missed Call · Sat 2:15 PM',
    time: '0:24 sec',
    customerPrompt: 'Missed call while crew is off for the weekend asking about Monday openings.',
    instantSmsReply:
      'Sorry we missed you—we are closed weekends and our next opening is Monday at 8:00 AM. Text your name & job note here and we will call first thing Monday.',
    quoteNudge: 'Monday 8:30 AM PT: Owner callback summary + 1-tap booking confirmation.',
    reviewStep: 'After job wraps: Friendly Google review link sent in the same SMS thread.',
  },
  {
    id: 'pricing-quotes',
    label: 'Pricing & Quotes',
    triggerLabel: 'Web Form · 6:50 PM',
    time: '0:18 sec',
    customerPrompt: 'Homeowner submits site form asking how estimates work before booking.',
    instantSmsReply:
      'Got your note! Pricing is based on project scope, so we start with a clear written estimate first. Reply with 1–2 photos if handy and we will confirm timing.',
    quoteNudge: 'Day 2 inside 8:30 AM–7:30 PM PT: Polite check-in on open PDF estimate (STOP honored).',
    reviewStep: 'Job marked Won: Automated Google review request queued 24 hours later.',
  },
  {
    id: 'service-area-next-steps',
    label: 'Service Area & Next Steps',
    triggerLabel: 'Missed Call · 8:15 PM',
    time: '0:29 sec',
    customerPrompt: 'Local caller asks if you cover their ZIP code and how to book a consult.',
    instantSmsReply:
      'Thanks for calling! We cover the Rogue Valley—reply with your ZIP code and best callback time and a real person on our team will reach out tomorrow morning.',
    quoteNudge: 'Next business morning: Consultation slot confirmed and logged in your inbox.',
    reviewStep: 'Post-service: 1-tap Google Business Profile review ask builds steady local rank.',
  },
];

export const PIPELINE_DEMO_LEADS: readonly PipelineLead[] = [
  {
    id: 'lead-1',
    customerName: 'Tanner H.',
    jobSummary: 'After-hours estimate request',
    channel: 'SMS',
    timestamp: '9:10 PM',
    stage: 'New',
    estimate: '$950',
    lastMessage: 'Sent two photos of the job site and asked for next week availability.',
    autoReply: 'Instant 60-sec SMS sent · Morning summary queued for 8:30 AM PT.',
  },
  {
    id: 'lead-2',
    customerName: 'Rachel M.',
    jobSummary: 'Multi-zone system quote',
    channel: 'Email',
    timestamp: '11:24 AM',
    stage: 'Quoted',
    estimate: '$4,200',
    lastMessage: 'Received your PDF quote — talking it over with my husband tonight.',
    autoReply: 'Dormant quote revival nudge scheduled inside 8:30 AM–7:30 PM PT.',
  },
  {
    id: 'lead-3',
    customerName: 'Caleb D.',
    jobSummary: 'Scheduled service appointment',
    channel: 'SMS',
    timestamp: '2:05 PM',
    stage: 'Booked',
    estimate: '$680',
    lastMessage: 'Thursday 9:00 AM drop-off works great, see you then.',
    autoReply: 'Moved to Booked · Task reminder & day-before text queued (STOP honored).',
  },
  {
    id: 'lead-4',
    customerName: 'Hannah W.',
    jobSummary: 'Completed local project',
    channel: 'SMS',
    timestamp: 'Yesterday',
    stage: 'Won',
    estimate: '$1,240',
    lastMessage: 'Thank you so much, really appreciate how clean you left everything!',
    autoReply: 'Marked Won · Automated Google review request sent from unified thread.',
  },
];

export const PATH2_HUB_SPOKES = [
  { id: 'site', label: 'Multi-Location Website', short: 'Fast local conversion pages' },
  { id: 'ops', label: 'Operations Autopilot', short: 'Unified inbox & quote funnel' },
  { id: 'sop', label: 'Staff SOP & Pricing AI Bot', short: 'Private internal team answers' },
  { id: 'intake', label: 'Automated Doc Intake', short: 'Forms straight to job packets' },
  { id: 'seo', label: 'Local SEO Engine', short: 'Town pages & GBP velocity' },
  { id: 'kpi', label: 'Executive KPI Dashboard', short: 'Booked revenue & call clarity' },
] as const;

export const PATH2_SKIP_ITEMS = [
  {
    title: 'Only need a fast, credible online presence? Pick Tier 1.',
    detail: 'If you work off 2–3 steady referral clients and answer every call live, Tier 1 Essential Website ($495 Founding + $149/mo) is plenty.',
  },
  {
    title: 'Skip Operations Autopilot if you send under 10 quotes/month',
    detail: 'Wait until text threads and open estimates start slipping before adding a dedicated deal funnel.',
  },
  {
    title: 'Skip Tier 3 until lead follow-up is dialed in',
    detail: 'Prove ROI with Tier 2 Instant Lead Reply first—then scale into multi-location SOP bots and KPI dashboards.',
  },
] as const;

/* ================= VISUAL WEEKLY TIME-BLOCK SCENARIOS ================= */

export interface TimeBlockScenario {
  id: string;
  businessType: string;
  fictionalName: string;
  pathUsed: string;
  reclaimedHoursLabel: string;
  beforeAdminHrs: number;
  beforeBillableHrs: number;
  afterAdminHrs: number;
  afterBillableHrs: number;
  keyShift: string;
}

export const TIME_BLOCK_SCENARIOS: readonly TimeBlockScenario[] = [
  {
    id: 'solo-tradesperson',
    businessType: 'Solo Tradesperson',
    fictionalName: 'Fictional · Rogue Valley Mobile Wrench',
    pathUsed: 'Path 1 + Tier 2 Instant Lead Reply',
    reclaimedHoursLabel: '+6 hrs/wk back to billable work',
    beforeAdminHrs: 10,
    beforeBillableHrs: 30,
    afterAdminHrs: 4,
    afterBillableHrs: 36,
    keyShift: 'Dictates job notes between stops for 4-min estimates; missed-call SMS catches callers while under vehicles.',
  },
  {
    id: 'local-clinic-office',
    businessType: '4-Person Local Clinic / Office',
    fictionalName: 'Fictional · Table Rock Family Wellness',
    pathUsed: 'Path 1 + Operations Autopilot',
    reclaimedHoursLabel: '+9 hrs/wk back to patients',
    beforeAdminHrs: 16,
    beforeBillableHrs: 24,
    afterAdminHrs: 7,
    afterBillableHrs: 33,
    keyShift: 'Shared prompt playbook speeds up patient prep emails; polite follow-ups & Google review asks run in quiet hours.',
  },
  {
    id: 'regional-service-crew',
    businessType: '12-Person Regional Service Crew',
    fictionalName: 'Fictional · Bear Creek Comfort Systems',
    pathUsed: 'Path 1 Sprint + Tier 3 Full Local Authority',
    reclaimedHoursLabel: '+18 hrs/wk reclaimed across crew',
    beforeAdminHrs: 28,
    beforeBillableHrs: 52,
    afterAdminHrs: 10,
    afterBillableHrs: 70,
    keyShift: 'Private Staff SOP & Pricing Bot stops constant owner phone calls; dormant quote revival rescues untouched bids.',
  },
];

/* ================= UNIFIED DUAL-PATH PRICING ================= */

export interface Path1PricingTier {
  id: string;
  name: string;
  teamRange: string;
  recommended?: boolean;
  sprintPrice: string;
  monthlyPrice: string;
  summary: string;
  features: readonly string[];
  ctaLabel: string;
}

export const PATH1_PRICING_TIERS: readonly Path1PricingTier[] = [
  {
    id: 'small-team',
    name: 'Small Team',
    teamRange: '1–5 people',
    sprintPrice: '$750',
    monthlyPrice: '$199/mo',
    summary: 'Hands-on 1-Week AI Launch Sprint plus a local monthly AI department.',
    features: [
      '1-Week AI Launch Sprint (Day 1 Audit · Day 3 90-min Live Workshop · Day 5 Playbook)',
      'Monthly 1-hr whole-team Zoom session',
      'Monthly AI Brief covering only practical small-business updates',
      '1 new or tuned team workflow every month',
      '"Before You Buy" text/email veto power on software pitches',
    ],
    ctaLabel: 'Start Small Team Sprint',
  },
  {
    id: 'growing-team',
    name: 'Growing Team',
    teamRange: '6–15 people',
    recommended: true,
    sprintPrice: '$1,495',
    monthlyPrice: '$349/mo',
    summary: 'Managers and internal AI champions lead adoption without pulling crews off jobs.',
    features: [
      '1-Week AI Launch Sprint across office, estimating & field leads + Company Prompt Playbook',
      'Monthly 1-hr Managers + AI Champions Zoom with full video recording & 1-page staff recap',
      '2 custom workflows or playbook updates every month',
      'Priority Q&A and "Before You Buy" software sanity checks',
      'Private business data rules keeping client info out of public training',
    ],
    ctaLabel: 'Start Growing Team Sprint',
  },
  {
    id: 'larger-team',
    name: 'Larger / Multi-Location',
    teamRange: '16+ people',
    sprintPrice: 'From $2,495',
    monthlyPrice: 'From $595/mo',
    summary: 'Split-department rollouts, internal SOP bots, and leadership advisory.',
    features: [
      'Split-department workshops so operations stay uninterrupted',
      'Custom internal SOP & pricing assistants grounded in your docs',
      'Leadership advisory on tool consolidation and ROI tracking',
      'Recorded staff onboarding library for new hires',
      'Direct local support from Central Point, OR',
    ],
    ctaLabel: 'Request Custom Scope',
  },
];

export interface Path2PricingTier {
  id: string;
  badge?: string;
  name: string;
  foundingPrice: string;
  standardPrice: string;
  monthlyPrice: string;
  summary: string;
  features: readonly string[];
  ctaLabel: string;
  ctaHref: string;
  external?: boolean;
}

export const PATH2_PRICING_TIERS: readonly Path2PricingTier[] = [
  {
    id: 'tier-1-essential',
    name: 'Tier 1 — Essential Website',
    foundingPrice: '$495',
    standardPrice: '$1,295 standard',
    monthlyPrice: '$149/mo',
    summary: 'Fast, credible local website with managed hosting, updates, and care.',
    features: [
      'Clean mobile-first local service website',
      'Managed cloud hosting, SSL & monthly care',
      'Local SEO fundamentals & tap-to-call setup',
      'Upgrade to Instant Lead Reply anytime',
    ],
    ctaLabel: 'View on kcgconsultingor.com',
    ctaHref: 'https://kcgconsultingor.com',
    external: true,
  },
  {
    id: 'tier-2-growth',
    badge: 'Most Popular',
    name: 'Tier 2 — Growth Website + Instant Lead Reply',
    foundingPrice: '$995',
    standardPrice: '$1,995 standard',
    monthlyPrice: '$349/mo',
    summary: 'Conversion website paired with 60-second missed-call/web SMS replies and review growth.',
    features: [
      'High-converting local website built to capture quote requests',
      'Instant Lead Reply (60-sec plain-English SMS & email — voice bots OFF by default)',
      'Polite automated quote nudges inside Oregon quiet hours',
      'Google Business Profile & automated review request flow',
    ],
    ctaLabel: 'Book Tier 2 Check',
    ctaHref: '#contact-check',
  },
  {
    id: 'operations-autopilot',
    badge: 'Optional Add-On',
    name: 'Operations Autopilot',
    foundingPrice: '$500',
    standardPrice: 'one-time setup',
    monthlyPrice: '$149/mo',
    summary: 'Visual deal funnel, unified 2-way SMS/email inbox, reminders, and dormant quote revival.',
    features: [
      'Visual New → Quoted → Booked → Won deal pipeline',
      'Unified two-way SMS & email inbox on your existing number',
      'Call/task reminders & automated dormant quote revival',
      'Oregon HB 3865 quiet-hours (8:30 AM–7:30 PM PT) & instant STOP built in',
    ],
    ctaLabel: 'Ask About Operations Autopilot',
    ctaHref: '#contact-check',
  },
  {
    id: 'tier-3-authority',
    badge: 'Custom',
    name: 'Tier 3 — Full Local Authority',
    foundingPrice: 'From $2,995',
    standardPrice: 'From $3,995 standard',
    monthlyPrice: 'From $895/mo',
    summary: 'Full connected AI stack, multi-location SEO, internal SOP bot, and live KPI dashboard.',
    features: [
      'Multi-location conversion website + Operations Autopilot included',
      'Private Staff SOP & Pricing AI Bot + automated document intake',
      'Ongoing local SEO campaigns & monthly executive KPI dashboard',
      'Priority local support from Kris in Central Point, OR',
    ],
    ctaLabel: 'Request Scoping Call',
    ctaHref: '#contact-check',
  },
];

/* ================= 6 PLAIN-ENGLISH FAQS ================= */

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'paid-vs-free-ai',
    question: 'Why do we need a $20–$200/mo paid business AI plan instead of free accounts?',
    answer:
      'Free consumer AI logins can use pasted customer names, estimates, and invoices to train public models. Paying $20–$200/mo directly to Google Workspace Gemini, ChatGPT Business, Claude Team, or Microsoft Copilot puts your team inside a private business workspace so company and client data stays out of public training.',
  },
  {
    id: 'launch-sprint-schedule',
    question: 'What actually happens during the 1-Week AI Launch Sprint?',
    answer:
      'Three focused live sessions across 5 business days (~3.5–4 live hours across 5 days so crews never lose full workdays): Day 1 is a 60-minute Owner Audit, Day 3 is a 90-minute live hands-on team workshop using your real estimates, PDFs, and replies, and Day 5 wraps with a 60-minute Q&A plus your custom Company Prompt Playbook.',
  },
  {
    id: 'monthly-zoom-call',
    question: 'Who joins the monthly 1-hour Zoom call?',
    answer:
      'For Small Teams (1–5 people), everyone joins together. For Growing Teams (6–15+ people), we meet with managers plus 1–2 internal AI champions so field crews stay billable—and we send the full video recording plus a 1-page staff recap anyone can read in two minutes.',
  },
  {
    id: 'sound-robotic',
    question: 'Will Instant Lead Reply sound robotic to my customers?',
    answer:
      'No. Replies are short, plain-English texts and emails written in your own voice, with a real human one tap or callback away. AI voice bots stay turned OFF by default so local callers never get stuck arguing with a synthetic phone tree.',
  },
  {
    id: 'oregon-texting-legal',
    question: 'Is automated texting legal in Oregon?',
    answer:
      'Yes, when configured properly. Every KCG messaging flow uses explicit opt-in, instant automated STOP opt-outs, clear business identification, and Oregon HB 3865 quiet hours (8:30 AM–7:30 PM PT)—automatically queueing follow-up texts triggered after hours.',
  },
  {
    id: 'keep-website-bundle',
    question: 'Can I start on Path 1 without rebuilding my website—or combine both paths?',
    answer:
      'Yes. If you already love your current site, start straight on Path 1 with zero rebuild required. And if you are an active KCG Tier 2 or Tier 3 Website client, you automatically get $250 off your 1-Week AI Launch Sprint and Small Team Monthly AI Advisory for $149/mo instead of $199/mo.',
  },
];
