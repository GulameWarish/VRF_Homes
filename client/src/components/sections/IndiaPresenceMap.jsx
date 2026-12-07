import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, ExternalLink, Building2, ShieldCheck, Navigation } from 'lucide-react';

const MAP_LOCATIONS = [
  {
    id: 'delhi',
    name: 'New Delhi — Delhi Office',
    shortName: 'Delhi Office',
    type: 'office',
    badge: 'Delhi Office',
    lat: 28.6104,
    lng: 77.0631,
    color: '#059669',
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
    lat: 10.1235,
    lng: 76.3489,
    color: '#0f766e',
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
    lat: 30.7333,
    lng: 76.7794,
    color: '#0284c7',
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
    lat: 23.0225,
    lng: 72.5714,
    color: '#0284c7',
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
    lat: 19.076,
    lng: 72.8777,
    color: '#0284c7',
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
    lat: 12.9716,
    lng: 77.5946,
    color: '#0284c7',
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
    lat: 13.0827,
    lng: 80.2707,
    color: '#0284c7',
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
    lat: 22.5726,
    lng: 88.3639,
    color: '#0284c7',
    address: 'Salt Lake Sector V & New Town, Kolkata, West Bengal',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kolkata+West+Bengal+India',
    services: 'Commercial Towers, Hospitals & Residential VRF'
  }
];

export default function IndiaPresenceMap() {
  const [selectedLoc, setSelectedLoc] = useState(null);
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef({});

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [21.5, 78.9],
      zoom: 5,
      minZoom: 4,
      maxZoom: 16,
      scrollWheelZoom: false
    });

    // Colorful real vector-style map tiles (CartoDB Voyager)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map);

    MAP_LOCATIONS.forEach((loc) => {
      const icon = L.divIcon({
        className: 'vrf-map-pin',
        html: `<div style="position:relative;width:28px;height:28px;display:flex;align-items:center;justify-content:center;">
          <span style="width:24px;height:24px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:${loc.color};border:2.5px solid #ffffff;box-shadow:0 4px 12px rgba(0,0,0,0.35);display:flex;align-items:center;justify-content:center;">
            <span style="width:7px;height:7px;border-radius:50%;background:#ffffff;transform:rotate(45deg);"></span>
          </span>
        </div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 28],
        popupAnchor: [0, -28]
      });

      const marker = L.marker([loc.lat, loc.lng], { icon }).addTo(map);

      marker.bindPopup(`
        <div style="min-width:210px;font-family:system-ui,sans-serif;">
          <div style="font-size:10px;font-weight:800;text-transform:uppercase;color:${loc.color};margin-bottom:2px;">${loc.badge}</div>
          <div style="font-size:13px;font-weight:800;color:#0f172a;margin-bottom:4px;">${loc.name}</div>
          <div style="font-size:11px;color:#475569;line-height:1.4;margin-bottom:8px;">${loc.address}</div>
          <a href="${loc.mapUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:5px 10px;background:${loc.color};color:#ffffff;font-size:11px;font-weight:700;border-radius:6px;text-decoration:none;">
            Open in Google Maps &rarr;
          </a>
        </div>
      `);

      marker.on('click', () => {
        setSelectedLoc(loc);
      });

      markersRef.current[loc.id] = marker;
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersRef.current = {};
    };
  }, []);

  const handleSelectLocation = (loc) => {
    setSelectedLoc(loc);
    if (mapInstanceRef.current && markersRef.current[loc.id]) {
      mapInstanceRef.current.flyTo([loc.lat, loc.lng], 11, { duration: 0.9 });
      markersRef.current[loc.id].openPopup();
    }
  };

  const resetZoom = () => {
    setSelectedLoc(null);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([21.5, 78.9], 5, { duration: 0.8 });
      mapInstanceRef.current.closePopup();
    }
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
            Click any location pin on the live map to inspect office details and open the exact Google Maps direction.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Real Interactive Leaflet Map */}
          <div className="lg:col-span-7 rounded-3xl bg-white p-2.5 sm:p-3 shadow-2xl border border-white/20 overflow-hidden">
            <div
              ref={mapContainerRef}
              className="w-full h-[380px] sm:h-[460px] rounded-2xl overflow-hidden z-10"
            />
            <div className="mt-2.5 px-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#059669]" /> Delhi &amp; Commercial Offices
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0284c7]" /> Regional Service Hubs
                </span>
              </div>
              {selectedLoc && (
                <button
                  type="button"
                  onClick={resetZoom}
                  className="text-[#059669] font-bold hover:underline cursor-pointer"
                >
                  Reset India View
                </button>
              )}
            </div>
          </div>

          {/* Right Side: Click-to-Reveal Location Card & Hub Selector */}
          <div className="lg:col-span-5 space-y-4">
            {selectedLoc ? (
              <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-6 shadow-xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
                    {selectedLoc.badge}
                  </span>
                  <Building2 className="w-5 h-5 text-emerald-300" />
                </div>

                <h3 className="text-xl font-extrabold text-white mb-2">{selectedLoc.name}</h3>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-3">
                  {selectedLoc.address}
                </p>
                <div className="text-xs text-emerald-300 font-semibold mb-5 flex items-center space-x-1.5">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{selectedLoc.services}</span>
                </div>

                <a
                  href={selectedLoc.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-navy-950 font-extrabold text-xs sm:text-sm inline-flex items-center justify-center space-x-2 transition-colors shadow-lg"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Open Exact Pin in Google Maps</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            ) : (
              <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-6 shadow-xl text-center">
                <MapPin className="w-8 h-8 text-emerald-300 mx-auto mb-2" />
                <h3 className="text-base font-extrabold text-white mb-1">
                  Click a Map Pin or Hub Below
                </h3>
                <p className="text-xs text-slate-300">
                  Select any pin on the interactive India map or pick a city hub below to view its address and open Google Maps.
                </p>
              </div>
            )}

            {/* Quick Select Buttons for Locations */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
                Select Office or Regional Hub
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {MAP_LOCATIONS.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => handleSelectLocation(loc)}
                    className={`px-3 py-2 rounded-xl text-left text-xs font-bold transition-all border cursor-pointer ${
                      selectedLoc?.id === loc.id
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
