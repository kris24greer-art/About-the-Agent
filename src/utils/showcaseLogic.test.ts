import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLIENT_BUNDLE_PERK,
  PATH1_TRAINING_SPECS,
  PATH2_WEBSITE_AUTOMATION_SPECS,
  computeLiquidConduitState,
  computeManifestoScrollProgress,
  computeOpticalDofCardState,
  computeScroll3DTransform,
  computeWordIllumination,
  easeOutCubic,
  evaluateFitCheck,
  filterLeadsByStage,
  formatStatDisplay,
  formatUsd,
  getPipelineFunnelMetrics,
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

test('computeScroll3DTransform stays centered at 0 and bounded at viewport edges', () => {
  const center = computeScroll3DTransform(0);
  assert.deepEqual(center, { rotateXDeg: 0, translateZPx: 0, scale: 1 });

  const top = computeScroll3DTransform(-2);
  assert.equal(top.rotateXDeg, 3.2);
  assert.equal(top.translateZPx, -18);
  assert.equal(top.scale, 0.975);

  const bottom = computeScroll3DTransform(2);
  assert.equal(bottom.rotateXDeg, -3.2);
  assert.equal(bottom.translateZPx, -18);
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

test('evaluateFitCheck routes cleanly to Path 1 or Path 2 with Use Right Now vs Skip badges', () => {
  const soloAdmin = evaluateFitCheck({
    teamSize: 'solo',
    headache: 'admin-paperwork',
    comfort: 'dead-simple',
  });
  assert.equal(soloAdmin.recommendedPath, 'path1');
  assert.ok(soloAdmin.useRightNow.length >= 2);
  assert.ok(soloAdmin.skipForNow.some((item) => /cold-calling/i.test(item.label)));

  const missedCalls = evaluateFitCheck({
    teamSize: 'small-2-5',
    headache: 'missed-calls',
    comfort: 'basic-apps',
  });
  assert.equal(missedCalls.recommendedPath, 'path2');
  assert.ok(missedCalls.useRightNow.some((item) => /Instant Lead Reply/i.test(item.label)));
  assert.ok(missedCalls.skipForNow.some((item) => /voice bots/i.test(item.label)));

  const droppedQuotes = evaluateFitCheck({
    teamSize: 'growing-6-15',
    headache: 'dropped-quotes',
    comfort: 'basic-apps',
  });
  assert.equal(droppedQuotes.recommendedPath, 'path2');
  assert.ok(droppedQuotes.useRightNow.some((item) => /Operations Autopilot/i.test(item.label)));

  const largerScaling = evaluateFitCheck({
    teamSize: 'larger-16-plus',
    headache: 'scaling-ops',
    comfort: 'connected-systems',
  });
  assert.equal(largerScaling.recommendedPath, 'path2');
  assert.ok(largerScaling.useRightNow.some((item) => /Tier 3/i.test(item.label)));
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

test('Path 1 Training, Path 2 Website & Automation, and Client Bundle Perk match KCG schedule', () => {
  assert.equal(PATH1_TRAINING_SPECS.length, 3);
  assert.equal(PATH1_TRAINING_SPECS[0].sprintFee, 750);
  assert.equal(PATH1_TRAINING_SPECS[0].monthlyFee, 199);
  assert.equal(PATH1_TRAINING_SPECS[1].sprintFee, 1495);
  assert.equal(PATH1_TRAINING_SPECS[1].monthlyFee, 349);
  assert.equal(PATH1_TRAINING_SPECS[2].sprintFee, 2495);

  assert.equal(PATH2_WEBSITE_AUTOMATION_SPECS.length, 4);
  const [t1, t2, ops, t3] = PATH2_WEBSITE_AUTOMATION_SPECS;
  assert.equal(formatUsd(t1.foundingSetup), '$495');
  assert.equal(t1.monthlyFee, 149);
  assert.equal(formatUsd(t2.foundingSetup), '$995');
  assert.equal(t2.monthlyFee, 349);
  assert.equal(ops.standardSetup, 500);
  assert.equal(ops.monthlyFee, 149);
  assert.equal(t3.foundingSetup, 2995);
  assert.equal(t3.monthlyFee, 895);

  assert.equal(CLIENT_BUNDLE_PERK.sprintDiscount, 250);
  assert.equal(CLIENT_BUNDLE_PERK.smallTeamMonthlyBundled, 149);
});

test('computeLiquidConduitState fills monotonically from 0 to 1 and ignites stop junctions', () => {
  const before = computeLiquidConduitState(900, 1600, 900);
  assert.equal(before.fillProgress, 0);
  assert.deepEqual(before.ignitedStops, [false, false, false, false]);

  const mid = computeLiquidConduitState(-200, 1600, 900);
  assert.ok(mid.fillProgress > 0.4 && mid.fillProgress < 0.7);
  assert.equal(mid.ignitedStops[0], true);
  assert.equal(mid.ignitedStops[1], true);
  assert.equal(mid.ignitedStops[3], false);

  const end = computeLiquidConduitState(-1500, 1600, 900);
  assert.equal(end.fillProgress, 1);
  assert.deepEqual(end.ignitedStops, [true, true, true, true]);
});

test('getPipelineFunnelMetrics computes honest proportional widths from real lead counts', () => {
  const metrics = getPipelineFunnelMetrics({ New: 12, Quoted: 8, Booked: 5, Won: 4 });
  assert.deepEqual(
    metrics.map((m) => ({ stage: m.stage, count: m.count, widthPercent: m.widthPercent })),
    [
      { stage: 'New', count: 12, widthPercent: 100 },
      { stage: 'Quoted', count: 8, widthPercent: 67 },
      { stage: 'Booked', count: 5, widthPercent: 42 },
      { stage: 'Won', count: 4, widthPercent: 33 },
    ],
  );
});

test('computeManifestoScrollProgress and computeWordIllumination progress smoothly left-to-right', () => {
  assert.equal(computeManifestoScrollProgress(900, 400, 900), 0);
  const mid = computeManifestoScrollProgress(420, 400, 900);
  assert.ok(mid > 0.3 && mid < 0.75);
  assert.equal(computeManifestoScrollProgress(0, 400, 900), 1);

  assert.equal(computeWordIllumination(0, 20, 0), 0);
  assert.ok(computeWordIllumination(0, 20, 0.4) > computeWordIllumination(15, 20, 0.4));
  assert.equal(computeWordIllumination(19, 20, 1), 1);
});

test('computeOpticalDofCardState pulls blurred recessed cards into sharp alignment at progress 1', () => {
  const outerRest = computeOpticalDofCardState(0, 4, 0);
  const innerRest = computeOpticalDofCardState(1, 4, 0);
  assert.ok(outerRest.blurPx > innerRest.blurPx);
  assert.ok(outerRest.translateZPx < innerRest.translateZPx);
  assert.ok(outerRest.opacity < 1);

  const outerFocused = computeOpticalDofCardState(0, 4, 1);
  assert.deepEqual(outerFocused, {
    translateZPx: 0,
    translateYPx: 0,
    rotateXDeg: 0,
    blurPx: 0,
    opacity: 1,
  });
});
