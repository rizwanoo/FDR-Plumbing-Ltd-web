import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, Phone, Play } from 'lucide-react';
import {
  FDR_BRAND,
  PageRoute,
  VERIFIED_SERVICES,
  VERIFIED_YOUTUBE_VIDEOS,
} from '../data/fdrData';
import { ResilientImage } from '../components/ResilientImage';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoTrackRef = useRef<HTMLDivElement>(null);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.from(section, {
          y: 24,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.to('.parallax-media', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.parallax-wrap',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollVideos = (dir: -1 | 1) => {
    if (!videoTrackRef.current) return;
    videoTrackRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <div ref={rootRef}>
      {/* 1. FULL-WIDTH CINEMATIC HERO BEHIND TRANSPARENT NAVBAR */}
      <section className="relative min-h-[580px] h-[92vh] lg:min-h-screen w-full overflow-hidden bg-[#19364D] flex items-end">
        {/* Bright HD smiling professional plumbing hero background */}
        <ResilientImage
          src="/src/assets/images/hero_smiling_plumber_hd_1795861978553.jpg"
          alt="Warmly smiling professional plumber in a bright sunlit kitchen holding copper pipework"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-[66%_12%] sm:object-[60%_15%] lg:object-[center_16%]"
        />

        {/* Measured top & left gradient scrims preserving his bright smiling face while ensuring crisp text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#19364D]/75 via-transparent to-[#19364D]/95 lg:bg-gradient-to-r lg:from-[#19364D]/90 lg:via-[#19364D]/50 lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#19364D]/65 to-transparent"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-52 sm:pt-40 pb-10 sm:pb-20">
          <div className="max-w-2xl">
            <p className="hero-stagger text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#2DA6A0] mb-4">
              {FDR_BRAND.companyName} · {FDR_BRAND.tagline}
            </p>
            <h1 className="hero-stagger font-display text-[2.125rem] sm:text-5xl lg:text-[64px] font-extrabold text-white leading-[1.06] tracking-tight mb-5">
              Plumbing Done Right. Quality You Can Trust.
            </h1>
            <p className="hero-stagger text-base sm:text-lg text-[#E7EFF3] leading-relaxed max-w-xl mb-8 sm:mb-10">
              Professional plumbing solutions from {FDR_BRAND.companyName}. Explore our real copper
              soldering, commercial XFR pipework, residential fixture installs, and drainage projects.
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-6 sm:gap-8">
              <a
                href={FDR_BRAND.phoneHref}
                className="cta-borderless text-white hover:text-[#2DA6A0]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call FDR Plumbing</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="cta-borderless text-[#E7EFF3] hover:text-white"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND IDENTITY ANCHOR BAND */}
      <section className="bg-[#19364D] text-white py-20 lg:py-28 border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 reveal-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col items-start">
              <img
                src={FDR_BRAND.logos.whiteTransparent}
                alt="FDR Plumbing Ltd Official Brand Emblem — Freddie: Your Pipe Is My Priority"
                className="h-36 sm:h-44 w-auto object-contain"
              />
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#B97A53] mb-4">
                Official Digital Home
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-[1.15] tracking-tight text-white mb-6">
                Clean pipework, disciplined soldering, and dependable field craft.
              </h2>
              <p className="text-[#E7EFF3]/90 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
                Every installation and repair featured across this website comes directly from{' '}
                {FDR_BRAND.companyName}&apos;s documented work—spanning residential kitchens,
                laundry risers, underground drainage trenches, and multi-unit commercial stacks.
              </p>
              <div className="flex flex-wrap items-center gap-8">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="cta-borderless text-[#2DA6A0] hover:text-white"
                >
                  <span>Discover FDR Plumbing</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={FDR_BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-borderless text-white/85 hover:text-[#2DA6A0]"
                >
                  <span>Instagram {FDR_BRAND.instagramHandle}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BORDERLESS EDITORIAL SERVICES OVERVIEW */}
      <section className="bg-[#FBFAF7] text-[#293943] py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 reveal-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 pb-8 border-b border-[#19364D]/15">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#2879B5] mb-3">
                Verified Plumbing Services
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#19364D] leading-[1.1]">
                Work built around real residential and commercial systems.
              </h2>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="cta-borderless text-[#19364D] hover:text-[#2879B5]"
              >
                <span>View All Plumbing Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-col">
            {VERIFIED_SERVICES.map((service) => (
              <article
                key={service.id}
                className="py-10 lg:py-12 border-b border-[#19364D]/12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group"
              >
                <div className="lg:col-span-1">
                  <span className="font-display text-xl font-bold text-[#B97A53] tabular-nums">
                    {service.number}.
                  </span>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#414C53] mb-2">
                    {service.category}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#19364D] tracking-tight mb-3 group-hover:text-[#2879B5] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-[#414C53] text-base leading-relaxed mb-5">
                    {service.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('services', service.slug)}
                    className="cta-borderless text-[#19364D] hover:text-[#2879B5]"
                  >
                    <span>Explore {service.category}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="editorial-media-wrap aspect-[4/3] bg-[#EDF0EF]">
                    <ResilientImage
                      src={service.primaryImage}
                      alt={service.primaryAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="editorial-media-wrap aspect-[4/3] bg-[#EDF0EF] hidden sm:block">
                    <ResilientImage
                      src={service.secondaryImage}
                      alt={service.secondaryAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ASYMMETRIC CRAFT & COMMERCIAL INFRASTRUCTURE SPREAD */}
      <section className="parallax-wrap bg-[#EDF0EF] text-[#293943] py-24 lg:py-32 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 reveal-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 relative">
              <div className="editorial-media-wrap aspect-[4/3] bg-[#19364D]">
                <ResilientImage
                  src="/assets/images/fdr-plumbing/commercial/overhead-xfr-manifold.jpg"
                  alt="Overhead IPEX XFR PVC stacks and shielded couplings installed by FDR Plumbing"
                  className="parallax-media w-full h-[112%] object-cover"
                />
              </div>
              <div className="mt-6 lg:mt-0 lg:w-2/3 lg:ml-auto lg:-mt-20 relative z-10 editorial-media-wrap aspect-[16/10] bg-[#19364D]">
                <ResilientImage
                  src="/assets/images/fdr-plumbing/installations/fnw-brass-ball-valves.jpg"
                  alt="FNW 600 WOG lead-free brass ball valves and copper couplings"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#2DA6A0] mb-4">
                Materials &amp; Field Execution
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#19364D] leading-[1.15] tracking-tight mb-6">
                From overhead XFR commercial stacks to lead-free brass ball valves.
              </h2>
              <p className="text-[#414C53] text-base sm:text-lg leading-relaxed mb-8">
                Whether hanging multi-branch XFR drain headers in concrete structures, setting
                flanged Neptune water meters, or sweating FNW 600 WOG isolation valves on copper
                mains, every joint is built for inspection and longevity.
              </p>

              <div className="flex flex-col gap-3 pb-8 border-b border-[#19364D]/15 text-sm text-[#293943] mb-8">
                <div className="flex justify-between py-2 border-b border-[#19364D]/10">
                  <span className="font-semibold">Residential Systems</span>
                  <span className="text-[#414C53]">Kitchen · Laundry · Bath · Water Heaters</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#19364D]/10">
                  <span className="font-semibold">Commercial Piping</span>
                  <span className="text-[#414C53]">XFR Stacks · Cleanouts · Neptune Meters</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-semibold">Underground Drain</span>
                  <span className="text-[#414C53]">Slab Trenching · Wye Branches · MJ Couplings</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="cta-borderless text-[#19364D] hover:text-[#2879B5]"
              >
                <span>View Our Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HORIZONTAL VIDEO SEQUENCE — REAL YOUTUBE SHORTS */}
      <section className="bg-[#E7EFF3] text-[#19364D] py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 reveal-section">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#2879B5] mb-3">
                YouTube · {FDR_BRAND.youtubeName}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#19364D] leading-[1.1]">
                Watch Real FDR Plumbing Work.
              </h2>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Scroll videos left"
                  onClick={() => scrollVideos(-1)}
                  className="w-11 h-11 inline-flex items-center justify-center bg-transparent border-0 text-[#19364D] hover:text-[#2879B5] cursor-pointer transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Scroll videos right"
                  onClick={() => scrollVideos(1)}
                  className="w-11 h-11 inline-flex items-center justify-center bg-transparent border-0 text-[#19364D] hover:text-[#2879B5] cursor-pointer transition-colors"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('projects', 'videos')}
                className="cta-borderless text-[#19364D] hover:text-[#2879B5]"
              >
                <span>Watch All Videos</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={videoTrackRef}
            className="flex gap-6 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory"
          >
            {VERIFIED_YOUTUBE_VIDEOS.slice(0, 7).map((video) => {
              const isPlaying = activeVideoId === video.videoId;
              return (
                <div
                  key={video.videoId}
                  className="w-[270px] sm:w-[300px] shrink-0 snap-start flex flex-col gap-3"
                >
                  <div className="relative aspect-[9/16] w-full bg-[#19364D] overflow-hidden">
                    {isPlaying ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&rel=0`}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveVideoId(video.videoId)}
                        aria-label={`Play video: ${video.title}`}
                        className="group relative w-full h-full p-0 border-0 bg-transparent cursor-pointer text-left block"
                      >
                        <ResilientImage
                          src={video.thumbnailPortrait}
                          alt={video.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#19364D]/80 via-transparent to-transparent" />
                        <span className="absolute bottom-5 right-5 w-12 h-12 flex items-center justify-center bg-white/95 text-[#19364D] group-hover:bg-[#2DA6A0] group-hover:text-white transition-colors">
                          <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                        </span>
                      </button>
                    )}
                  </div>

                  <div>
                    <p className="text-xs font-medium text-[#414C53] mb-1">
                      {video.category} · YouTube Short
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#19364D] leading-snug">
                      {video.title}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. DIRECT CALL & SOCIAL CONVERSION BAND */}
      <section className="bg-[#FFFFFF] text-[#19364D] py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 reveal-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#B97A53] mb-4">
                Direct Plumbing Enquiries
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#19364D] leading-[1.1] mb-6">
                Ready to discuss a plumbing installation or repair?
              </h2>
              <p className="text-[#414C53] text-base sm:text-lg leading-relaxed max-w-xl mb-10">
                Speak directly with {FDR_BRAND.companyName} by phone or follow ongoing project clips
                across Instagram, YouTube, and TikTok.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-8 mb-10">
                <a
                  href={FDR_BRAND.phoneHref}
                  className="font-display text-3xl sm:text-4xl font-extrabold text-[#19364D] hover:text-[#2879B5] transition-colors tabular-nums"
                >
                  {FDR_BRAND.phoneDisplay}
                </a>
                <a
                  href={FDR_BRAND.phoneHref}
                  className="cta-borderless text-[#2879B5] hover:text-[#19364D]"
                >
                  <span>Call {FDR_BRAND.phoneDisplay}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-8 pt-8 border-t border-[#19364D]/15">
                <a
                  href={FDR_BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-borderless text-[#19364D] hover:text-[#2879B5]"
                >
                  <span>Instagram {FDR_BRAND.instagramHandle}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={FDR_BRAND.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-borderless text-[#19364D] hover:text-[#2879B5]"
                >
                  <span>TikTok {FDR_BRAND.tiktokHandle}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="cta-borderless text-[#2DA6A0] hover:text-[#19364D]"
                >
                  <span>Prepare Project Brief</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="editorial-media-wrap aspect-[3/4] bg-[#19364D]">
                <ResilientImage
                  src="/assets/images/fdr-plumbing/owner-team/technician-laundry-soldering.jpg"
                  alt="FDR Plumbing technician soldering copper supply lines"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
