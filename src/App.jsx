import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import CapabilitiesSection from './components/CapabilitiesSection.jsx';
import ComparisonSection from './components/ComparisonSection.jsx';
import HowItWorksSection from './components/HowItWorksSection.jsx';
import PlansSection from './components/PlansSection.jsx';
import DashboardDemo from './components/DashboardDemo.jsx';
import OnboardingSection from './components/OnboardingSection.jsx';
import FaqSection from './components/FaqSection.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState('dropshipping-pro');
  const [planSelectSignal, setPlanSelectSignal] = useState(0);

  const handleSelectPlan = (planId, opts = {}) => {
    setSelectedPlan(planId);
    if (opts.fromPlanCard) {
      setPlanSelectSignal((n) => n + 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#060B19] text-[#F8FAFC] relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 nx-grid-bg opacity-60"
      />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <CapabilitiesSection />
        <ComparisonSection />
        <HowItWorksSection />
        <PlansSection
          selectedPlan={selectedPlan}
          onSelectPlan={handleSelectPlan}
        />
        <DashboardDemo
          selectedPlan={selectedPlan}
          onSelectPlan={handleSelectPlan}
        />
        <OnboardingSection
          selectedPlan={selectedPlan}
          onSelectPlan={handleSelectPlan}
          planSelectSignal={planSelectSignal}
        />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
