import React from 'react';
import { Link } from 'react-router-dom';
import {
  Wrench, Compass, ShieldCheck, Activity, RefreshCw,
  Clock, ArrowRight, CheckCircle2, PhoneCall
} from 'lucide-react';
import SEO from '../components/common/SEO';

export const SERVICES_CATALOG = [
  {
    slug: 'hvac-design-consultation',
    title: 'HVAC Design & Consultation',
    badge: 'Engineering Sizing',
    icon: Compass,
    image: '/images/equipment/commercial-heavy-ductable-unit.jpg',
    tagline: 'ASHRAE & ISHRAE compliant heat load estimation, CFM airflow sizing, and CAD duct layout drafting.',
    description: 'Precision mechanical engineering before a single copper pipe is laid. Our engineers calculate sensible & latent heat loads, optimize diversity factors for VRF systems, and produce clash-free AutoCAD/BIM ducting schematics.',
    highlights: [
      'Room-by-room BTU / TR heat-load calculation',
      'VRF diversity factor & refrigerant piping length optimization',
      'Concealed ducting & linear slot diffuser CAD drafting',
      'Energy payback & kW/TR efficiency modeling'
    ]
  },
  {
    slug: 'ac-installation',
    title: 'AC Installation & Commissioning',
    badge: 'Certified Execution',
    icon: Wrench,
    image: '/images/real/outdoor-units-cantilever-row.jpg',
    tagline: 'Precision copper piping brazing with dry nitrogen purge, 600 PSI pressure holding, and <500 micron deep vacuum.',
    description: 'Factory-grade installation for residential villas, apartments, and commercial floors. We strictly enforce oxygen-free nitrogen purging during brazing, digital micron evacuation, and factory-authorized commissioning.',
    highlights: [
      'Heavy-gauge copper piping with nitrogen-purged brazing',
      '24-hour 600 PSI nitrogen pressure hold leak verification',
      'Digital deep vacuum evacuation below 500 microns',
      'Vibration-isolated outdoor mounting & acoustic balancing'
    ]
  },
  {
    slug: 'ac-repair-troubleshooting',
    title: 'AC Repair & Troubleshooting',
    badge: 'Rapid Diagnostic',
    icon: Activity,
    image: '/images/real/outdoor-unit-testing-gauges.jpg',
    tagline: 'Inverter PCB microcomputer diagnostics, scroll compressor testing, and digital refrigerant leak pinpointing.',
    description: 'Fast, component-level diagnostics for VRF/VRV, ductable, cassette, and inverter split systems across all major brands including Blue Star, Mitsubishi Electric, Carrier, O General, Hitachi, Voltas, Trane, and Haier.',
    highlights: [
      'Inverter VFD board & EEV valve error-code diagnostics',
      'Ultrasonic & nitrogen-tracer refrigerant leak detection',
      'Compressor megohm & winding insulation testing',
      'Same-day emergency breakdown dispatch in major hubs'
    ]
  },
  {
    slug: 'preventive-maintenance',
    title: 'Preventive AC Maintenance',
    badge: 'Lifecycle Care',
    icon: ShieldCheck,
    image: '/images/real/outdoor-units-installation-rack.jpg',
    tagline: 'Condenser coil chemical washing, electrical terminal retorquing, superheat calibration, and drain sanitation.',
    description: 'Scheduled preventive servicing that prevents peak-summer breakdowns, cuts electricity consumption by up to 18%, and extends compressor life across luxury homes and commercial plants.',
    highlights: [
      'High-pressure fin-safe chemical coil & blower cleaning',
      'Superheat, subcooling & suction pressure calibration',
      'Condensate drain pan & pump anti-algae sanitization',
      'Thermal imaging & contactor terminal retorquing'
    ]
  },
  {
    slug: 'annual-maintenance-contract-amc',
    title: 'Annual Maintenance Contract (AMC)',
    badge: '24/7 SLA Support',
    icon: Clock,
    image: '/images/real/outdoor-unit-control-pcb.jpg',
    tagline: 'Comprehensive and non-comprehensive enterprise AMCs with 24/7 breakdown support and priority parts availability.',
    description: 'Predictable year-round HVAC uptime with guaranteed SLA response times, quarterly preventive overhauls, genuine OEM spare parts coverage, and dedicated account engineers.',
    highlights: [
      'Comprehensive & Non-Comprehensive AMC plans',
      'Priority 24/7 breakdown response SLA',
      'Quarterly wet & dry preventive maintenance audits',
      'Genuine OEM spares & refrigerant top-up coverage'
    ]
  },
  {
    slug: 'system-upgradation',
    title: 'System Upgradation & Retrofits',
    badge: 'Energy Retrofits',
    icon: RefreshCw,
    image: '/images/commercial/retail-jet-nozzle-diffuser.jpg',
    tagline: 'Retrofitting aging split ACs and obsolete R22 systems to high-efficiency all-DC inverter central VRF equipment.',
    description: 'Modernize legacy cooling infrastructure without disrupting occupied buildings. Replace power-hungry window/split clusters with sleek, single-outdoor all-DC inverter VRF architecture.',
    highlights: [
      'R22 to eco-friendly R410A / R32 inverter VRF conversion',
      '30%–45% annual HVAC electricity bill reduction',
      'Eliminate balcony outdoor-unit clutter',
      'Smart Wi-Fi & BMS centralized zone automation'
    ]
  }
];

