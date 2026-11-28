export type PageRoute = 'home' | 'services' | 'projects' | 'contact';

export interface VerifiedService {
  id: string;
  number: string;
  slug: string;
  category: 'Residential' | 'Commercial' | 'Installations' | 'Drainage' | 'Repairs';
  title: string;
  summary: string;
  scope: string[];
  primaryImage: string;
  primaryAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
  relatedVideoId: string;
}

export interface AuthenticPhoto {
  id: string;
  title: string;
  category: 'Copper & Valves' | 'Commercial & XFR' | 'Drainage & Trenching' | 'Residential Fixtures' | 'Repairs & Leaks';
  image: string;
  alt: string;
  caption: string;
  aspect: 'portrait' | 'wide' | 'square';
  sourceVideoId: string;
}

export interface VerifiedYouTubeVideo {
  videoId: string;
  title: string;
  category: string;
  thumbnailPortrait: string;
  thumbnailWide: string;
  url: string;
}

export const FDR_BRAND = {
  companyName: 'FDR Plumbing Ltd',
  tagline: 'Your pipe is my priority',
  phoneDisplay: '437-484-1714',
  phoneHref: 'tel:+14374841714',
  instagramHandle: '@fdr_plumbing',
  instagramUrl: 'https://www.instagram.com/fdr_plumbing/',
  youtubeHandle: '@fdrplumbingsolution',
  youtubeName: 'FDR Plumbing Solution',
  youtubeUrl: 'https://youtube.com/@fdrplumbingsolution?si=qt5aZsfAOcrJSxW6',
  tiktokHandle: '@fdrplumbingsolutions',
  tiktokUrl: 'https://www.tiktok.com/@fdrplumbingsolutions',
  logos: {
    whiteTransparent: '/assets/images/fdr-plumbing/logo/fdr-logo-white.png',
    navyTransparent: '/assets/images/fdr-plumbing/logo/fdr-logo-navy.png',
    emblemWhite: '/assets/images/fdr-plumbing/logo/fdr-emblem-white.png',
    emblemNavy: '/assets/images/fdr-plumbing/logo/fdr-emblem-navy.png',
    brandCard: '/assets/images/fdr-plumbing/logo/fdr-logo-brand-card.png',
    profile900: '/assets/images/fdr-plumbing/brand/fdr-official-profile-900.jpg',
  },
} as const;

