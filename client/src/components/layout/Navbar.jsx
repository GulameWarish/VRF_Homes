import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';

const SERVICE_DROPDOWN_ITEMS = [
  { label: 'All HVAC Services', to: '/services' },
  { label: 'HVAC Design & Consultation', to: '/services/hvac-design-consultation' },
  { label: 'AC Installation & Commissioning', to: '/services/ac-installation' },
  { label: 'AC Repair & Troubleshooting', to: '/services/ac-repair-troubleshooting' },
  { label: 'Preventive AC Maintenance', to: '/services/preventive-maintenance' },
  { label: 'Annual Maintenance Contract (AMC)', to: '/services/annual-maintenance-contract-amc' },
  { label: 'System Upgradation & VRF Retrofits', to: '/services/system-upgradation' },
  { label: 'Residential Solutions', to: '/residential' },
  { label: 'Commercial Solutions', to: '/commercial' },
  { label: 'Products & Equipment', to: '/products' }
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const navLinkClass = ({ isActive }) =>
    `relative py-2 text-sm font-medium transition-colors whitespace-nowrap ${
      isActive
        ? 'text-[#0865E8] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#0865E8]'
        : 'text-[#101B32] hover:text-[#0865E8]'
    }`;

  const isServicesActive =
    location.pathname.startsWith('/services') ||
    location.pathname.startsWith('/residential') ||
    location.pathname.startsWith('/commercial') ||
    location.pathname.startsWith('/products');

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-sm border-[#E5E7EB] shadow-[0_2px_12px_rgba(16,27,50,0.04)]'
          : 'bg-white border-[#E5E7EB]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          {/* Left: VRF Homes Logo */}
          <Link
            to="/"
            className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#0865E8] rounded"
            aria-label="VRF Homes Homepage"
          >
            <img
              src="/vrf-logo.svg"
              alt="VRF Homes"
              className="h-9 sm:h-10 w-auto"
              width="160"
              height="40"
            />
          </Link>

          {/* Center: Clean Horizontal Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-8"
          >
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>

            {/* Services Dropdown */}
            <div
              ref={dropdownRef}
              className="relative flex items-center"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <NavLink
                to="/services"
                className={() =>
                  `relative py-2 inline-flex items-center gap-1 text-sm font-medium transition-colors whitespace-nowrap ${
                    isServicesActive
                      ? 'text-[#0865E8] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#0865E8]'
                      : 'text-[#101B32] hover:text-[#0865E8]'
                  }`
                }
              >
                <span>Services</span>
              </NavLink>
              <button
                type="button"
                aria-label="Toggle Services Menu"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((prev) => !prev)}
                className="p-1 text-[#101B32] hover:text-[#0865E8] transition-colors"
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {servicesOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full pt-2 w-72 z-50"
                >
                  <div className="bg-white border border-[#E5E7EB] shadow-lg py-2">
                    {SERVICE_DROPDOWN_ITEMS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        role="menuitem"
                        onClick={() => setServicesOpen(false)}
                        className="block px-4 py-2 text-xs sm:text-sm text-[#101B32] hover:bg-[#F7F8FA] hover:text-[#0865E8] transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/projects" className={navLinkClass}>
              Projects
            </NavLink>
            <NavLink to="/insights" className={navLinkClass}>
              Blog
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Right: Outlined Pill CTA + Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/quote"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#101B32] text-[#101B32] hover:bg-[#101B32] hover:text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 text-[#101B32] hover:text-[#0865E8] border border-[#E5E7EB] rounded-md"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E5E7EB] px-4 py-5 space-y-1">
          <NavLink
            to="/"
            end
            className="block py-2.5 px-3 text-sm font-medium text-[#101B32] hover:text-[#0865E8] border-b border-[#F1F5F9]"
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className="block py-2.5 px-3 text-sm font-medium text-[#101B32] hover:text-[#0865E8] border-b border-[#F1F5F9]"
          >
            About
          </NavLink>

          <div className="border-b border-[#F1F5F9]">
            <button
              type="button"
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              aria-expanded={mobileServicesOpen}
              className="w-full flex items-center justify-between py-2.5 px-3 text-sm font-medium text-[#101B32]"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileServicesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileServicesOpen && (
              <div className="pl-5 pb-2 space-y-1 bg-[#F7F8FA]">
                {SERVICE_DROPDOWN_ITEMS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block py-2 px-3 text-xs font-medium text-[#475569] hover:text-[#0865E8]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink
            to="/projects"
            className="block py-2.5 px-3 text-sm font-medium text-[#101B32] hover:text-[#0865E8] border-b border-[#F1F5F9]"
          >
            Projects
          </NavLink>
          <NavLink
            to="/insights"
            className="block py-2.5 px-3 text-sm font-medium text-[#101B32] hover:text-[#0865E8] border-b border-[#F1F5F9]"
          >
            Blog
          </NavLink>
          <NavLink
            to="/contact"
            className="block py-2.5 px-3 text-sm font-medium text-[#101B32] hover:text-[#0865E8] border-b border-[#F1F5F9]"
          >
            Contact
          </NavLink>

          <div className="pt-4">
            <Link
              to="/quote"
              className="flex items-center justify-center gap-2 w-full py-3 px-5 rounded-full bg-[#0865E8] hover:bg-[#0652BF] text-white text-sm font-medium transition-colors"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
