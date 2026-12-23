import type { PipelineLead } from '../utils/showcaseLogic';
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
  phoneHref: 'tel:+15414145546',
  phoneDisplay: '(541) 414-5546',
  email: 'Kris@kcgconsultingor.com',
  location: 'Central Point, OR',
} as const;

export interface ProofStat {
  id: string;
  target: number;
  suffix: string;
  headline: string;
  source: string;
}

export const PROOF_STATS: readonly ProofStat[] = [
  {
    id: 'unanswered-calls',
    target: 44,
    suffix: '%',
    headline: 'Of business calls go unanswered (48% in home services/HVAC).',
    source: 'Source: Invoca 2026 Lead Conversion Benchmarks (70M+ calls).',
  },
  {
    id: 'five-minute-qualify',
    target: 21,
    suffix: '×',
    headline: 'More likely to qualify a lead when contacted in 5 minutes vs. 30 minutes.',
    source: 'Source: MIT / InsideSales.com Study.',
  },
  {
    id: 'skip-voicemail',
    target: 85,
    suffix: '%',
    headline: 'Of missed-call callers hang up without leaving a voicemail.',
    source: 'Source: Quo, Nov 2026 (18M+ missed calls).',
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
    visitorQuestion: 'Are you open this weekend, and what is your earliest availability next week?',
    aiReply:
      'We are closed on weekends, and our next opening is Monday at 8:00 AM. Share your name and best callback number and our team will confirm a time first thing Monday.',
    ownerSummary:
      'SMS Summary: Availability inquiry · Asked about weekend hours & next-week opening · Callback # captured · Queued for Monday 8:00 AM follow-up.',
    capturedTag: 'Availability · Follow-Up Queued',
  },
  {
    id: 'pricing-quotes',
    label: 'Pricing & Quotes',
    time: '6:50 PM',
    visitorQuestion: 'How does your pricing work, and how can I get a quick estimate before booking?',
    aiReply:
      'Pricing is based on project scope, so we start with a quick estimate before you commit. Share a brief summary and your phone number and we will follow up with a clear quote.',
    ownerSummary:
      'SMS Summary: Estimate inquiry · Shared scope-based pricing overview · Callback # captured · Ready for quote follow-up.',
    capturedTag: 'Estimate · Quote Follow-Up',
  },
  {
    id: 'service-area-next-steps',
    label: 'Service Area & Next Steps',
    time: '8:15 PM',
    visitorQuestion: 'Do you cover my area, and what is the best way to start a consultation?',
    aiReply:
      'We serve local customers across the region—share your ZIP code or neighborhood and best callback number, and our team will confirm coverage and schedule your consultation.',
    ownerSummary:
      'SMS Summary: Consultation lead · Local/ZIP coverage check · Callback # captured · Queued for team follow-up.',
    capturedTag: 'Consultation · Local Lead',
  },
];

export const PIPELINE_DEMO_LEADS: readonly PipelineLead[] = [
  {
    id: 'lead-1',
    customerName: 'Tanner H.',
    jobSummary: 'Standing-seam roof leak check',
    channel: 'SMS',
    timestamp: '9:40 PM',
    stage: 'New',
    estimate: '$950',
    lastMessage: 'Sent two photos of the valley flashing near the porch.',
    autoReply: 'Instant reply sent in 18s · Owner summary queued for 8:00 AM.',
  },
  {
    id: 'lead-2',
    customerName: 'Rachel M.',
    jobSummary: '2-zone ductless heat pump quote',
    channel: 'Email',
    timestamp: '11:24 AM',
    stage: 'Quoted',
    estimate: '$4,200',
    lastMessage: 'Received your PDF estimate — talking it over with my husband tonight.',
    autoReply: 'Polite 48-hr check-in scheduled within 8 AM–8 PM quiet-hours window.',
  },
  {
    id: 'lead-3',
    customerName: 'Caleb D.',
    jobSummary: '60k-mile brake & fluid service',
    channel: 'SMS',
    timestamp: '2:05 PM',
    stage: 'Booked',
    estimate: '$680',
    lastMessage: 'Thursday 8:30 AM drop-off works great, see you then.',
    autoReply: 'Moved to Booked · Day-before reminder queued (STOP honored).',
  },
  {
    id: 'lead-4',
    customerName: 'Hannah W.',
    jobSummary: 'Balayage + glaze appointment',
    channel: 'SMS',
    timestamp: 'Yesterday',
    stage: 'Won',
    estimate: '$265',
    lastMessage: 'Thank you so much, love how it turned out!',
    autoReply: 'Marked Won · Thread archived in unified client history.',
  },
];