export const VERIFIED_SERVICES: VerifiedService[] = [
  {
    id: 'residential-plumbing',
    number: '01',
    slug: 'residential',
    category: 'Residential',
    title: 'Residential Plumbing & Fixture Installations',
    summary:
      'Complete interior residential plumbing including kitchen sink brass P-traps and basket strainers, laundry tub copper risers and faucets, bathroom toilet setups, shower mixing valves, and domestic water heater hookups.',
    scope: [
      'Kitchen sink drain assemblies, brass P-traps & copper trap arms',
      'Laundry sink twin copper supply risers & shut-off valves',
      'Bathroom toilet installations & shower valve rough-ins',
      'Domestic hot water tank mixing valves & supply piping',
    ],
    primaryImage: '/assets/images/fdr-plumbing/residential/brass-ptrap-copper-arm.jpg',
    primaryAlt: 'Solid brass P-trap and soldered copper drain arm installed by FDR Plumbing Ltd',
    secondaryImage: '/assets/images/fdr-plumbing/residential/laundry-copper-valves.jpg',
    secondaryAlt: 'Laundry sink copper supply lines and shut-off valves soldered by FDR Plumbing Ltd',
    relatedVideoId: 'fVnXAjC1f-U',
  },
  {
    id: 'commercial-piping',
    number: '02',
    slug: 'commercial',
    category: 'Commercial',
    title: 'Commercial & Multi-Unit Piping Systems',
    summary:
      'Heavy-duty piping work across mechanical rooms, underground garages, and multi-unit risers, featuring IPEX XFR flame-retardant PVC stacks, shielded couplings, overhead mains, and flanged commercial water meters.',
    scope: [
      'Overhead IPEX XFR flame-retardant PVC drain & vent stacks',
      'Cleanout tees, clevis hangers & cast-iron hub transitions',
      'Flanged commercial Neptune water meter & strainer assemblies',
      'Multi-bay mechanical and parking structure pipe routing',
    ],
    primaryImage: '/assets/images/fdr-plumbing/commercial/overhead-xfr-manifold.jpg',
    primaryAlt: 'Overhead IPEX XFR PVC stacks and shielded couplings in commercial ceiling cavity',
    secondaryImage: '/assets/images/fdr-plumbing/commercial/neptune-commercial-meter.jpg',
    secondaryAlt: 'Commercial flanged Neptune water meter and strainer assembly',
    relatedVideoId: '0scHJ3t1h6s',
  },
  {
    id: 'copper-soldering-valves',
    number: '03',
    slug: 'installations',
    category: 'Installations',
    title: 'Copper Soldering, Waterlines & Isolation Valves',
    summary:
      'Clean torch-soldered copper waterlines and heavy-duty valve installations built for lasting pressure integrity—from overhead copper tees and domestic mains to lead-free brass ball valves and ProPress assemblies.',
    scope: [
      'Torch-soldered copper supply manifolds & overhead branch tees',
      'Lead-free 600 WOG brass ball valves & gate valve replacements',
      'ProPress brass isolation valves & copper transition couplings',
      'Pressure-tested domestic hot and cold distribution lines',
    ],
    primaryImage: '/assets/images/fdr-plumbing/hero/hero-overhead-torch-wide.jpg',
    primaryAlt: 'Soldered overhead copper main tee and brass shut-off valve',
    secondaryImage: '/assets/images/fdr-plumbing/installations/fnw-brass-ball-valves.jpg',
    secondaryAlt: 'FNW 600 WOG lead-free brass ball valves and copper couplings ready for installation',
    relatedVideoId: 'DDbQ4fjqPOo',
  },
  {
    id: 'underground-drainage',
    number: '04',
    slug: 'drainage',
    category: 'Drainage',
    title: 'Underground Drainage & Trenching',
    summary:
      'Below-slab drain troubleshooting, excavation, and underground DWV replacement—opening concrete floors to access buried mains, tie in wye branches and cleanouts, and restore proper flow.',
    scope: [
      'Concrete floor trenching to expose buried main drain lines',
      'Underground DWV wye fittings, cleanout risers & ABS/PVC tie-ins',
      'Heavy-duty MJ shielded transition couplings to existing clay or cast',
      'Exterior sewer manhole inspection and drain access work',
    ],
    primaryImage: '/assets/images/fdr-plumbing/drain-work/underground-drain-excavation.jpg',
    primaryAlt: 'Underground concrete slab excavation showing ABS and PVC drainage piping tie-in',
    secondaryImage: '/assets/images/fdr-plumbing/drain-work/underground-wye-trench.jpg',
    secondaryAlt: 'Sub-slab trench with new white PVC wye fitting joining existing underground clay drain',
    relatedVideoId: 'ys2o7qBwu_Q',
  },
  {
    id: 'leak-repairs',
    number: '05',
    slug: 'repairs',
    category: 'Repairs',
    title: 'Plumbing Repairs & Leak Resolution',
    summary:
      'Targeted diagnostics and repair for active pipe leaks, corroded riser valves, worn sink drain assemblies, and tub or shower trim issues across residential and commercial properties.',
    scope: [
      'Active pressurized riser leak isolation and valve replacement',
      'Corroded copper section cut-outs and re-piping',
      'Kitchen and bathroom drain arm and P-trap leak repairs',
      'Tub spout, shower cartridge trim & fixture corrections',
    ],
    primaryImage: '/assets/images/fdr-plumbing/repairs/copper-main-ball-valve.jpg',
    primaryAlt: 'Repaired overhead copper branch line with soldered elbow and ball valve',
    secondaryImage: '/assets/images/fdr-plumbing/repairs/tub-spout-shower-trim.jpg',
    secondaryAlt: 'Bathtub and shower valve trim inspection during repair work',
    relatedVideoId: 'MNlz9Hqd8qQ',
  },
];

