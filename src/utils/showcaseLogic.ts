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
  id: 'ai-receptionist' | 'lead-pipeline';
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
    billingNote: 'Flat monthly rate — no per-chat fees',
  },
  {
    id: 'lead-pipeline',
    name: 'Lead Pipeline & Two-Way Inbox',
    setupFee: 500,
    monthlyFee: 149,
    billingNote: 'Flat monthly rate — unified SMS & email',
  },
] as const;

export const BASE_KCG_TIERS = [
  { name: 'Tier 1', founding: '$495 Founding', monthly: '$149/mo' },
  { name: 'Tier 2', founding: '$995 Founding', monthly: '$349/mo' },
  { name: 'Tier 3', founding: '$2,995 Founding', monthly: '$895+/mo' },
] as const;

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
 * Formats an interpolated stat value with its unit suffix (e.g. "44%", "21×", "85%").
 */
export function formatStatDisplay(value: number, suffix: string): string {
  return `${value}${suffix}`;
}

/**
 * Oregon HB 3865 quiet-hours guard for promotional/follow-up SMS:
 * Quiet hours cover before 8:00 AM and 8:00 PM (20:00) or later local time.
 */
export function isWithinOregonQuietHours(localHour24: number): boolean {
  const normalized = ((Math.floor(localHour24) % 24) + 24) % 24;
  return normalized < 8 || normalized >= 20;
}

export type SmsDispatchDecision = 'blocked-stop' | 'queued-quiet-hours' | 'send-now';

/**
 * Determines whether an automated follow-up SMS may send immediately,
 * must queue until 8:00 AM local time, or must remain permanently suppressed on STOP.
 */
export function getSmsDispatchDecision(
  localHour24: number,
  recipientOptedOut: boolean,
): SmsDispatchDecision {
  if (recipientOptedOut) {
    return 'blocked-stop';
  }
  if (isWithinOregonQuietHours(localHour24)) {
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
