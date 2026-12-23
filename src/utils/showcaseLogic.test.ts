import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LOCKED_ADDON_PRICING,
  TRAINING_PRICING_SPECS,
  easeOutCubic,
  evaluateFitCheck,
  filterLeadsByStage,
  formatStatDisplay,
  formatUsd,
  getPipelineStageCounts,
  getSmsDispatchDecision,
  interpolateStatValue,
  isContactCheckValid,
  isWithinOregonQuietHours,
  toggleFaqSelection,
  validateContactCheckForm,
  type PipelineLead,
} from './showcaseLogic';

test('easeOutCubic clamps bounds and eases monotonically', () => {
  assert.equal(easeOutCubic(-0.5), 0);
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.equal(easeOutCubic(1.5), 1);
  assert.ok(easeOutCubic(0.5) > 0.5 && easeOutCubic(0.5) < 1);
});

test('interpolateStatValue and formatStatDisplay hit exact verified 2025-2026 targets', () => {
  assert.equal(formatStatDisplay(interpolateStatValue(33, 0), '%'), '0%');
  assert.equal(formatStatDisplay(interpolateStatValue(33, 1), '%'), '33%');
  assert.equal(formatStatDisplay(interpolateStatValue(82, 1), '%'), '82%');
  assert.equal(formatStatDisplay(interpolateStatValue(54, 1), '%'), '54%');
  assert.equal(formatStatDisplay(interpolateStatValue(78, 1), '%'), '78%');
});

test('Oregon HB 3865 quiet-hours (8:30 AM - 7:30 PM PT) and STOP rules enforce opt-out and daytime window', () => {
  assert.equal(isWithinOregonQuietHours(8, 0), true);
  assert.equal(isWithinOregonQuietHours(8, 29), true);
  assert.equal(isWithinOregonQuietHours(8, 30), false);
  assert.equal(isWithinOregonQuietHours(14, 0), false);
  assert.equal(isWithinOregonQuietHours(19, 29), false);
  assert.equal(isWithinOregonQuietHours(19, 30), true);
  assert.equal(isWithinOregonQuietHours(21, 0), true);

  assert.equal(getSmsDispatchDecision(14, true), 'blocked-stop');
  assert.equal(getSmsDispatchDecision(20, true), 'blocked-stop');
  assert.equal(getSmsDispatchDecision(19, false, 45), 'queued-quiet-hours');
  assert.equal(getSmsDispatchDecision(10, false, 15), 'send-now');
});

test('evaluateFitCheck gives lean, honest start-with and skip recommendations across business profiles', () => {
  const soloAdmin = evaluateFitCheck({
    teamSize: 'solo',
    headache: 'admin-paperwork',
    comfort: 'dead-simple',
  });
  assert.equal(soloAdmin.startWith.length, 1);
  assert.match(soloAdmin.startWith[0].title, /Paid Personal AI Plan/i);
  assert.ok(soloAdmin.skipForNow.length >= 2);
  assert.ok(
    soloAdmin.skipForNow.some((item) => /cold-calling/i.test(item.title)),
  );

  const missedCallsSmall = evaluateFitCheck({
    teamSize: 'small-2-5',
    headache: 'missed-calls',
    comfort: 'basic-apps',
  });
  assert.equal(missedCallsSmall.startWith.length, 2);
  assert.match(missedCallsSmall.startWith[0].title, /24\/7 AI Receptionist/i);
  assert.ok(
    missedCallsSmall.skipForNow.some((item) => /voice bots/i.test(item.title)),
  );

  const droppedQuotesGrowing = evaluateFitCheck({
    teamSize: 'growing-6-15',
    headache: 'dropped-quotes',
    comfort: 'basic-apps',
  });
  assert.match(droppedQuotesGrowing.startWith[0].title, /Operations Autopilot/i);

  const largerScaling = evaluateFitCheck({
    teamSize: 'larger-16-plus',
    headache: 'scaling-ops',
    comfort: 'connected-systems',
  });
  assert.equal(largerScaling.startWith.length, 2);
  assert.match(largerScaling.startWith[0].title, /Multi-Department Launch Sprint/i);
  assert.match(largerScaling.startWith[1].title, /Tier 3/i);
});