export interface BentoFeature {
  id: string;
  title: string;
  description: string;
  icon: 'dollar' | 'phone' | 'shield' | 'book' | 'layout' | 'clock';
}

export const BENTO_FEATURES: readonly BentoFeature[] = [
  {
    id: 'flat-pricing',
    title: 'Flat Monthly Pricing',
    description: 'Predictable monthly rates with zero per-chat fees, surprise overages, or seat charges.',
    icon: 'dollar',
  },
  {
    id: 'existing-number',
    title: 'Works With Your Existing Number',
    description: 'Keep the local business number your customers already know—no porting headaches or reprints.',
    icon: 'phone',
  },
  {
    id: 'oregon-compliance',
    title: 'Oregon HB 3865 Quiet Hours & STOP Built In',
    description: 'Automated follow-ups respect Oregon quiet hours and honor instant STOP opt-outs by default.',
    icon: 'shield',
  },
  {
    id: 'real-faqs',
    title: 'Trained on Your Real Services & FAQs',
    description: 'Grounded strictly in your hours, service area, pricing ranges, and booking rules—never generic fluff.',
    icon: 'book',
  },
  {
    id: 'zero-bloat',
    title: 'Zero Complicated Software to Learn',
    description: 'Built for owners in the truck or on the floor—clean inbox threads and four clear quote stages.',
    icon: 'layout',
  },
  {
    id: 'fast-setup',
    title: 'Fast Setup & 30-Min Walkthrough',
    description: 'We configure, test, and tune everything with you live in a focused 30-minute handoff call.',
    icon: 'clock',
  },
];

export const COMPARISON_MANUAL: readonly string[] = [
  '44% of calls missed while crews are working',
  '85% of callers skip voicemail and move on',
  '23% of inbound leads never receive a reply (HBR)',
  'Scattered sticky notes, personal texts, and lost emails',
  'Slow evening callbacks hours after jobs wrap up',
];

export const COMPARISON_KCG: readonly string[] = [
  '24/7 instant FAQ answers and warm lead capture',
  'Under-60-second reply while you stay hands-free on a job',
  'Every text and email organized in one shared inbox',
  'Visual New → Quoted → Booked → Won lead pipeline',
  'Automated Oregon quiet-hours and STOP compliance built in',
];

export interface WorkflowScenario {
  id: string;
  timeLabel: string;
  tradeLabel: string;
  title: string;
  trigger: string;
  outcome: string;
}

export const WORKFLOW_SCENARIOS: readonly WorkflowScenario[] = [
  {
    id: 'roof-leak-940',
    timeLabel: '9:40 PM · After Hours',
    tradeLabel: 'Roofing',
    title: 'Late-night roof leak inquiry',
    trigger: 'Homeowner visits site during a storm asking if you cover Medford and how fast you inspect leaks.',
    outcome: 'AI Receptionist confirms coverage, collects address and callback number, and queues an 8:00 AM summary.',
  },
  {
    id: 'hvac-crawlspace',
    timeLabel: '11:15 AM · On the Job',
    tradeLabel: 'HVAC',
    title: 'Midday crawlspace missed call',
    trigger: 'Phone rings while the tech is under a house installing a furnace with zero signal.',
    outcome: 'Under-60-second text replies politely, asks unit model & symptom, and creates a New card in the inbox.',
  },
  {
    id: 'salon-color',
    timeLabel: '2:30 PM · With a Client',
    tradeLabel: 'Salon',
    title: 'Busy salon color consult request',
    trigger: 'New guest asks about lived-in blonde pricing, timing, and weekend openings during a foil session.',
    outcome: 'Receptionist shares exact service ranges and captures hair notes so the stylist confirms between chairs.',
  },
  {
    id: 'auto-diagnostic',
    timeLabel: 'Sat 4:05 PM · Closed',
    tradeLabel: 'Auto Shop',
    title: 'Weekend check-engine diagnostic request',
    trigger: 'Driver texts Saturday afternoon asking if Monday morning drop-off is open for an Outback.',
    outcome: 'Answers shop hours and diagnostic rate, logs vehicle year/make, and files the lead for Monday dispatch.',
  },
  {
    id: 'quote-nudge',
    timeLabel: 'Day 2 · 10:00 AM',
    tradeLabel: 'Contracting',
    title: 'Polite follow-up nudge on a sent quote',
    trigger: 'A $3,800 estimate sits in the Quoted column for 48 hours with no reply from the homeowner.',
    outcome: 'Pipeline sends a friendly daytime check-in (with STOP honored) and surfaces their reply in the same thread.',
  },
  {
    id: 'morning-summary',
    timeLabel: '7:45 AM · Owner Digest',
    tradeLabel: 'All Trades',
    title: 'Unified owner morning summary',
    trigger: 'Overnight web chats, missed calls, and email replies arrive across three different channels.',
    outcome: 'Owner opens one clean screen showing 3 warm leads ready to call, ranked by stage with full context.',
  },
];

