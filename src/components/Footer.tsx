import React from 'react';
import { Layers, Github, Twitter, Linkedin, Sparkles, Activity } from 'lucide-react';

export const Footer: React.FC = React.memo(() => {
  return (
    <footer
      id="site-footer"
      className="bg-gray-950 text-gray-400 py-16 border-t border-gray-900/60"
      aria-label="Site Footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 mb-12">
          
          {/* Logo Brand segment */}
          <div className="col-span-1 md:col-span-4 flex flex-col space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-tr from-violet-600 to-indigo-600 p-2 rounded-xl flex items-center justify-center text-white">
                <Layers className="h-5 w-5" />
              </div>
              <span className="font-display font-bold text-lg text-white tracking-tight">AutoFlow</span>
            </div>
            <p className="text-xs text-gray-400 max-w-sm leading-relaxed font-light font-sans">
              Deploying autonomous pipeline technologies. Intersepting schema errors, 
              managing dynamic API compliance, and dispatching datasets with absolute speed in 2026.
            </p>
            <div className="flex space-x-4 pt-2 text-gray-500">
              <a href="#" className="hover:text-white transition-hover" aria-label="AutoFlow Twitter page"><Twitter className="h-4 w-4" /></a>
              <a href="#" className="hover:text-white transition-hover" aria-label="AutoFlow Github page"><Github className="h-4 w-4" /></a>
              <a href="#" className="hover:text-white transition-hover" aria-label="AutoFlow LinkedIn page"><Linkedin className="h-4 w-4" /></a>
            </div>
          </div>

          {/* Links Section 1: Product */}
          <div className="col-span-1 md:col-span-2 flex flex-col space-y-3">
            <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">Product</span>
            <a href="#features" className="text-xs hover:text-white transition-hover">Inbound Connections</a>
            <a href="#bento-demo" className="text-xs hover:text-white transition-hover">AI SQL Transformers</a>
            <a href="#pricing" className="text-xs hover:text-white transition-hover">Compliance Shields</a>
            <a href="#pricing" className="text-xs hover:text-white transition-hover">Pricing Plans</a>
          </div>

          {/* Links Section 2: Platform */}
          <div className="col-span-1 md:col-span-2 flex flex-col space-y-3">
            <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">Platform</span>
            <a href="#" className="text-xs hover:text-white transition-hover">Developer Console</a>
            <a href="#" className="text-xs hover:text-white transition-hover">Operations Hub</a>
            <a href="#" className="text-xs hover:text-white transition-hover">SLA Status</a>
            <a href="#" className="text-xs hover:text-white transition-hover">Open Source Core</a>
          </div>

          {/* Links Section 3: Company */}
          <div className="col-span-1 md:col-span-2 flex flex-col space-y-3">
            <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">Company</span>
            <a href="#" className="text-xs hover:text-white transition-hover">About Us</a>
            <a href="#" className="text-xs hover:text-white transition-hover">Engineering Blog</a>
            <a href="#" className="text-xs hover:text-white transition-hover">Security Certs</a>
            <a href="#" className="text-xs hover:text-white transition-hover">Careers</a>
          </div>

          {/* Links Section 4: Compliance */}
          <div className="col-span-1 md:col-span-2 flex flex-col space-y-3">
            <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">Compliance</span>
            <span className="text-xs font-light block">ISO/IEC 27001 Certified</span>
            <span className="text-xs font-light block">SOC 2 Type II Audited</span>
            <span className="text-xs font-light block">GDPR & HIPAA Guarded</span>
            <span className="text-xs font-light block">Indian UPI Security Compliant</span>
          </div>

        </div>

        {/* Separator line */}
        <div className="border-t border-gray-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col space-y-1">
            <span className="text-[10px] font-mono tracking-wide">
              © 2026 AutoFlow AI Systems Inc. All rights reserved.
            </span>
            <span className="text-[10px] font-mono text-gray-500">
              IIT Frontend Hackathon Entry. Engineered for ultimate responsiveness & speed.
            </span>
          </div>

          {/* SLA badge and stats */}
          <div className="flex items-center space-x-2 text-[10px] font-mono bg-gray-900 border border-gray-800/80 px-3 py-1.5 rounded-lg text-emerald-400">
            <Activity className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
            <span>ALL REGIONAL INGESTION PLATFORMS ONLINE: 99.999%</span>
          </div>
        </div>

      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';
