import React, { useMemo, useCallback } from 'react';
import { BentoCard } from '../types';
import { bentoCards } from '../utils/bentoData';
import { Database, Cpu, ShieldCheck, Sparkles, ArrowUpRight, Check, ChevronDown } from 'lucide-react';

interface BentoGridAccordionProps {
  activeCardId: string;
  setActiveCardId: (id: string) => void;
}

// Map strings to Lucide components for strict safety and modularity
const IconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Database: Database,
  Cpu: Cpu,
  ShieldCheck: ShieldCheck,
  Sparkles: Sparkles,
  ArrowUpRight: ArrowUpRight,
};

export const BentoGridAccordion: React.FC<BentoGridAccordionProps> = React.memo(({ activeCardId, setActiveCardId }) => {
  const cards = useMemo(() => bentoCards, []);

  const activeCard = useMemo(() => {
    return cards.find((c) => c.id === activeCardId) || cards[0];
  }, [cards, activeCardId]);

  const handleCardClick = useCallback((id: string) => {
    setActiveCardId(id);
  }, [setActiveCardId]);

  return (
    <section
      id="bento-demo"
      className="py-24 bg-gradient-to-b from-[#030712] via-[#080816] to-[#030712] relative"
      aria-label="Interactive Bento Grid Demo"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-400 font-mono">
            Interactive Control Center
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-tight">
            How AutoFlow Controls Your Pipelines
          </h2>
          <p className="text-gray-400 font-sans font-light">
            Toggle, inspect, and test each segment of our premium pipeline processor. 
            Click any section on Desktop or tap the Accordion items on Mobile to trigger live mock operations.
          </p>
        </div>

        {/* ----------------- MOBILE VIEW (Accordion) ----------------- */}
        <div className="block md:hidden space-y-3">
          {cards.map((card) => {
            const Icon = IconMap[card.iconName] || Database;
            const isOpen = card.id === activeCardId;
            
            return (
              <div
                key={card.id}
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? 'border-violet-500/50 bg-gray-900/90 shadow-lg shadow-violet-500/5'
                    : 'border-gray-800 bg-gray-900/40'
                }`}
              >
                {/* Accordion Trigger Header */}
                <button
                  type="button"
                  className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                  onClick={() => handleCardClick(card.id)}
                  aria-expanded={isOpen}
                  aria-label={`Toggle ${card.title} details`}
                >
                  <div className="flex items-center space-x-3.5">
                    <div className={`p-2.5 rounded-xl bg-gray-950 border ${isOpen ? 'border-violet-500/30' : 'border-gray-800'}`}>
                      <Icon className={`h-5 w-5 ${isOpen ? 'text-violet-400' : 'text-gray-400'}`} />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-violet-400 font-semibold block mb-0.5">
                        {card.badge}
                      </span>
                      <h3 className="text-sm font-display font-bold text-white">
                        {card.title}
                      </h3>
                    </div>
                  </div>
                  <ChevronDown className={`h-5 w-5 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-violet-400' : ''}`} />
                </button>

                {/* Accordion Content (with CSS Grid auto-expanding transition-layout) */}
                <div
                  className={`grid transition-layout duration-350 ease-in-out ${
                    isOpen ? 'grid-template-rows-[1fr] opacity-100' : 'grid-template-rows-[0fr] opacity-0 pointer-events-none'
                  }`}
                  style={{ display: 'grid', gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <div className="p-5 pt-0 border-t border-gray-800/40 space-y-4">
                      <p className="text-xs text-gray-300 leading-relaxed font-light">
                        {card.detailText}
                      </p>
                      
                      {/* Metric Stat Block */}
                      {card.stat && (
                        <div className="bg-gray-950/60 p-4 rounded-xl border border-gray-800/60 flex items-center justify-between">
                          <span className="text-xs text-gray-400 font-mono">{card.statLabel}</span>
                          <span className="text-lg font-display font-bold text-violet-300">{card.stat}</span>
                        </div>
                      )}

                      {/* Feature Bullet Checklist */}
                      {card.featureList && (
                        <div className="space-y-2">
                          <span className="text-[10px] font-mono text-gray-400 block uppercase tracking-wider">Included Capabilities</span>
                          <div className="grid grid-cols-1 gap-2">
                            {card.featureList.map((feat, idx) => (
                              <div key={idx} className="flex items-center space-x-2 text-xs text-gray-300">
                                <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                                <span>{feat}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ----------------- DESKTOP VIEW (Bento Grid) ----------------- */}
        <div className="hidden md:grid grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Bento Card Grid Selector (Span 7) */}
          <div className="col-span-7 grid grid-cols-2 gap-4">
            
            {cards.map((card, idx) => {
              const Icon = IconMap[card.iconName] || Database;
              const isActive = card.id === activeCardId;
              
              // Custom layout rules to make it a distinct Bento grid
              // Card 0 and Card 4 span 2 columns, others span 1.
              const isColSpan2 = card.id === 'ingest' || card.id === 'deliver';
              const borderAccentColor = isActive
                ? 'border-violet-500 bg-gray-900/90 shadow-lg shadow-violet-500/5'
                : 'border-gray-800 bg-gray-900/40 hover:border-gray-700 hover:bg-gray-900/60';

              return (
                <button
                  key={card.id}
                  onClick={() => handleCardClick(card.id)}
                  className={`text-left rounded-2xl p-6 border transition-hover focus:outline-none flex flex-col justify-between cursor-pointer group ${borderAccentColor} ${
                    isColSpan2 ? 'col-span-2' : 'col-span-1'
                  }`}
                  style={{ minHeight: '190px' }}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className={`p-2.5 rounded-xl bg-gray-950 border ${isActive ? 'border-violet-500/30 text-violet-400' : 'border-gray-800 text-gray-400'} transition-colors duration-200`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/10 font-semibold">
                        {card.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-display font-bold text-white group-hover:text-violet-300 transition-colors duration-180">
                        {card.title}
                      </h3>
                      <p className="text-xs text-gray-400 mt-1 line-clamp-2 font-light">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  {card.stat && (
                    <div className="mt-4 pt-3 border-t border-gray-900/60 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-gray-400">{card.statLabel}</span>
                      <span className="text-sm font-display font-semibold text-white group-hover:text-violet-300 transition-colors duration-180">
                        {card.stat}
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Block: Live Deep Inspector Panel (Span 5) */}
          <div className="col-span-5 flex">
            <div className="w-full bg-gray-950 border border-gray-800/80 rounded-2xl p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl">
              {/* Glossy line effect */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/25 to-transparent pointer-events-none" />
              
              <div className="space-y-6">
                <div className="flex items-center space-x-3 pb-4 border-b border-gray-900">
                  <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-widest">
                    SYSTEM INSPECTOR ON
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono text-violet-400 uppercase tracking-wider font-semibold">
                    {activeCard.badge} Operations
                  </span>
                  <h3 className="text-2xl font-display font-extrabold text-white">
                    {activeCard.title}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed font-light">
                    {activeCard.detailText}
                  </p>
                </div>

                {/* Checklist block */}
                {activeCard.featureList && (
                  <div className="space-y-3 pt-2">
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">
                      ENGINE CAPABILITY PROTOCOLS
                    </span>
                    <div className="space-y-2.5">
                      {activeCard.featureList.map((feat, idx) => (
                        <div key={idx} className="flex items-center space-x-3 text-sm text-gray-200">
                          <div className="h-5 w-5 rounded bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                            <Check className="h-3 w-3 text-emerald-400" />
                          </div>
                          <span className="font-sans font-light">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Inspector Live Stats Monitor Footer */}
              <div className="mt-8 pt-6 border-t border-gray-900 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-gray-400">STATUS LEVEL:</span>
                  <span className="text-emerald-400 font-bold">OPTIMIZED</span>
                </div>
                
                {activeCard.stat && (
                  <div className="bg-gray-900/60 p-4 rounded-xl border border-gray-800/50 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                        {activeCard.statLabel}
                      </span>
                      <span className="text-xs text-gray-400 font-sans mt-0.5">Calculated in real-time</span>
                    </div>
                    <span className="text-2xl font-display font-extrabold text-white">
                      {activeCard.stat}
                    </span>
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
});

BentoGridAccordion.displayName = 'BentoGridAccordion';
