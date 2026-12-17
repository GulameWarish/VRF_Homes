import React from 'react';

const STEPS = [
  {
    number: '01',
    title: 'Understand',
    description: 'Understand your space, needs and goals.'
  },
  {
    number: '02',
    title: 'Design',
    description: 'Develop an efficient and suitable HVAC solution.'
  },
  {
    number: '03',
    title: 'Implement',
    description: 'Professional installation, execution and testing.'
  },
  {
    number: '04',
    title: 'Support',
    description: 'Ongoing maintenance and technical support.'
  }
];

export default function ProcessSection() {
  return (
    <section className="bg-[#F7F8FA] border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-2xl mb-12 sm:mb-16">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#0865E8] mb-3">
            HOW WE WORK
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#101B32] font-normal">
            A Simple &amp; Transparent Process
          </h2>
        </div>

        {/* Desktop Horizontal Steps / Mobile Vertical Timeline */}
        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
          {STEPS.map((step, index) => (
            <div key={step.number} className="relative flex md:block gap-4">
              {/* Vertical connector on mobile */}
              {index < STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="md:hidden absolute left-5 top-11 bottom-[-2rem] w-px bg-[#D1D5DB]"
                />
              )}

              {/* Step Circle + Horizontal Connector on Desktop */}
              <div className="relative flex items-center md:mb-5 shrink-0">
                <div className="w-10 h-10 rounded-full border border-[#0865E8]/40 bg-white text-[#0865E8] text-xs font-semibold flex items-center justify-center z-10">
                  {step.number}
                </div>
                {index < STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden md:block flex-1 h-px bg-[#D1D5DB] ml-4"
                  />
                )}
              </div>

              {/* Step Content */}
              <div className="pb-2 md:pb-0">
                <h3 className="text-base sm:text-lg font-semibold text-[#101B32] mb-1.5">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5B6475] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
