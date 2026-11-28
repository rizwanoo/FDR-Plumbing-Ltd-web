import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Phone, Play } from 'lucide-react';
import { FDR_BRAND, PageRoute, VERIFIED_SERVICES } from '../data/fdrData';
import { ResilientImage } from '../components/ResilientImage';

gsap.registerPlugin(ScrollTrigger);

interface ServicesPageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.services-hero-item', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.service-chapter').forEach((chapter) => {
        gsap.from(chapter, {
          y: 24,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: chapter,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const chapterThemes = [
    { bg: 'bg-[#FBFAF7]', text: 'text-[#19364D]', sub: 'text-[#414C53]', accent: 'text-[#2879B5]', rule: 'border-[#19364D]/12' },
    { bg: 'bg-[#19364D]', text: 'text-white', sub: 'text-[#E7EFF3]', accent: 'text-[#2DA6A0]', rule: 'border-white/15' },
    { bg: 'bg-[#EDF0EF]', text: 'text-[#19364D]', sub: 'text-[#414C53]', accent: 'text-[#B97A53]', rule: 'border-[#19364D]/12' },
    { bg: 'bg-[#FFFFFF]', text: 'text-[#19364D]', sub: 'text-[#414C53]', accent: 'text-[#2879B5]', rule: 'border-[#19364D]/12' },
    { bg: 'bg-[#E7EFF3]', text: 'text-[#19364D]', sub: 'text-[#414C53]', accent: 'text-[#2879B5]', rule: 'border-[#19364D]/15' },
  ];

  return (
    <div ref={rootRef}>
      {/* OPENING HEADER */}
      <section className="relative min-h-[70vh] w-full overflow-hidden bg-[#19364D] flex items-end">
        <ResilientImage
          src="/assets/images/fdr-plumbing/commercial/overhead-xfr-manifold.jpg"
          alt="Commercial XFR PVC stack and copper drain transition by FDR Plumbing Ltd"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#19364D] via-[#19364D]/70 to-[#19364D]/45"
        />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-16">
          <p className="services-hero-item text-xs font-semibold tracking-[0.14em] uppercase text-[#2DA6A0] mb-4">
            {FDR_BRAND.companyName} · Verified Capabilities
          </p>
          <h1 className="services-hero-item font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.06] max-w-3xl mb-6">
            Plumbing Services Grounded in Real Field Work.
          </h1>
          <p className="services-hero-item text-[#E7EFF3] text-base sm:text-lg max-w-2xl leading-relaxed mb-10">
            Every category below reflects work documented directly across {FDR_BRAND.companyName}&apos;s
            published projects—from copper soldering and residential fixtures to XFR commercial stacks
            and sub-slab drainage.
          </p>

          {/* Editorial chapter index */}
          <div className="services-hero-item flex flex-wrap gap-x-8 gap-y-3 pt-6 border-t border-white/20">
            {VERIFIED_SERVICES.map((s) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => scrollToSection(s.slug)}
                className="bg-transparent border-0 p-0 text-xs sm:text-sm font-semibold tracking-[0.06em] uppercase text-white/85 hover:text-[#2DA6A0] transition-colors cursor-pointer"
              >
                {s.number}. {s.category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FIVE INDIVIDUALLY DESIGNED EDITORIAL CHAPTERS */}
      {VERIFIED_SERVICES.map((service, index) => {
        const theme = chapterThemes[index % chapterThemes.length];
        const isReversed = index % 2 === 1;
        const isPlaying = playingId === service.relatedVideoId;

        return (
          <section
            key={service.id}
            id={service.slug}
            className={`${theme.bg} ${theme.text} py-24 lg:py-32 scroll-mt-20`}
          >
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 service-chapter">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                {/* Text Column */}
                <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : ''}`}>
                  <div className="flex items-baseline gap-4 mb-5">
                    <span className={`font-display text-2xl font-extrabold tabular-nums ${theme.accent}`}>
                      {service.number}.
                    </span>
                    <span className={`text-xs font-semibold tracking-[0.12em] uppercase ${theme.sub}`}>
                      {service.category} Plumbing
                    </span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] mb-6">
                    {service.title}
                  </h2>

                  <p className={`${theme.sub} text-base sm:text-lg leading-relaxed mb-8`}>
                    {service.summary}
                  </p>

                  <div className={`border-t ${theme.rule} mb-8`}>
                    {service.scope.map((line) => (
                      <div
                        key={line}
                        className={`py-3.5 border-b ${theme.rule} text-sm sm:text-base font-medium`}
                      >
                        {line}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-8">
                    <a
                      href={FDR_BRAND.phoneHref}
                      className={`cta-borderless ${theme.text} hover:opacity-80`}
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>Call {FDR_BRAND.phoneDisplay}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className={`cta-borderless ${theme.accent} hover:opacity-80`}
                    >
                      <span>Discuss Your Project</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Visual Story Column (Asymmetric Full-Bleed Diptych + Optional Video Playback) */}
                <div className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : ''}`}>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
                    <div className="sm:col-span-8 editorial-media-wrap aspect-[4/3] bg-[#19364D]">
                      <ResilientImage
                        src={service.primaryImage}
                        alt={service.primaryAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="sm:col-span-4 flex flex-col justify-between gap-5">
                      <div className="editorial-media-wrap aspect-[4/3] sm:aspect-square bg-[#19364D]">
                        <ResilientImage
                          src={service.secondaryImage}
                          alt={service.secondaryAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Inline verified YouTube field clip trigger */}
                      <div className="relative aspect-[9/12] sm:flex-1 bg-[#19364D] overflow-hidden">
                        {isPlaying ? (
                          <iframe
                            src={`https://www.youtube.com/embed/${service.relatedVideoId}?autoplay=1&rel=0`}
                            title={`${service.title} field clip`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full border-0"
                          />
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPlayingId(service.relatedVideoId)}
                            className="group relative w-full h-full p-0 border-0 bg-transparent cursor-pointer text-left block"
                            aria-label={`Play verified field video for ${service.title}`}
                          >
                            <ResilientImage
                              src={`/assets/images/fdr-plumbing/youtube-portrait/${service.relatedVideoId}.jpg`}
                              alt={`${service.title} video preview`}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-[#19364D]/45 group-hover:bg-[#19364D]/25 transition-colors flex flex-col justify-end p-4">
                              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white">
                                <Play className="w-4 h-4 fill-current text-[#2DA6A0]" aria-hidden="true" />
                                <span>Watch Field Clip</span>
                              </span>
                            </div>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
};
