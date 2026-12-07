import React, { useState, useEffect } from 'react';
import api from '../services/api';
import SEO from '../components/common/SEO';

// Streamlined Homepage Sections as requested
import HeroSection from '../components/sections/HeroSection';
import VrfHomeIntroSection from '../components/sections/VrfHomeIntroSection';
import VrfMainFeaturesSection from '../components/sections/VrfMainFeaturesSection';
import CtaSection from '../components/sections/CtaSection';

// Major Upgrade: Exit Intent Popup Modal
import ExitIntentModal from '../components/modals/ExitIntentModal';

export default function HomePage({ onOpenQuote }) {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await api.get('/settings');
        if (res.data.success) {
          setSettings(res.data.data);
        }
      } catch (err) {
        console.error('Settings load error:', err.message);
      }
    };
    fetchSettings();
  }, []);

  const homeKeywords = 'vrfhome, vrf home, vrfsolution, vrf solution, acsolution, ac solution, hvac solution, ac repairing, ac maintenance, ac maintance, new ac install, new ac installation, ac amc, ductable ac, voltas ac, haier ac, carrier ac, hitachi ac, o general ac, mitsubishi electric vrf, trane chiller, ac repairing new delhi, new ac install new delhi, vrf solution new delhi, ac repairing mumbai, vrf solution mumbai, ac repairing noida, vrf solution noida, ac repairing bangalore, vrf solution bangalore, ac repairing chennai, vrf solution chennai, ac repairing kolkata, vrf solution kolkata, ac repairing chandigarh, vrf solution chandigarh, ac repairing ahmedabad, vrf solution ahmedabad, ac repairing lucknow, vrf solution lucknow';

  const homeSchema = {
    '@context': 'https://schema.org',
    '@type': 'HVACBusiness',
    name: 'VRF Homes',
    alternateName: 'VRF Homes - VRF Solution, AC Solution, AC Repairing & Installation',
    url: 'https://vrfhomes.com/',
    logo: 'https://vrfhomes.com/vrf-logo.svg',
    image: 'https://vrfhomes.com/images/real/outdoor-units-cantilever-row.jpg',
    description: 'Certified VRF solution, AC solution, 24/7 emergency AC repairing, preventive AC maintenance AMC, and turnkey new AC installation across New Delhi, Mumbai, Chennai, Noida, Kolkata, Bangalore, Chandigarh, Ahmedabad & Lucknow.',
    telephone: settings?.phone || '+91 88969 21318',
    email: settings?.email || 'sales@shuklaenterprises.in',
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '92, 200, 5, Gautam Buddha Marg, Nazirabad, Naka Hindola',
      addressLocality: 'Lucknow',
      addressRegion: 'Uttar Pradesh',
      postalCode: '226001',
      addressCountry: 'IN'
    },
    department: [
      {
        '@type': 'HVACBusiness',
        name: 'VRF Homes — Delhi Office',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'D313 A Gali, No 56, 60 Foota Rd, Mahavir Enclave Part 3, Uttam Nagar',
          addressLocality: 'New Delhi',
          addressRegion: 'Delhi',
          postalCode: '110059',
          addressCountry: 'IN'
        }
      },
      {
        '@type': 'HVACBusiness',
        name: 'Keralam Aircon India Private Limited — Commercial Division Office',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '16/557A, Konathedath Road, PO, Kunnumpuram, Desom, Aluva',
          addressLocality: 'Kochi',
          addressRegion: 'Kerala',
          postalCode: '683102',
          addressCountry: 'IN'
        }
      }
    ],
    areaServed: [
      { '@type': 'City', name: 'New Delhi' },
      { '@type': 'City', name: 'Mumbai' },
      { '@type': 'City', name: 'Chennai' },
      { '@type': 'City', name: 'Noida' },
      { '@type': 'City', name: 'Kolkata' },
      { '@type': 'City', name: 'Bangalore' },
      { '@type': 'City', name: 'Chandigarh' },
      { '@type': 'City', name: 'Ahmedabad' },
      { '@type': 'City', name: 'Lucknow' }
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'VRF, HVAC & AC Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'VRF Solution & Central Air Conditioning',
            description: 'Multi-room VRF Home systems with single outdoor unit, whisper-quiet operation, and 20-40% power savings.'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'AC Repairing & Breakdown Assistance',
            description: 'Rapid on-site AC repair, compressor replacement, gas leak charging, and PCB electronic troubleshooting.'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Preventive AC Maintenance AMC',
            description: 'Annual Maintenance Contracts, deep jet chemical cleaning, filter sterilization, and seasonal system health checkups.'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'New AC Installation & Turnkey HVAC Contracting',
            description: 'Factory-certified new AC installation for Voltas, Haier, Carrier, Mitsubishi Electric, O General, Hitachi & Trane.'
          }
        }
      ]
    }
  };

  const targetCities = [
    { name: 'New Delhi', slug: 'new-delhi' },
    { name: 'Mumbai', slug: 'mumbai' },
    { name: 'Noida', slug: 'noida' },
    { name: 'Lucknow', slug: 'lucknow' },
    { name: 'Bangalore', slug: 'bangalore' },
    { name: 'Chennai', slug: 'chennai' },
    { name: 'Kolkata', slug: 'kolkata' },
    { name: 'Chandigarh', slug: 'chandigarh' },
    { name: 'Ahmedabad', slug: 'ahmedabad' }
  ];

  return (
    <>
      <SEO 
        title="VRF Homes | VRF Solution, AC Solution, AC Repairing, AC Maintenance & New AC Install"
        description="India's leading VRF solution, AC solution, 24/7 fast AC repairing, preventive AC maintenance AMC, and certified new AC installation in New Delhi, Mumbai, Chennai, Noida, Kolkata, Bangalore, Chandigarh, Ahmedabad & Lucknow."
        keywords={homeKeywords}
        schemaData={homeSchema}
      />

      {/* 1. Hero Section: Outdoor Unit Control Image & Interactive Villa Cutaway */}
      <HeroSection settings={settings} onOpenQuote={onOpenQuote} />

      {/* 2. VRF Home Introduction & Why Choose VRF Homes */}
      <VrfHomeIntroSection onOpenQuote={onOpenQuote} />

      {/* 4. Main Features with Technical Blueprint & CAD Drawing Style Graphics */}
      <VrfMainFeaturesSection onOpenQuote={onOpenQuote} />

      {/* Final Conversion Action Banner */}
      <CtaSection onOpenQuote={onOpenQuote} settings={settings} />

      {/* Major Upgrade: Exit-Intent Popup ("Leaving So Soon?") */}
      <ExitIntentModal onOpenQuote={onOpenQuote} />
    </>
  );
}
