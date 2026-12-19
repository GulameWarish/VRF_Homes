import React from 'react';
import SEO from '../components/common/SEO';

import HeroSection from '../components/sections/HeroSection';
import StatsSection from '../components/sections/StatsSection';
import WhatWeDoSection from '../components/sections/WhatWeDoSection';
import ProcessSection from '../components/sections/ProcessSection';
import SelectedProjectsSection from '../components/sections/SelectedProjectsSection';
import CtaSection from '../components/sections/CtaSection';

export default function HomePage() {
  const homeSchema = {
    '@context': 'https://schema.org',
    '@type': 'HVACBusiness',
    name: 'VRF Homes',
    url: 'https://vrfhomes.com/',
    logo: 'https://vrfhomes.com/vrf-logo.svg',
    image: 'https://vrfhomes.com/images/hero-architectural-vrf.webp',
    description:
      'Design, installation and maintenance of modern VRF, VRV, central air conditioning, ducting, and HVAC systems for homes, businesses and large facilities across India.',
    telephone: '+91 88969 21318',
    email: 'sales@shuklaenterprises.in',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '92, 200, 5, Gautam Buddha Marg, Nazirabad, Naka Hindola',
      addressLocality: 'Lucknow',
      addressRegion: 'Uttar Pradesh',
      postalCode: '226001',
      addressCountry: 'IN'
    },
    areaServed: 'India'
  };

  return (
    <>
      <SEO
        title="VRF Homes | HVAC, VRF, VRV & Air Conditioning Engineering in India"
        description="Design, installation and maintenance of modern air conditioning and HVAC systems for homes, businesses and large facilities across India."
        keywords="HVAC Solutions India, VRF VRV Installation, Central Air Conditioning, Commercial HVAC Services, HVAC Ducting, AC Installation, HVAC AMC, Residential HVAC"
        schemaData={homeSchema}
      />

      <HeroSection />
      <StatsSection />
      <WhatWeDoSection />
      <ProcessSection />
      <SelectedProjectsSection />
      <CtaSection />
    </>
  );
}
