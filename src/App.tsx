import { useCallback, useRef, useState } from 'react';
import { BentoAndCompareSection } from './components/BentoAndCompareSection';
import { ClosingCtaAndFooter } from './components/ClosingCtaAndFooter';
import { HowItWorksSection } from './components/HowItWorksSection';
import { LegalModal, type LegalTabId } from './components/LegalModal';
import { NavbarAndHero } from './components/NavbarAndHero';
import { PricingAndFaqSection } from './components/PricingAndFaqSection';
import { ProofStatsSection } from './components/ProofStatsSection';
import { StickyShowcaseSection } from './components/StickyShowcaseSection';
import { WorkflowScenariosSection } from './components/WorkflowScenariosSection';

export default function App() {
  const [legalOpen, setLegalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalTabId>('privacy');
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
        <HowItWorksSection />
        <StickyShowcaseSection />
        <BentoAndCompareSection />
        <WorkflowScenariosSection />
        <PricingAndFaqSection />
        <ClosingCtaAndFooter onOpenLegal={handleOpenLegal} />
      </main>

      <LegalModal
        isOpen={legalOpen}
        activeTab={legalTab}
        onChangeTab={setLegalTab}
        onClose={handleCloseLegal}
      />
    </div>
  );
}