export default function ServicesPage({ onOpenQuote }) {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'VRF Homes HVAC Engineering, AC Installation, Repair & AMC Services',
    provider: {
      '@type': 'HVACBusiness',
      name: 'VRF Homes',
      url: 'https://vrfhomes.com',
      telephone: '+91-88969-21318'
    },
    areaServed: ['Lucknow', 'New Delhi', 'Noida', 'Kochi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Chandigarh', 'Ahmedabad'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'HVAC & VRF Services',
      itemListElement: SERVICES_CATALOG.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          description: s.tagline,
          url: `https://vrfhomes.com/services/${s.slug}`
        }
      }))
    }
  };

  return (
    <>
      <SEO
        title="HVAC Services: VRF Design, AC Installation, Repair & AMC | VRF Homes"
        description="Certified VRF HVAC design, new AC installation, 24/7 AC repairing, preventive maintenance, and enterprise AMC services across India."
        keywords="HVAC Services India, VRF VRV Installation, AC Repair, AC Maintenance AMC, HVAC Consultation"
        schemaData={schemaData}
      />

      <section className="bg-white border-b border-[#E5E7EB] py-14 sm:py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#0865E8] mb-3">
            CERTIFIED HVAC SERVICES
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#101B32] font-normal max-w-3xl leading-[1.1]">
            End-to-End VRF &amp; Air Conditioning Services
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#5B6475] max-w-2xl leading-relaxed">
            From ASHRAE heat-load engineering and nitrogen-purged VRF installation to rapid inverter diagnostics and 24/7 SLA Annual Maintenance Contracts across India.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenQuote?.({ enquiryType: 'Service & Maintenance' })}
              className="px-6 py-3 rounded-md bg-[#0865E8] hover:bg-[#0652BF] text-white font-medium text-sm transition-colors"
            >
              Book Certified Engineer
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
      </section>

      <section className="py-14 sm:py-20 bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES_CATALOG.map((service) => (
              <div
                key={service.slug}
                className="bg-white border border-[#E5E7EB] hover:border-[#0865E8]/50 transition-colors overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="h-48 relative overflow-hidden bg-[#F7F8FA] border-b border-[#E5E7EB]">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>

                  <div className="p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0865E8] block mb-2">
                      {service.badge}
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl text-[#101B32] font-normal mb-2">
                      {service.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#5B6475] leading-relaxed mb-4">
                      {service.tagline}
                    </p>
                    <ul className="space-y-2 mb-4">
                      {service.highlights.slice(0, 3).map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-[#101B32]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0865E8] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[#E5E7EB] flex items-center justify-between gap-2">
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-xs sm:text-sm font-medium text-[#0865E8] hover:underline inline-flex items-center gap-1"
                  >
                    <span>View Service Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenQuote?.({ serviceRequired: service.title, enquiryType: 'Service & Maintenance' })}
                    className="px-4 py-2 rounded-md border border-[#101B32] text-[#101B32] hover:bg-[#101B32] hover:text-white text-xs font-medium transition-colors"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