test('validateContactCheckForm validates all three required plain-English fields', () => {
  const emptyErrors = validateContactCheckForm({
    name: '',
    businessAndTeam: ' ',
    biggestTimeWaster: 'short',
  });
  assert.equal(isContactCheckValid(emptyErrors), false);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.businessAndTeam);
  assert.ok(emptyErrors.biggestTimeWaster);

  const validErrors = validateContactCheckForm({
    name: 'Sam Rivera',
    businessAndTeam: 'Valley Wrench Mobile (Solo)',
    biggestTimeWaster: 'Writing estimates at 9 PM and returning missed calls.',
  });
  assert.equal(isContactCheckValid(validErrors), true);
});

test('pipeline filtering and stage counts calculate accurately for Operations Autopilot', () => {
  const leads: PipelineLead[] = [
    {
      id: 'l1',
      customerName: 'Marcus T.',
      jobSummary: 'Seasonal system inspection',
      channel: 'SMS',
      timestamp: '9:40 PM',
      stage: 'New',
      estimate: '$285',
      lastMessage: 'Can someone check our upstairs unit next week?',
      autoReply: 'Instant reply sent in 18s · Owner summary queued for 8:30 AM PT.',
    },
    {
      id: 'l2',
      customerName: 'Elena R.',
      jobSummary: 'Multi-room estimate',
      channel: 'Email',
      timestamp: '1:18 PM',
      stage: 'Quoted',
      estimate: '$3,400',
      lastMessage: 'Got the PDF estimate — reviewing with my partner tonight.',
      autoReply: 'Polite 48-hr quote nudge scheduled within 8:30 AM–7:30 PM PT.',
    },
    {
      id: 'l3',
      customerName: 'Devon K.',
      jobSummary: 'Routine maintenance visit',
      channel: 'SMS',
      timestamp: 'Yesterday',
      stage: 'Booked',
      estimate: '$640',
      lastMessage: 'Thursday morning works great, thanks.',
      autoReply: 'Moved to Booked · Day-before reminder queued (STOP honored).',
    },
    {
      id: 'l4',
      customerName: 'Sonia P.',
      jobSummary: 'Completed service call',
      channel: 'SMS',
      timestamp: 'Mon',
      stage: 'Won',
      estimate: '$890',
      lastMessage: 'Everything works great now, appreciate the quick turnaround!',
      autoReply: 'Marked Won · Automated Google review request sent.',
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

test('training and Operations Autopilot pricing specs match KCG schedule', () => {
  assert.equal(LOCKED_ADDON_PRICING.length, 2);
  const [receptionist, autopilot] = LOCKED_ADDON_PRICING;
  assert.equal(receptionist.name, '24/7 AI Receptionist');
  assert.equal(receptionist.setupFee, 400);
  assert.equal(receptionist.monthlyFee, 99);
  assert.equal(formatUsd(receptionist.setupFee), '$400');

  assert.equal(autopilot.name, 'Operations Autopilot');
  assert.equal(autopilot.setupFee, 500);
  assert.equal(autopilot.monthlyFee, 149);
  assert.equal(formatUsd(autopilot.setupFee), '$500');

  assert.equal(TRAINING_PRICING_SPECS.length, 3);
  assert.equal(TRAINING_PRICING_SPECS[0].sprintFee, 750);
  assert.equal(TRAINING_PRICING_SPECS[0].monthlyFee, 199);
  assert.equal(TRAINING_PRICING_SPECS[1].sprintFee, 1495);
  assert.equal(TRAINING_PRICING_SPECS[1].monthlyFee, 349);
});
