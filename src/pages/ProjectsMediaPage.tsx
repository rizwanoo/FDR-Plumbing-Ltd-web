import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Phone, Play } from 'lucide-react';
import {
  AUTHENTIC_PHOTOS,
  AuthenticPhoto,
  FDR_BRAND,
  PageRoute,
  VERIFIED_YOUTUBE_VIDEOS,
} from '../data/fdrData';
import { ResilientImage } from '../components/ResilientImage';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsMediaPageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

type GalleryFilter =
  | 'All Work'
  | 'Copper & Valves'
  | 'Commercial & XFR'
  | 'Drainage & Trenching'
  | 'Residential Fixtures';

const GALLERY_FILTERS: GalleryFilter[] = [
  'All Work',
  'Copper & Valves',
  'Commercial & XFR',
  'Drainage & Trenching',
  'Residential Fixtures',
];

export const ProjectsMediaPage: React.FC<ProjectsMediaPageProps> = ({ onNavigate }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<GalleryFilter>('All Work');
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.projects-hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.projects-reveal').forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const filteredPhotos: AuthenticPhoto[] =
    filter === 'All Work'
      ? AUTHENTIC_PHOTOS
      : AUTHENTIC_PHOTOS.filter((p) => p.category === filter);

  return (
    <div ref={rootRef}>
      {/* 1. OPENING MEDIA & PORTFOLIO HERO */}
      <section className="relative min-h-[78vh] w-full overflow-hidden bg-[#19364D] flex items-end">
        <div className="absolute inset-0 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8 relative h-full overflow-hidden">
            <ResilientImage
              src="/assets/images/fdr-plumbing/owner-team/technician-commercial-stack.jpg"
              alt="FDR Plumbing technician inspecting vertical XFR stack in concrete parkade"
              loading="eager"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="hidden lg:block lg:col-span-4 relative h-full overflow-hidden">
            <ResilientImage
              src="/assets/images/fdr-plumbing/commercial/xfr-riser-stack-cleanout.jpg"
              alt="Vertical grey XFR PVC riser stack and cast-iron cleanout coupling"
              loading="eager"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#19364D] via-[#19364D]/65 to-[#19364D]/35"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-16">
          <p className="projects-hero-stagger text-xs font-semibold tracking-[0.14em] uppercase text-[#2DA6A0] mb-4">
            Projects · Videos · About {FDR_BRAND.companyName}
          </p>
          <h1 className="projects-hero-stagger font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.06] max-w-3xl mb-6">
            Real Installations, Authentic Field Footage, Zero Stock Photos.
          </h1>
          <p className="projects-hero-stagger text-[#E7EFF3] text-base sm:text-lg max-w-2xl leading-relaxed mb-8">
            Explore genuine plumbing installations, copper soldering, underground trenching, and
            official video clips shared by {FDR_BRAND.companyName}.
          </p>
          <div className="projects-hero-stagger flex flex-wrap items-center gap-8">
            <a
              href="#videos"
              className="cta-borderless text-white hover:text-[#2DA6A0]"
            >
              <span>Watch Plumbing Videos</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={FDR_BRAND.phoneHref}
              className="cta-borderless text-[#B9C4CC] hover:text-white"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {FDR_BRAND.phoneDisplay}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. ABOUT FDR PLUMBING LTD */}
      <section className="bg-[#FBFAF7] text-[#293943] py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 projects-reveal">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <div className="mb-8">
                <img
                  src={FDR_BRAND.logos.navyTransparent}
                  alt="FDR Plumbing Ltd Official Logo — Freddie: Your Pipe Is My Priority"
                  className="h-24 sm:h-28 w-auto object-contain"
                />
              </div>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#B97A53] mb-3">
                About {FDR_BRAND.companyName}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#19364D] tracking-tight leading-[1.15] mb-6">
                &ldquo;{FDR_BRAND.tagline}&rdquo; — built on hands-on trade workmanship.
              </h2>
              <p className="text-[#414C53] text-base sm:text-lg leading-relaxed mb-6">
                {FDR_BRAND.companyName} shares its day-to-day residential and commercial plumbing work
                openly across Instagram ({FDR_BRAND.instagramHandle}), YouTube ({FDR_BRAND.youtubeHandle}),
                and TikTok ({FDR_BRAND.tiktokHandle}).
              </p>
              <p className="text-[#414C53] text-base leading-relaxed mb-8">
                From overhead copper waterline soldering in tight ceiling joists and FNW 600 WOG
                brass ball valves to sub-slab drainage tie-ins and IPEX XFR risers, every photograph
                on this site documents actual field execution rather than stock imagery.
              </p>

              <div className="flex flex-wrap items-center gap-8 pt-6 border-t border-[#19364D]/12">
                <a
                  href={FDR_BRAND.phoneHref}
                  className="cta-borderless text-[#19364D] hover:text-[#2879B5]"
                >
                  <span>Call {FDR_BRAND.phoneDisplay}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="cta-borderless text-[#2879B5] hover:text-[#19364D]"
                >
                  <span>Contact FDR Plumbing</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 items-end">
              <div className="editorial-media-wrap aspect-[3/4] bg-[#19364D]">
                <ResilientImage
                  src="/assets/images/fdr-plumbing/owner-team/technician-laundry-soldering.jpg"
                  alt="FDR Plumbing technician soldering copper laundry supply valves"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="editorial-media-wrap aspect-[3/4] bg-[#19364D] sm:translate-y-8">
                <ResilientImage
                  src="/assets/images/fdr-plumbing/owner-team/technician-overhead-soldering.jpg"
                  alt="FDR Plumbing technician torch-soldering overhead copper waterline"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OPEN BORDERLESS PROJECT PHOTOGRAPHY GALLERY */}
      <section className="bg-[#EDF0EF] text-[#293943] py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 projects-reveal">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 pb-8 border-b border-[#19364D]/15">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#2879B5] mb-3">
                Authentic Field Archive
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#19364D] tracking-tight leading-[1.1]">
                Completed Work &amp; Field Installations.
              </h2>
            </div>

            {/* Interactive filter controls (clean unboxed typographic tabs) */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2" role="tablist" aria-label="Filter projects by category">
              {GALLERY_FILTERS.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(cat)}
                    className={`bg-transparent border-0 pb-2 text-xs sm:text-sm font-semibold tracking-[0.04em] cursor-pointer transition-colors relative ${
                      active
                        ? 'text-[#19364D] after:content-[""] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-[#2879B5]'
                        : 'text-[#414C53] hover:text-[#19364D]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Asymmetric open gallery — zero card boxes, zero rounded corners */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-14">
            {filteredPhotos.map((item, idx) => {
              const spanClass =
                idx % 3 === 0
                  ? 'md:col-span-7'
                  : idx % 3 === 1
                  ? 'md:col-span-5'
                  : 'md:col-span-6';
              const aspectClass =
                item.aspect === 'portrait'
                  ? 'aspect-[4/5]'
                  : item.aspect === 'square'
                  ? 'aspect-square'
                  : 'aspect-[16/10]';

              return (
                <figure key={item.id} className={`${spanClass} flex flex-col gap-4 m-0`}>
                  <div className={`editorial-media-wrap ${aspectClass} bg-[#19364D] w-full`}>
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="flex flex-col gap-1.5 pt-1">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#414C53]">
                      <span className="text-[#2879B5] font-semibold">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{FDR_BRAND.companyName}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#19364D] tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#414C53] leading-relaxed max-w-xl">
                      {item.caption}
                    </p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. OFFICIAL YOUTUBE VIDEO SHOWCASE */}
      <section id="videos" className="bg-[#19364D] text-white py-24 lg:py-32 scroll-mt-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 projects-reveal">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 pb-8 border-b border-white/15">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#2DA6A0] mb-3">
                YouTube · {FDR_BRAND.youtubeHandle}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.1]">
                Official Plumbing Video Library.
              </h2>
            </div>

            <a
              href={FDR_BRAND.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-borderless text-white hover:text-[#2DA6A0]"
            >
              <span>Visit YouTube Channel</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {VERIFIED_YOUTUBE_VIDEOS.map((video) => {
              const isPlaying = activeVideoId === video.videoId;
              return (
                <div key={video.videoId} className="flex flex-col gap-3">
                  <div className="relative aspect-[9/16] w-full bg-[#0F2333] overflow-hidden">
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
                        aria-label={`Play ${video.title}`}
                        className="group relative w-full h-full p-0 border-0 bg-transparent cursor-pointer text-left block"
                      >
                        <ResilientImage
                          src={video.thumbnailPortrait}
                          alt={video.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#19364D]/85 via-transparent to-transparent" />
                        <span className="absolute bottom-5 right-5 w-12 h-12 flex items-center justify-center bg-white/95 text-[#19364D] group-hover:bg-[#2DA6A0] group-hover:text-white transition-colors">
                          <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                        </span>
                      </button>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#B9C4CC] mb-1">
                      <span>{video.category}</span>
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#2DA6A0] inline-flex items-center gap-1"
                      >
                        <span>YouTube</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white leading-snug">
                      {video.title}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. TIKTOK & INSTAGRAM SOCIAL HUB */}
      <section className="bg-[#E7EFF3] text-[#19364D] py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 projects-reveal">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#2879B5] mb-3">
                TikTok &amp; Instagram Channels
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] mb-6">
                Follow ongoing residential and commercial plumbing clips on TikTok &amp; Instagram.
              </h2>
              <p className="text-[#414C53] text-base sm:text-lg leading-relaxed max-w-2xl mb-10">
                Behind-the-scenes pipework, valve installs, drainage trenches, and daily field updates
                are published directly on {FDR_BRAND.companyName}&apos;s official social channels.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-8 pt-6 border-t border-[#19364D]/15">
                <a
                  href={FDR_BRAND.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-borderless text-[#19364D] hover:text-[#2879B5]"
                >
                  <span>TikTok {FDR_BRAND.tiktokHandle}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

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
                  href={FDR_BRAND.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-borderless text-[#2879B5] hover:text-[#19364D]"
                >
                  <span>YouTube {FDR_BRAND.youtubeHandle}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="editorial-media-wrap aspect-[4/3] bg-[#19364D]">
                <ResilientImage
                  src="/assets/images/fdr-plumbing/brand/fdr-official-profile-900.jpg"
                  alt="Official FDR Plumbing Ltd profile branding — Freddie: Your Pipe Is My Priority"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
