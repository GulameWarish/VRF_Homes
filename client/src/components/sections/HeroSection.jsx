import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';

export default function HeroSection({ settings }) {
  const phone = settings?.phone || '+91 88969 21318';
  const cleanPhone = phone.replace(/[^0-9+]/g, '');

  return (
    <section className="bg-white border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Editorial Typography & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#5B6475]">
              HVAC | VRF | VRV | AIR CONDITIONING
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] text-[#101B32] font-normal">
              Building Comfortable
              <span className="block text-[#0865E8] mt-1">&amp; Efficient Spaces</span>
            </h1>

            <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
              Design, installation and maintenance of modern air conditioning and HVAC systems for homes, businesses and large facilities.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#0865E8] hover:bg-[#0652BF] text-white text-sm font-medium transition-colors"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={`tel:${cleanPhone}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-white border border-[#D1D5DB] hover:border-[#101B32] text-[#101B32] text-sm font-medium transition-colors"
              >
                <Phone className="w-4 h-4 text-[#101B32]" />
                <span>{phone}</span>
              </a>
            </div>
          </div>

          {/* Right Side: Clean Architectural HVAC Composition */}
          <div className="lg:col-span-6">
            <div className="relative bg-[#F7F8FA] border border-[#E5E7EB] overflow-hidden aspect-[4/3] sm:aspect-[16/11]">
              <img
                src="/images/hero-architectural-vrf.webp"
                alt="Architectural concealed VRF air conditioning with linear slot ceiling diffuser by VRF Homes"
                className="w-full h-full object-cover object-center"
                fetchPriority="high"
                decoding="async"
                width="1024"
                height="768"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
