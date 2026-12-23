import React from 'react';
import { REAL_DAY_SCENARIOS } from '../data/showcaseContent';
import { Eyebrow } from './BrandMark';

export const WorkflowScenariosSection: React.FC = () => {
  return (
    <section
      id="workflows"
      aria-labelledby="workflows-heading"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="max-w-2xl">
        <Eyebrow label="A Real Day With Practical AI · Fictional Local Scenarios" />
        <h2
          id="workflows-heading"
          className="heading-tight mt-4 text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.12] text-white"
        >
          How practical AI looks across three Southern Oregon shops.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
          Three strictly fictional examples showing how real hours come back each week—without cutting staff or sounding like a robot.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {REAL_DAY_SCENARIOS.map((scenario) => (
          <article
            key={scenario.id}
            data-testid={`scenario-card-${scenario.id}`}
            className="flex flex-col justify-between rounded-2xl border border-white/[0.16] bg-[#12161E] p-6 sm:p-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#A1A1AA]">
                <span>{scenario.teamSize}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#D4D4D8]">{scenario.aiLevelUsed}</span>
              </div>

              <h3 className="heading-tight mt-3 text-lg font-medium leading-snug text-white">
                {scenario.businessType}
              </h3>
              <p className="mt-1 font-mono text-[11px] text-[#A1A1AA]">
                {scenario.fictionalName}
              </p>

              <p className="mt-4 font-mono text-xs font-medium tabular-nums text-[#E07A48]">
                {scenario.hoursSavedWeekly}
              </p>

              <div className="mt-5 space-y-4 border-t border-white/[0.1] pt-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#A1A1AA]">
                    Before
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#D4D4D8]">
                    {scenario.before}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#E07A48]">
                    After
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-white">
                    {scenario.after}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-white/[0.1] pt-4">
              <p className="text-xs leading-relaxed text-[#A1A1AA]">
                {scenario.humanNote}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
