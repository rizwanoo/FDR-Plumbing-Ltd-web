import React from 'react';
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { FDR_BRAND, PageRoute } from '../data/fdrData';

interface FooterProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#19364D] text-white pt-20 pb-12">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/15 items-start">
          {/* Large Official Brand Logo & Core Identity */}
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <img
              src={FDR_BRAND.logos.whiteTransparent}
              alt="FDR Plumbing Ltd — Freddie: Your Pipe Is My Priority"
              className="h-28 sm:h-32 w-auto object-contain"
            />
            <p className="text-[#B9C4CC] text-base leading-relaxed max-w-md">
              {FDR_BRAND.companyName} — residential and commercial plumbing installations, copper
              soldering, drainage work, and pipe repairs.
            </p>
            <a
              href={FDR_BRAND.phoneHref}
              className="cta-borderless text-white hover:text-[#2DA6A0]"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {FDR_BRAND.phoneDisplay}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Site Navigation */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h2 className="font-display text-sm font-semibold tracking-[0.08em] uppercase text-[#B9C4CC]">
              Navigation
            </h2>
            <nav aria-label="Footer Navigation" className="flex flex-col gap-3 text-base">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home');
                }}
                className="text-white/90 hover:text-[#2DA6A0] transition-colors w-fit"
              >
                Home
              </a>
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('services');
                }}
                className="text-white/90 hover:text-[#2DA6A0] transition-colors w-fit"
              >
                Plumbing Services
              </a>
              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('projects');
                }}
                className="text-white/90 hover:text-[#2DA6A0] transition-colors w-fit"
              >
                Projects &amp; About
              </a>
              <a
                href="/projects#videos"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('projects', 'videos');
                }}
                className="text-white/90 hover:text-[#2DA6A0] transition-colors w-fit"
              >
                Videos Showcase
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="text-white/90 hover:text-[#2DA6A0] transition-colors w-fit"
              >
                Contact &amp; Enquiries
              </a>
            </nav>
          </div>

          {/* Direct Contact & Official Channels */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h2 className="font-display text-sm font-semibold tracking-[0.08em] uppercase text-[#B9C4CC]">
              Direct &amp; Official Channels
            </h2>
            <div className="flex flex-col gap-3 text-base">
              <a
                href={FDR_BRAND.phoneHref}
                className="font-display text-2xl font-bold text-white hover:text-[#2DA6A0] transition-colors w-fit tabular-nums"
              >
                {FDR_BRAND.phoneDisplay}
              </a>

              <a
                href={FDR_BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/85 hover:text-[#2DA6A0] transition-colors w-fit"
              >
                <span>Instagram ({FDR_BRAND.instagramHandle})</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={FDR_BRAND.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/85 hover:text-[#2DA6A0] transition-colors w-fit"
              >
                <span>YouTube ({FDR_BRAND.youtubeName})</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={FDR_BRAND.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/85 hover:text-[#2DA6A0] transition-colors w-fit"
              >
                <span>TikTok ({FDR_BRAND.tiktokHandle})</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#B9C4CC]">
          <p>&copy; {new Date().getFullYear()} {FDR_BRAND.companyName}. All rights reserved.</p>
          <p className="text-white/75">{FDR_BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
