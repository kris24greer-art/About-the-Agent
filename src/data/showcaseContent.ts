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
  phoneHref: 'tel:+15414145546',
  phoneDisplay: '(541) 414-5546',
  email: 'Kris@kcgconsultingor.com',
  location: 'Central Point, OR',
} as const;

export interface ProofStat {
  id: string;
  target: number;
  suffix: string;
  metricLabel: string;
  headline: string;
  sourceLabel: string;
  sourceUrl: string;
}

export const PROOF_STATS: readonly ProofStat[] = [
  {
    id: 'productive-hour',
    target: 33,
    suffix: '%',
    metricLabel: 'more productive per AI hour',
    headline:
      '39.2% of employed U.S. adults used generative AI at work by Q2 2026, and 33.5% of daily users save 4+ hours every week.',
    sourceLabel: 'St. Louis Fed / FRED (2025–2026)',
    sourceUrl: 'https://fred.stlouisfed.org/blog/2026/08/does-generative-ai-save-time-at-work',
  },
  {
    id: 'workforce-growth',
    target: 82,
    suffix: '%',
    metricLabel: 'grew their workforce',
    headline:
      'Nearly 60% (58%) of U.S. small businesses use generative AI, and 82% of AI-using small businesses increased headcount over the past year.',
    sourceLabel: 'U.S. Chamber of Commerce (2025–2026)',
    sourceUrl:
      'https://www.uschamber.com/technology/empowering-small-business-the-impact-of-technology-on-u-s-small-business',
  },
  {
    id: 'lack-setup-help',
    target: 54,
    suffix: '%',
    metricLabel: 'lack in-house AI setup help',
    headline:
      '85% of AI-using SMB leaders say AI is critical to staying competitive without adding overhead, yet the average small business juggles 10 disconnected apps.',
    sourceLabel: 'Salesforce SMB Trends Report (Dec 2026)',
    sourceUrl: 'https://www.salesforce.com/news/stories/smb-ai-trends/',
  },
  {
    id: 'walk-away-missed-call',
    target: 78,
    suffix: '%',
    metricLabel: 'walk away after a missed call',
    headline:
      'Only 56% of calls are answered live (Invoca 2026), and the average company takes 42 hours to reply to a web lead while 23% never reply (HBR).',
    sourceLabel: 'Vendasta / CallRail / HBR Benchmark (2026)',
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

export interface Level1RoleExample {
  id: 'owner' | 'office-admin' | 'field-tech';
  label: string;
  weeklyHoursSaved: string;
  workspaceTools: string;
  tasks: readonly {
    title: string;
    detail: string;
    beforeAfter: string;
  }[];
}

export const LEVEL1_ROLE_EXAMPLES: readonly Level1RoleExample[] = [
  {
    id: 'owner',
    label: 'Owner / Estimator',
    weeklyHoursSaved: '4–6 hrs/week saved',
    workspaceTools: 'Google Workspace Gemini, ChatGPT Business, Claude Team, or Microsoft Copilot',
    tasks: [
      {
        title: 'Messy voice notes into clean estimates',
        detail: 'Dictate job scope from the truck and turn it into an itemized proposal in your exact wording.',
        beforeAfter: '35 min → 4 min',
      },
      {
        title: 'Summarize 20-page PDFs & vendor quotes',
        detail: 'Drop in spec sheets, supply contracts, or insurance packets to pull key numbers and exclusions fast.',
        beforeAfter: '25 min → 2 min',
      },
      {
        title: 'Draft tough customer replies calmly',
        detail: 'Turn rough bullet points into clear, polite scope-change or scheduling emails without sounding stiff.',
        beforeAfter: '15 min → 2 min',
      },
    ],
  },
  {
    id: 'office-admin',
    label: 'Office Admin',
    weeklyHoursSaved: '5–7 hrs/week saved',
    workspaceTools: 'Private paid business workspace — zero public model training on client files',
    tasks: [
      {
        title: 'Clean up daily inbox & intake notes',
        detail: 'Draft accurate replies to common billing, scheduling, and prep questions from your real policy sheet.',
        beforeAfter: '45 min/day → 12 min/day',
      },
      {
        title: 'Pull invoice line items & renewal dates',
        detail: 'Summarize multi-page supplier invoices and flag price jumps before approving payables.',
        beforeAfter: '30 min → 3 min',
      },
      {
        title: 'Turn call notes into checklists & SOPs',
        detail: 'Document repeat front-desk steps once so new hires follow the same standard on day one.',
        beforeAfter: '1 hr → 10 min',
      },
    ],
  },
  {
    id: 'field-tech',
    label: 'Field Tech',
    weeklyHoursSaved: '3–4 hrs/week saved',
    workspaceTools: 'Mobile voice-to-text inside your company paid AI account',
    tasks: [
      {
        title: '2-minute end-of-job completion recaps',
        detail: 'Speak parts used, work completed, and next-visit notes once—get a tidy summary for the office and client.',
        beforeAfter: '15 min/job → 2 min/job',
      },
      {
        title: 'Search equipment manuals on site',
        detail: 'Upload manufacturer PDFs once to pull error codes and maintenance checklists in seconds.',
        beforeAfter: '20 min → 1 min',
      },
      {
        title: 'Clear customer wrap-up texts',
        detail: 'Translate technical repair notes into plain English so homeowners know what was fixed and why.',
        beforeAfter: '10 min → 1 min',
      },
    ],
  },
];

export interface ReceptionistScenario {
  id: string;
  label: string;
  time: string;
  visitorQuestion: string;
  aiReply: string;
  ownerSummary: string;
  capturedTag: string;
}

export const RECEPTIONIST_SCENARIOS: readonly ReceptionistScenario[] = [
  {
    id: 'hours-availability',
    label: 'Hours & Availability',
    time: 'Sat 2:15 PM',
    visitorQuestion:
      'Are you open this weekend, and what is your earliest availability next week?',
    aiReply:
      'We are closed on weekends, and our next opening is Monday at 8:00 AM. Share your name and best callback number and a real person on our team will confirm a time first thing Monday.',
    ownerSummary:
      'SMS Summary: Availability inquiry · Asked about weekend hours & next-week opening · Callback # captured · Queued for Monday follow-up.',
    capturedTag: 'Availability · Follow-Up Queued',
  },
  {
    id: 'pricing-quotes',
    label: 'Pricing & Quotes',
    time: '6:50 PM',
    visitorQuestion:
      'How does your pricing work, and how can I get a quick estimate before booking?',
    aiReply:
      'Pricing depends on project scope, so we start with a straightforward estimate before you commit. Share a quick summary and your phone number and our team will follow up with a clear quote.',
    ownerSummary:
      'SMS Summary: Estimate inquiry · Shared scope-based pricing overview · Callback # captured · Ready for quote follow-up.',
    capturedTag: 'Estimate · Quote Follow-Up',
  },
  {
    id: 'service-area-next-steps',
    label: 'Service Area & Next Steps',
    time: '8:15 PM',
    visitorQuestion:
      'Do you cover my area, and what is the best way to start a consultation?',
    aiReply:
      'We serve local customers across the Rogue Valley—share your ZIP code or town and best callback number, and we will confirm coverage and set up your consultation.',
    ownerSummary:
      'SMS Summary: Consultation lead · Local/ZIP coverage check · Callback # captured · Queued for team follow-up.',
    capturedTag: 'Consultation · Local Lead',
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
    autoReply: 'Instant plain-English SMS sent · Morning summary queued for 8:30 AM PT.',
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
    autoReply: 'Dormant quote nudge scheduled inside 8:30 AM–7:30 PM PT quiet-hours window.',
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

export interface Level4Capability {
  id: 'sop-bot' | 'intake-docs' | 'seo-kpi';
  label: string;
  headline: string;
  summary: string;
  metrics: readonly { label: string; value: string }[];
  bullets: readonly string[];
}

export const LEVEL4_CAPABILITIES: readonly Level4Capability[] = [
  {
    id: 'sop-bot',
    label: 'Staff SOP & Pricing Bot',
    headline: 'Internal answers in seconds—without interrupting the owner',
    summary:
      'A private internal assistant trained strictly on your pricing sheets, warranty rules, and job checklists so field techs and office staff look up answers themselves.',
    metrics: [
      { label: 'Access', value: 'Private Staff Only' },
      { label: 'Grounded In', value: 'Your Real SOPs' },
    ],
    bullets: [
      'New hires check material specs, scheduling rules, and pricing floors in seconds.',
      'Keeps proprietary rate sheets locked inside your private company workspace.',
      'Updated whenever your seasonal rates or vendor terms change.',
    ],
  },
  {
    id: 'intake-docs',
    label: 'Automated Intake & Docs',
    headline: 'Website forms flow straight into clean job packets',
    summary:
      'Connects your site forms, scheduling, and document templates so approved leads automatically generate ready-to-review scope sheets and welcome packets.',
    metrics: [
      { label: 'Re-Typing', value: 'Cut by 70%+' },
      { label: 'Handoff', value: 'Owner-Approved' },
    ],
    bullets: [
      'Captures photos, ZIP codes, and job details once—no copy-pasting across 4 apps.',
      'Pre-fills intake checklists and routes urgent jobs to the right manager.',
      'Works alongside your existing accounting and field tools.',
    ],
  },
  {
    id: 'seo-kpi',
    label: 'Local SEO & KPI Dashboard',
    headline: 'One clear monthly scoreboard across every location',
    summary:
      'Ties local search visibility, call tracking, quote conversion, and review velocity into one plain-English monthly view so you know what actually pays back.',
    metrics: [
      { label: 'Cadence', value: 'Monthly Recap' },
      { label: 'Coverage', value: 'Multi-Location' },
    ],
    bullets: [
      'Tracks which local towns and service pages generate booked revenue—not vanity clicks.',
      'Monitors Google Business Profile rankings, review pace, and missed-call recovery.',
      'Includes priority local support and quarterly system tune-ups.',
    ],
  },
];

export interface ImpactChartLevel {
  id: string;
  level: string;
  title: string;
  manualHoursLost: number;
  reclaimedHours: number;
  note: string;
}

export const IMPACT_CHART_LEVELS: readonly ImpactChartLevel[] = [
  {
    id: 'lvl-1',
    level: 'Level 1',
    title: 'Personal AI + Team Training',
    manualHoursLost: 14,
    reclaimedHours: 5,
    note: '4–6 hrs/wk per person on emails, estimates & PDFs',
  },
  {
    id: 'lvl-2',
    level: 'Level 2',
    title: '24/7 Receptionist & Instant Reply',
    manualHoursLost: 14,
    reclaimedHours: 8,
    note: 'Adds after-hours Q&A + under-60-sec missed-call replies',
  },
  {
    id: 'lvl-3',
    level: 'Level 3',
    title: 'Operations Autopilot',
    manualHoursLost: 14,
    reclaimedHours: 11,
    note: 'Adds unified inbox, quote nudges & review requests',
  },
  {
    id: 'lvl-4',
    level: 'Level 4',
    title: 'Full-Stack Growth Systems',
    manualHoursLost: 14,
    reclaimedHours: 13,
    note: 'Connects SOPs, intake docs, local SEO & KPI tracking',
  },
];

export interface UseOrSkipCard {
  id: string;
  levelNumber: string;
  title: string;
  bestFor: string;
  typicalCost: string;
  timeSavedImpact: string;
  skipIf: string;
}

export const USE_OR_SKIP_MATRIX: readonly UseOrSkipCard[] = [
  {
    id: 'level-1',
    levelNumber: 'Level 01',
    title: 'Personal AI + Team Training',
    bestFor: 'Owners, office admins, and field leads buried in emails, estimates, invoices, and PDFs.',
    typicalCost: '$20–$200/mo paid AI plan + $750–$1,495 KCG Launch Sprint',
    timeSavedImpact: '4–6 hrs/week saved per active team member within the first two weeks.',
    skipIf: 'Your team refuses to open a browser tool—or you already have documented internal AI workflows everyone uses daily.',
  },
  {
    id: 'level-2',
    levelNumber: 'Level 02',
    title: '24/7 Receptionist & Instant Reply',
    bestFor: 'Service shops that miss calls on ladders, under hoods, or with clients—and get evening site questions.',
    typicalCost: '$400 setup + $99/mo flat (voice calling optional)',
    timeSavedImpact: 'Replaces 42-hour callback delays with under-60-second plain-English replies.',
    skipIf: 'You already have full-time front-desk coverage answering 95%+ of calls live and rarely get after-hours inquiries.',
  },
  {
    id: 'level-3',
    levelNumber: 'Level 03',
    title: 'Operations Autopilot',
    bestFor: 'Teams sending 15+ quotes a month where texts, emails, follow-ups, and Google reviews slip through the cracks.',
    typicalCost: '$500 setup + $149/mo flat',
    timeSavedImpact: 'Recovers forgotten quotes, cuts inbox hopping, and builds steady Google reviews on autopilot.',
    skipIf: 'You only handle 2–3 repeat referral clients a month and already track every quote cleanly on one sheet.',
  },
  {
    id: 'level-4',
    levelNumber: 'Level 04',
    title: 'Full-Stack Growth Systems',
    bestFor: 'Growing 6–25+ person or multi-location companies ready to connect intake, SOP bots, local SEO, and KPIs.',
    typicalCost: 'From $2,995 Founding Setup (standard $3,995+) + from $895/mo',
    timeSavedImpact: 'Scales lead volume, staff onboarding, and reporting without doubling back-office payroll.',
    skipIf: 'You have not yet dialed in Level 1 habits or basic lead follow-up—fix the foundation before wiring custom systems.',
  },
];

export interface RealDayScenario {
  id: string;
  businessType: string;
  fictionalName: string;
  teamSize: string;
  aiLevelUsed: string;
  hoursSavedWeekly: string;
  before: string;
  after: string;
  humanNote: string;
}

export const REAL_DAY_SCENARIOS: readonly RealDayScenario[] = [
  {
    id: 'solo-mechanic',
    businessType: 'Solo Mobile Mechanic / Tradesperson',
    fictionalName: 'Fictional Example · Rogue Valley Mobile Wrench',
    teamSize: '1 person',
    aiLevelUsed: 'Level 1 + Level 2',
    hoursSavedWeekly: '6 hrs/week reclaimed',
    before:
      'Spent 45 minutes every evening typing estimates from greasy notepad scribbles and lost 3–4 callers a week while under vehicles.',
    after:
      'Dictates parts and labor into a private $20/mo AI plan between stops for clean estimates, while a missed-call text catches callers in 30 seconds.',
    humanNote: 'Calls every warm lead back personally at lunch—no robotic voice menu.',
  },
  {
    id: 'wellness-office',
    businessType: '4-Person Local Dental or Wellness Office',
    fictionalName: 'Fictional Example · Table Rock Family Wellness',
    teamSize: '4 staff',
    aiLevelUsed: 'Level 1 + Level 3',
    hoursSavedWeekly: '9 hrs/week reclaimed',
    before:
      'Front desk juggled ringing phones, evening web questions, manual review reminders, and messy email threads across two inboxes.',
    after:
      'Office manager uses a shared Level 1 prompt playbook for patient prep sheets, and Operations Autopilot handles quote/care-plan follow-ups and Google review requests inside Oregon quiet hours.',
    humanNote: 'Zero staff cut—front desk spends that saved time greeting patients in person.',
  },
  {
    id: 'regional-heating',
    businessType: '12-Person Regional Heating & Service Crew',
    fictionalName: 'Fictional Example · Bear Creek Comfort Systems',
    teamSize: '12 staff',
    aiLevelUsed: 'Level 1 + Level 3 + Level 4',
    hoursSavedWeekly: '18 hrs/week across team',
    before:
      'Field techs called the owner 10 times a day for warranty rules, 20+ open estimates sat untouched after Day 2, and nobody knew which towns drove real calls.',
    after:
      'Managers ran a 1-Week Launch Sprint, deployed a private Staff SOP & Pricing Bot, and tied Operations Autopilot to a monthly local SEO & KPI dashboard.',
    humanNote: 'Crew handles more seasonal installs without hiring an extra full-time dispatcher.',
  },
];

export interface TrainingPricingTier {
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

export const TRAINING_PRICING_TIERS: readonly TrainingPricingTier[] = [
  {
    id: 'small-team',
    name: 'Small Team',
    teamRange: '1–5 people',
    sprintPrice: '$750',
    monthlyPrice: '$199/mo',
    summary: 'Hands-on Level 1 rollout and ongoing local AI department for solo owners and tight crews.',
    features: [
      '1-Week AI Launch Sprint: Day 1 owner audit, Day 3 live 90-min team workshop on your real tasks, Day 5 Q&A + custom Company Prompt Playbook',
      'Monthly AI Advisory: 1-hr whole-team Zoom call each month',
      '1-page monthly "What Actually Matters in AI" plain-English brief',
      '1 new or tuned workflow built with you every month',
      '"Before You Buy" text/email veto power so you never waste money on hype tools',
    ],
    ctaLabel: 'Book Small Team Check',
  },
  {
    id: 'growing-team',
    name: 'Growing Team',
    teamRange: '6–15 people',
    recommended: true,
    sprintPrice: '$1,495',
    monthlyPrice: '$349/mo',
    summary: 'Structured training and monthly support designed so managers lead adoption without halting operations.',
    features: [
      '1-Week AI Launch Sprint tailored to office, estimating, and field leads + custom Company Prompt Playbook',
      'Monthly 1-hr managers + AI champions Zoom with full video recording & 1-page staff recap',
      '2 custom workflows or playbook updates every month',
      'Priority local Q&A and "Before You Buy" software sanity checks',
      'Private business data rules so client info stays out of public training',
    ],
    ctaLabel: 'Book Growing Team Check',
  },
  {
    id: 'larger-team',
    name: 'Larger / Multi-Location',
    teamRange: '16+ people',
    sprintPrice: 'From $2,495',
    monthlyPrice: 'From $595/mo',
    summary: 'Department-by-department rollout, custom internal SOP bots, and leadership advisory.',
    features: [
      'Split-department workshops so crews and office teams stay productive',
      'Custom internal SOP & pricing bots grounded in your company docs',
      'Leadership advisory on tool consolidation and ROI tracking',
      'Recorded training library & onboarding guides for new hires',
      'Direct local support from Central Point, OR',
    ],
    ctaLabel: 'Request Custom Scope',
  },
];

export interface AddOnPricingCard {
  id: 'ai-receptionist' | 'operations-autopilot';
  levelTag: string;
  name: string;
  tagline: string;
  setup: string;
  monthly: string;
  features: readonly string[];
  ctaLabel: string;
}

export const ADDON_PRICING_CARDS: readonly AddOnPricingCard[] = [
  {
    id: 'ai-receptionist',
    levelTag: 'Level 2 Add-On',
    name: '24/7 AI Receptionist',
    tagline: 'After-hours Q&A and booking capture in plain English—with voice calling 100% optional.',
    setup: '$400',
    monthly: '$99',
    features: [
      'Trained on your exact services, hours, service area & FAQs',
      'Captures caller name, phone, job details & preferred timing 24/7',
      'Plain-English SMS & web replies—voice calling 100% optional/metered separately',
      'Sends a clean warm summary directly to the owner',
      'Flat $99/mo rate + full setup & 30-min walkthrough',
    ],
    ctaLabel: 'Ask About AI Receptionist',
  },
  {
    id: 'operations-autopilot',
    levelTag: 'Level 3 Add-On',
    name: 'Operations Autopilot',
    tagline: 'Visual deal pipeline, unified two-way SMS/email inbox, automated reviews, and polite quote follow-up.',
    setup: '$500',
    monthly: '$149',
    features: [
      'Visual New → Quoted → Booked → Won deal pipeline board',
      'Unified two-way SMS & email inbox on your existing business number',
      'Call/task reminders, multi-step dormant quote follow-ups & Google review requests',
      'Lead-source tracking so you know which channels bring real jobs',
      'Oregon HB 3865 quiet-hours (8:30 AM–7:30 PM PT) & instant STOP built in',
    ],
    ctaLabel: 'Ask About Operations Autopilot',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'paid-vs-free-ai',
    question: 'Why do we need a $20–$200/mo paid AI plan instead of free accounts?',
    answer:
      'Free consumer AI accounts can use pasted customer names, estimates, and invoices to train public models. Paid business plans (such as Google Workspace Gemini, ChatGPT Business, Claude Team, or Microsoft Copilot) include business data-privacy protections so your company and client details stay private and out of public model training.',
  },
  {
    id: 'launch-sprint-schedule',
    question: 'What actually happens during the 1-Week AI Launch Sprint?',
    answer:
      'Three focused live sessions spread across 5 business days—about 4 to 5 hours total so nobody loses full workdays. Day 1 is a short owner audit of your real bottlenecks, Day 3 is a live 90-minute team workshop using your actual emails, estimates, and PDFs, and Day 5 wraps with Q&A plus your custom Company Prompt Playbook.',
  },
  {
    id: 'monthly-zoom-call',
    question: 'Who joins the monthly 1-hour Zoom call?',
    answer:
      'For Small Teams (1–5 people), the whole team can jump on together. For Growing Teams (6–15+ people), we meet with managers plus 1–2 internal AI champions so field crews stay billable—and we send a full video recording plus a 1-page staff recap everyone can skim in two minutes.',
  },
  {
    id: 'sound-robotic',
    question: 'Will AI sound robotic to my customers?',
    answer:
      'No. We write short, plain-English responses that match how your business actually talks, keep a real human one tap or callback away, and leave AI voice bots turned off by default so callers never get stuck arguing with a synthetic phone tree.',
  },
  {
    id: 'oregon-texting-legal',
    question: 'Is automated texting legal in Oregon?',
    answer:
      'Yes, when configured properly. Every KCG messaging workflow is built around explicit customer opt-in, instant automated STOP handling, clear business identification, and Oregon HB 3865 quiet hours—limiting automated follow-up texts to 8:30 AM–7:30 PM PT and queueing anything triggered outside that window.',
  },
  {
    id: 'honest-advice-only',
    question: "What if I just want honest advice and don't need a full system yet?",
    answer:
      "That's literally why this field guide exists. Most local businesses get their biggest return starting at Level 1 with a paid business AI plan and a few repeatable workflows—and only add Level 2, 3, or 4 automation once the workload clearly pays for it.",
  },
];
