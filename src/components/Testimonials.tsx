import React, { useMemo } from 'react';
import { testimonials } from '../utils/testimonialsData';
import { Star, Quote } from 'lucide-react';

export const Testimonials: React.FC = React.memo(() => {
  const list = useMemo(() => testimonials, []);

  return (
    <section
      id="testimonials"
      className="py-24 bg-gradient-to-b from-[#030712] via-[#090a18] to-[#030712] relative"
      aria-label="Customer Success Testimonials"
    >
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-400 font-mono">
            Enterprise Endorsements
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-tight">
            Loved by Developers, Trusted by Platforms
          </h2>
          <p className="text-gray-400 font-sans font-light">
            Discover how leading engineering organizations and fast-growing startups leverage 
            AutoFlow to automate their data infrastructure.
          </p>
        </div>

        {/* Testimonials Deck Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {list.map((item) => (
            <div
              key={item.id}
              className="relative bg-gray-950/60 border border-gray-800/80 hover:border-violet-500/35 p-8 rounded-2xl flex flex-col justify-between transition-hover group"
            >
              {/* Glossy top borders */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent pointer-events-none" />

              <div className="space-y-6">
                
                {/* Rating Stars & Quote symbol layout */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {[...Array(item.rating)].map((_, idx) => (
                      <Star key={idx} className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="h-8 w-8 text-violet-500/20 group-hover:text-violet-500/35 transition-colors duration-200" />
                </div>

                {/* Quote Text */}
                <p className="text-sm text-gray-300 leading-relaxed font-sans font-light italic">
                  "{item.text}"
                </p>
              </div>

              {/* User Bio Footer */}
              <div className="mt-8 pt-6 border-t border-gray-900 flex items-center space-x-3.5">
                <img
                  src={item.avatarUrl}
                  alt={`Profile avatar of ${item.name}`}
                  className="h-11 w-11 rounded-xl object-cover border border-gray-800/80 group-hover:border-violet-500/20 transition-colors duration-200"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <span className="text-sm font-semibold text-white block">
                    {item.name}
                  </span>
                  <span className="text-xs text-gray-400 block font-light">
                    {item.role}, <span className="text-violet-300 font-medium">{item.company}</span>
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Interactive Stats Footnote Banner */}
        <div className="mt-16 text-center">
          <p className="text-xs font-mono text-gray-500 uppercase tracking-widest">
            OVER 12,000+ INFRASTRUCTURE PIPELINES RUNNING COMPLIANTLY IN 2026
          </p>
        </div>

      </div>
    </section>
  );
});

Testimonials.displayName = 'Testimonials';
