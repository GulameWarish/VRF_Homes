import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CtaSection() {
  return (
    <section className="bg-[#101B32] text-white relative overflow-hidden">
      {/* Subtle Architectural Wireframe Lines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-full w-auto opacity-[0.07] text-white"
        viewBox="0 0 420 260"
        fill="none"
      >
        <path d="M60 260V120L170 70V260" stroke="currentColor" strokeWidth="1.2" />
        <path d="M170 260V45L290 15V260" stroke="currentColor" strokeWidth="1.2" />
        <path d="M290 260V95L395 60V260" stroke="currentColor" strokeWidth="1.2" />
        <path d="M60 165L170 120M170 105L290 75M290 140L395 110" stroke="currentColor" strokeWidth="0.9" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 relative z-10">
        <div className="max-w-2xl space-y-5">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
            LET&apos;S BUILD A COMFORTABLE SPACE
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] text-white font-normal">
            Start Your HVAC Project
            <span className="block">with VRF Homes</span>
          </h2>

          <div className="pt-2">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-slate-100 text-[#101B32] text-sm font-medium transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
