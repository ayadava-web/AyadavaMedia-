import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeStrip from './components/MarqueeStrip';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import ServicesGrid from './components/ServicesGrid';
import DeliverablesSection from './components/DeliverablesSection';
import CampaignExamples from './components/CampaignExamples';
import FounderSection from './components/FounderSection';
import WhyUsSection from './components/WhyUsSection';
import ProcessTimeline from './components/ProcessTimeline';
import PricingSection from './components/PricingSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-background text-white selection:bg-primary selection:text-white">
      <Navbar />
      <Hero />
      <MarqueeStrip />
      <ProblemSection />
      <SolutionSection />
      <ServicesGrid />
      <DeliverablesSection />
      <CampaignExamples />
      <FounderSection />
      <WhyUsSection />
      <ProcessTimeline />
      <PricingSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
