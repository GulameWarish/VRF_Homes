import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, PhoneCall, ShieldCheck, ArrowRight } from 'lucide-react';
import SEO from '../components/common/SEO';
import { SERVICES_CATALOG } from './ServicesPage';

export default function ServiceDetailPage({ onOpenQuote }) {
  const { slug } = useParams();
  const service = SERVICES_CATALOG.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.description,
    serviceType: service.badge,
    provider: {
      '@type': 'HVACBusiness',
      name: 'VRF Homes',
      url: 'https://vrfhomes.com',
      telephone: '+91-88969-21318'
    },
    areaServed: 'India'
  };

  return (
    <>
      <SEO
        title={`${service.title} | Certified HVAC Engineering | VRF Homes`}
        description={service.description}
        keywords={`${service.title.toLowerCase()}, vrf homes services, hvac engineering india, ac repair, ac installation, ac amc`}
        schemaData={schemaData}
      />

      <section className="bg-white border-b border-[#E5E7EB] py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <Link to="/services" className="inline-flex items-center text-xs font-medium text-[#0865E8] hover:underline mb-6">
            <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to All HVAC Services
          </Link>

          <div className="flex flex-col md:flex-row gap-10 items-center">
            <div className="flex-1">
              <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0865E8] mb-3">
                {service.badge}
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl text-[#101B32] font-normal leading-[1.1]">{service.title}</h1>
              <p className="mt-4 text-sm sm:text-base text-[#5B6475] leading-relaxed">{service.description}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenQuote?.({ serviceRequired: service.title, enquiryType: 'Service & Maintenance' })}
                  className="px-6 py-3 rounded-md bg-[#0865E8] hover:bg-[#0652BF] text-white font-medium text-sm transition-colors"
                >
                  Request {service.title}
                </button>
                <a
                  href="tel:+918896921318"
                  className="px-5 py-3 rounded-md bg-white border border-[#D1D5DB] hover:border-[#101B32] text-[#101B32] font-medium text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-[#0865E8]" />
                  <span>+91 88969 21318</span>
                </a>
              </div>
            </div>

            <div className="w-full md:w-96 h-64 border border-[#E5E7EB] overflow-hidden shrink-0 bg-[#F7F8FA]">
              <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F7F8FA]">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-8 border border-[#E5E7EB]">
            <h2 className="font-serif text-2xl text-[#101B32] font-normal mb-5">Engineering Scope &amp; Deliverables</h2>
            <ul className="space-y-3">
              {service.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#101B32]">
                  <CheckCircle2 className="w-4 h-4 text-[#0865E8] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-8 border border-[#E5E7EB] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck className="w-5 h-5 text-[#0865E8]" />
                <h2 className="font-serif text-2xl text-[#101B32] font-normal">Supported Brands &amp; Pan-India SLA</h2>
              </div>
              <p className="text-sm text-[#5B6475] leading-relaxed mb-4">
                Executed by factory-trained engineers for Blue Star, Mitsubishi Electric, Carrier India, O General, Hitachi, Voltas, Trane, and Haier across Lucknow, Delhi NCR, Kochi, Mumbai, Bangalore, Chennai, Kolkata, Chandigarh, and Ahmedabad.
              </p>
            </div>
            <Link
              to="/locations"
              className="inline-flex items-center text-sm font-medium text-[#0865E8] hover:underline"
            >
              <span>View Regional Service Hubs</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
