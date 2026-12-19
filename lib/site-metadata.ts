// Shared metadata helper. Next's Metadata API replaces the hand-written <head>
// the Astro layout built, so per-route SEO is typed rather than stringly.
import type { Metadata } from 'next';
import { site } from '@/data/site';

const BASE_KEYWORDS = [
  'Jasvant Dosanjh', 'Jasvant Singh Dosanjh', 'Technical Program Manager', 'TPM',
  'Technical Project Manager', 'IT Program Manager', 'program management', 'project management',
  'roadmap', 'risk management', 'budget management', 'vendor management', 'stakeholder management',
  'Agile', 'Waterfall', 'Scrum', 'SDLC', 'Jira', 'Azure DevOps', 'PMP',
  'Sightline', 'Bastion', 'Cairn', 'Jamf Pro', 'Intune', 'JumpCloud',
  'NIST', 'HIPAA', 'FERPA', 'GRC', 'open to work', 'Seattle', 'San Francisco', 'remote USA',
  'AI-augmented program management', 'AI program manager', 'Claude', 'Claude Code', 'GitHub Copilot',
  'AI agents', 'Claude Code skills', 'OCR pipeline', 'AI translation', 'AI alignment',
];

/**
 * One descriptor per route, passed to both `pageMetadata` (for <head>) and
 * `pageGraph` (for JSON-LD), so a page's title, description and canonical can
 * never drift between the two.
 */
export type PageDescriptor = {
  title?: string;
  description?: string;
  keywords?: string[];
  path: string;
  ogSlug?: string;
  noindex?: boolean;
  /** Open Graph type. `profile` is for the About page; posts set `article` themselves. */
  type?: 'website' | 'profile';
};

/** schema.org WebPage subtype per route, so search engines can tell the page's job. */
const PAGE_TYPE: Record<string, string> = {
  '/about': 'AboutPage',
  '/contact': 'ContactPage',
  '/work': 'CollectionPage',
  '/products': 'CollectionPage',
  '/writing': 'CollectionPage',
  '/ai': 'AboutPage',
};

/** Breadcrumb names for path segments that don't title-case cleanly. */
const CRUMB_NAMES: Record<string, string> = {
  ai: 'AI',
  'ai-policy': 'AI policy',
  blog: 'Writing',
  'technical-program-manager': 'Technical program manager',
};

const FEED_URL = `${site.url}/feed.xml`;

export function pageMetadata(opts: PageDescriptor): Metadata {
  const { title, description = site.description, keywords = [], path, ogSlug, noindex, type = 'website' } = opts;
  const fullTitle = title ? `${title} · ${site.brand}` : `${site.founder}: ${site.shortTagline}`;
  const canonical = new URL(path, site.url).href;
  const ogImage = new URL(`/og/${ogSlug ?? 'home'}.png`, site.url).href;

  return {
    // `absolute`, because fullTitle already carries the brand. Without it the root
    // layout's `%s · brand` template appended the brand a second time to every
    // inner page title.
    title: { absolute: fullTitle },
    description,
    keywords: [...new Set([...BASE_KEYWORDS, ...keywords])],
    authors: [{ name: site.founder, url: site.url }],
    creator: site.founder,
    publisher: site.founder,
    category: 'technology',
    formatDetection: { telephone: false, email: false, address: false },
    // The feed is advertised on every page so readers and aggregators find it
    // wherever they land, not just on /writing.
    alternates: { canonical, types: { 'application/rss+xml': FEED_URL } },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    openGraph: {
      ...(type === 'profile'
        ? { type: 'profile' as const, firstName: 'Jasvant', lastName: 'Dosanjh' }
        : { type: 'website' as const }),
      siteName: site.brand,
      title: fullTitle,
      description,
      url: canonical,
      locale: 'en_US',
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${site.founder}, Technical Program Manager. ${site.tagline}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

/** Structured-data graph: Organization + Person + ProfilePage + WebSite. */
export function personGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://dosanjhlabs.com/#organization',
        name: 'Dosanjh Labs',
        url: 'https://dosanjhlabs.com',
        founder: { '@id': `${site.url}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${site.url}/#person`,
        name: site.founder,
        alternateName: ['Jasvant Dosanjh', 'Jasvant S. Dosanjh'],
        // Tells a search engine which Jasvant Dosanjh this is.
        disambiguatingDescription: 'Technical Program Manager in Seattle, WA',
        mainEntityOfPage: { '@id': `${site.url}/#profilepage` },
        url: site.url,
        image: {
          '@type': 'ImageObject',
          '@id': `${site.url}/#face`,
          url: new URL(site.faceImage, site.url).href,
          contentUrl: new URL(site.faceImage, site.url).href,
          width: 512,
          height: 512,
          caption: `${site.founder}, Technical Program Manager`,
        },
        description: site.description,
        jobTitle: 'Technical Program Manager',
        worksFor: [
          { '@id': 'https://dosanjhlabs.com/#organization' },
          { '@type': 'Organization', name: 'Sikhi.io', url: 'https://sikhi.io' },
        ],
        homeLocation: { '@type': 'Place', name: 'Seattle, WA' },
        address: { '@type': 'PostalAddress', addressLocality: 'Seattle', addressRegion: 'WA', addressCountry: 'US' },
        alumniOf: [
          { '@type': 'CollegeOrUniversity', name: 'Oakland University' },
          { '@type': 'CollegeOrUniversity', name: 'Oakland Community College' },
        ],
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'Project Management Professional (PMP)',
            credentialCategory: 'certification',
            recognizedBy: { '@type': 'Organization', name: 'Project Management Institute' },
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'Cognitive Project Management in AI (CPMAI) micro-credential',
            recognizedBy: { '@type': 'Organization', name: 'Project Management Institute' },
          },
          { '@type': 'EducationalOccupationalCredential', name: 'Jamf Pro Certified Technician' },
          { '@type': 'EducationalOccupationalCredential', name: 'Google Cloud Digital Leader' },
        ],
        knowsLanguage: ['English', 'Punjabi', 'Hindi', 'Urdu'],
        knowsAbout: [
          'Technical Program Management', 'Technical Project Management', 'Agile Delivery',
          'SDLC', 'Roadmapping', 'Risk Management', 'Budget Management', 'Vendor Management',
          'Stakeholder Management', 'NIST CSF', 'HIPAA', 'FERPA', 'GRC', 'IT Security',
          'Cloud Infrastructure', 'Jamf Pro', 'Microsoft Intune', 'JumpCloud',
          'Endpoint Management', 'AI', 'NLP', 'OCR', 'Gurmukhi OCR',
          'Sikh Heritage Preservation', 'Gurmat Education', 'Program Management', 'Higher Education IT',
          'Zero-Downtime Migration', 'HIPAA Compliance', 'Power Automate', 'Departmental IT Onboarding',
          'AI-Augmented Program Management', 'Large Language Models', 'Claude', 'Claude Code',
          'GitHub Copilot', 'AI Agents', 'Agentic Workflows', 'Retrieval-Augmented Generation',
          'Machine Translation', 'Punjabi to English Translation', 'AI Alignment',
          'AI and Mental Health', 'Responsible AI', 'Sikhi', 'Philosophy', 'Ethics',
        ],
        hasOccupation: site.roles.map((r) => ({ '@type': 'Occupation', name: r })),
        seeks: site.roles.map((r) => ({ '@type': 'Demand', name: `${r} role` })),
        sameAs: [site.socials.linkedin, site.socials.github, site.socials.huggingface],
      },
      {
        '@type': 'ProfilePage',
        '@id': `${site.url}/#profilepage`,
        url: site.url,
        name: site.founder,
        mainEntity: { '@id': `${site.url}/#person` },
        isPartOf: { '@id': `${site.url}/#website` },
      },
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: site.url,
        name: site.brand,
        description: site.description,
        publisher: { '@id': `${site.url}/#person` },
        inLanguage: 'en',
      },
    ],
  };
}

