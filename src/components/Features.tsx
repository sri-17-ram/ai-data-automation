import React from 'react';
import { Zap, Lock, Settings, Layers, RefreshCw, BarChart3 } from 'lucide-react';

interface FeatureItem {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  colorClass: string;
  bgClass: string;
}

export const Features: React.FC = React.memo(() => {
  const coreFeatures: FeatureItem[] = [
    {
      icon: Zap,
      title: "Sub-Second Auto-Execution",
      description: "Our distributed streaming nodes process millions of records in real-time. No batch lag, no buffering queues, just immediate database delivery.",
      colorClass: "text-amber-400",
      bgClass: "from-amber-500/10 to-transparent",
    },
    {
      icon: Lock,
      title: "Bank-Grade Encryption",
      description: "End-to-end encryption at rest and in transit. Integrated credential vaults store database secrets securely with regular automated rotations.",
      colorClass: "text-indigo-400",
      bgClass: "from-indigo-500/10 to-transparent",
    },
    {
      icon: Settings,
      title: "Adaptive Schema Discovery",
      description: "No more pipeline crashes due to unexpected upstream API schema changes. The cognitive parser instantly handles, updates, and notifies you of drifts.",
      colorClass: "text-emerald-400",
      bgClass: "from-emerald-500/10 to-transparent",
    },
    {
      icon: Layers,
      title: "Unified Source Cataloging",
      description: "AutoFlow maps all your tables, APIs, and microservice outputs automatically. View cross-system data lineages with absolute visual clarity.",
      colorClass: "text-violet-400",
      bgClass: "from-violet-500/10 to-transparent",
    },
    {
      icon: RefreshCw,
      title: "Intelligent Deduplication",
      description: "Say goodbye to double-counted sales or duplicated log records. Dynamic window hash tracking drops duplicates at the pipeline edge.",
      colorClass: "text-rose-400",
      bgClass: "from-rose-500/10 to-transparent",
    },
    {
      icon: BarChart3,
      title: "Live Volumetric Analytics",
      description: "Visualize and query streaming volumes, latency, error thresholds, and schema history dynamically in a comprehensive operations console.",
      colorClass: "text-sky-400",
      bgClass: "from-sky-500/10 to-transparent",
    }
  ];

  return (
    <section
      id="features"
      className="py-20 bg-gray-950/60 relative border-y border-gray-900/60"
      aria-label="Core Engineering Features"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-500/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-400 font-mono">
            Unrivaled Infrastructure
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-tight">
            Designed for Zero-Maintenance Big Data
          </h2>
          <p className="text-gray-400 font-sans font-light">
            Engineered from scratch to solve the most painful hurdles in modern data operations. 
            No complex deployments, zero manual server management, and instant integrations.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coreFeatures.map((feat, index) => {
            const IconComponent = feat.icon;
            return (
              <div
                key={index}
                className="group relative bg-gray-900/40 hover:bg-gray-900/80 border border-gray-800/80 hover:border-violet-500/35 rounded-2xl p-6 transition-hover overflow-hidden"
              >
                {/* Background soft glow gradient */}
                <div className={`absolute -right-4 -bottom-4 w-32 h-32 bg-gradient-to-br ${feat.bgClass} opacity-0 group-hover:opacity-100 blur-xl transition-all duration-300`} />

                <div className="flex flex-col space-y-4 relative z-10">
                  {/* Icon Frame */}
                  <div className="w-12 h-12 rounded-xl bg-gray-950 border border-gray-800/80 flex items-center justify-center shadow-inner group-hover:border-violet-500/20 transition-colors duration-200">
                    <IconComponent className={`h-6 w-6 ${feat.colorClass}`} />
                  </div>

                  <h3 className="text-lg font-display font-bold text-white group-hover:text-violet-300 transition-colors duration-180">
                    {feat.title}
                  </h3>

                  <p className="text-sm text-gray-400 leading-relaxed font-sans font-light">
                    {feat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
});

Features.displayName = 'Features';
