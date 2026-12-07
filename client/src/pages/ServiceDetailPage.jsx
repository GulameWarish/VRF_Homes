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

  const Icon = service.icon;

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

      <section className="bg-navy-950 text-white py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <Link to="/services" className="inline-flex items-center text-xs font-bold text-emerald-300 hover:underline mb-6">
            <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to All HVAC Services
          </Link>

          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold uppercase tracking-wider border border-emerald-500/30 mb-3">
                {service.badge}
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{service.title}</h1>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">{service.description}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => onOpenQuote?.({ serviceRequired: service.title, enquiryType: 'Service & Maintenance' })}
                  className="px-6 py-3 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold text-xs sm:text-sm shadow-lg"
                >
                  Request {service.title}
                </button>
                <a
                  href="tel:+918896921318"
                  className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 inline-flex items-center space-x-2"
                >
                  <PhoneCall className="w-4 h-4 text-emerald-300" />
                  <span>+91 88969 21318</span>
                </a>
              </div>
            </div>

            <div className="w-full md:w-80 h-60 rounded-2xl overflow-hidden border border-white/15 shadow-2xl shrink-0">
              <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-7 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex items-center space-x-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-extrabold text-navy-950">Engineering Scope &amp; Deliverables</h2>
            </div>
            <ul className="space-y-3">
              {service.highlights.map((h, i) => (
                <li key={i} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2.5 mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-extrabold text-navy-950">Supported Brands &amp; Pan-India SLA</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                Executed by factory-trained engineers for Blue Star, Mitsubishi Electric, Carrier India, O General, Hitachi, Voltas, Trane, and Haier across Lucknow, Delhi NCR, Kochi, Mumbai, Bangalore, Chennai, Kolkata, Chandigarh, and Ahmedabad.
              </p>
            </div>
            <Link
              to="/locations"
              className="inline-flex items-center text-xs font-bold text-[#059669] hover:underline"
            >
              <span>View Nearest Regional Hub on Google Map</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
