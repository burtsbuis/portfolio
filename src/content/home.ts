export const LOGOS = [
  { name: 'Meta', src: '/logos/meta.svg', h: 30, w: 149 },
  { name: 'Human Interest', src: '/logos/human-interest.svg', h: 40, w: 131 },
  { name: 'Instawork', src: '/logos/instawork.svg', h: 30, w: 120 },
  { name: 'BILL', src: '/logos/bill.svg', h: 34, w: 51 },
  { name: 'JPMorgan Chase', src: '/logos/jpmc.svg', h: 24, w: 169 },
];

export const STATS = [
  { value: '+4%', label: 'advertiser click-through from a website launch and test', src: 'Meta' },
  { value: '+155%', label: 'increase in non-branded organic traffic by month five', src: 'Instawork' },
  { value: '6.6×', label: 'ROI from a systematic CRO program', src: 'BILL' },
  { value: '4', label: 'successful website migrations', src: 'Career to date' },
];

export const CASE_CARDS = [
  { n: '01', slug: 'meta', company: 'Meta', industry: 'Advertising', role: 'Web Marketing Manager', metric: '+4%', metricLabel: 'advertiser click-through', shot: '/media/shot-meta.jpg', shotAlt: 'Meta for Business Opportunity score landing page', headline: 'Launching Opportunity Score: +4% advertiser click-through and six figures in incremental revenue', summary: 'A cross-channel campaign needed a web destination. I pushed past the brief and designed a test that brought the offer to where advertisers already were. The test lifted click-through 4% and added six figures in incremental revenue.' },
  { n: '02', slug: 'instawork', company: 'Instawork', industry: 'Staffing marketplace', role: 'Senior Web Marketing Manager', metric: '20%', metricLabel: 'of total inbound MQLs', shot: '/media/shot-instawork.jpg', shotAlt: 'Instawork programmatic location page for New York City', headline: 'Programmatic SEO that grew non-branded traffic 155% by month five, driving 20% of inbound MQLs', summary: 'Sales calls showed that buyers search by location. I turned that insight into about 500 landing pages in roughly six weeks.' },
  { n: '03', slug: 'bill', company: 'BILL', industry: 'Fintech', role: 'Senior Web Marketing Manager', metric: '6.6×', metricLabel: 'return on investment', shot: '/media/shot-bill.jpg', shotAlt: 'BILL homepage hero', headline: 'A systematic CRO program that returned 6.6× ROI', summary: 'I ran BILL’s CRO program end to end, testing messaging, page structure, and the paths to conversion for each audience. 6.6× is the return measured across the time I owned it.' },
];

export type Media =
  | { kind: 'photo'; src: string; alt: string; label?: string; pos?: string; href?: string }
  | { kind: 'film'; src: string; poster: string; alt: string; label?: string; title?: string; ratio?: string; vimeo?: string };

const photo = (src: string, label: string, alt: string, pos?: string, href?: string): Media => ({ kind: 'photo', src, label, alt, pos, href });
const film = (src: string, poster: string, label: string, alt: string, title?: string, ratio?: string, vimeo?: string): Media => ({ kind: 'film', src, poster, label, alt, title, ratio, vimeo });

export type Cta = { text: string; short: string; href: string; primary: boolean; external?: boolean };

export type Quest = {
  n: string;
  tag: string;
  title: string;
  desc: string;
  meta: string;
  wip?: boolean;
  ctaLead?: string;
  equal?: boolean;
  ctas: Cta[];
  groups: { label: string; ratio: string; items: Media[] }[];
};

