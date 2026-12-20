import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BASE_KCG_TIERS,
  LOCKED_ADDON_PRICING,
  easeOutCubic,
  filterLeadsByStage,
  formatStatDisplay,
  formatUsd,
  getPipelineStageCounts,
  getSmsDispatchDecision,
  interpolateStatValue,
  isWithinOregonQuietHours,
  toggleFaqSelection,
  type PipelineLead,
} from './showcaseLogic';

test('easeOutCubic clamps bounds and eases monotonically', () => {
  assert.equal(easeOutCubic(-0.5), 0);
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.equal(easeOutCubic(1.5), 1);
  assert.ok(easeOutCubic(0.5) > 0.5 && easeOutCubic(0.5) < 1);
});

test('interpolateStatValue and formatStatDisplay hit exact published targets', () => {
  assert.equal(formatStatDisplay(interpolateStatValue(44, 0), '%'), '0%');
  assert.equal(formatStatDisplay(interpolateStatValue(44, 1), '%'), '44%');
  assert.equal(formatStatDisplay(interpolateStatValue(21, 1), '×'), '21×');
  assert.equal(formatStatDisplay(interpolateStatValue(85, 1), '%'), '85%');
});

test('Oregon HB 3865 quiet-hours and STOP rules enforce opt-out and 8am-8pm window', () => {
  assert.equal(isWithinOregonQuietHours(7), true);
  assert.equal(isWithinOregonQuietHours(8), false);
  assert.equal(isWithinOregonQuietHours(14), false);
  assert.equal(isWithinOregonQuietHours(19), false);
  assert.equal(isWithinOregonQuietHours(20), true);
  assert.equal(isWithinOregonQuietHours(22), true);

  assert.equal(getSmsDispatchDecision(14, true), 'blocked-stop');
  assert.equal(getSmsDispatchDecision(21, true), 'blocked-stop');
  assert.equal(getSmsDispatchDecision(21, false), 'queued-quiet-hours');
  assert.equal(getSmsDispatchDecision(10, false), 'send-now');
});

test('pipeline filtering and stage counts calculate accurately', () => {
  const leads: PipelineLead[] = [
    {
      id: 'l1',
      customerName: 'Marcus T.',
      jobSummary: 'Ridge vent leak repair',
      channel: 'SMS',
      timestamp: '9:40 PM',
      stage: 'New',
      estimate: '$850',
      lastMessage: 'Water dripping near chimney after rain.',
      autoReply: 'Got your note—Kris will review first thing at 8 AM.',
    },
    {
      id: 'l2',
      customerName: 'Elena R.',
      jobSummary: 'Heat pump tune-up',
      channel: 'SMS',
      timestamp: '1:18 PM',
      stage: 'Quoted',
      estimate: '$320',
      lastMessage: 'Does Thursday afternoon work?',
      autoReply: 'Sent quote #1042 with Thursday 2 PM slot.',
    },
    {
      id: 'l3',
      customerName: 'Devon K.',
      jobSummary: 'Panel upgrade inspection',
      channel: 'Email',
      timestamp: 'Yesterday',
      stage: 'Booked',
      estimate: '$2,400',
      lastMessage: 'Confirmed for Friday morning.',
      autoReply: 'Calendar invite & reminder sent.',
    },
    {
      id: 'l4',
      customerName: 'Sonia P.',
      jobSummary: 'Full brake & rotor service',
      channel: 'SMS',
      timestamp: 'Mon',
      stage: 'Won',
      estimate: '$640',
      lastMessage: 'Thanks, picking up at 4!',
      autoReply: 'Marked Won — receipt emailed.',
    },
  ];

  assert.equal(filterLeadsByStage(leads, 'All').length, 4);
  assert.equal(filterLeadsByStage(leads, 'Quoted').length, 1);
  assert.equal(filterLeadsByStage(leads, 'Quoted')[0].id, 'l2');

  const counts = getPipelineStageCounts(leads);
  assert.deepEqual(counts, { New: 1, Quoted: 1, Booked: 1, Won: 1 });
});

test('toggleFaqSelection opens closed item and collapses active item', () => {
  assert.equal(toggleFaqSelection(null, 'faq-1'), 'faq-1');
  assert.equal(toggleFaqSelection('faq-1', 'faq-1'), null);
  assert.equal(toggleFaqSelection('faq-1', 'faq-2'), 'faq-2');
});

test('locked KCG add-on pricing matches required specifications with no bundles', () => {
  assert.equal(LOCKED_ADDON_PRICING.length, 2);
  const [receptionist, pipeline] = LOCKED_ADDON_PRICING;
  assert.equal(receptionist.setupFee, 400);
  assert.equal(receptionist.monthlyFee, 99);
  assert.equal(formatUsd(receptionist.setupFee), '$400');
  assert.equal(pipeline.setupFee, 500);
  assert.equal(pipeline.monthlyFee, 149);
  assert.equal(formatUsd(pipeline.setupFee), '$500');
  assert.equal(BASE_KCG_TIERS.length, 3);
});
