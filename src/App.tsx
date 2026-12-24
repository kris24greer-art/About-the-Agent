import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { Globe, Users } from 'lucide-react';
import { NavbarAndHero } from './components/NavbarAndHero';
import { EditorialManifestoBand } from './components/EditorialManifestoBand';
import { ProofStatsSection } from './components/ProofStatsSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { StickyShowcaseSection } from './components/StickyShowcaseSection';
import { BentoAndCompareSection } from './components/BentoAndCompareSection';
import { WorkflowScenariosSection } from './components/WorkflowScenariosSection';
import { PricingAndFaqSection } from './components/PricingAndFaqSection';
import { ClosingCtaAndFooter } from './components/ClosingCtaAndFooter';
import type { LegalTabId } from './components/LegalModal';
import type { GuidePathId } from './utils/showcaseLogic';

const LegalModal = lazy(() =>
  import('./components/LegalModal').then((module) => ({ default: module.LegalModal })),
);

export function App() {
  const [activePath, setActivePath] = useState<GuidePathId>('path1');
  const [showFloatingSwitcher, setShowFloatingSwitcher] = useState(false);
  const [legalOpen, setLegalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalTabId>('privacy');
  const lastLegalTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingSwitcher(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelectPath = useCallback(
    (path: GuidePathId, scrollTargetId?: 'choose-path' | 'path-journey') => {
      setActivePath(path);
      if (scrollTargetId) {
        const target = document.getElementById(scrollTargetId);
        if (target) {
          const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        }
      }
    },
    [],
  );

  const handleOpenLegal = useCallback((tab: LegalTabId, triggerEl: HTMLButtonElement | null) => {
    lastLegalTriggerRef.current = triggerEl;
    setLegalTab(tab);
    setLegalOpen(true);
  }, []);

  const handleCloseLegal = useCallback(() => {
    setLegalOpen(false);
    window.requestAnimationFrame(() => {
      lastLegalTriggerRef.current?.focus();
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0D12] text-white antialiased">
      <NavbarAndHero activePath={activePath} onSelectPath={handleSelectPath} />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <EditorialManifestoBand onSelectPath={handleSelectPath} />
        <ProofStatsSection />
        <HowItWorksSection
          activePath={activePath}
          onSelectPath={(path, scroll) =>
            handleSelectPath(path, scroll ? 'path-journey' : undefined)
          }
        />
        <StickyShowcaseSection
          activePath={activePath}
          onSelectPath={(path) => handleSelectPath(path)}
        />
        <BentoAndCompareSection
          activePath={activePath}
          onSelectPath={(path) => handleSelectPath(path)}
        />
        <WorkflowScenariosSection />
        <PricingAndFaqSection
          activePath={activePath}
          onSelectPath={(path) => handleSelectPath(path)}
        />
      </main>

      <ClosingCtaAndFooter onOpenLegal={handleOpenLegal} />

      {/* Sticky Floating Compact Path Switcher Pill */}
      {showFloatingSwitcher && (
        <div
          role="region"
          aria-label="Quick path switcher"
          className="fixed bottom-4 left-1/2 z-30 -translate-x-1/2 px-3"
        >
          <div className="inline-flex h-11 items-center gap-1 rounded-full border border-white/20 bg-[#0A0D12]/95 p-1 shadow-[0_12px_36px_rgba(0,0,0,0.65)]">
            <button
              type="button"
              onClick={() => handleSelectPath('path1')}
              aria-pressed={activePath === 'path1'}
              className={`inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-xs font-semibold transition-colors sm:px-3.5 ${
                activePath === 'path1'
                  ? 'bg-[#B35224] text-white'
                  : 'text-[#D4D4D8] hover:text-white'
              }`}
            >
              <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Path 1: Training</span>
              <span className="hidden sm:inline">Path 1: AI Team Training</span>
            </button>
            <button
              type="button"
              onClick={() => handleSelectPath('path2')}
              aria-pressed={activePath === 'path2'}
              className={`inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-xs font-semibold transition-colors sm:px-3.5 ${
                activePath === 'path2'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#D4D4D8] hover:text-white'
              }`}
            >
              <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Path 2: Websites</span>
              <span className="hidden sm:inline">Path 2: Websites &amp; Auto</span>
            </button>
          </div>
        </div>
      )}

      {legalOpen && (
        <Suspense fallback={null}>
          <LegalModal
            isOpen={legalOpen}
            activeTab={legalTab}
            onChangeTab={setLegalTab}
            onClose={handleCloseLegal}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
