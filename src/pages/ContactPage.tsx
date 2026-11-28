import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, ArrowUpRight, Check, Copy, Phone } from 'lucide-react';
import { FDR_BRAND } from '../data/fdrData';
import { ResilientImage } from '../components/ResilientImage';

interface BriefState {
  fullName: string;
  phone: string;
  email: string;
  location: string;
  propertyType: 'Residential' | 'Commercial';
  serviceNeeded: string;
  preferredMethod: 'Phone Call' | 'Instagram DM';
  description: string;
}

const INITIAL_BRIEF: BriefState = {
  fullName: '',
  phone: '',
  email: '',
  location: '',
  propertyType: 'Residential',
  serviceNeeded: 'Residential Plumbing & Fixtures',
  preferredMethod: 'Phone Call',
  description: '',
};

const VERIFIED_SERVICE_OPTIONS = [
  'Residential Plumbing & Fixtures',
  'Commercial & Multi-Unit Piping',
  'Copper Soldering & Valve Work',
  'Underground Drainage & Trenching',
  'Leak Repair & Diagnostics',
];

export const ContactPage: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<BriefState>(INITIAL_BRIEF);
  const [error, setError] = useState<string>('');
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handlePrepareBrief = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.fullName.trim()) {
      setError('Please enter your full name so we can include it in your enquiry brief.');
      return;
    }
    if (!form.phone.trim() && !form.email.trim()) {
      setError('Please provide a phone number or email address for follow-up.');
      return;
    }
    if (!form.description.trim()) {
      setError('Please add a brief description of the plumbing work needed.');
      return;
    }

    const lines = [
      `FDR PLUMBING LTD — ENQUIRY BRIEF`,
      `Name: ${form.fullName.trim()}`,
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      form.location.trim() ? `Project Location: ${form.location.trim()}` : null,
      `Property Type: ${form.propertyType}`,
      `Service Needed: ${form.serviceNeeded}`,
      `Preferred Contact: ${form.preferredMethod}`,
      `Details: ${form.description.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    setPreparedSummary(lines);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div ref={rootRef}>
      {/* 1. OPENING HEADER */}
      <section className="relative min-h-[62vh] w-full overflow-hidden bg-[#19364D] flex items-end">
        <ResilientImage
          src="/assets/images/fdr-plumbing/hero/hero-overhead-torch-wide.jpg"
          alt="Soldered copper waterline tee and shut-off valve by FDR Plumbing Ltd"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#19364D] via-[#19364D]/75 to-[#19364D]/45"
        />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-16">
          <p className="contact-stagger text-xs font-semibold tracking-[0.14em] uppercase text-[#2DA6A0] mb-4">
            Contact &amp; Plumbing Enquiries
          </p>
          <h1 className="contact-stagger font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.06] max-w-3xl mb-6">
            Speak Directly With {FDR_BRAND.companyName}.
          </h1>
          <div className="contact-stagger flex flex-wrap items-center gap-8">
            <a
              href={FDR_BRAND.phoneHref}
              className="cta-borderless text-white hover:text-[#2DA6A0]"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call FDR Plumbing — {FDR_BRAND.phoneDisplay}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. SPLIT CONTACT & ENQUIRY BRIEF BUILDER */}
      <section className="bg-[#FBFAF7] text-[#293943] py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Left Column: Direct Click-to-Call & Verified Channels */}
            <div className="lg:col-span-5 flex flex-col gap-12">
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#2879B5] mb-3">
                  Primary Contact Method
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#19364D] tracking-tight mb-4">
                  Direct Phone Enquiries
                </h2>
                <p className="text-[#414C53] text-base leading-relaxed mb-6">
                  For plumbing installations, repairs, or project estimates, call{' '}
                  {FDR_BRAND.companyName} directly on the official line below.
                </p>

                <a
                  href={FDR_BRAND.phoneHref}
                  className="font-display text-3xl sm:text-4xl font-extrabold text-[#19364D] hover:text-[#2879B5] transition-colors block mb-4 tabular-nums"
                >
                  {FDR_BRAND.phoneDisplay}
                </a>

                <a
                  href={FDR_BRAND.phoneHref}
                  className="cta-borderless text-[#2879B5] hover:text-[#19364D]"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call FDR Plumbing</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-8 border-t border-[#19364D]/15">
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#B97A53] mb-4">
                  Official Social Channels
                </p>
                <div className="flex flex-col gap-4">
                  <a
                    href={FDR_BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3 border-b border-[#19364D]/12 text-[#19364D] hover:text-[#2879B5] transition-colors"
                  >
                    <div>
                      <span className="font-display font-bold text-lg block">Instagram</span>
                      <span className="text-sm text-[#414C53]">{FDR_BRAND.instagramHandle}</span>
                    </div>
                    <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                  </a>

                  <a
                    href={FDR_BRAND.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3 border-b border-[#19364D]/12 text-[#19364D] hover:text-[#2879B5] transition-colors"
                  >
                    <div>
                      <span className="font-display font-bold text-lg block">YouTube</span>
                      <span className="text-sm text-[#414C53]">
                        {FDR_BRAND.youtubeName} ({FDR_BRAND.youtubeHandle})
                      </span>
                    </div>
                    <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                  </a>

                  <a
                    href={FDR_BRAND.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3 border-b border-[#19364D]/12 text-[#19364D] hover:text-[#2879B5] transition-colors"
                  >
                    <div>
                      <span className="font-display font-bold text-lg block">TikTok</span>
                      <span className="text-sm text-[#414C53]">{FDR_BRAND.tiktokHandle}</span>
                    </div>
                    <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="editorial-media-wrap aspect-[4/3] bg-[#19364D]">
                <ResilientImage
                  src="/assets/images/fdr-plumbing/residential/laundry-copper-valves.jpg"
                  alt="Copper supply risers and shut-off valves installed by FDR Plumbing Ltd"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Column: Honest Borderless Project Brief Builder */}
            <div className="lg:col-span-7">
              <div className="pb-6 border-b border-[#19364D]/15 mb-10">
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#2DA6A0] mb-3">
                  Project Scope Preparation
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#19364D] tracking-tight mb-3">
                  Prepare Your Plumbing Enquiry Brief
                </h2>
                <p className="text-[#414C53] text-base leading-relaxed">
                  Organise your project details below to copy and share by direct phone call at{' '}
                  <a href={FDR_BRAND.phoneHref} className="font-semibold text-[#19364D] underline">
                    {FDR_BRAND.phoneDisplay}
                  </a>{' '}
                  or via Instagram message to{' '}
                  <a
                    href={FDR_BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#19364D] underline"
                  >
                    {FDR_BRAND.instagramHandle}
                  </a>
                  . (Direct online email dispatch is not enabled without a verified business email
                  address.)
                </p>
              </div>

              <form onSubmit={handlePrepareBrief} noValidate className="flex flex-col gap-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <label className="flex flex-col gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#19364D]">
                      Full Name *
                    </span>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Your name"
                      className="w-full bg-transparent border-0 border-b border-[#19364D]/30 focus:border-[#2879B5] focus:outline-none py-3 text-base text-[#19364D] placeholder:text-[#414C53]/50 transition-colors"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#19364D]">
                      Phone Number *
                    </span>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="Your callback number"
                      className="w-full bg-transparent border-0 border-b border-[#19364D]/30 focus:border-[#2879B5] focus:outline-none py-3 text-base text-[#19364D] placeholder:text-[#414C53]/50 transition-colors"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <label className="flex flex-col gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#19364D]">
                      Email Address (Optional)
                    </span>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full bg-transparent border-0 border-b border-[#19364D]/30 focus:border-[#2879B5] focus:outline-none py-3 text-base text-[#19364D] placeholder:text-[#414C53]/50 transition-colors"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#19364D]">
                      Project Location (Optional)
                    </span>
                    <input
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="Neighbourhood or area"
                      className="w-full bg-transparent border-0 border-b border-[#19364D]/30 focus:border-[#2879B5] focus:outline-none py-3 text-base text-[#19364D] placeholder:text-[#414C53]/50 transition-colors"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <label className="flex flex-col gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#19364D]">
                      Property Type
                    </span>
                    <select
                      value={form.propertyType}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          propertyType: e.target.value as 'Residential' | 'Commercial',
                        })
                      }
                      className="w-full bg-transparent border-0 border-b border-[#19364D]/30 focus:border-[#2879B5] focus:outline-none py-3 text-base text-[#19364D] cursor-pointer"
                    >
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#19364D]">
                      Service Needed
                    </span>
                    <select
                      value={form.serviceNeeded}
                      onChange={(e) => setForm({ ...form, serviceNeeded: e.target.value })}
                      className="w-full bg-transparent border-0 border-b border-[#19364D]/30 focus:border-[#2879B5] focus:outline-none py-3 text-base text-[#19364D] cursor-pointer"
                    >
                      {VERIFIED_SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#19364D]">
                    Preferred Contact Method
                  </span>
                  <div className="flex items-center gap-8">
                    {(['Phone Call', 'Instagram DM'] as const).map((method) => (
                      <label key={method} className="inline-flex items-center gap-2.5 cursor-pointer text-sm font-medium text-[#293943]">
                        <input
                          type="radio"
                          name="preferredMethod"
                          checked={form.preferredMethod === method}
                          onChange={() => setForm({ ...form, preferredMethod: method })}
                          className="accent-[#19364D]"
                        />
                        <span>{method}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#19364D]">
                    Project Description *
                  </span>
                  <textarea
                    rows={4}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Describe the installation, repair, fixture, or drainage work you need..."
                    className="w-full bg-transparent border-0 border-b border-[#19364D]/30 focus:border-[#2879B5] focus:outline-none py-3 text-base text-[#19364D] placeholder:text-[#414C53]/50 resize-y transition-colors"
                  />
                </label>

                {error && (
                  <p role="alert" className="text-sm font-semibold text-[#B97A53]">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-8 pt-2">
                  <button
                    type="submit"
                    className="cta-borderless text-[#19364D] hover:text-[#2879B5]"
                  >
                    <span>Generate Project Summary</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href={FDR_BRAND.phoneHref}
                    className="cta-borderless text-[#2879B5] hover:text-[#19364D]"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call {FDR_BRAND.phoneDisplay} Now</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </form>

              {preparedSummary && (
                <div className="mt-12 pt-8 border-t border-[#2DA6A0]">
                  <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#2DA6A0] mb-3">
                    Summary Ready — Not Yet Sent
                  </p>
                  <p className="text-sm text-[#414C53] mb-4">
                    Copy this formatted brief to share directly when calling{' '}
                    {FDR_BRAND.phoneDisplay} or messaging {FDR_BRAND.instagramHandle} on Instagram:
                  </p>
                  <pre className="whitespace-pre-wrap font-sans text-sm text-[#19364D] bg-[#EDF0EF] p-6 leading-relaxed mb-6">
                    {preparedSummary}
                  </pre>
                  <div className="flex flex-wrap items-center gap-8">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="cta-borderless text-[#19364D] hover:text-[#2879B5]"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-[#2DA6A0]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>{copied ? 'Summary Copied' : 'Copy Summary'}</span>
                    </button>

                    <a
                      href={FDR_BRAND.phoneHref}
                      className="cta-borderless text-[#2879B5] hover:text-[#19364D]"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>Call {FDR_BRAND.phoneDisplay}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <a
                      href={FDR_BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta-borderless text-[#19364D] hover:text-[#2879B5]"
                    >
                      <span>Message {FDR_BRAND.instagramHandle}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