export const AUTHENTIC_PHOTOS: AuthenticPhoto[] = [
  {
    id: 'photo-laundry-torch',
    title: 'Laundry Supply Soldering',
    category: 'Copper & Valves',
    image: '/assets/images/fdr-plumbing/owner-team/technician-laundry-soldering.jpg',
    alt: 'FDR Plumbing technician soldering copper supply valves over laundry sink',
    caption: 'Torch soldering twin copper supply lines and brass valve body above a laundry tub.',
    aspect: 'portrait',
    sourceVideoId: 'y2ySdbyypXE',
  },
  {
    id: 'photo-overhead-xfr',
    title: 'Commercial XFR Riser Manifold',
    category: 'Commercial & XFR',
    image: '/assets/images/fdr-plumbing/commercial/overhead-xfr-manifold.jpg',
    alt: 'Overhead grey IPEX XFR PVC stacks and copper transitions',
    caption: 'Multi-branch IPEX XFR flame-retardant PVC drainage and vent routing suspended on clevis hangers.',
    aspect: 'wide',
    sourceVideoId: '0scHJ3t1h6s',
  },
  {
    id: 'photo-overhead-solder',
    title: 'Ceiling Cavity Copper Soldering',
    category: 'Copper & Valves',
    image: '/assets/images/fdr-plumbing/owner-team/technician-overhead-soldering.jpg',
    alt: 'FDR Plumbing technician soldering overhead copper waterline with torch',
    caption: 'Overhead copper waterline soldering inside tight ceiling framing.',
    aspect: 'portrait',
    sourceVideoId: 'DDbQ4fjqPOo',
  },
  {
    id: 'photo-brass-ptrap',
    title: 'Brass P-Trap & Copper Arm',
    category: 'Residential Fixtures',
    image: '/assets/images/fdr-plumbing/residential/brass-ptrap-copper-arm.jpg',
    alt: 'Brass kitchen sink P-trap connected to soldered copper drain arm',
    caption: 'Heavy-gauge brass P-trap mated to a soldered copper trap arm.',
    aspect: 'square',
    sourceVideoId: 'fVnXAjC1f-U',
  },
  {
    id: 'photo-xfr-cleanout',
    title: 'XFR Vertical Stack & Cleanout',
    category: 'Commercial & XFR',
    image: '/assets/images/fdr-plumbing/commercial/xfr-riser-stack-cleanout.jpg',
    alt: 'Vertical XFR PVC stack with wye branch, cleanout tee, and cast iron hub coupling',
    caption: 'Vertical XFR riser with cleanout access and shielded coupling into cast-iron floor pipe.',
    aspect: 'portrait',
    sourceVideoId: 'MRoyw1HCSNM',
  },
  {
    id: 'photo-fnw-valves',
    title: 'Lead-Free 600 WOG Ball Valves',
    category: 'Copper & Valves',
    image: '/assets/images/fdr-plumbing/installations/fnw-brass-ball-valves.jpg',
    alt: 'FNW 600 WOG brass ball valves and copper couplings',
    caption: 'Full-port lead-free FNW 600 WOG brass ball valves and copper sweat couplings staged for rough-in.',
    aspect: 'wide',
    sourceVideoId: 'G1m4zbPN0hA',
  },
  {
    id: 'photo-drain-excavation',
    title: 'Sub-Slab Drain Excavation',
    category: 'Drainage & Trenching',
    image: '/assets/images/fdr-plumbing/drain-work/underground-drain-excavation.jpg',
    alt: 'Below-grade drain excavation with ABS and PVC piping',
    caption: 'Concrete slab opening for underground main drain tie-in and cleanout installation.',
    aspect: 'square',
    sourceVideoId: 'ys2o7qBwu_Q',
  },
  {
    id: 'photo-neptune-meter',
    title: 'Commercial Neptune Water Meter',
    category: 'Commercial & XFR',
    image: '/assets/images/fdr-plumbing/commercial/neptune-commercial-meter.jpg',
    alt: 'Flanged commercial Neptune water meter and strainer',
    caption: 'Flanged Neptune commercial water meter and strainer assembly in mechanical room.',
    aspect: 'wide',
    sourceVideoId: 'aUdjn7OAXho',
  },
  {
    id: 'photo-tech-parkade',
    title: 'Parkade Stack Inspection',
    category: 'Commercial & XFR',
    image: '/assets/images/fdr-plumbing/owner-team/technician-commercial-stack.jpg',
    alt: 'FDR Plumbing technician inspecting vertical XFR stack beside concrete column',
    caption: 'Field inspection of a newly hung XFR drainage riser in a concrete parking structure.',
    aspect: 'square',
    sourceVideoId: 'YJBkwLU8460',
  },
  {
    id: 'photo-water-heater',
    title: 'Bradford White Water Heater Hookup',
    category: 'Residential Fixtures',
    image: '/assets/images/fdr-plumbing/residential/bradford-white-water-heater.jpg',
    alt: 'Bradford White Defender water heater with copper piping and mixing valve',
    caption: 'Domestic hot water tank installation with thermostatic mixing valve and copper supply risers.',
    aspect: 'wide',
    sourceVideoId: 'lL0qt5bSw3w',
  },
  {
    id: 'photo-shower-valve',
    title: 'Copper Shower Valve Rough-In',
    category: 'Copper & Valves',
    image: '/assets/images/fdr-plumbing/installations/shower-mixing-valve-copper.jpg',
    alt: 'Soldered copper shower mixing valve and riser pipe inside wall cavity',
    caption: 'In-wall copper shower mixing valve and riser rough-in.',
    aspect: 'wide',
    sourceVideoId: 'DOtpfjl8XCk',
  },
  {
    id: 'photo-toilet-install',
    title: 'Restroom Fixture Installation',
    category: 'Residential Fixtures',
    image: '/assets/images/fdr-plumbing/residential/bathroom-toilet-install.jpg',
    alt: 'Finished restroom toilet installation with tiled surround',
    caption: 'Completed toilet installation with braided supply line and angle stop.',
    aspect: 'wide',
    sourceVideoId: 'NoEDsty5QTs',
  },
];

