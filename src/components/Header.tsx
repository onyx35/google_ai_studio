import React, { useState } from 'react';
import { Phone, Shield, Sparkles, Layout, Compass, Menu, X, HeartPulse } from 'lucide-react';
import { PRACTICE_INFO } from '../data/counsellingData';

interface HeaderProps {
  activeView: 'website' | 'growth-audit';
  setActiveView: (view: 'website' | 'growth-audit') => void;
  onOpenBooking: (serviceId?: string) => void;
  onOpenCrisis: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  setActiveView,
  onOpenBooking,
  onOpenCrisis
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200">
      {/* Top Reassurance & Quick Contact Bar */}
      <div className="bg-[#b4c271] text-stone-900 border-b border-[#9eb05b]/50 text-xs py-2 px-4 shadow-2xs">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-1 items-center gap-3 min-w-0">
            <span className="flex items-center gap-1.5 text-stone-950 font-bold shrink-0">
              <span className="w-2 h-2 rounded-full bg-[#34440e] animate-pulse"></span>
              Accepting New Clients
            </span>
            <span className="hidden" aria-hidden="true">·</span>
            <span className="mx-auto hidden sm:inline-flex flex-wrap items-center justify-center gap-1.5">
              <span className="text-stone-950 font-bold mr-1">Find us on social media:</span>
              <a
                href="https://www.facebook.com/people/Raksha-Patel-Talkaid-Counselling-Services/100063747230438/#"
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook - Talkaid Counselling Services"
                aria-label="Facebook"
                className="h-7 w-7 rounded-md bg-white hover:bg-stone-50 border border-stone-200/80 shadow-2xs inline-flex items-center justify-center transition-transform hover:scale-105"
              >
                <svg className="w-4 h-4 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/talkaidcounsellingservices/"
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram - Talkaid Counselling Services"
                aria-label="Instagram"
                className="h-7 w-7 rounded-md bg-white hover:bg-stone-50 border border-stone-200/80 shadow-2xs inline-flex items-center justify-center transition-transform hover:scale-105"
              >
                <svg className="w-4 h-4 text-[#E4405F]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href={`tel:${PRACTICE_INFO.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-1.5 text-stone-950 hover:text-black transition-colors font-bold tracking-tight"
            >
              <Phone className="w-3.5 h-3.5 text-[#2f3d0a]" />
              <span>{PRACTICE_INFO.phone}</span>
            </a>
            <span className="text-stone-700/50" aria-hidden="true">|</span>
            <button
              onClick={onOpenCrisis}
              className="text-stone-950 hover:text-rose-950 transition-colors flex items-center gap-1 text-xs font-bold cursor-pointer"
              title="Urgent mental health support contacts"
            >
              <HeartPulse className="w-3.5 h-3.5 text-rose-800" />
              <span className="text-stone-950 font-bold">Emergency Support</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="w-full bg-gradient-to-r from-[#f6f9ec] via-[#e4edc0] to-[#c7d686] border-t border-[#9eb05b]/30">
        <div className="max-w-6xl mx-auto px-4 py-1.5 sm:py-2 flex items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center shrink-0">
            <a href="#home" className="group flex items-center">
              <img
                src={PRACTICE_INFO.images.logo}
                alt="Talkaid Counselling Services Logo"
                className="w-auto h-auto max-w-[240px] max-h-14 sm:max-h-16 object-contain transition-transform group-hover:scale-[1.01]"
              />
            </a>
          </div>

          {/* Right Action */}
          <div className="hidden md:flex items-center gap-4 ml-auto">
            {activeView === 'website' ? (
              <div className="flex items-center gap-4">
                <nav className="flex items-center gap-5 text-xs font-semibold text-stone-800 mr-2">
                  <a href="#services" className="hover:text-stone-950 transition-colors">Services</a>
                  <a href="#specialties" className="hover:text-stone-950 transition-colors">Concerns</a>
                  <a href="#fees" className="hover:text-stone-950 transition-colors">Fees</a>
                  <a href="#location" className="hover:text-stone-950 transition-colors">Location</a>
                  <a href="#faqs" className="hover:text-stone-950 transition-colors">FAQs</a>
                </nav>

                <button
                  onClick={() => onOpenBooking()}
                  className="py-2 px-4 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white font-bold text-xs transition-all shadow-xs border border-emerald-950/30 inline-flex items-center justify-center shrink-0 whitespace-nowrap cursor-pointer"
                >
                  <span className="whitespace-nowrap">Free 10-Min Intro</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => setActiveView('website')}
                className="py-2 px-4 rounded-xl border border-stone-700/30 bg-white/80 hover:bg-white text-stone-800 text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap"
              >
                <Compass className="w-3.5 h-3.5 text-stone-700" />
                <span>Preview Live Client Site</span>
              </button>
            )}
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-2 lg:hidden ml-auto">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-800 hover:text-stone-950 rounded-lg hover:bg-white/40"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2 p-1 bg-stone-100 rounded-xl mb-3">
            <button
              onClick={() => {
                setActiveView('website');
                setMobileMenuOpen(false);
              }}
              className={`py-2 px-2 rounded-lg text-xs font-semibold text-center ${
                activeView === 'website' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'
              }`}
            >
              Client Website
            </button>
            <button
              onClick={() => {
                setActiveView('growth-audit');
                setMobileMenuOpen(false);
              }}
              className={`py-2 px-2 rounded-lg text-xs font-semibold text-center ${
                activeView === 'growth-audit' ? 'bg-emerald-900 text-white' : 'text-stone-600'
              }`}
            >
              SEO & Visibility Audit
            </button>
          </div>

          <nav className="flex flex-col space-y-2 text-sm text-stone-700 pb-2">
            <a 
              href="#services" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 px-2 hover:bg-stone-50 rounded-lg"
            >
              Therapy Services
            </a>
            <a 
              href="#specialties" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 px-2 hover:bg-stone-50 rounded-lg"
            >
              Issues & Conditions (Trauma, Anxiety, Grief)
            </a>
            <a 
              href="#fees" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 px-2 hover:bg-stone-50 rounded-lg"
            >
              Fees & Booking
            </a>
            <a 
              href="#location" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 px-2 hover:bg-stone-50 rounded-lg"
            >
              Location
            </a>
            <a 
              href="#faqs" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 px-2 hover:bg-stone-50 rounded-lg"
            >
              Frequently Asked Questions
            </a>
          </nav>

          <div className="pt-2 border-t border-stone-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-2.5 rounded-xl bg-emerald-800 text-white text-xs font-semibold text-center"
            >
              Request Free 10-Minute Intro Call
            </button>
            <a
              href={`tel:${PRACTICE_INFO.phone.replace(/\s+/g, '')}`}
              className="w-full py-2.5 rounded-xl border border-stone-200 text-stone-800 text-xs font-semibold text-center flex items-center justify-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-700" /> Call {PRACTICE_INFO.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
