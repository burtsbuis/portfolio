import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import localFont from 'next/font/local';
import TopBar from '@/components/TopBar';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import RevealObserver from '@/components/RevealObserver';
import { SITE } from '@/content/site';
import './globals.css';

// Self-hosted (SIL Open Font License), so pages never wait on a third-party font server.
const sans = localFont({ src: '../fonts/InterTight-Variable.woff2', weight: '100 900', variable: '--font-sans', display: 'swap' });
const mono = localFont({
  src: [
    { path: '../fonts/JetBrainsMono-400.woff2', weight: '400' },
    { path: '../fonts/JetBrainsMono-500.woff2', weight: '500' },
  ],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Kelvin Bui: Web strategy, growth, and operations', template: '%s · Kelvin Bui' },
  description: SITE.description,
  openGraph: { type: 'website', siteName: 'Kelvin Bui', url: SITE.url },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F5F5F2' },
    { media: '(prefers-color-scheme: dark)', color: '#0E0E0D' },
  ],
};

// Runs before first paint so a saved theme or motion choice never flashes.
const prefsScript = `try{var d=document.documentElement;d.classList.add('js');var t=localStorage.getItem('theme'),m=localStorage.getItem('motion');if(t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches))d.dataset.theme='dark';if(m==='off')d.dataset.motion='off'}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: prefsScript }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <TopBar />
        <div className="wrap">
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </div>
        <RevealObserver />
        <Analytics />
      </body>
    </html>
  );
}
