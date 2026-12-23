import React from 'react';
import { USE_OR_SKIP_MATRIX } from '../data/showcaseContent';
import { Eyebrow } from './BrandMark';

export const BentoAndCompareSection: React.FC = () => {
  return (
    <section
      id="use-or-skip"
      aria-labelledby="use-or-skip-heading"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="max-w-2xl">
        <Eyebrow label="Use It vs. Skip It" />
        <h2
          id="use-or-skip-heading"
          className="heading-tight mt-4 text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.12] text-white"
        >
          An honest filter before you spend a dollar.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
          Every AI level has a clear job—and a clear reason to leave it on the shelf. Check the &ldquo;Skip This If…&rdquo; box on each card before buying anything.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {USE_OR_SKIP_MATRIX.map((card) => (
          <article
            key={card.id}
            data-testid={`use-or-skip-${card.id}`}
            className="flex flex-col justify-between rounded-2xl border border-white/[0.16] bg-[#12161E] p-6"
          >
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#E07A48]">
                {card.levelNumber}
              </p>
              <h3 className="heading-tight mt-2 text-lg font-medium leading-snug text-white">
                {card.title}
              </h3>

              <dl className="mt-5 space-y-4 border-t border-white/[0.1] pt-4 text-sm">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#A1A1AA]">
                    Best For
                  </dt>
                  <dd className="mt-1 text-[13px] leading-relaxed text-[#E4E4E7]">
                    {card.bestFor}
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#A1A1AA]">
                    Typical Cost
                  </dt>
                  <dd className="mt-1 font-mono text-xs leading-relaxed tabular-nums text-white">
                    {card.typicalCost}
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#A1A1AA]">
                    Time Saved / Impact
                  </dt>
                  <dd className="mt-1 text-[13px] leading-relaxed text-[#D4D4D8]">
                    {card.timeSavedImpact}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Prominent copper-bordered "Skip This If..." block */}
            <div className="mt-6 rounded-xl border border-[#C25E2C] bg-[#C25E2C]/[0.1] p-4">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#E07A48]">
                Skip This If…
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#E4E4E7]">
                {card.skipIf}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
