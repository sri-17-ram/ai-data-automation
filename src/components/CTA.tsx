import React, { useState, useCallback } from 'react';
import { ArrowRight, Sparkles, Database, Check, Loader2 } from 'lucide-react';

export const CTA: React.FC = React.memo(() => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 1200);
  }, [email]);

  return (
    <section
      id="cta"
      className="py-24 bg-gray-950 relative overflow-hidden"
      aria-label="Call to Action Section"
    >
      {/* Decorative ambient glowing lines & circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-violet-600/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-tr from-[#0c0d24] via-[#040510] to-[#0d0e28] border border-gray-800/80 rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl text-center flex flex-col items-center">
          
          {/* Tagline Badge */}
          <div className="inline-flex items-center space-x-2 bg-violet-500/10 border border-violet-500/20 px-3.5 py-1.5 rounded-full mb-6">
            <Sparkles className="h-4.5 w-4.5 text-violet-400" />
            <span className="text-[10px] sm:text-xs font-semibold text-violet-300 font-mono tracking-wider uppercase">
              Immediate Provisioning • 2-Min Setup
            </span>
          </div>

          {/* Titles */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight max-w-2xl leading-tight">
            Deploy Your First Auto-Healing Pipeline
          </h2>
          <p className="text-gray-300 font-sans font-light text-sm sm:text-base max-w-xl mt-4 leading-relaxed">
            Intersept schema drifts, mask PII data, and push transformed records directly to BigQuery, Snowflake, or custom Slack webhooks.
          </p>

          {/* Form & Micro Interactive Simulation */}
          <div className="mt-8 w-full max-w-md">
            {status !== 'success' ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  placeholder="Enter your work email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={status === 'submitting'}
                  className="w-full bg-gray-950 border border-gray-800 focus:border-violet-500 hover:border-gray-700 px-5 py-4 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30 transition-hover"
                  aria-label="Email address for subscription"
                />
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full sm:w-auto bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-sm px-7 py-4 rounded-xl transition-hover shrink-0 flex items-center justify-center gap-2 shadow-lg shadow-violet-600/15 cursor-pointer disabled:opacity-50"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-white" />
                      <span>Provisioning...</span>
                    </>
                  ) : (
                    <>
                      <span>Start Free</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="bg-gray-950/80 border border-emerald-500/35 p-6 rounded-2xl animate-fade-in flex flex-col items-center space-y-3 shadow-inner">
                <div className="h-10 w-10 bg-emerald-500/15 rounded-xl flex items-center justify-center border border-emerald-500/30">
                  <Check className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <span className="text-sm font-semibold text-white block">Pipeline provisioning initiated!</span>
                  <span className="text-xs text-gray-400 font-light block mt-0.5">Check your inbox at <span className="text-violet-300 font-mono font-medium">{email}</span> for direct cluster tokens.</span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Checklist below form */}
          <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[11px] font-mono text-gray-400">
            <span className="flex items-center gap-1">
              <Check className="h-3.5 w-3.5 text-emerald-400" /> No credit card required
            </span>
            <span className="flex items-center gap-1">
              <Check className="h-3.5 w-3.5 text-emerald-400" /> 14-Day Pro access trial
            </span>
            <span className="flex items-center gap-1">
              <Check className="h-3.5 w-3.5 text-emerald-400" /> Free custom live setup
            </span>
          </div>

        </div>
      </div>
    </section>
  );
});

CTA.displayName = 'CTA';
