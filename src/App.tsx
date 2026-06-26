import { useState, useCallback } from 'react';
import { Currency } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { BentoGridAccordion } from './components/BentoGridAccordion';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

export default function App() {
  // Global Currency State synced between Navbar currency drop-down and Pricing grid
  const [currency, setCurrency] = useState<Currency>('INR');

  // Shared active card state, keeping Desktop Bento and Mobile Accordion fully synced during resizes!
  const [activeCardId, setActiveCardId] = useState<string>('ingest');

  const handleCurrencyChange = useCallback((curr: Currency) => {
    setCurrency(curr);
  }, []);

  const handleActiveCardChange = useCallback((id: string) => {
    setActiveCardId(id);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#030712] text-gray-100 selection:bg-violet-600/20 selection:text-violet-300 antialiased overflow-x-hidden">
      
      {/* Sticky Navbar */}
      <Navbar currency={currency} setCurrency={handleCurrencyChange} />

      {/* Main content body */}
      <main id="main-content">
        {/* Hero Section */}
        <Hero />

        {/* Core Value Features Section */}
        <Features />

        {/* Responsive Bento Grid to Accordion Hybrid Demo */}
        <BentoGridAccordion activeCardId={activeCardId} setActiveCardId={handleActiveCardChange} />

        {/* Dynamic Pricing matrix toggle section */}
        <Pricing currency={currency} setCurrency={handleCurrencyChange} />

        {/* Customer Success Testimonials */}
        <Testimonials />

        {/* Creative Call to Action Block */}
        <CTA />
      </main>

      {/* Unified compliance footer */}
      <Footer />
      
    </div>
  );
}