export const QUESTS: Quest[] = [
  {
    n: '01',
    tag: 'New build',
    wip: true,
    title: 'PerfectShot',
    desc: 'Know where the light will be before you get there. Pick a spot, a date, and your camera, and get the best time, angle, and settings for the shot.',
    meta: 'Designed, built, and shipped by me\nSupabase · Vercel',
    ctas: [],
    groups: [],
  },
  {
    n: '02',
    tag: 'Photo & Film',
    title: 'Behind the lens',
    desc: 'Weddings, sport, travel, portraits, and brand films, all shot and edited by me.',
    meta: 'Bodies: Sony a7R VI · FX3 · a7CR\nGlass: FE 24-70mm F2.8 GM II · FE 70-200mm F2.8 GM OSS II · FE PZ 16-35mm F4 G\nDrone: DJI Air 3',
    equal: true,
    ctas: [
      { text: 'View the full gallery', short: 'Full gallery', href: '/gallery', primary: true },
      { text: 'Photo & film inquiries', short: 'Inquiries', href: '/contact?work=photo', primary: false },
    ],
    groups: [
      {
        label: 'Photo',
        ratio: '4 / 5',
        items: [
          photo('/media/photo-wedding.jpg', 'Wedding', 'Ximena and Michael walking down the grand staircase at San Francisco City Hall', undefined, '/gallery/ximena-michael'),
          photo('/media/photo-sports.jpg', 'Sports', 'Academy Volleyball player tossing the ball to serve', undefined, '/gallery/academy-volleyball'),
          photo('/media/photo-travel.jpg', 'Travel', 'Three kids watching the trains from a railing in Tokyo'),
          photo('/albums/skin-refine-medspa-team-shoot/01.jpg', 'Headshots', 'Skin Refine Medspa aesthetician with long curls against a blue velvet backdrop', undefined, '/gallery/skin-refine-medspa-team-shoot'),
          photo('/media/photo-family.jpg', 'Family', 'The Shah family on a wooden bridge in autumn light', undefined, '/gallery/shah-family-shoot'),
          photo('/albums/chaithentic-product-shoot/01.jpg', 'Business', 'Chaithentic chai poured from a glass pot into a cup against a blue backdrop', undefined, '/gallery/chaithentic-product-shoot'),
        ],
      },
      {
        label: 'Film',
        ratio: '9 / 16',
        items: [
          film('/media/film-wedding.mp4', '/media/film-wedding-poster.jpg', 'Wedding', 'Wedding film clip', 'Christina & Brandon', '9 / 16', '1251416956/8b2c34dd25'),
          film('/media/film-arik-armstead.mp4', '/media/film-arik-armstead-poster.jpg', 'Testimonial', 'Arik Armstead testimonial for Skin Refine Medspa', 'Skin Refine Medspa - Arik Armstead', '9 / 16', '1251419175/da5c0ca847'),
          film('/media/film-business.mp4', '/media/film-business-poster.jpg', 'Business', 'Business overview clip', 'InHands Postoperative', '9 / 16', '1251428145/6136b8f447'),
          film('/media/film-travel.mp4', '/media/film-travel-poster.jpg', 'Travel', 'Japan travel film clip', 'Somewhere in Japan', '9 / 16', '1251423007/3a917eecb7'),
          film('/media/film-drone.mp4', '/media/film-drone-poster.jpg', 'Drone', 'Aerial drone footage of Iceland in snow', 'Iceland from above', '9 / 16', '1251424164/34720d6690'),
          film('/media/film-motion.mp4', '/media/film-motion-poster.jpg', 'Motion', 'Motion graphics clip of geometric vector patterns', 'Noya - Vector Artwork', '16 / 9', '1251492754/04dec7feb9'),
        ],
      },
    ],
  },
  {
    n: '03',
    tag: 'Fitness',
    title: 'Coach on the floor',
    desc: 'Trainer at F45 and Next Level, 2nd degree black belt in taekwondo. I get to know you as a human being before coaching you, focusing on technique, safety, and progression.',
    meta: 'Off the floor: HYROX racing · track days',
    ctaLead: 'Book a class with me at:',
    equal: true,
    ctas: [
      { text: 'F45', short: 'F45', href: 'https://www.mindbodyonline.com/explore/locations/f45-training-willow-glen-east', primary: true, external: true },
      { text: 'Next Level', short: 'Next Level', href: 'https://www.nextlevelfitsj.com/', primary: true, external: true },
    ],
    groups: [
      {
        label: '',
        ratio: '4 / 5',
        items: [
          photo('/media/fit-headshot.jpg', '', 'Kelvin at Next Level gym, arms crossed', 'center 30%'),
          film('/media/fit-row.mp4', '/media/fit-row-poster.jpg', '', 'Rowing session with a coach at the gym'),
          photo('/media/photo-hyrox.jpg', '', 'Kelvin on the SkiErg at a HYROX race'),
          film('/media/fit-clip2.mp4', '/media/fit-clip2-poster.jpg', '', 'Box step-up drill at the gym'),
          photo('/media/fit-hyrox-result.jpg', '', 'Kelvin and a friend flexing after finishing HYROX Anaheim in 1:19:10', 'center 25%'),
          film('/media/fit-trackday.mp4', '/media/fit-trackday-poster.jpg', '', 'Track day training clip'),
        ],
      },
    ],
  },
  {
    n: '04',
    tag: 'Coffee',
    title: 'Low and slow',
    desc: 'Vietnamese phin coffee is my specialty. Dripped slow, poured over ice, and served up at pop-ups.',
    meta: 'Phin-dripped · served iced',
    ctas: [{ text: 'Pop-up inquiries', short: 'Pop-up inquiries', href: '/contact?work=coffee', primary: true }],
    groups: [
      {
        label: '',
        ratio: '4 / 5',
        items: [
          film('/media/coffee-drip.mp4', '/media/coffee-suda-poster.jpg', '', 'Iced Vietnamese coffee beside a phin filter'),
          film('/media/coffee-popup.mp4', '/media/coffee-popup-poster.jpg', '', 'Serving coffee at a pop-up at Next Level'),
          film('/media/coffee-pour.mp4', '/media/coffee-pour-poster.jpg', '', 'Pouring cold foam over iced coffee'),
        ],
      },
    ],
  },
];