/**
 * Per-page structured data: the WebPage node and the breadcrumb trail derived
 * from its path. The site-wide Organization / Person / WebSite graph lives in
 * the root layout; this is only what changes per route.
 */
export function pageGraph(opts: PageDescriptor, extra: object[] = []) {
  const { title, description = site.description, path, ogSlug } = opts;
  const fullTitle = title ? `${title} · ${site.brand}` : `${site.founder}: ${site.shortTagline}`;
  const canonical = new URL(path, site.url).href;

  const segments = path.split('/').filter(Boolean);
  const crumbs = [{ name: 'Home', href: site.url }];
  let acc = '';
  for (const s of segments) {
    acc += `/${s}`;
    const name = CRUMB_NAMES[s] ?? s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' ');
    crumbs.push({ name, href: `${site.url}${acc}` });
  }

  return [
    {
      '@context': 'https://schema.org',
      '@type': PAGE_TYPE[path] ?? 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: fullTitle,
      description,
      isPartOf: { '@id': `${site.url}/#website` },
      about: { '@id': `${site.url}/#person` },
      breadcrumb: { '@id': `${canonical}#breadcrumb` },
      inLanguage: 'en',
      dateModified: site.lastUpdated,
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: new URL(`/og/${ogSlug ?? 'home'}.png`, site.url).href,
        width: 1200,
        height: 630,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: c.href,
      })),
    },
    ...extra,
  ];
}

/**
 * BlogPosting node for an on-site post. The author is the site-wide Person by
 * @id rather than a loose name, so every post adds to one entity: a search for
 * a topic the post covers and a search for the name resolve to the same person.
 */
export function postingGraph(opts: {
  path: string;
  ogSlug: string;
  title: string;
  description: string;
  published: string;
  section: string;
  keywords?: string[];
}) {
  const url = new URL(opts.path, site.url).href;
  return {
    '@context': 'https://schema.org',
    '@type': opts.section === 'Research' ? 'ScholarlyArticle' : 'BlogPosting',
    '@id': `${url}#article`,
    headline: opts.title,
    description: opts.description,
    url,
    datePublished: opts.published,
    dateModified: opts.published,
    image: [new URL(`/og/${opts.ogSlug}.png`, site.url).href],
    articleSection: opts.section,
    keywords: opts.keywords?.join(', '),
    inLanguage: 'en',
    isAccessibleForFree: true,
    author: { '@id': `${site.url}/#person` },
    publisher: { '@id': `${site.url}/#person` },
    isPartOf: { '@id': `${site.url}/writing#writing` },
    mainEntityOfPage: { '@id': `${url}#webpage` },
  };
}
