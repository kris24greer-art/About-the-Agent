import React from 'react';
import { WORKFLOW_SCENARIOS } from '../data/showcaseContent';
import { Eyebrow } from './BrandMark';

export const WorkflowScenariosSection: React.FC = () => {
  return (
    <section
      id="workflows"
      aria-labelledby="workflows-heading"
      className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="max-w-2xl">
        <Eyebrow label="Sample Workflow Previews — Fictional Examples" />
        <h2
          id="workflows-heading"
          className="heading-tight mt-4 text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.12] text-white"
        >
          How it plays out across{' '}
          <br />
          a normal workweek.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
          Illustrative workflow previews showing how both add-ons handle everyday local inquiries—these are fictional examples, not customer testimonials.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {WORKFLOW_SCENARIOS.map((scenario) => (
          <article
            key={scenario.id}
            className="flex flex-col justify-between rounded-xl border border-white/[0.14] bg-[#12161E] p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#A1A1AA]">
                <span>{scenario.timeLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#D4D4D8]">{scenario.tradeLabel}</span>
              </div>
              <h3 className="mt-3.5 text-[15px] font-medium tracking-[-0.015em] text-white">
                {scenario.title}
              </h3>
              <p className="mt-2.5 text-[13px] leading-relaxed text-[#A1A1AA]">
                {scenario.trigger}
              </p>
            </div>

            <div className="mt-5 border-t border-white/[0.08] pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#E07A48]">
                Automated Result
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#E4E4E7]">
                {scenario.outcome}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
