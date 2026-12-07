import React, { useState } from 'react';
import { MapPin, ExternalLink, Building2, ShieldCheck, Navigation } from 'lucide-react';

const MAP_LOCATIONS = [
  {
    id: 'lucknow',
    name: 'Lucknow — Registered Office',
    shortName: 'Lucknow HQ',
    type: 'registered',
    badge: 'Registered HQ',
    x: 49.5,
    y: 35.5,
    address: '92, 200, 5, Gautam Buddha Marg, Nazirabad, Naka Hindola, Lucknow, Uttar Pradesh 226001',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=92,+200,+5,+Gautam+Buddha+Marg,+Nazirabad,+Naka+Hindola,+Lucknow,+Uttar+Pradesh+226001',
    services: 'VRF Engineering HQ, Residential & Commercial Sizing'
  },
  {
    id: 'delhi',
    name: 'New Delhi — Delhi Office',
    shortName: 'Delhi NCR',
    type: 'office',
    badge: 'Delhi Office',
    x: 36.8,
    y: 28.0,
    address: 'D313 A Gali, No 56, 60 Foota Rd, Mahavir Enclave Part 3, Uttam Nagar, Delhi, 110059',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=D313+A+Gali+No+56+60+Foota+Rd+Mahavir+Enclave+Part+3+Uttam+Nagar+Delhi+110059',
    services: 'Delhi NCR & Noida VRF Projects, AMC & Rapid Service'
  },
  {
    id: 'kochi',
    name: 'Kochi — Commercial Division Office',
    shortName: 'Kochi (Kerala)',
    type: 'commercial',
    badge: 'Commercial Division',
    x: 34.0,
    y: 86.0,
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
    x: 34.5,
    y: 20.5,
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
    x: 21.5,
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
    x: 22.8,
    y: 60.5,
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
    x: 36.5,
    y: 77.0,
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
    x: 45.2,
    y: 78.5,
    address: 'OMR IT Corridor & Anna Nagar, Chennai, Tamil Nadu',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Chennai+Tamil+Nadu+India',
    services: 'Coastal Gold-Fin VRF & Commercial Chillers'
  },
  {
    id: 'kolkata',
    name: 'Kolkata Eastern Hub',
    shortName: 'Kolkata',
    type: 'hub',
    badge: 'East Hub',
    x: 64.5,
    y: 49.0,
    address: 'Salt Lake Sector V & New Town, Kolkata, West Bengal',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kolkata+West+Bengal+India',
    services: 'Commercial Towers, Hospitals & Residential VRF'
  }
];

