import React, { useState, useEffect, useCallback } from 'react';
import { Currency } from '../types';
import { Layers, Globe, ChevronDown, Menu, X, Sparkles, Activity } from 'lucide-react';

interface NavbarProps {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
}

export const Navbar: React.FC<NavbarProps> = React.memo(({ currency, setCurrency }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  const selectCurrency = useCallback((curr: Currency) => {
    setCurrency(curr);
    setIsCurrencyDropdownOpen(false);
  }, [setCurrency]);

  const currencyLabels: Record<Currency, string> = {
    USD: 'USD ($)',
    INR: 'INR (₹)',
    EUR: 'EUR (€)',
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-gray-950/80 backdrop-blur-md border-b border-gray-900/60 py-3 shadow-lg shadow-black/10'
          : 'bg-transparent py-5 border-b border-transparent'
      }`}
      aria-label="Primary Site Navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            id="nav-logo"
            className="flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-violet-500 rounded-lg p-1 transition-hover hover:opacity-90"
            aria-label="AutoFlow AI Homepage"
          >
            <div className="bg-gradient-to-tr from-violet-600 to-indigo-600 p-2 rounded-xl flex items-center justify-center text-white shadow-md shadow-violet-500/20">
              <Layers className="h-6 w-6 animate-pulse-slow" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl tracking-tight text-white flex items-center gap-1.5">
                AutoFlow <span className="text-xs bg-violet-500/10 text-violet-400 px-1.5 py-0.5 rounded font-mono border border-violet-500/20">AI</span>
              </span>
              <span className="text-[10px] text-gray-400 tracking-widest uppercase font-mono">Data Automation Hub</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-sm font-medium text-gray-300 hover:text-white transition-hover focus:outline-none focus:text-white">Features</a>
            <a href="#bento-demo" className="text-sm font-medium text-gray-300 hover:text-white transition-hover focus:outline-none focus:text-white">Bento Demo</a>
            <a href="#pricing" className="text-sm font-medium text-gray-300 hover:text-white transition-hover focus:outline-none focus:text-white">Pricing Plans</a>
            <a href="#testimonials" className="text-sm font-medium text-gray-300 hover:text-white transition-hover focus:outline-none focus:text-white">Testimonials</a>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Currency Dropdown */}
            <div className="relative">
              <button
                id="currency-toggle-desktop"
                type="button"
                className="flex items-center space-x-1.5 bg-gray-900 hover:bg-gray-800 border border-gray-800 px-3.5 py-2 rounded-xl text-sm font-medium text-gray-300 transition-hover focus:outline-none focus:ring-2 focus:ring-violet-500"
                onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                aria-haspopup="true"
                aria-expanded={isCurrencyDropdownOpen}
                aria-label={`Select currency. Current currency is ${currency}`}
              >
                <Globe className="h-4 w-4 text-gray-400" />
                <span>{currency}</span>
                <ChevronDown className={`h-3 w-3 text-gray-400 transition-transform duration-200 ${isCurrencyDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isCurrencyDropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-40 rounded-xl bg-gray-900 border border-gray-800 shadow-xl py-1 z-50 animate-fade-in"
                  role="menu"
                  aria-orientation="vertical"
                >
                  {(['INR', 'USD', 'EUR'] as Currency[]).map((curr) => (
                    <button
                      key={curr}
                      onClick={() => selectCurrency(curr)}
                      className={`flex w-full items-center px-4 py-2 text-sm text-left ${
                        currency === curr ? 'bg-violet-600/10 text-violet-400 font-semibold' : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
                      } transition-hover`}
                      role="menuitem"
                    >
                      {currencyLabels[curr]}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Ingestion Monitor Link */}
            <a
              href="#bento-demo"
              className="flex items-center space-x-1.5 bg-gray-900/40 hover:bg-gray-800/40 border border-violet-500/20 hover:border-violet-500/40 px-4 py-2 rounded-xl text-xs font-mono text-violet-400 transition-hover"
            >
              <Activity className="h-3.5 w-3.5 text-violet-400 animate-pulse" />
              <span>Live Monitor</span>
            </a>

            {/* Main CTA */}
            <a
              href="#pricing"
              id="nav-cta-desktop"
              className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-medium text-sm px-5 py-2.5 rounded-xl transition-hover shadow-lg shadow-violet-600/10 hover:shadow-violet-600/20 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-violet-500"
            >
              Get Started Free
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-3">
            {/* Quick Currency Selector for mobile (Direct Toggle for accessibility) */}
            <button
              onClick={() => {
                const list: Currency[] = ['USD', 'INR', 'EUR'];
                const nextIdx = (list.indexOf(currency) + 1) % list.length;
                setCurrency(list[nextIdx]);
              }}
              className="flex items-center space-x-1 bg-gray-900 border border-gray-800 px-2.5 py-1.5 rounded-lg text-xs text-gray-300 font-medium"
              aria-label={`Cycle currency. Current: ${currency}`}
            >
              <Globe className="h-3.5 w-3.5 text-violet-400" />
              <span>{currency}</span>
            </button>

            <button
              id="mobile-menu-toggle"
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-xl text-gray-400 hover:text-white hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
              onClick={toggleMobileMenu}
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle main menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        id="mobile-menu-drawer"
        className={`md:hidden fixed inset-x-0 top-[65px] bg-gray-950 border-b border-gray-900/80 p-6 z-40 transition-layout duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-[400px] opacity-100 shadow-2xl' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col space-y-4">
          <a
            href="#features"
            className="text-base font-medium text-gray-300 hover:text-white transition-hover py-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Features
          </a>
          <a
            href="#bento-demo"
            className="text-base font-medium text-gray-300 hover:text-white transition-hover py-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Bento Demo
          </a>
          <a
            href="#pricing"
            className="text-base font-medium text-gray-300 hover:text-white transition-hover py-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Pricing Plans
          </a>
          <a
            href="#testimonials"
            className="text-base font-medium text-gray-300 hover:text-white transition-hover py-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Testimonials
          </a>

          <div className="border-t border-gray-900 pt-4 flex flex-col space-y-4">
            <div className="flex items-center justify-between text-sm text-gray-400">
              <span className="flex items-center gap-1.5">
                <Globe className="h-4 w-4" /> Global Currency
              </span>
              <div className="flex gap-2">
                {(['INR', 'USD', 'EUR'] as Currency[]).map((curr) => (
                  <button
                    key={curr}
                    onClick={() => selectCurrency(curr)}
                    className={`px-3 py-1 text-xs rounded-lg border font-medium ${
                      currency === curr
                        ? 'bg-violet-600 border-violet-500 text-white shadow-md'
                        : 'bg-gray-900 border-gray-800 text-gray-400'
                    }`}
                  >
                    {curr}
                  </button>
                ))}
              </div>
            </div>

            <a
              href="#pricing"
              id="nav-cta-mobile"
              className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-medium text-center py-3 rounded-xl block transition-hover shadow-lg shadow-violet-600/10"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get Started Free
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
});

Navbar.displayName = 'Navbar';
