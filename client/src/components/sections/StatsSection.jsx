import React from 'react';

export default function StatsSection({ stats }) {
  const items = [
    {
      value: stats?.completedProjects || '650+',
      label: 'Projects Completed'
    },
    {
      value: stats?.residentialProjects || '420+',
      label: 'Residential Installations'
    },
    {
      value: stats?.yearsOfExperience || '18+',
      label: 'Years of Experience'
    },
    {
      value: 'Pan-India',
      label: 'Service Coverage'
    }
  ];

  return (
    <section
      aria-label="Company Statistics"
      className="bg-white border-b border-[#E5E7EB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {items.map((item) => (
            <div key={item.label} className="text-center lg:text-left lg:border-r lg:last:border-r-0 border-[#E5E7EB] lg:pr-6">
              <div className="font-serif text-3xl sm:text-4xl text-[#101B32] font-normal">
                {item.value}
              </div>
              <div className="text-xs sm:text-sm text-[#5B6475] mt-1 font-normal">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
