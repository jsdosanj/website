import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Noto_Serif_Gurmukhi } from 'next/font/google';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import MobileActionBar from '@/components/MobileActionBar';
import JsonLd from '@/components/JsonLd';
import { personGraph } from '@/lib/site-metadata';
import { site } from '@/data/site';

/**
 * next/font self-hosts and preloads these. Inter's variable weight axis is
 * what lets headlines sit at weight 460 — the Superhuman "quiet display" voice
 * — rather than snapping to 400 or 500. It stands in for Super Sans VF, the
 * proprietary face the reference system uses; the same family serves display
 * and body so the two never drift apart.
 */
const sans = Inter({
  // latin-ext carries the IAST diacritics (ā ṛ ṅ ṇ ś ṃ) the Sikh-studies
  // writing uses; without it those letters fall back to another face mid-word.
  subsets: ['latin', 'latin-ext'],
  weight: 'variable',
  display: 'swap',
  variable: '--font-sans-src',
});
const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: 'variable',
  display: 'swap',
  variable: '--font-mono-src',
});
const gurmukhi = Noto_Serif_Gurmukhi({
  subsets: ['gurmukhi'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-gurmukhi-src',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.founder}: ${site.shortTagline}`, template: `%s · ${site.brand}` },
  description: site.description,
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/icons/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/favicon-48.png', sizes: '48x48', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180' }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f2f0eb' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} ${gurmukhi.variable}`}
      // data-theme is set by the script below before React hydrates.
      suppressHydrationWarning
    >
      <head>
        {/* Resolve the colour theme before first paint, so a dark-mode visitor
            never sees a flash of parchment. Mirrors components/ThemeToggle. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=document.documentElement;try{var c=localStorage.getItem('theme');d.dataset.theme=c==='dark'||(c!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light'}catch(e){d.dataset.theme='light'}})()`,
          }}
        />
      </head>
      <body>
        <JsonLd data={personGraph()} />
        {/* rel="me": these profiles link back to this site, so search engines and
            the fediverse can verify they belong to the same person. */}
        <link rel="me" href={site.socials.linkedin} />
        <link rel="me" href={site.socials.github} />
        <link rel="me" href={site.socials.huggingface} />
        <div className="bg-page" />
        <div className="bg-grid" />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-kesari-500 focus:text-navy-950 focus:px-4 focus:py-2 focus:rounded-lg btn-press"
        >
          Skip to content
        </a>

        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <MobileActionBar />
        <Motion />

        {/* Belt and braces. Every animated element's resting CSS state is
            already its finished state, but .reveal/.turn/.kin-inner start
            hidden so the animation has somewhere to come from — if scripts
            never run at all, this puts them back. */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}.turn{clip-path:none!important;transform:none!important;opacity:1!important}.kin-inner{transform:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
