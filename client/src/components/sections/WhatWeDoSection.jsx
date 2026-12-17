import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const SERVICES_LIST = [
  {
    title: 'VRF / VRV Systems',
    to: '/services/system-upgradation'
  },
  {
    title: 'Central Air Conditioning',
    to: '/commercial'
  },
  {
    title: 'HVAC Ducting & Ventilation',
    to: '/services/hvac-design-consultation'
  },
  {
    title: 'Installation & Commissioning',
    to: '/services/ac-installation'
  },
  {
    title: 'AMC & Maintenance',
    to: '/services/annual-maintenance-contract-amc'
  }
];

export default function WhatWeDoSection() {
  return (
    <section className="bg-white border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#0865E8]">
              WHAT WE DO
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] text-[#101B32] font-normal">
              End-to-End
              <span className="block">HVAC Solutions</span>
            </h2>
            <p className="text-sm sm:text-base text-[#5B6475] leading-relaxed max-w-md pt-1">
              From system design to long-term maintenance, we provide reliable and energy-efficient air conditioning solutions tailored to your space.
            </p>
          </div>

          {/* Right Column: Clean Editorial Service List */}
          <div className="lg:col-span-7 border-t border-[#E5E7EB]">
            {SERVICES_LIST.map((service) => (
              <Link
                key={service.to}
                to={service.to}
                className="group flex items-center justify-between py-5 sm:py-6 border-b border-[#E5E7EB] text-[#101B32] hover:text-[#0865E8] transition-colors"
              >
                <span className="text-base sm:text-lg font-medium">
                  {service.title}
                </span>
                <ArrowRight className="w-4 h-4 text-[#5B6475] group-hover:text-[#0865E8] group-hover:translate-x-1 transition-all shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
