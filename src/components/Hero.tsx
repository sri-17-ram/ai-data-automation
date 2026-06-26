import React, { useState, useEffect } from 'react';
import { Database, Sparkles, Cpu, CheckCircle2, ArrowRight, Activity, Terminal } from 'lucide-react';

export const Hero: React.FC = React.memo(() => {
  const [rowsProcessed, setRowsProcessed] = useState(84729103);
  const [liveRate, setLiveRate] = useState(4821);

  // Animate counters for realistic live performance indicators
  useEffect(() => {
    const timer = setInterval(() => {
      setRowsProcessed((prev) => prev + Math.floor(Math.random() * 85 + 20));
      setLiveRate(() => Math.floor(Math.random() * 1200 + 3800));
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative pt-32 pb-24 md:pt-40 md:pb-36 overflow-hidden bg-gradient-to-b from-[#030712] via-[#0b0c1e] to-[#030712]"
      aria-label="Product Hero Section"
    >
      {/* Decorative ambient glowing background circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none animate-pulse-slow" />
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-emerald-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Content Block */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-center lg:text-left animate-slide-up">
            
            {/* Tagline / Badge */}
            <div className="inline-flex items-center space-x-2 bg-violet-500/10 border border-violet-500/20 px-3.5 py-1.5 rounded-full self-center lg:self-start shadow-inner">
              <Sparkles className="h-4 w-4 text-violet-400 animate-pulse" />
              <span className="text-xs font-semibold text-violet-300 font-mono tracking-wide uppercase">
                IIT Frontend Hackathon Entry • 2026 Edition
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.1]">
              Automate Your Data Flows <br />
              <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-emerald-400 bg-clip-text text-transparent">
                With Pure Cognitive AI
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto lg:mx-0 font-sans font-light leading-relaxed">
              Ditch fragile python scripts, complex cron jobs, and brittle ETL builders. 
              AutoFlow intercepts schema drifts, repairs malformed inputs, and structures 
              unstructured payloads automatically at sub-15ms latency.
            </p>

            {/* Trust highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 max-w-lg mx-auto lg:mx-0 text-left">
              <div className="flex items-center space-x-2 text-gray-300 text-xs sm:text-sm">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                <span>Zero-code setup</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300 text-xs sm:text-sm">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                <span>150+ DB & API Connectors</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300 text-xs sm:text-sm hidden sm:flex">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                <span>99.999% Guaranteed SLA</span>
              </div>
            </div>

            {/* Hero CTA Button Layout */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#pricing"
                id="hero-primary-cta"
                className="w-full sm:w-auto bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-medium px-8 py-4 rounded-xl transition-hover text-center shadow-xl shadow-violet-600/20 hover:shadow-violet-600/30 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-violet-500 flex items-center justify-center gap-2 group"
              >
                <span>Deploy Free Pipeline</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 duration-200" />
              </a>
              <a
                href="#bento-demo"
                id="hero-secondary-cta"
                className="w-full sm:w-auto bg-gray-900/60 hover:bg-gray-800/80 border border-gray-800 hover:border-gray-700 text-gray-200 font-medium px-8 py-4 rounded-xl transition-hover text-center backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-gray-700"
              >
                Inspect Live Sandbox
              </a>
            </div>

            {/* Key Metrics row */}
            <div className="border-t border-gray-900/80 pt-6 mt-8 grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0">
              <div className="flex flex-col">
                <span className="text-2xl font-display font-bold text-white tracking-tight">
                  {rowsProcessed.toLocaleString()}
                </span>
                <span className="text-xs text-gray-400 font-mono">Total Rows Synced</span>
              </div>
              <div className="flex flex-col border-l border-gray-900/80 pl-6">
                <span className="text-2xl font-display font-bold text-emerald-400 tracking-tight flex items-center gap-1.5 justify-center lg:justify-start">
                  <Activity className="h-4.5 w-4.5 text-emerald-400 animate-pulse shrink-0" />
                  {liveRate.toLocaleString()}/s
                </span>
                <span className="text-xs text-gray-400 font-mono">Live processing rate</span>
              </div>
            </div>

          </div>

          {/* Interactive Live Pipeline Simulation Console (Right side) */}
          <div className="lg:col-span-5 flex justify-center animate-fade-in">
            <div className="w-full max-w-md bg-gray-950/80 rounded-2xl border border-gray-800/80 shadow-2xl overflow-hidden relative group">
              {/* Card glossy lighting reflection effect */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/35 to-transparent pointer-events-none" />
              
              {/* Header bar */}
              <div className="bg-gray-900/80 border-b border-gray-800/60 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/70" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
                </div>
                <div className="flex items-center space-x-1.5 text-[10px] font-mono text-gray-400 bg-gray-950 px-2.5 py-1 rounded-md border border-gray-800/40">
                  <Terminal className="h-3.5 w-3.5 text-violet-400" />
                  <span>main-pipeline.yaml</span>
                </div>
                <span className="text-[10px] font-mono font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
                  Live Syncing
                </span>
              </div>

              {/* Console Body */}
              <div className="p-5 flex flex-col space-y-4">
                
                {/* Node Lineup diagram */}
                <div className="relative py-4 flex items-center justify-between">
                  
                  {/* Pipeline Horizontal Connection Lines (using pure tailwind/CSS) */}
                  <div className="absolute left-[15%] right-[15%] top-1/2 h-0.5 bg-gray-800 -translate-y-1/2 z-0">
                    {/* Animated custom flowing dot */}
                    <div className="absolute top-0 bottom-0 left-0 w-3 h-full bg-gradient-to-r from-violet-500 to-indigo-400 rounded-full animate-[flow-right_2.5s_infinite_linear]" style={{ willChange: 'left' }} />
                  </div>

                  {/* Node 1: Sources */}
                  <div className="flex flex-col items-center space-y-1.5 z-10">
                    <div className="w-10 h-10 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center shadow-lg group-hover:border-violet-500/40 transition-colors duration-300">
                      <Database className="h-5 w-5 text-gray-300" />
                    </div>
                    <span className="text-[10px] font-mono text-gray-400">REST API</span>
                  </div>

                  {/* Center Node: AutoFlow AI engine */}
                  <div className="flex flex-col items-center space-y-1.5 z-10">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-violet-600/20 to-indigo-600/20 border border-violet-500/40 flex items-center justify-center shadow-lg shadow-violet-500/10 group-hover:shadow-violet-500/20 transition-colors duration-300 animate-pulse-slow">
                      <Cpu className="h-7 w-7 text-violet-400" />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-violet-300">Cognitive Hub</span>
                  </div>

                  {/* Node 3: Destinations */}
                  <div className="flex flex-col items-center space-y-1.5 z-10">
                    <div className="w-10 h-10 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center shadow-lg group-hover:border-emerald-500/40 transition-colors duration-300">
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    </div>
                    <span className="text-[10px] font-mono text-gray-400">Snowflake</span>
                  </div>

                </div>

                {/* Simulated Log Output lines */}
                <div className="bg-gray-950 p-4 rounded-xl border border-gray-900/80 font-mono text-[11px] space-y-2 text-gray-400">
                  <div className="flex justify-between items-center text-gray-500">
                    <span>TIMESTAMPS</span>
                    <span>ACTION STATUS</span>
                  </div>
                  <div className="h-px bg-gray-900/80 my-1" />
                  <div className="flex justify-between items-center text-emerald-400">
                    <span className="text-gray-500">09:33:41.20</span>
                    <span className="flex items-center gap-1">✓ Ingested Stripe webhook payload</span>
                  </div>
                  <div className="flex justify-between items-center text-violet-400">
                    <span className="text-gray-500">09:33:41.22</span>
                    <span className="flex items-center gap-1">✦ Auto-realigned malformed dates</span>
                  </div>
                  <div className="flex justify-between items-center text-indigo-400">
                    <span className="text-gray-500">09:33:41.23</span>
                    <span className="flex items-center gap-1">❖ Masked card_number hash (PII)</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-300">
                    <span className="text-gray-500">09:33:41.25</span>
                    <span className="flex items-center gap-1">→ Synced to BigQuery warehouse</span>
                  </div>
                </div>

                {/* Extra Stats overlay */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="bg-gray-900/60 p-3 rounded-xl border border-gray-800/40 text-center">
                    <span className="block text-[10px] uppercase tracking-wider font-mono text-gray-400">Pipeline Latency</span>
                    <span className="text-lg font-display font-bold text-white">12.4 ms</span>
                  </div>
                  <div className="bg-gray-900/60 p-3 rounded-xl border border-gray-800/40 text-center">
                    <span className="block text-[10px] uppercase tracking-wider font-mono text-gray-400">Success Rate</span>
                    <span className="text-lg font-display font-bold text-emerald-400">99.9997%</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>

      {/* CSS-only animation utility added dynamically */}
      <style>{`
        @keyframes flow-right {
          0% {
            left: 0%;
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            left: 100%;
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
});

Hero.displayName = 'Hero';
