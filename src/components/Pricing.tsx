import React, { useState, useMemo, useCallback } from 'react';
import { Currency, BillingCycle, PriceItem } from '../types';
import { pricingMatrix, formatPrice } from '../utils/pricing';
import { Check, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';

interface PricingProps {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
}

// Separate PricingCard to allow granular memoization and zero unnecessary re-renders
const PricingCard: React.FC<{
  item: PriceItem;
  cycle: BillingCycle;
  currency: Currency;
}> = React.memo(({ item, cycle, currency }) => {
  const currentPrice = useMemo(() => {
    return item.price[cycle][currency];
  }, [item, cycle, currency]);

  const formattedPrice = useMemo(() => {
    return formatPrice(currentPrice, currency);
  }, [currentPrice, currency]);

  const savedAmount = useMemo(() => {
    const monthlyPrice = item.price.monthly[currency];
    const annualPrice = item.price.annual[currency];
    return (monthlyPrice - annualPrice) * 12;
  }, [item, currency]);

  const formattedSavedAmount = useMemo(() => {
    return formatPrice(savedAmount, currency);
  }, [savedAmount, currency]);

  return (
    <div
      id={`pricing-card-${item.id}`}
      className={`relative rounded-3xl p-8 border flex flex-col justify-between transition-hover ${
        item.isPopular
          ? 'border-violet-500 bg-gray-900/80 shadow-xl shadow-violet-500/5'
          : 'border-gray-800 bg-gray-950/40 hover:border-gray-700'
      }`}
    >
      {/* Popular Badge decoration */}
      {item.isPopular && item.badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-mono text-xs font-semibold px-4 py-1.5 rounded-full shadow-lg border border-violet-400/20 flex items-center gap-1">
          <Sparkles className="h-3.5 w-3.5 text-white animate-pulse" />
          {item.badge}
        </span>
      )}

      <div className="space-y-6">
        {/* Header Title */}
        <div>
          <h3 className="text-xl font-display font-extrabold text-white">
            {item.name}
          </h3>
          <p className="text-xs text-gray-400 mt-2 font-sans font-light min-h-[32px]">
            {item.description}
          </p>
        </div>

        {/* Pricing tag */}
        <div className="py-4 border-y border-gray-900 flex flex-col">
          <div className="flex items-baseline space-x-1.5">
            <span className="text-4xl sm:text-5xl font-display font-black text-white tracking-tight">
              {formattedPrice}
            </span>
            <span className="text-sm font-mono text-gray-400">/mo</span>
          </div>
          {cycle === 'annual' && (
            <span className="text-xs text-emerald-400 mt-2 font-semibold font-mono bg-emerald-500/10 px-2 py-1 rounded self-start border border-emerald-500/10">
              Save {formattedSavedAmount} billed annually
            </span>
          )}
        </div>

        {/* Features Checklist */}
        <div className="space-y-4">
          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block font-medium">
            CAPABILITY PERMITS
          </span>
          <ul className="space-y-3" aria-label={`Features list for ${item.name}`}>
            {item.features.map((feat, idx) => (
              <li key={idx} className="flex items-start space-x-3 text-sm text-gray-200">
                <Check className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                <span className="font-sans font-light leading-snug">{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Subscription CTA Action */}
      <div className="mt-8">
        <button
          type="button"
          id={`btn-subscribe-${item.id}`}
          className={`w-full py-4 px-6 rounded-xl font-medium text-sm transition-hover cursor-pointer focus:outline-none focus:ring-2 ${
            item.isPopular
              ? 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-600/10 hover:shadow-violet-600/20 focus:ring-violet-500'
              : 'bg-gray-900 border border-gray-800 hover:border-gray-700 text-gray-200 hover:bg-gray-800 focus:ring-gray-700'
          }`}
          aria-label={`${item.ctaText} under ${item.name} plan`}
        >
          {item.ctaText}
        </button>
      </div>
    </div>
  );
});

PricingCard.displayName = 'PricingCard';

export const Pricing: React.FC<PricingProps> = React.memo(({ currency, setCurrency }) => {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual');

  const handleCycleToggle = useCallback(() => {
    setBillingCycle((prev) => (prev === 'monthly' ? 'annual' : 'monthly'));
  }, []);

  const selectCurrency = useCallback((curr: Currency) => {
    setCurrency(curr);
  }, [setCurrency]);

  const starterItem = useMemo(() => pricingMatrix.starter, []);
  const proItem = useMemo(() => pricingMatrix.pro, []);
  const enterpriseItem = useMemo(() => pricingMatrix.enterprise, []);

  return (
    <section
      id="pricing"
      className="py-24 bg-gray-950/40 relative border-t border-gray-900/60"
      aria-label="Product Pricing Section"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-500/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title and Descriptions */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-400 font-mono">
            Subscription Matrix
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-tight">
            Transparent Pricing Built for Every Scale
          </h2>
          <p className="text-gray-400 font-sans font-light">
            Deploy cognitive data pipelines that auto-adjust dynamically. Toggle currencies instantly. 
            No surprises, no opaque overhead contracts, cancel any time.
          </p>

          {/* Interactive Toggle Switch Controls */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            
            {/* Billing Cycle Selector Switch */}
            <div className="flex items-center bg-gray-900 p-1 rounded-2xl border border-gray-800 shadow-inner">
              <button
                type="button"
                className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-hover cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'bg-gray-800 text-white shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
                onClick={() => setBillingCycle('monthly')}
              >
                Monthly billing
              </button>
              <button
                type="button"
                className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-hover cursor-pointer flex items-center gap-1.5 ${
                  billingCycle === 'annual'
                    ? 'bg-violet-600 text-white shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
                onClick={() => setBillingCycle('annual')}
              >
                <span>Annual billing</span>
                <span className="text-[10px] bg-violet-500/20 text-violet-300 font-mono px-1.5 py-0.5 rounded-full border border-violet-500/35 font-bold">
                  Save 20%
                </span>
              </button>
            </div>

            {/* Currency Selector (INR, USD, EUR) */}
            <div className="flex items-center bg-gray-900 p-1 rounded-2xl border border-gray-800 shadow-inner">
              {(['INR', 'USD', 'EUR'] as Currency[]).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-hover cursor-pointer ${
                    currency === curr
                      ? 'bg-gray-800 text-white shadow-md border-b border-gray-700'
                      : 'text-gray-400 hover:text-white'
                  }`}
                  onClick={() => selectCurrency(curr)}
                >
                  {curr}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Pricing Matrix Deck */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          <PricingCard item={starterItem} cycle={billingCycle} currency={currency} />
          <PricingCard item={proItem} cycle={billingCycle} currency={currency} />
          <PricingCard item={enterpriseItem} cycle={billingCycle} currency={currency} />
        </div>

        {/* Bottom Guarantee Banner */}
        <div className="mt-12 bg-gray-900/40 border border-gray-800/80 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto">
          <div className="flex items-center space-x-3">
            <div className="bg-violet-500/10 p-2.5 rounded-xl border border-violet-500/15">
              <ShieldCheck className="h-5 w-5 text-violet-400" />
            </div>
            <div>
              <span className="text-sm font-semibold text-white block">Secure payments & SLA guarantee</span>
              <span className="text-xs text-gray-400 font-light block">Every sub is backed by PCI-DSS protocols and guaranteed pipeline credits.</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono bg-gray-950 px-3.5 py-2 rounded-xl border border-gray-800/40">
            <AlertCircle className="h-4 w-4 text-violet-400 shrink-0" />
            <span>Multi-currency dynamic sync enabled</span>
          </div>
        </div>

      </div>
    </section>
  );
});

Pricing.displayName = 'Pricing';