export const VERIFIED_YOUTUBE_VIDEOS: VerifiedYouTubeVideo[] = [
  {
    videoId: 'y2ySdbyypXE',
    title: 'Copper Laundry Faucet Soldering',
    category: 'Copper Soldering',
    thumbnailPortrait: '/assets/images/fdr-plumbing/youtube-portrait/y2ySdbyypXE.jpg',
    thumbnailWide: '/assets/images/fdr-plumbing/youtube/y2ySdbyypXE.jpg',
    url: 'https://www.youtube.com/shorts/y2ySdbyypXE',
  },
  {
    videoId: 'DDbQ4fjqPOo',
    title: 'Overhead Waterline Soldering',
    category: 'Waterlines',
    thumbnailPortrait: '/assets/images/fdr-plumbing/youtube-portrait/DDbQ4fjqPOo.jpg',
    thumbnailWide: '/assets/images/fdr-plumbing/youtube/DDbQ4fjqPOo.jpg',
    url: 'https://www.youtube.com/shorts/DDbQ4fjqPOo',
  },
  {
    videoId: 'MRoyw1HCSNM',
    title: 'XFR Vertical Riser & Cleanout Installation',
    category: 'Commercial Piping',
    thumbnailPortrait: '/assets/images/fdr-plumbing/youtube-portrait/MRoyw1HCSNM.jpg',
    thumbnailWide: '/assets/images/fdr-plumbing/youtube/MRoyw1HCSNM.jpg',
    url: 'https://www.youtube.com/shorts/MRoyw1HCSNM',
  },
  {
    videoId: 'fVnXAjC1f-U',
    title: 'Faucet Running & Brass Drain P-Trap Work',
    category: 'Residential Drain',
    thumbnailPortrait: '/assets/images/fdr-plumbing/youtube-portrait/fVnXAjC1f-U.jpg',
    thumbnailWide: '/assets/images/fdr-plumbing/youtube/fVnXAjC1f-U.jpg',
    url: 'https://www.youtube.com/shorts/fVnXAjC1f-U',
  },
  {
    videoId: '0scHJ3t1h6s',
    title: 'Multi-Branch Overhead XFR Stack Routing',
    category: 'Commercial Piping',
    thumbnailPortrait: '/assets/images/fdr-plumbing/youtube-portrait/0scHJ3t1h6s.jpg',
    thumbnailWide: '/assets/images/fdr-plumbing/youtube/0scHJ3t1h6s.jpg',
    url: 'https://www.youtube.com/shorts/0scHJ3t1h6s',
  },
  {
    videoId: 'ys2o7qBwu_Q',
    title: 'Sub-Slab Drain Excavation & Tie-In',
    category: 'Drainage',
    thumbnailPortrait: '/assets/images/fdr-plumbing/youtube-portrait/ys2o7qBwu_Q.jpg',
    thumbnailWide: '/assets/images/fdr-plumbing/youtube/ys2o7qBwu_Q.jpg',
    url: 'https://www.youtube.com/shorts/ys2o7qBwu_Q',
  },
  {
    videoId: 'G1m4zbPN0hA',
    title: 'Brass Ball Valves & Copper Fittings Prep',
    category: 'Copper & Valves',
    thumbnailPortrait: '/assets/images/fdr-plumbing/youtube-portrait/G1m4zbPN0hA.jpg',
    thumbnailWide: '/assets/images/fdr-plumbing/youtube/G1m4zbPN0hA.jpg',
    url: 'https://www.youtube.com/shorts/G1m4zbPN0hA',
  },
  {
    videoId: 'MNlz9Hqd8qQ',
    title: 'Pressurized Riser Valve Leak Inspection',
    category: 'Leak Repairs',
    thumbnailPortrait: '/assets/images/fdr-plumbing/youtube-portrait/MNlz9Hqd8qQ.jpg',
    thumbnailWide: '/assets/images/fdr-plumbing/youtube/MNlz9Hqd8qQ.jpg',
    url: 'https://www.youtube.com/shorts/MNlz9Hqd8qQ',
  },
  {
    videoId: 'YJBkwLU8460',
    title: 'Commercial Garage XFR Pipe Installation',
    category: 'Commercial Piping',
    thumbnailPortrait: '/assets/images/fdr-plumbing/youtube-portrait/YJBkwLU8460.jpg',
    thumbnailWide: '/assets/images/fdr-plumbing/youtube/YJBkwLU8460.jpg',
    url: 'https://www.youtube.com/shorts/YJBkwLU8460',
  },
  {
    videoId: 'lL0qt5bSw3w',
    title: 'Water Heater & Mixing Valve Piping',
    category: 'Residential',
    thumbnailPortrait: '/assets/images/fdr-plumbing/youtube-portrait/lL0qt5bSw3w.jpg',
    thumbnailWide: '/assets/images/fdr-plumbing/youtube/lL0qt5bSw3w.jpg',
    url: 'https://www.youtube.com/shorts/lL0qt5bSw3w',
  },
];
