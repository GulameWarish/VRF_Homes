import React, { useState } from 'react';
import { MapPin, ExternalLink, Building2, ShieldCheck, Navigation } from 'lucide-react';

const MAP_LOCATIONS = [
  {
    id: 'lucknow',
    name: 'Lucknow — Registered Office',
    shortName: 'Lucknow HQ',
    type: 'registered',
    badge: 'Registered HQ',
    x: 47.0,
    y: 35.5,
    address: '92, 200, 5, Gautam Buddha Marg, Nazirabad, Naka Hindola, Lucknow, Uttar Pradesh 226001',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=92,+200,+5,+Gautam+Buddha+Marg,+Nazirabad,+Naka+Hindola,+Lucknow,+Uttar+Pradesh+226001',
    services: 'VRF Engineering HQ, Residential & Commercial Sizing'
  },
  {
    id: 'delhi',
    name: 'New Delhi — Delhi Office',
    shortName: 'Delhi Office',
    type: 'office',
    badge: 'Delhi Office',
    x: 39.2,
    y: 30.8,
    address: 'D313 A Gali, No 56, 60 Foota Rd, Mahavir Enclave Part 3, Uttam Nagar, Delhi, 110059',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=D313+A+Gali+No+56+60+Foota+Rd+Mahavir+Enclave+Part+3+Uttam+Nagar+Delhi+110059',
    services: 'Delhi NCR & Noida VRF Projects, AMC & Rapid Service'
  },
  {
    id: 'kochi',
    name: 'Kochi — Commercial Division Office',
    shortName: 'Kochi (Commercial)',
    type: 'commercial',
    badge: 'Commercial Division',
    x: 34.8,
    y: 86.2,
    address: 'Keralam Aircon India Private Limited, 16/557A, Konathedath Road, PO, Kunnumpuram, Desom, Aluva, Kochi, Keralam 683102',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Keralam+Aircon+India+Private+Limited+16/557A+Konathedath+Road+Kunnumpuram+Desom+Aluva+Kochi+Kerala+683102',
    services: 'Commercial Chillers, Industrial VRF & South India Projects'
  },
  {
    id: 'chandigarh',
    name: 'Chandigarh Tri-City Hub',
    shortName: 'Chandigarh',
    type: 'hub',
    badge: 'North Hub',
    x: 39.2,
    y: 25.0,
    address: 'Chandigarh, Mohali & Panchkula HVAC Service Network',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Chandigarh+India',
    services: 'Luxury Villa VRF & Commercial Ductables'
  },
  {
    id: 'ahmedabad',
    name: 'Ahmedabad & GIFT City Hub',
    shortName: 'Ahmedabad',
    type: 'hub',
    badge: 'West Hub',
    x: 26.2,
    y: 47.0,
    address: 'SG Highway & GIFT City, Ahmedabad, Gujarat',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ahmedabad+Gujarat+India',
    services: 'High-Ambient 54°C VRF & Industrial Cooling'
  },
  {
    id: 'mumbai',
    name: 'Mumbai Metro Hub',
    shortName: 'Mumbai',
    type: 'hub',
    badge: 'West HQ Hub',
    x: 25.6,
    y: 59.8,
    address: 'Mumbai, Thane & Navi Mumbai HVAC Engineering Hub',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mumbai+Maharashtra+India',
    services: 'Penthouse Concealed VRF & Coastal Anti-Corrosion'
  },
  {
    id: 'bangalore',
    name: 'Bengaluru Tech Hub',
    shortName: 'Bangalore',
    type: 'hub',
    badge: 'South Hub',
    x: 39.2,
    y: 76.2,
    address: 'Bengaluru IT Corridor & Whitefield, Karnataka',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Bengaluru+Karnataka+India',
    services: 'IT Parks, Server Precision AC & Villa VRF'
  },
  {
    id: 'chennai',
    name: 'Chennai Coastal Hub',
    shortName: 'Chennai',
    type: 'hub',
    badge: 'South East Hub',
    x: 47.2,
    y: 79.8,
    address: 'OMR IT Corridor & Anna Nagar, Chennai, Tamil Nadu',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Chennai+Tamil+Nadu+India',
    services: 'Coastal Gold-Fin VRF & Commercial Chillers'
  },
  {
    id: 'kolkata',
    name: 'Kolkata & Eastern Hub',
    shortName: 'Kolkata',
    type: 'hub',
    badge: 'East Hub',
    x: 60.0,
    y: 50.0,
    address: 'Salt Lake Sector V & New Town, Kolkata, West Bengal',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kolkata+West+Bengal+India',
    services: 'Commercial Towers, Hospitals & Residential VRF'
  }
];

