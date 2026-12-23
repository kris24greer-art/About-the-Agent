import React from 'react';
import { ArrowRight, Ban } from 'lucide-react';
import { PATH1_SKIP_ITEMS, PATH2_SKIP_ITEMS } from '../data/showcaseContent';
import type { GuidePathId } from '../utils/showcaseLogic';
import { Eyebrow } from './BrandMark';

interface BentoAndCompareSectionProps {
  activePath: GuidePathId;
  onSelectPath: (path: GuidePathId) => void;
}

export const BentoAndCompareSection: React.FC<BentoAndCompareSectionProps> = ({
  activePath,
  onSelectPath,
}) => {
  const isPath1 = activePath === 'path1';
  const items = isPath1 ? PATH1_SKIP_ITEMS : PATH2_SKIP_ITEMS;

  return (
    <section
      aria-labelledby="skip-strip-heading"
      className="border-t border-white/[0.08] bg-[#0A0D12] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={`rounded-2xl border bg-[#12161E] p-6 sm:p-8 ${
            isPath1 ? 'border-[#C25E2C]/40' : 'border-[#38BDF8]/40'
          }`}
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <Eyebrow accent={isPath1 ? 'copper' : 'alpine'}>
                Straight Talk · What to Skip
              </Eyebrow>
              <h2
                id="skip-strip-heading"
                className="heading-tight mt-3 text-2xl font-bold text-white sm:text-3xl"
              >
                {isPath1
                  ? 'Skip these if you are starting on Path 1.'
                  : 'Skip these if you are starting on Path 2.'}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                Half of practical AI advisory is telling you what not to spend money on yet.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectPath(isPath1 ? 'path2' : 'path1')}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-white/25 bg-[#0D1118] px-4 text-xs font-semibold text-white transition-colors hover:border-white/50"
            >
              <span>Compare {isPath1 ? 'Path 2' : 'Path 1'} skip rules</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {items.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-white/[0.1] bg-[#0D1118] p-5"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F87171]/35 bg-[#F87171]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FCA5A5]">
                  <Ban className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Skip For Now</span>
                </span>
                <h3 className="mt-3 text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
