import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { FDR_BRAND, PageRoute } from '../data/fdrData';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, hash?: string) => void;
}

const SERVICE_SUBMENU = [
  { label: 'All Plumbing Services', hash: '' },
  { label: 'Residential Plumbing', hash: 'residential' },
  { label: 'Commercial Piping', hash: 'commercial' },
  { label: 'Copper & Valve Installs', hash: 'installations' },
  { label: 'Drainage & Trenching', hash: 'drainage' },
  { label: 'Leak Repairs', hash: 'repairs' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const openMenu = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setServicesOpen(true);
  };

  const scheduleCloseMenu = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = window.setTimeout(() => {
      setServicesOpen(false);
    }, 180);
  };

  const handleNavClick = (page: PageRoute, hash?: string) => {
    setServicesOpen(false);
    setMobileOpen(false);
    onNavigate(page, hash || undefined);
  };

  const isLightBar = scrolled || mobileOpen;

  const navLinkClass = (isActive: boolean) =>
    `relative py-2 whitespace-nowrap shrink-0 bg-transparent border-0 cursor-pointer transition-colors duration-200 ${
      isActive
        ? isLightBar
          ? 'text-[#2879B5] after:content-[""] after:absolute after:left-0 after:bottom-0.5 after:w-full after:h-[2px] after:bg-[#2879B5]'
          : 'text-[#2DA6A0] after:content-[""] after:absolute after:left-0 after:bottom-0.5 after:w-full after:h-[2px] after:bg-[#2DA6A0]'
        : isLightBar
        ? 'text-[#19364D] hover:text-[#2879B5]'
        : 'text-white/95 hover:text-[#2DA6A0]'
    }`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isLightBar
            ? 'bg-[#FBFAF7]/95 backdrop-blur-md text-[#19364D] border-b border-[#19364D]/10 py-2.5 sm:py-3'
            : 'bg-transparent text-white py-3 sm:py-4'
        }`}
      >
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Large, Razor-Sharp Official Emblem + Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            aria-label="FDR Plumbing Ltd Home"
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 bg-transparent border-0 p-0 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#2DA6A0] focus-visible:outline-offset-4"
          >
            <img
              src={
                isLightBar
                  ? FDR_BRAND.logos.emblemNavy
                  : FDR_BRAND.logos.emblemWhite
              }
              alt="FDR Plumbing Ltd Emblem"
              className="h-10 w-10 sm:h-12 sm:w-12 lg:h-14 lg:w-14 object-contain shrink-0 transition-all duration-300"
            />
            <span
              className={`font-display text-sm sm:text-lg lg:text-xl font-extrabold tracking-tight whitespace-nowrap ${
                isLightBar ? 'text-[#19364D]' : 'text-white'
              }`}
            >
              FDR PLUMBING LTD
            </span>
          </button>

          {/* Zone 2: Horizontal Navigation (visible md+ / 768px+) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-5 lg:gap-8 text-[12px] lg:text-[13px] font-semibold tracking-[0.06em] uppercase"
          >
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={navLinkClass(currentPage === 'home')}
            >
              Home
            </button>

            {/* Services Dropdown */}
            <div
              ref={dropdownRef}
              className="relative flex items-center"
              onMouseEnter={openMenu}
              onMouseLeave={scheduleCloseMenu}
            >
              <button
                type="button"
                onClick={() => handleNavClick('services')}
                className={navLinkClass(currentPage === 'services')}
              >
                Services
              </button>
              <button
                type="button"
                aria-label="Toggle Plumbing Services Submenu"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`inline-flex items-center justify-center p-1.5 ml-0.5 bg-transparent border-0 outline-none cursor-pointer transition-colors ${
                  isLightBar ? 'text-[#19364D] hover:text-[#2879B5]' : 'text-white/90 hover:text-[#2DA6A0]'
                }`}
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen && (
                <div
                  onMouseEnter={openMenu}
                  onMouseLeave={scheduleCloseMenu}
                  className="absolute left-0 top-full pt-2 w-64 z-50"
                >
                  <div className="bg-[#19364D] text-white py-4 px-5 border-t-2 border-[#2DA6A0]">
                    <div className="flex flex-col gap-1">
                      {SERVICE_SUBMENU.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => handleNavClick('services', item.hash)}
                          className="w-full text-left bg-transparent border-0 py-2 text-xs font-medium tracking-[0.04em] normal-case text-white/90 hover:text-[#2DA6A0] transition-colors flex items-center justify-between group cursor-pointer"
                        >
                          <span>{item.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNavClick('projects')}
              className={navLinkClass(currentPage === 'projects')}
            >
              Projects
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('projects', 'videos')}
              className={navLinkClass(false)}
            >
              Videos
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className={navLinkClass(currentPage === 'contact')}
            >
              Contact
            </button>
          </nav>

          {/* Zone 3: Primary Call CTA + Clear Mobile Menu Control */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={FDR_BRAND.phoneHref}
              className={`hidden lg:inline-flex cta-borderless whitespace-nowrap shrink-0 ${
                isLightBar
                  ? 'text-[#19364D] hover:text-[#2879B5]'
                  : 'text-white hover:text-[#2DA6A0]'
              }`}
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Call {FDR_BRAND.phoneDisplay}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={FDR_BRAND.phoneHref}
              aria-label={`Call ${FDR_BRAND.phoneDisplay}`}
              className={`hidden sm:inline-flex lg:hidden items-center gap-1.5 py-2 px-1 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 ${
                isLightBar ? 'text-[#19364D] hover:text-[#2879B5]' : 'text-white hover:text-[#2DA6A0]'
              }`}
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{FDR_BRAND.phoneDisplay}</span>
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`md:hidden inline-flex items-center gap-1.5 min-h-[44px] px-1 bg-transparent border-0 outline-none cursor-pointer shrink-0 text-xs font-bold uppercase tracking-wider ${
                isLightBar ? 'text-[#19364D]' : 'text-white'
              }`}
            >
              <span>{mobileOpen ? 'Close' : 'Menu'}</span>
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#19364D] text-white pt-24 pb-10 px-6 flex flex-col justify-between overflow-y-auto md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col gap-5">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={`text-left bg-transparent border-0 p-0 cursor-pointer font-display text-3xl font-bold tracking-tight transition-colors py-1 ${
                currentPage === 'home' ? 'text-[#2DA6A0]' : 'text-white hover:text-[#2DA6A0]'
              }`}
            >
              Home
            </button>

            <div>
              <button
                type="button"
                onClick={() => handleNavClick('services')}
                className={`text-left bg-transparent border-0 p-0 cursor-pointer font-display text-3xl font-bold tracking-tight transition-colors py-1 block ${
                  currentPage === 'services' ? 'text-[#2DA6A0]' : 'text-white hover:text-[#2DA6A0]'
                }`}
              >
                Services
              </button>
              <div className="mt-2.5 pl-4 flex flex-col gap-2 border-t border-white/10 pt-3">
                {SERVICE_SUBMENU.slice(1).map((item) => (
                  <button
                    key={item.hash}
                    type="button"
                    onClick={() => handleNavClick('services', item.hash)}
                    className="text-left bg-transparent border-0 p-0 cursor-pointer text-sm font-medium text-[#B9C4CC] hover:text-white transition-colors py-1"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleNavClick('projects')}
              className={`text-left bg-transparent border-0 p-0 cursor-pointer font-display text-3xl font-bold tracking-tight transition-colors py-1 ${
                currentPage === 'projects' ? 'text-[#2DA6A0]' : 'text-white hover:text-[#2DA6A0]'
              }`}
            >
              Projects &amp; About
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('projects', 'videos')}
              className="text-left bg-transparent border-0 p-0 cursor-pointer font-display text-3xl font-bold tracking-tight text-white hover:text-[#2DA6A0] transition-colors py-1"
            >
              Videos
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className={`text-left bg-transparent border-0 p-0 cursor-pointer font-display text-3xl font-bold tracking-tight transition-colors py-1 ${
                currentPage === 'contact' ? 'text-[#2DA6A0]' : 'text-white hover:text-[#2DA6A0]'
              }`}
            >
              Contact
            </button>
          </div>

          <div className="pt-8 border-t border-white/15 flex flex-col gap-4">
            <a
              href={FDR_BRAND.phoneHref}
              className="cta-borderless text-[#2DA6A0] hover:text-white text-base w-fit"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {FDR_BRAND.phoneDisplay}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <div className="flex items-center gap-6 text-xs font-semibold tracking-wider uppercase text-[#B9C4CC]">
              <a
                href={FDR_BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a
                href={FDR_BRAND.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                YouTube
              </a>
              <a
                href={FDR_BRAND.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                TikTok
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
