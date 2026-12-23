import React from 'react';
import { Clock3 } from 'lucide-react';
import { TIME_BLOCK_SCENARIOS } from '../data/showcaseContent';
import { Eyebrow } from './BrandMark';

export const WorkflowScenariosSection: React.FC = () => {
  return (
    <section
      id="real-weeks"
      aria-labelledby="real-weeks-heading"
      className="border-t border-white/[0.08] bg-[#0A0D12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Eyebrow>Weekly Time-Block Shift · Fictional Local Examples</Eyebrow>
          <h2
            id="real-weeks-heading"
            className="heading-tight mt-3 text-3xl font-bold text-white sm:text-4xl"
          >
            See where hours actually shift in a normal Rogue Valley week.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
            Three fictional Southern Oregon shops showing how shrinking evening admin and missed
            callbacks opens up more billable, customer-facing hours—without adding headcount stress.
          </p>
        </div>

        {/* Legend — exact color match to bar fills */}
        <div className="mt-7 flex flex-wrap items-center gap-5 text-xs font-semibold text-[#D4D4D8]">
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#F87171]" aria-hidden="true" />
            <span>Admin, Estimates &amp; Call-Chasing</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#34D399]" aria-hidden="true" />
            <span>Billable / Customer-Facing Hours</span>
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {TIME_BLOCK_SCENARIOS.map((scenario) => {
            const totalBefore = scenario.beforeAdminHrs + scenario.beforeBillableHrs;
            const beforeAdminPct = (scenario.beforeAdminHrs / totalBefore) * 100;
            const beforeBillablePct = (scenario.beforeBillableHrs / totalBefore) * 100;

            const totalAfter = scenario.afterAdminHrs + scenario.afterBillableHrs;
            const afterAdminPct = (scenario.afterAdminHrs / totalAfter) * 100;
            const afterBillablePct = (scenario.afterBillableHrs / totalAfter) * 100;

            return (
              <article
                key={scenario.id}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.14] bg-[#12161E] p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-[#A1A1AA]">
                        {scenario.fictionalName}
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-white">{scenario.businessType}</h3>
                    </div>
                  </div>

                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#0D1118] px-2.5 py-1 text-[11px] font-semibold text-[#D4D4D8]">
                    <span>{scenario.pathUsed}</span>
                  </p>

                  {/* Visual Stacked Horizontal Bars */}
                  <div className="mt-5 space-y-4 rounded-xl border border-white/[0.08] bg-[#0D1118] p-4">
                    {/* Before Row */}
                    <div>
                      <div className="mb-1.5 flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#A1A1AA]">Before</span>
                        <span className="tabular-nums text-[#D4D4D8]">
                          <strong className="text-[#FCA5A5]">{scenario.beforeAdminHrs}h</strong>{' '}
                          admin ·{' '}
                          <strong className="text-[#34D399]">{scenario.beforeBillableHrs}h</strong>{' '}
                          billable
                        </span>
                      </div>
                      <div
                        className="flex h-3.5 overflow-hidden rounded-full bg-white/10"
                        role="img"
                        aria-label={`Before: ${scenario.beforeAdminHrs} admin hours and ${scenario.beforeBillableHrs} billable hours`}
                      >
                        <div
                          className="h-full bg-[#F87171]"
                          style={{ width: `${beforeAdminPct}%` }}
                        />
                        <div
                          className="h-full bg-[#34D399]"
                          style={{ width: `${beforeBillablePct}%` }}
                        />
                      </div>
                    </div>

                    {/* After Row */}
                    <div>
                      <div className="mb-1.5 flex items-center justify-between text-xs">
                        <span className="font-semibold text-white">After</span>
                        <span className="tabular-nums text-white">
                          <strong className="text-[#FCA5A5]">{scenario.afterAdminHrs}h</strong>{' '}
                          admin ·{' '}
                          <strong className="text-[#34D399]">{scenario.afterBillableHrs}h</strong>{' '}
                          billable
                        </span>
                      </div>
                      <div
                        className="flex h-3.5 overflow-hidden rounded-full bg-white/10"
                        role="img"
                        aria-label={`After: ${scenario.afterAdminHrs} admin hours and ${scenario.afterBillableHrs} billable hours`}
                      >
                        <div
                          className="h-full bg-[#F87171]"
                          style={{ width: `${afterAdminPct}%` }}
                        />
                        <div
                          className="h-full bg-[#34D399]"
                          style={{ width: `${afterBillablePct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[#D4D4D8]">
                    {scenario.keyShift}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-white/[0.08] pt-4 text-xs font-bold text-[#34D399]">
                  <Clock3 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{scenario.reclaimedHoursLabel}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