export default function IndiaPresenceMap() {
  const [activeId, setActiveId] = useState('lucknow');
  const activeLoc = MAP_LOCATIONS.find((l) => l.id === activeId) || MAP_LOCATIONS[0];

  const getPinStyle = (type, isActive) => {
    if (type === 'registered') {
      return {
        bg: 'bg-amber-400',
        ring: 'ring-amber-300/60',
        pulse: 'bg-amber-400',
        text: 'text-navy-950',
        scale: isActive ? 'scale-125' : 'scale-105'
      };
    }
    if (type === 'office' || type === 'commercial') {
      return {
        bg: 'bg-emerald-400',
        ring: 'ring-emerald-300/60',
        pulse: 'bg-emerald-400',
        text: 'text-navy-950',
        scale: isActive ? 'scale-125' : 'scale-105'
      };
    }
    return {
      bg: 'bg-cyan-400',
      ring: 'ring-cyan-300/50',
      pulse: 'bg-cyan-400',
      text: 'text-navy-950',
      scale: isActive ? 'scale-125' : 'scale-100'
    };
  };

  return (
    <section className="py-16 bg-gradient-to-br from-navy-950 via-slate-900 to-emerald-950 text-white relative overflow-hidden">
      {/* Subtle Background Grid */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(16,185,129,0.5) 1px, transparent 0)',
          backgroundSize: '28px 28px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold uppercase tracking-wider border border-emerald-500/30 mb-3">
            <Navigation className="w-3.5 h-3.5 mr-1.5" /> Pan-India Google Maps Network
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Interactive Office &amp; Service Presence Map
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2">
            Hover over any location beacon to inspect the office address, or click a pin to open the exact location directly in Google Maps.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive Stylized India Map Container */}
          <div className="lg:col-span-7 relative rounded-3xl bg-white/5 backdrop-blur-xl border border-white/15 p-4 sm:p-6 shadow-2xl">
            <div className="relative w-full aspect-[4/4.3] max-w-[540px] mx-auto select-none">
              {/* Custom Emerald-Slate India Silhouette SVG */}
              <svg
                viewBox="0 0 600 650"
                className="w-full h-full drop-shadow-[0_15px_35px_rgba(5,150,105,0.28)]"
                aria-label="VRF Homes India Service Map"
              >
                <defs>
                  <linearGradient id="indiaActiveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#065f46" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#047857" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#0f766e" stopOpacity="0.9" />
                  </linearGradient>
                  <linearGradient id="indiaServiceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1e293b" stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#0f172a" stopOpacity="0.95" />
                  </linearGradient>
                </defs>

                {/* Main India Outline */}
                <path
                  d="M210,35 L245,25 L270,48 L295,58 L288,88 L265,105 L272,135 L312,162 L358,185 L402,190 L428,175 L462,175 L488,155 L525,165 L542,192 L518,225 L498,255 L482,272 L465,245 L445,235 L425,248 L412,285 L395,305 L368,318 L345,342 L318,365 L292,402 L265,445 L242,495 L228,545 L205,592 L192,608 L175,582 L158,530 L142,465 L125,402 L98,358 L72,332 L62,298 L92,278 L80,252 L108,215 L145,172 L162,132 L175,92 L192,62 Z"
                  fill="url(#indiaServiceGrad)"
                  stroke="#34d399"
                  strokeOpacity="0.45"
                  strokeWidth="2.5"
                />

                {/* Active Primary Corridors (North, West & South Clusters) */}
                <path
                  d="M175,115 L240,120 L295,165 L345,195 L325,245 L265,255 L215,240 L165,200 Z"
                  fill="url(#indiaActiveGrad)"
                  stroke="#6ee7b7"
                  strokeOpacity="0.4"
                  strokeWidth="1.5"
                />
                <path
                  d="M125,380 L195,385 L265,425 L242,495 L228,545 L205,592 L192,608 L175,582 L158,530 L142,465 Z"
                  fill="url(#indiaActiveGrad)"
                  stroke="#6ee7b7"
                  strokeOpacity="0.4"
                  strokeWidth="1.5"
                />
                <path
                  d="M345,265 L408,275 L412,295 L385,335 L335,340 L318,300 Z"
                  fill="url(#indiaActiveGrad)"
                  stroke="#6ee7b7"
                  strokeOpacity="0.4"
                  strokeWidth="1.5"
                />

                {/* Connection Arcs from Registered HQ (Lucknow) */}
                {MAP_LOCATIONS.filter((l) => l.id !== 'lucknow').map((loc) => (
                  <line
                    key={loc.id}
                    x1="297"
                    y1="230"
                    x2={(loc.x / 100) * 600}
                    y2={(loc.y / 100) * 650}
                    stroke={activeId === loc.id ? '#fbbf24' : '#34d399'}
                    strokeOpacity={activeId === loc.id ? '0.85' : '0.22'}
                    strokeWidth={activeId === loc.id ? '2' : '1'}
                    strokeDasharray="4 4"
                  />
                ))}
              </svg>

              {/* Custom Diamond / Teardrop Interactive Pins */}
              {MAP_LOCATIONS.map((loc) => {
                const isActive = activeId === loc.id;
                const style = getPinStyle(loc.type, isActive);
                return (
                  <div
                    key={loc.id}
                    style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-full z-20"
                    onMouseEnter={() => setActiveId(loc.id)}
                  >
                    <a
                      href={loc.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onFocus={() => setActiveId(loc.id)}
                      title={`Open ${loc.name} in Google Maps`}
                      className={`group relative flex flex-col items-center cursor-pointer transition-transform duration-200 ${style.scale}`}
                    >
                      {/* Pulse Halo */}
                      <span
                        className={`absolute top-1.5 w-6 h-6 rounded-full ${style.pulse} opacity-40 animate-ping pointer-events-none`}
                      />
                      {/* Custom Teardrop Diamond Pin */}
                      <span
                        className={`relative w-7 h-7 rounded-t-full rounded-bl-full rotate-45 ${style.bg} ring-4 ${style.ring} shadow-lg flex items-center justify-center`}
                      >
                        <span className="-rotate-45 w-2.5 h-2.5 rounded-full bg-navy-950" />
                      </span>
                      {/* Compact City Label */}
                      <span
                        className={`mt-1.5 px-2 py-0.5 rounded-md text-[10px] font-extrabold whitespace-nowrap shadow-md border transition-colors ${
                          isActive
                            ? 'bg-white text-navy-950 border-white'
                            : 'bg-navy-950/85 text-slate-200 border-white/15'
                        }`}
                      >
                        {loc.shortName}
                      </span>
                    </a>
                  </div>
                );
              })}

              {/* Floating Hover Preview Card inside Map */}
              <div className="hidden sm:block absolute bottom-3 left-3 right-3 z-30 bg-navy-950/90 backdrop-blur-xl border border-emerald-400/35 rounded-2xl p-3.5 shadow-2xl">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
                        {activeLoc.badge}
                      </span>
                      <span className="text-xs font-extrabold text-white truncate">
                        {activeLoc.name}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-snug line-clamp-2">
                      {activeLoc.address}
                    </p>
                  </div>
                  <a
                    href={activeLoc.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-navy-950 font-extrabold text-[11px] inline-flex items-center space-x-1 transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Google Map</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Distinct Map Legend */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-300 pt-3 border-t border-white/10">
              <div className="flex items-center space-x-1.5">
                <span className="w-3 h-3 rounded-full bg-amber-400 ring-2 ring-amber-300/40" />
                <span>Registered HQ (Lucknow)</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-emerald-300/40" />
                <span>Delhi &amp; Commercial Division Offices</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-3 h-3 rounded-full bg-cyan-400 ring-2 ring-cyan-300/40" />
                <span>Active Engineering Hubs</span>
              </div>
            </div>
          </div>

          {/* Right Side: Interactive Office & Hub Cards */}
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
