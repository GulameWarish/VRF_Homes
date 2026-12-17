import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import api from '../../services/api';
import SocialLinks from '../common/SocialLinks';

export default function Footer() {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    let active = true;
    const fetchSettings = async () => {
      try {
        const res = await api.get('/settings');
        if (active && res.data?.success) setSettings(res.data.data);
      } catch {
        // Use verified fallback contact details
      }
    };
    fetchSettings();
    return () => {
      active = false;
    };
  }, []);

  const currentYear = new Date().getFullYear();
  const phone = settings?.phone || '+91 88969 21318';
  const cleanPhone = phone.replace(/[^0-9+]/g, '');
  const email = settings?.email || 'sales@shuklaenterprises.in';

  const offices = [
    {
      title: 'Registered Office (Lucknow)',
      address: '92, 200, 5, Gautam Buddha Marg, Nazirabad, Naka Hindola, Lucknow, Uttar Pradesh 226001',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=92,+200,+5,+Gautam+Buddha+Marg,+Nazirabad,+Naka+Hindola,+Lucknow,+Uttar+Pradesh+226001'
    },
    {
      title: 'Delhi Office',
      address: 'D313 A Gali, No 56, 60 Foota Rd, Mahavir Enclave Part 3, Uttam Nagar, Delhi, 110059',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=D313+A+Gali+No+56+60+Foota+Rd+Mahavir+Enclave+Part+3+Uttam+Nagar+Delhi+110059'
    },
    {
      title: 'Commercial Division Office (Kochi)',
      address: 'Keralam Aircon India Private Limited, 16/557A, Konathedath Road, PO, Kunnumpuram, Desom, Aluva, Kochi, Keralam 683102',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Keralam+Aircon+India+Private+Limited+16/557A+Konathedath+Road+Kunnumpuram+Desom+Aluva+Kochi+Kerala+683102'
    }
  ];

  return (
    <footer className="bg-white text-[#101B32] border-t border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E5E7EB]">
          {/* Brand & Contact */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center">
              <img src="/vrf-logo.svg" alt="VRF Homes" className="h-9 w-auto" width="144" height="36" />
            </Link>

            <p className="text-xs sm:text-sm text-[#5B6475] leading-relaxed max-w-sm">
              {settings?.footerAbout ||
                'VRF Homes delivers engineered Variable Refrigerant Flow (VRF), central air conditioning, ducting, and lifecycle AMC services for homes, commercial spaces, and industrial facilities across India.'}
            </p>

            <div className="space-y-2 pt-1 text-xs sm:text-sm">
              <a
                href={`tel:${cleanPhone}`}
                className="flex items-center gap-2 text-[#101B32] hover:text-[#0865E8] font-medium transition-colors"
              >
                <Phone className="w-4 h-4 text-[#0865E8] shrink-0" />
                <span>{phone}</span>
              </a>
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2 text-[#101B32] hover:text-[#0865E8] font-medium transition-colors"
              >
                <Mail className="w-4 h-4 text-[#0865E8] shrink-0" />
                <span>{email}</span>
              </a>
            </div>

            <div className="pt-2">
              <SocialLinks />
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5B6475] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="text-[#101B32] hover:text-[#0865E8] transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-[#101B32] hover:text-[#0865E8] transition-colors">About Us</Link></li>
              <li><Link to="/projects" className="text-[#101B32] hover:text-[#0865E8] transition-colors">Projects</Link></li>
              <li><Link to="/insights" className="text-[#101B32] hover:text-[#0865E8] transition-colors">Blog &amp; Insights</Link></li>
              <li><Link to="/locations" className="text-[#101B32] hover:text-[#0865E8] transition-colors">Locations</Link></li>
              <li><Link to="/contact" className="text-[#101B32] hover:text-[#0865E8] transition-colors">Contact</Link></li>
              <li><Link to="/quote" className="text-[#0865E8] font-medium hover:underline">Get a Quote</Link></li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5B6475] mb-4">
              Services &amp; Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/services" className="text-[#101B32] hover:text-[#0865E8] transition-colors">All HVAC Services</Link></li>
              <li><Link to="/services/system-upgradation" className="text-[#101B32] hover:text-[#0865E8] transition-colors">VRF / VRV Systems</Link></li>
              <li><Link to="/commercial" className="text-[#101B32] hover:text-[#0865E8] transition-colors">Central Air Conditioning</Link></li>
              <li><Link to="/services/hvac-design-consultation" className="text-[#101B32] hover:text-[#0865E8] transition-colors">HVAC Ducting &amp; Design</Link></li>
              <li><Link to="/services/ac-installation" className="text-[#101B32] hover:text-[#0865E8] transition-colors">Installation &amp; Commissioning</Link></li>
              <li><Link to="/services/annual-maintenance-contract-amc" className="text-[#101B32] hover:text-[#0865E8] transition-colors">AMC &amp; Maintenance</Link></li>
              <li><Link to="/residential" className="text-[#101B32] hover:text-[#0865E8] transition-colors">Residential HVAC</Link></li>
              <li><Link to="/products" className="text-[#101B32] hover:text-[#0865E8] transition-colors">AC Equipment Catalog</Link></li>
            </ul>
          </div>

          {/* Verified Office Locations */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5B6475] mb-4">
              Offices
            </h3>
            {offices.map((office) => (
              <div key={office.title} className="text-xs leading-relaxed">
                <div className="font-semibold text-[#101B32] mb-0.5">{office.title}</div>
                <p className="text-[#5B6475] mb-1">{office.address}</p>
                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#0865E8] font-medium hover:underline"
                >
                  <MapPin className="w-3 h-3" />
                  <span>Google Maps</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5B6475]">
          <div>
            &copy; {currentYear} {settings?.companyName || 'VRF Homes'}. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-[#101B32] transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#101B32] transition-colors">Terms of Service</Link>
            <Link to="/sitemap" className="hover:text-[#101B32] transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
