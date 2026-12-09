export type ProductStatus = 'live' | 'beta' | 'wip' | 'planned' | 'finished';

export type Product = {
  slug: string;
  name: string;
  gurmukhi?: string; // single glyph shown in the icon badge
  gurmukhiName?: string; // full Gurmukhi wordmark shown under the title
  category: string;
  status: ProductStatus;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  links: { label: string; href: string; icon: string }[];
  accent: 'kesari' | 'azure';
  featured?: boolean;
  openSource?: boolean; // surfaced in the "Open source" group + a badge
  freeLimited?: boolean; // "free · limited time" badge — being built out, free for now
  published?: string; // e.g. "Jun 7, 2026" or "Ongoing"
};

export const products: Product[] = [
  {
    slug: 'sikh-university',
    published: 'Ongoing',
    name: 'Sikhi University',
    gurmukhi: 'ੴ',
    gurmukhiName: 'ਸਿੱਖ ਯੂਨੀਵਰਸਿਟੀ',
    category: 'Education / Sikhi',
    status: 'live',
    tagline: 'A free, open online university for Sikhi, from the basics to the depths.',
    description:
      'Sikhi University is a free, open online university where anyone, anywhere can study Sikhi, from its basics to its depths. 558+ courses across many subjects (theology, history, philosophy, ethics, comparative religion, apologetics, science, language, music, the arts and more), each drawn from the works of a named Sikh scholar acting as the course professor, with tests, certificates, learning paths and magic-link accounts. It also has a read-along reader for the complete Sri Guru Granth Sahib Ji, Dasam Granth and Sri Sarbloh Granth Sahib with Santhya audio. Built free and open on Cloudflare, alongside Sikhi.io.',
    highlights: [
      '558+ courses, each attributed to a real Sikh scholar, with key terms in Punjabi (Gurmukhi) and Chicago-style citations.',
      'A read-along reader for the complete SGGS, Dasam Granth and Sri Sarbloh Granth Sahib, plus a beginner Gurmukhi primer (Baal Updesh).',
      'A full platform: magic-link accounts, 80%-to-pass tests, printable certificates, learning paths, search, and one site-wide light/dark theme. It runs on Cloudflare (Workers + D1 + R2) and is built with Astro + Tailwind.',
    ],
    tech: ['Astro', 'Tailwind', 'Cloudflare Workers', 'D1 / R2'],
    links: [
      { label: 'Visit site', href: 'https://sikhiuni.com/', icon: 'external' },
    ],
    accent: 'kesari',
    featured: true,
  },
  {
    slug: 'sikhinteractive',
    published: 'Ongoing',
    name: 'Sikhinteractive.com',
    gurmukhi: 'ੴ',
    category: 'Education / Sikhi',
    status: 'live',
    tagline: 'Touch-first Sikhi learning, built for gurdwara kiosks.',
    description:
      'Sikhinteractive.com is a touch-interactive learning experience built for kiosks installed at gurdwaras. Sangat of any age can walk up and explore Sikhi with no account, no instructions, just touch. Designed for the environment it lives in: large-format touchscreens, short walk-up sessions, and content that meets absolute beginners where they are.',
    highlights: [
      'Built for walk-up use: large touch targets, zero sign-in, and interactions that make sense in seconds.',
      'Designed for kiosk installs at gurdwaras: full-screen, touch-first and ready for shared public use.',
    ],
    tech: ['Touchscreen UI', 'Kiosk', 'Education / Sikhi'],
    links: [
      { label: 'Visit site', href: 'https://sikhinteractive.com/', icon: 'external' },
    ],
    accent: 'kesari',
    featured: false,
  },
  {
    slug: 'sightline',
    published: 'Jun 7, 2026',
    name: 'Sightline',
    category: 'Compliance / GRC',
    status: 'wip',
    tagline: 'Know your compliance before an auditor or an attacker does.',
    description:
      'Sightline is a compliance platform that continuously checks your security posture against 22+ frameworks, including NIST CSF 2.0, HIPAA, SOC 2, PCI DSS, ISO 27001, CMMC, FERPA, GDPR, and more. It connects to the identity, device, cloud, and ticketing tools you already run and tells you, in plain English, exactly where you stand, before a gap turns into a failed audit or a breach.',
    highlights: [
      'Continuous, plain-English verdicts on controls across 22+ regulatory frameworks at once.',
      'Connects to your existing identity, MDM, cloud, and ticketing tools to gather evidence automatically.',
      'Board-ready executive summaries with drill-down findings and licensed-professional GRC sign-off.',
    ],
    tech: ['Compliance', 'GRC', 'NIST / SOC 2 / HIPAA', 'Security Posture'],
    links: [
      { label: 'Visit site', href: 'https://dosanjhlabs.com/sightline/', icon: 'external' },
    ],
    accent: 'azure',
    featured: false,
  },
  {
    slug: 'bastion',
    published: 'Jun 12, 2026',
    name: 'Bastion',
    category: 'Cybersecurity / GRC',
    status: 'wip',
    tagline: 'CMMC Level 2, without the consultant.',
    description:
      'Bastion walks defense suppliers through all 110 NIST 800-171 controls, calculates a live DoD SPRS score, and generates an audit-ready System Security Plan and POA&M. It all runs in the browser, so sensitive CUI never leaves the machine. Built for the small and mid-size suppliers that primes like Boeing now require to reach CMMC Level 2.',
    highlights: [
      'Guided 110-control NIST 800-171 self-assessment with a live, methodology-accurate DoD SPRS score.',
      'Auto-generates the SSP and POA&M assessors expect, and prioritizes the highest-impact gaps to fix first.',
      'Integrates with Sightline (compliance posture) and Cairn (asset inventory) to auto-evidence controls.',
    ],
    tech: ['NIST 800-171', 'CMMC', 'GRC', 'JavaScript'],
    links: [
      { label: 'Visit site', href: 'https://dosanjhlabs.com/bastion/', icon: 'external' },
    ],
    accent: 'azure',
    featured: true,
  },
  {
    slug: 'ward',
    published: 'Jun 13, 2026',
    name: 'Ward',
    category: 'Compliance / GRC',
    status: 'wip',
    tagline: 'Prove HIPAA compliance before an auditor or 2026 does.',
    description:
      'Ward is a guided, plain-English HIPAA Security Risk Assessment plus a full compliance program: SRA, risk register, policy and BAA management, training records, and a one-click 2026 Security Rule readiness gap report. Local-first so PHI never leaves the machine, with optional cloud sync for multi-device and MSP multi-client management.',
    highlights: [
      'Guided HIPAA Security Risk Assessment across all 7 ONC sections with a plain-English risk register.',
      'One-click 2026 HIPAA Security Rule gap report with a prioritized POA&M.',
      'Local-first (PHI never leaves the machine) with optional cloud sync and an MSP multi-client console.',
    ],
    tech: ['HIPAA', 'Security Risk Assessment', 'GRC', 'Local-First'],
    links: [
      { label: 'Visit site', href: 'https://dosanjhlabs.com/ward/', icon: 'external' },
    ],
    accent: 'azure',
    featured: true,
  },
  {
    slug: 'charter',
    published: 'Jun 13, 2026',
    name: 'Charter',
    category: 'Compliance / GRC',
    status: 'wip',
    tagline: 'Write, version, and prove your security policies.',
    description:
      'Charter is a guided security-policy generator plus a version-controlled, audit-ready policy library and full attestation workflow: draft, review, approve, publish, assign, attest. Real version diffs, framework-mapped clauses (HIPAA, FERPA, CMMC/800-171, SOC 2, ISO 27001, CIS, NIST), and machine-readable evidence that flows into Sightline, Bastion, and Ward.',
    highlights: [
      'Generates 25+ framework-mapped security policies from a plain-English questionnaire.',
      'Built-in version control with real clause-level diffs and an employee attestation workflow.',
      'Approved policies and attestations become evidence that feeds Sightline, Bastion, and Ward.',
    ],
    tech: ['Policy Management', 'Attestation', 'Version Control', 'GRC'],
    links: [
      { label: 'Visit site', href: 'https://dosanjhlabs.com/charter/', icon: 'external' },
    ],
    accent: 'azure',
    featured: false,
  },
  {
    slug: 'covenant',
    published: 'Jun 13, 2026',
    name: 'Covenant',
    category: 'Vendor / TPRM',
    status: 'wip',
    tagline: 'Vendor & third-party risk + BAA tracking.',
    description:
      'Covenant tracks third-party risk, security reviews, and Business Associate Agreements across every vendor, so you always know who touches your data, what they signed, and when each agreement expires. Risk scoring, questionnaire workflows, and BAA lifecycle management in one console.',
    highlights: [
      'One register for every vendor: risk tier, security review status, and BAA on file.',
      'BAA lifecycle tracking with renewal and expiry alerts so no agreement lapses.',
      'Multi-tenant MSP console with white-label vendor portals and bulk reporting.',
    ],
    tech: ['TPRM', 'BAA Tracking', 'Vendor Risk', 'GRC'],
    links: [
      { label: 'Visit site', href: 'https://dosanjhlabs.com/covenant/', icon: 'external' },
    ],
    accent: 'azure',
    featured: false,
  },
  {
    slug: 'watchword',
    published: 'Jun 13, 2026',
    name: 'Watchword',
    category: 'Awareness / Phishing',
    status: 'wip',
    tagline: 'Phishing simulation + security-awareness training.',
    description:
      'Watchword runs phishing simulations and delivers security-awareness training that actually changes behavior, with per-user risk scores that prove your workforce is getting harder to fool. Scheduled campaigns, branded landing pages, and compliance training tracks.',
    highlights: [
      'Realistic phishing simulations with per-user risk scoring over time.',
      'SCORM courses and compliance training tracks with completion reporting.',
      'Multi-client view for MSPs with cross-client benchmarking.',
    ],
    tech: ['Phishing Simulation', 'Security Awareness', 'Training', 'Reporting'],
    links: [
      { label: 'Visit site', href: 'https://dosanjhlabs.com/watchword/', icon: 'external' },
    ],
    accent: 'azure',
    featured: false,
  },
  {
    slug: 'passage',
    published: 'Jun 13, 2026',
    name: 'Passage',
    category: 'IT Lifecycle',
    status: 'wip',
    tagline: 'IT onboarding & offboarding, automated.',
    description:
      'Passage automates the IT side of onboarding and offboarding so nothing, and no access, slips through the cracks. Provision, transfer, and revoke across every app on day one and last day, with approval workflows, app connectors, and a full audit trail.',
    highlights: [
      'Automated provisioning and deprovisioning across your app stack via connectors.',
      'Approval workflows, role templates, and SSO/SCIM sync for clean access control.',
      'A multi-tenant console for MSPs with per-client runbooks.',
    ],
    tech: ['IT Lifecycle', 'Onboarding / Offboarding', 'Provisioning', 'IT Ops'],
    links: [
      { label: 'Visit site', href: 'https://dosanjhlabs.com/passage/', icon: 'external' },
    ],
    accent: 'azure',
    featured: false,
  },
  {
    slug: 'perimeter',
    published: 'Jun 13, 2026',
    name: 'Perimeter',
    category: 'Attack Surface',
    status: 'wip',
    tagline: 'Continuous vuln & external attack-surface scanner.',
    description:
      'Perimeter continuously scans your external attack surface and known vulnerabilities, and tells you what to fix first. It discovers the assets, domains, and exposures attackers can already see. Continuous scanning, vuln prioritization, and ticketing integrations.',
    highlights: [
      'Discovers your external attack surface: domains, assets and exposures.',
      'Continuous scanning with vulnerability prioritization and Slack/email alerts.',
      'Ticketing integrations, scheduled reports, and a multi-tenant MSP tier.',
    ],
    tech: ['Attack Surface', 'Vulnerability Scanning', 'Security', 'Continuous Monitoring'],
    links: [
      { label: 'Visit site', href: 'https://dosanjhlabs.com/perimeter/', icon: 'external' },
    ],
    accent: 'azure',
    featured: false,
  },
  {
    slug: 'klaxon',
    published: 'Jun 13, 2026',
    name: 'Klaxon',
    category: 'Incident Response',
    status: 'wip',
    tagline: 'Incident response + breach notification playbook.',
    description:
      'Klaxon gives you guided incident-response and breach-notification playbooks so you know exactly who to tell, and when, with jurisdiction-aware HIPAA and all-50-state notification timelines built in. Runbook builder, evidence log, tabletop exercises, and SLA timers.',
    highlights: [
      'Jurisdiction-aware HIPAA and all-50-state breach-notification timelines.',
      'Runbook builder, evidence log, and notification templates for live incidents.',
      'Tabletop exercises, SLA timers, and a multi-tenant MSP IR dashboard.',
    ],
    tech: ['Incident Response', 'Breach Notification', 'HIPAA', 'Security'],
    links: [
      { label: 'Visit site', href: 'https://dosanjhlabs.com/klaxon/', icon: 'external' },
    ],
    accent: 'azure',
    featured: false,
  },
  {
    slug: 'ledger',
    published: 'Jun 13, 2026',
    name: 'Ledger',
    category: 'IT Documentation',
    status: 'finished',
    tagline: 'Turn an Obsidian vault into a governed company documentation hub.',
    description:
      'Ledger is an open-source Obsidian plugin that adds document governance to a vault: every note gets an owner, a status and a review date, stale and ungoverned documents are flagged on a dashboard, and every change is written to a plain-markdown audit log. It runs entirely on your machine, with no account and no network. MIT licensed and no longer under active development.',
    highlights: [
      'Status lifecycle from draft to in review, approved and published, with an owner on every note.',
      'Governance dashboard showing stale reviews and documents missing an owner or status.',
      'An audit log kept as plain Markdown inside the vault, with nothing sent anywhere.',
    ],
    tech: ['Obsidian Plugin', 'Markdown', 'Governance', 'Open Source (MIT)'],
    links: [
      { label: 'Source (GitHub)', href: 'https://github.com/jsdosanj/ledger', icon: 'external' },
      { label: 'Docs', href: 'https://ledger.dosanjhlabs.com/', icon: 'external' },
    ],
    accent: 'azure',
    featured: false,
    openSource: true,
  },
  {
    slug: 'gurmukhifix',
    published: 'Jun 11, 2026',
    name: 'GurmukhiFix',
    gurmukhi: 'ਗ',
    category: 'Python / OCR / NLP',
    status: 'finished',
    tagline: 'Safe, evidence-gated OCR correction for Gurmukhi & Indic scripts.',
    description:
      'An OCR post-processing engine that repairs the systematic Unicode-order and diacritic errors OCR makes on Gurmukhi (Punjabi), Hindi and Devanagari. It is built so it can never silently corrupt correct text, including Gurbani. Every automatic change must clear an evidence gate: verbatim scripture is locked, and any substitution needs a validity gain or a dictionary hit. It is engine-agnostic, reading Tesseract, Surya, Gemini and Google Vision output alike. Open source (MIT) and no longer under active development.',
    highlights: [
      'An evidence gate plus a 67,000-word Gurbani lexicon lock scripture and refuse any blind, unsupported edit, proven by property-based tests across every supported script.',
      'OCR-engine-agnostic input (Tesseract JSON/TSV/hOCR, ALTO, Surya, Google Vision), so it survives the shift beyond Tesseract.',
      'On 300 real Sri Guru Granth Sahib lines with OCR errors injected, character error rate drops to 0.00, with zero corruption of clean text.',
      'Live on PyPI (pip install gurmukhifix), with the Gurbani lexicon bundled inside the wheel.',
    ],
    tech: ['Python', 'Unicode', 'Gurbani lexicon', 'PyPI'],
    links: [
      { label: 'Visit site', href: 'https://gurmukhifix.dosanjhlabs.com/', icon: 'external' },
      { label: 'Source (GitHub)', href: 'https://github.com/jsdosanj/gurmukhifix', icon: 'external' },
      { label: 'PyPI', href: 'https://pypi.org/project/gurmukhifix/', icon: 'external' },
    ],
    accent: 'kesari',
featured: false,
    openSource: true,
  },
  {
    slug: 'cert-prep',
    published: 'Jun 12, 2026',
    name: 'CertPrep',
    category: 'Education / Certification',
    status: 'wip',
    tagline: 'An in-depth, no-fluff study platform for Security+, CISM & PMP.',
    description:
      'A self-study platform for three IT certifications (CompTIA Security+, ISACA CISM and PMI PMP) on one shared, no-build engine. It pairs 1,200+ original practice questions with a timed exam simulator, Leitner spaced-repetition flashcards, rapid drills, quick-reference sheets, an interactive study planner with calendar export, and topic-organised video lessons. All progress kept locally in the browser.',
    highlights: [
      '1,200+ original practice questions across Security+, CISM and PMP, with a timed exam simulator and scaled-score estimate.',
      'Leitner spaced-repetition flashcards, rapid drills, quick-reference sheets, and an interactive study planner with `.ics` calendar export.',
      'A fast, no-build engine. Everything runs in the browser (localStorage) with Markdown export/import, installable as a PWA.',
    ],
    tech: ['Vanilla JS', 'HTML', 'JSON', 'PWA'],
    links: [
      { label: 'Visit site', href: 'https://cert-prep.dosanjhlabs.com/', icon: 'external' },
    ],
    accent: 'azure',
  },
  {
    slug: 'aim528',
    published: 'Jun 12, 2026',
    name: 'Aim528',
    category: 'Education / MCAT',
    status: 'wip',
    tagline: 'MCAT practice tests, questions and flashcards. Aim for 528.',
    description:
      'A MCAT study toolkit: 900+ original AAMC-style practice questions, five full-length timed exam simulators, spaced-repetition flashcards, a progress dashboard, cheat sheets, curated videos, and a three-month study plan. It is built on the same no-build engine as CertPrep, with all progress kept in the browser. Not affiliated with the AAMC.',
    highlights: [
      '900+ original AAMC-style questions and five distinct full-length exam simulators with scaled-score estimates.',
      'Leitner spaced-repetition flashcards, cheat sheets, curated video lessons, and a day-by-day three-month study plan.',
      'A fast, no-build engine. Everything runs in the browser (localStorage) with Markdown export/import; original items with site-wide AAMC disclaimers.',
    ],
    tech: ['Vanilla JS', 'HTML', 'JSON', 'PWA'],
    links: [
      { label: 'Visit site', href: 'https://aim528.dosanjhlabs.com/', icon: 'external' },
    ],
    accent: 'azure',
  },
  {
    slug: 'lookout',
    published: 'Jun 11, 2026',
    name: 'Lookout',
    category: 'Infrastructure / Monitoring',
    status: 'wip',
    tagline: 'Know your servers are healthy, before they’re not.',
    description:
      'Lookout is infrastructure monitoring built for humans. Lightweight agents report each server’s health to one dashboard in plain English, like “disk /data is 94% full”, instead of a wall of raw metrics, so anyone can tell what needs attention at a glance.',
    highlights: [
      'Single, dependency-free agent for Linux, Windows, and macOS, outbound-only, no open ports.',
      'Plain-English OK / WARNING / CRITICAL alerts via email, Slack, or webhooks, with deduplication and escalation.',
      'Nagios-plugin compatible, with managed and on-prem deployment options.',
    ],
    tech: ['Monitoring', 'Agents', 'Alerting', 'Cross-Platform'],
    links: [
      { label: 'Visit site', href: 'https://dosanjhlabs.com/lookout/', icon: 'external' },
    ],
    accent: 'azure',
    featured: false,
      },
  {
    slug: 'cairn',
    published: 'Jun 10, 2026',
    name: 'Cairn',
    category: 'IT Asset Reconciliation',
    status: 'finished',
    tagline: 'Every device. One source of truth.',
    description:
      'Cairn reconciles your device fleet across every tool you already run (Jamf, Intune, Kandji, JumpCloud, CrowdStrike, Defender, and more) and syncs one authoritative inventory into Snipe-IT. It resolves conflicting records by serial number, previews every change with a dry run, and finally makes your asset system of record actually accurate. Open source under AGPL-3.0 and on PyPI (pip install cairn-sync). No longer under active development.',
    highlights: [
      'Pulls from 12+ MDM and EDR sources and writes one reconciled source of truth to Snipe-IT.',
      'Serial-based reconciliation with a trust-priority system and a dry-run preview before any change.',
      'Single cross-platform binary (macOS, Windows, Linux) with a guided GUI and no YAML required.',
    ],
    tech: ['Snipe-IT', 'MDM / EDR Sync', 'Open Source (AGPL)', 'Cross-Platform', 'PyPI'],
    links: [
      { label: 'Visit site', href: 'https://dosanjhlabs.com/cairn/', icon: 'external' },
      { label: 'Source (GitHub)', href: 'https://github.com/jsdosanj/cairn', icon: 'external' },
      { label: 'PyPI', href: 'https://pypi.org/project/cairn-sync/', icon: 'external' },
    ],
    accent: 'azure',
    featured: false,
    openSource: true,
  },
  {
    slug: 'sikh-library-dataset',
    published: 'May 31, 2026',
    name: 'Sikh Library: Living Dataset',
    category: 'NLP / Dataset',
    status: 'live',
    tagline: 'The largest known open Sikh text corpus.',
    description:
      'The Universal Sikh Research Library: ~1.07 billion words of Sikh scripture, exegesis, history and scholarship, scanned, OCR’d and made machine-readable, in one standardized corpus. 23,366 files across 14.2 GB, covering 3,616+ individually catalogued works in 115 collections and 26 declared languages. Built so researchers no longer have to hunt across scattered archives, out-of-print books and regional digital libraries for primary sources. Free to access on request, under CC BY-NC-ND 4.0. I built a custom OCR pipeline to make it.',
    highlights: [
      'Used by 13+ independent projects worldwide, and the base for a learning platform of 558+ courses built with Claude Code.',
      'Primary scripture, exegesis, and the complete Mahan Kosh, Bhai Kahan Singh Nabha’s 1930 encyclopedia as structured JSON across 28 language and script editions sharing one entry ID.',
      '86 dedicated single-author archives holding the collected works of named Sikh scholars, historians, and theologians including Bhai Vir Singh, Prof. Sahib Singh, Giani Sant Singh Maskeen, and Dr. Ganda Singh.',
      'Reference corpora built for NLP: an 87,636-entry Punjabi dictionary, 1,179 katha transcripts, sakhi collections, and per-Guru biographical pages, in clean UTF-8 text and structured OCR JSON.',
      '4,000+ texts translated from Punjabi to English by using Claude Code, GitHub Copilot and OpenRouter, with several models for OCR and translation.',
      'Version 3.1 (September 2026), independently re-verified, and the README openly invites correction if a larger open Sikh corpus exists.',
    ],
    tech: ['Dataset', 'HuggingFace', '26 Languages', 'OCR', 'CC BY-NC-ND 4.0'],
    links: [
      { label: 'HuggingFace Dataset', href: 'https://huggingface.co/datasets/jsdosanj/SikhLibrary', icon: 'external' },
    ],
    accent: 'kesari',
featured: false,
    openSource: true,
  },
  {
    slug: 'sikhi-io-ios',
    published: 'Nov 2026',
    name: 'Sikhi.io for iOS',
    gurmukhi: 'ੴ',
    category: 'Mobile · Gurbani · Learning',
    status: 'wip',
    tagline: 'Gurbani search, kirtan and learning for iPhone and iPad. Off the App Store while it moves to a new account and is rebranded.',
    description:
      'The Sikhi.io iOS app is not on the App Store right now: it is being moved to a different account and rebranded. It is built for Gurbani, kirtan and learning. It has a fast Gurbani search and reading experience, Sri Guru Granth Sahib Ji translations in 112 languages, Dasam and Sarbloh Granth translations in 32 languages, Mahan Kosh translations in 28 languages, and the first app to carry the Faridkot Teeka in English. An iPad and desktop layout includes a presenter view, there are custom tools for parchariks and ragis, and there is a large library of learning material including an extensive Santhiya curriculum. It holds close to 100,000 recordings from many collections, plus a 108FM radio that plays audio based on your location and time. I led it as product and program manager, from market research to launch.',
    highlights: [
      'Version 1.0.0 shipped in one month, delivered in one-week agile sprints and tested on iPhones and iPads.',
      'Translations at a scale no other Gurbani app offers, produced with our own translation pipeline: 112 languages for SGGS, 32 for Dasam and Sarbloh, 28 for Mahan Kosh.',
      'Built for the sangat: a presenter view for iPad, tools for parchariks and ragis, a Santhiya curriculum and 108FM location-aware radio.',
      'Android app planned next.',
    ],
    tech: ['iOS', 'iPadOS', 'Translation pipeline', 'Audio'],
    links: [
      { label: 'Read the case study', href: '/work#sikhi-io-ios-app', icon: 'arrow' },
    ],
    accent: 'kesari',
    featured: false,
  },
  {
    slug: 'sikharchive',
    published: 'Ongoing',
    name: 'Sikhi.io',
    gurmukhi: 'ੴ',
    category: 'Collaboration · Digital Heritage',
    status: 'live',
    tagline: 'Five centuries of Sikh literature, open to the world.',
    description:
      'Sikhi.io is a collaborative, open-access archive that makes centuries of Sikh manuscripts and literature freely searchable. It now gets over 3 million unique visits per month from more than 140 countries. It is also the production home of the Sikh Library corpus. I am its Lead Technical Product & Program Manager at Everythings13 (a volunteer role), where Sikhi.io and all of its subsidiary projects now sit. I direct the lifecycle of several connected projects: sikhiuni.com, punjabiuni.com, sikh.jp and sikh.ae.',
    highlights: [
      'Over 3 million unique visits per month from 140+ countries, and the production home of the ~1.07-billion-word Sikh Library corpus.',
      'Lead Technical Product & Program Manager for the platform and its sub-projects: sikhiuni.com, punjabiuni.com, sikh.jp and sikh.ae.',
      'Built Gurbani search and an AI-powered search engine, plus design improvements.',
      'Patching security vulnerabilities and shipping mobile web-app improvements.',
    ],
    tech: ['Web', 'AI Search', 'Security', 'Mobile Web'],
    links: [
      { label: 'Visit Sikhi.io', href: 'https://sikhi.io/', icon: 'external' },
    ],
    accent: 'kesari',
    featured: false,
  },
];

export const statusMeta: Record<ProductStatus, { label: string; symbol: string }> = {
  live: { label: 'Live', symbol: '◆' },
  beta: { label: 'Beta', symbol: '◆' },
  wip: { label: 'In Development', symbol: '◆' },
  planned: { label: 'In the Lab', symbol: '◆' },
  finished: { label: 'Finished · not actively developed', symbol: '◆' },
};
