import { Suspense, lazy, useCallback, useRef, useState } from 'react';
import { BentoAndCompareSection } from './components/BentoAndCompareSection';
import { ClosingCtaAndFooter } from './components/ClosingCtaAndFooter';
import { HowItWorksSection } from './components/HowItWorksSection';
import type { LegalTabId } from './components/LegalModal';
import { NavbarAndHero } from './components/NavbarAndHero';
import { PricingAndFaqSection } from './components/PricingAndFaqSection';
import { ProofStatsSection } from './components/ProofStatsSection';
import { StickyShowcaseSection } from './components/StickyShowcaseSection';
import { WorkflowScenariosSection } from './components/WorkflowScenariosSection';
import type { PricingGroupTab } from './utils/showcaseLogic';

const LegalModal = lazy(() =>
  import('./components/LegalModal').then((mod) => ({ default: mod.LegalModal })),
);

export default function App() {
  const [legalOpen, setLegalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalTabId>('privacy');
  const [activePricingGroup, setActivePricingGroup] =
    useState<PricingGroupTab>('training');
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenLegal = useCallback(
    (tab: LegalTabId, triggerEl: HTMLButtonElement | null) => {
      lastTriggerRef.current = triggerEl;
      setLegalTab(tab);
      setLegalOpen(true);
    },
    [],
  );

  const handleCloseLegal = useCallback(() => {
    setLegalOpen(false);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0D12] text-white">
      <NavbarAndHero />

      <main id="main-content" className="relative">
        <ProofStatsSection />
        <HowItWorksSection onSelectPricingGroup={setActivePricingGroup} />
        <StickyShowcaseSection onSelectPricingGroup={setActivePricingGroup} />
        <BentoAndCompareSection />
        <WorkflowScenariosSection />
        <PricingAndFaqSection
          activeGroup={activePricingGroup}
          onChangeGroup={setActivePricingGroup}
          onOpenLegal={handleOpenLegal}
        />
        <ClosingCtaAndFooter onOpenLegal={handleOpenLegal} />
      </main>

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