export default function IndiaPresenceMap() {
  const [activeId, setActiveId] = useState('lucknow');
  const activeLoc = MAP_LOCATIONS.find((l) => l.id === activeId) || MAP_LOCATIONS[0];

  const getPinColor = (type) => {
    if (type === 'registered') return 'bg-rose-600 ring-rose-300 text-white';
    if (type === 'office' || type === 'commercial') return 'bg-blue-600 ring-blue-300 text-white';
    return 'bg-[#059669] ring-emerald-300 text-white';
  };

  return (
    <section className="py-16 bg-gradient-to-br from-navy-950 via-slate-900 to-emerald-950 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold uppercase tracking-wider border border-emerald-500/30 mb-3">
            <Navigation className="w-3.5 h-3.5 mr-1.5" /> Pan-India Google Maps Network
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Interactive Office &amp; Service Presence Map
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2">
            Hover over any location pin on the India map to view the exact office address, and click to open directly in Google Maps.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Real India Map Image Container with Interactive Google Map Pins */}
          <div className="lg:col-span-7 relative rounded-3xl bg-white p-3 sm:p-5 shadow-2xl border border-white/20">
            <div className="relative w-full max-w-[540px] mx-auto select-none rounded-2xl overflow-hidden">
              <img
                src="/images/india-service-map.jpg"
                alt="VRF Homes Pan-India Office and Service Presence Map"
                className="w-full h-auto block"
              />

              {/* Interactive Google Maps Pins Overlaid on Exact Map Coordinates */}
              {MAP_LOCATIONS.map((loc) => {
                const isActive = activeId === loc.id;
                const pinColor = getPinColor(loc.type);
                return (
                  <div
                    key={loc.id}
                    style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                    onMouseEnter={() => setActiveId(loc.id)}
                  >
                    <a
                      href={loc.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onFocus={() => setActiveId(loc.id)}
                      title={`Click to open ${loc.name} in Google Maps`}
                      className={`relative flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full ring-2 shadow-lg transition-transform duration-200 cursor-pointer ${pinColor} ${
                        isActive ? 'scale-125 ring-4 z-30' : 'hover:scale-115 opacity-95'
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </a>

                    {/* Hover Google Maps Tooltip */}
                    {isActive && (
                      <div className="hidden sm:block absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-60 bg-navy-950/95 backdrop-blur-xl text-white rounded-xl p-3 border border-emerald-400/50 shadow-2xl z-40 pointer-events-auto">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 mb-0.5">
                          {loc.badge}
                        </div>
                        <div className="text-xs font-extrabold text-white mb-1">{loc.name}</div>
                        <p className="text-[10px] text-slate-300 leading-snug mb-2 line-clamp-2">
                          {loc.address}
                        </p>
                        <a
                          href={loc.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 text-[10px] font-extrabold text-emerald-400 hover:text-emerald-300 hover:underline"
                        >
                          <MapPin className="w-3 h-3" />
                          <span>Click for Google Map</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side: Interactive Office & Hub Details */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
                  {activeLoc.badge}
                </span>
                <Building2 className="w-5 h-5 text-emerald-300" />
              </div>

              <h3 className="text-xl font-extrabold text-white mb-2">{activeLoc.name}</h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-3">
                {activeLoc.address}
              </p>
              <div className="text-xs text-emerald-300 font-semibold mb-5 flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{activeLoc.services}</span>
              </div>

              <a
                href={activeLoc.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-navy-950 font-extrabold text-xs sm:text-sm inline-flex items-center justify-center space-x-2 transition-colors shadow-lg"
              >
                <MapPin className="w-4 h-4" />
                <span>Open Exact Pin in Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Quick Select Buttons for All Locations */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
                Select Office or Regional Hub
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {MAP_LOCATIONS.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onMouseEnter={() => setActiveId(loc.id)}
                    onClick={() => setActiveId(loc.id)}
                    className={`px-3 py-2 rounded-xl text-left text-xs font-bold transition-all border ${
                      activeId === loc.id
                        ? 'bg-emerald-500 text-navy-950 border-emerald-400 shadow-md'
                        : 'bg-white/5 text-slate-200 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    {loc.shortName}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
