export const site = {
  brand: 'Jasvant Dosanjh',
  founder: 'Jasvant Singh Dosanjh',
  tagline: 'Programs that ship: scoped, staffed and measured.',
  shortTagline: 'PMP Technical Program Manager, Open to Work',
  description:
    'Jasvant Singh Dosanjh is a PMP-certified Technical Program Manager in Seattle, open now to Technical Program Manager and Technical Project Manager roles, with 10+ years of experience in higher education, healthcare, gaming and big tech. As Principal Program Manager at Sikhi.io he is scaling a site with over 3 million visits a month, and he launched the Sikh Library, the largest open-source multilingual dataset in the Sikh community, now used by 13+ independent projects. He built the repeatable process that moved eight University of Washington departments onto central IT. He has built 12+ security and compliance products (three released as free open source), run $250K and $750K budgets, led a team of 9, and finished a six-month security migration with zero downtime. He uses Agile and Waterfall, owns the software lifecycle from requirements to deployment, and manages risk under HIPAA, FERPA and NIST rules. He builds with Claude Code, GitHub Copilot and OpenRouter. He is a certified Project Management Professional (PMP), granted by the Project Management Institute in December 2026.',
  location: 'Seattle, WA · San Francisco, CA · Remote (USA)',
  /** Full sentence for places that have room for it. */
  workPreference: 'Looking for Technical Program Manager and Technical Project Manager roles, hybrid or onsite in Seattle, WA and San Francisco, CA, or remote anywhere in the USA.',
  // No email or phone on the site: the contact form is the only way in.
  url: 'https://jasvant.me',
  /** Square face crop used for the logo, icons, structured data and social cards. */
  faceImage: '/images/logo-face.webp',
  /** ISO date of the last meaningful content change; feeds the sitemap's lastmod. Update it when content changes. */
  lastUpdated: '2026-12-19',
  // Hire-me positioning
  openToWork: true,
  targetRole: 'Technical Program / Project Manager',
  roles: [
    'Technical Program Manager',
    'Technical Project Manager',
  ],
  positioning:
    'Technical Program Manager with 10+ years of experience in higher ed, healthcare, gaming and big tech. I own the roadmap, the budget, the vendors and the full software lifecycle. I built the repeatable process that moved eight university departments onto central IT. I have built 12+ security and compliance products, released three as free open source, run $250K and $750K programs, led a team of 9 that included union staff, and finished a six-month, multi-building security migration with zero downtime. I write the runbook, read the audit control, and still hold the roadmap.',
  socials: {
    linkedin: 'https://linkedin.com/in/jasvantsd',
    github: 'https://github.com/jsdosanj',
    huggingface: 'https://huggingface.co/jsdosanj',
    // Zenodo has no public author profile page; this search lists every record he authored.
    zenodo: 'https://zenodo.org/search?q=metadata.creators.person_or_org.name%3A%22Dosanjh%2C%20Jasvant%20Singh%22',
  },
  // One current, ATS-optimized résumé for the Technical Program Manager track,
  // the roles being targeted. Superseded IT Manager / Senior Systems Engineer
  // variants were removed rather than left to go stale; they remain in git history.
  resumes: [
    { label: 'Technical Program Manager', short: 'Program Manager', href: '/resumes/JSD Technical Program Manager Resume Dec 2026.pdf', primary: true },
  ],
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Skills', href: '/skills' },
  { label: 'Products', href: '/products' },
  { label: 'Writing', href: '/writing' },
  { label: 'How I use AI', href: '/ai' },
  { label: 'Seva', href: '/seva' },
  { label: 'Contact', href: '/contact' },
];
