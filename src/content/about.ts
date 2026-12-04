import { RESUME } from './resume';

export const BIO = [
  'I’m a web and growth marketer in San Jose, California. I build websites that get found and convert: SEO, AEO, CRO, and the systems behind them. I’ve done it at companies of every size, from enterprise to mid-size to early- and late-stage start-ups.',
  'Lately I’ve been building with AI-native tools, for marketing work and for software.',
  'Away from my desk, I coach at F45 and Next Level, and I shoot photo and film for weddings, small businesses, and families.',
];

export type Row = { name: string; role: string; years: string };

export const EXPERIENCE: Row[] = [
  { name: 'Meta', role: 'Web Marketing Manager', years: '2025–2026' },
  { name: 'Human Interest', role: 'Growth Marketing Manager, Website', years: '2024–2025' },
  { name: 'Noya', role: 'Marketing Consultant', years: '2024' },
  { name: 'Instawork', role: 'Senior Web Marketing Manager', years: '2023–2024' },
  { name: 'BILL', role: 'Senior Web Marketing Manager, Web Marketing Manager', years: '2019–2023' },
  { name: 'J.P. Morgan Chase', role: 'Digital Marketing Manager, Marketing Associate', years: '2017–2019' },
  { name: 'Sierra Monitor', role: 'Marketing Associate', years: '2014–2017' },
];

export const MISC: Row[] = [
  { name: 'Next Level Fitness', role: 'Fitness Trainer', years: '2026–Present' },
  { name: 'F45', role: 'Fitness Trainer', years: '2025–Present' },
  { name: 'KDB Media Production', role: 'Freelance Photographer and Videographer', years: '2023–Present' },
];

export const EDUCATION: Row[] = [
  { name: 'Nucamp Coding Bootcamp', role: 'Full Stack Web + Mobile Development', years: '2020–2021' },
  { name: 'General Assembly', role: 'Digital Marketing', years: '2018–2019' },
  { name: 'Cal Poly San Luis Obispo', role: 'B.S. Business Administration, Marketing Management', years: '2010–2014' },
];

export type Polaroid = { thumb: string; full: string; caption: string; where: string };

// Display order on the "table": Meta first (top left), the rest shuffled.
const ORDER = [0, 6, 3, 9, 2, 7, 1, 5, 8, 4];
const ALL = RESUME.polaroids.filter(Boolean) as Polaroid[];
export const POLAROIDS: Polaroid[] = ORDER.map((i) => ALL[i]).filter(Boolean);