export interface PricingCardDetail {
  id: 'ai-receptionist' | 'lead-pipeline';
  name: string;
  tagline: string;
  setup: string;
  monthly: string;
  features: readonly string[];
  ctaLabel: string;
}

export const PRICING_CARDS: readonly PricingCardDetail[] = [
  {
    id: 'ai-receptionist',
    name: '24/7 AI Receptionist',
    tagline: 'Instant after-hours answers & lead qualification trained on your real business details.',
    setup: '$400',
    monthly: '$99',
    features: [
      'Trained on your exact services, service area, hours & FAQs',
      'Captures caller name, phone, job details & urgency 24/7',
      'Sends a clean warm summary directly to the owner',
      'Flat $99/mo rate — zero per-chat or hidden token fees',
      'Full setup + 30-minute live walkthrough included',
    ],
    ctaLabel: 'Add 24/7 AI Receptionist',
  },
  {
    id: 'lead-pipeline',
    name: 'Lead Pipeline & Two-Way Inbox',
    tagline: 'Every text, email, missed-call reply, and quote tracked cleanly from New to Won.',
    setup: '$500',
    monthly: '$149',
    features: [
      'Under-60-second missed-call text back on your existing number',
      'Unified two-way SMS & email inbox for every customer thread',
      'Visual New → Quoted → Booked → Won lead pipeline board',
      'Oregon HB 3865 quiet-hours & instant STOP compliance built in',
      'Polite automated quote follow-ups + 30-minute walkthrough',
    ],
    ctaLabel: 'Add Lead Pipeline & Inbox',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'new-number',
    question: 'Do I need a new phone number?',
    answer:
      'No. Both add-ons are configured to work alongside your existing business phone number and website so customers keep calling and texting the number already on your trucks, cards, and Google profile.',
  },
  {
    id: 'hidden-fees',
    question: 'Are there per-chat or hidden usage fees?',
    answer:
      'Never. Pricing is flat monthly—$99/mo for the 24/7 AI Receptionist and $149/mo for the Lead Pipeline & Two-Way Inbox. You will never get billed extra when a busy week brings in more leads.',
  },
  {
    id: 'oregon-sms',
    question: 'Does it follow Oregon texting & STOP rules?',
    answer:
      'Yes. Automated follow-ups enforce Oregon HB 3865 quiet hours (pausing automated promotional/follow-up texts outside 8:00 AM–8:00 PM local time) and immediately honor STOP opt-out requests with zero manual intervention.',
  },
  {
    id: 'new-crm',
    question: 'Do I have to learn a new CRM?',
    answer:
      'No bloated enterprise software. You get one clean two-way thread for texts and emails plus four plain-English stages (New, Quoted, Booked, Won)—and we walk through everything together in 30 minutes.',
  },
  {
    id: 'single-feature',
    question: 'Can I add just one feature now?',
    answer:
      'Absolutely. Both add-ons are completely optional and modular. Start with whichever bottleneck costs you more jobs today—after-hours capture or missed-call follow-up—and pair it with any KCG Tier 1, Tier 2, or Tier 3 plan.',
  },
  {
    id: 'setup-time',
    question: 'How long does setup take?',
    answer:
      'Most setups go live within 5 to 7 business days after a quick intake covering your services, hours, and FAQs. We test every message flow end to end before your 30-minute handoff walkthrough.',
  },
];
