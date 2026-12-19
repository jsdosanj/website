// The résumé as it stands in the current PDF (public/resumes), word for word,
// minus the phone number and email in its header: the site lists neither, and
// the contact form is the way to get in touch. /resume renders this file, so
// the page and the PDF say the same thing. To update: replace the text below
// with the new PDF's, and point site.resumes at the new file.
//
// The fuller career record used by /work, /about and the roadmap lives in
// data/experience.ts and is not affected.

export type ResumeRole = { role: string; dates: string; bullets: string[] };

/** Month and year of the PDF this mirrors. */
export const resumeAsOf = 'December 2026';

export const resumeExperience: ResumeRole[] = [
  {
    role: "Principal Program Manager, Sikhi.io, Seattle, WA",
    dates: "March 2026 — Present",
    bullets: [
      "Successfully scaling the live Sikhi.io website to over 3 million visits every month while simultaneously directing the lifecycle of multiple interconnected sub-projects, including sikhiuni.com, punjabiuni.com, sikh.jp, and sikh.ae.",
      "Launched Sikh Library, the largest open-source multilingual dataset in the Sikh community, building a custom OCR pipeline and publishing the dataset on HuggingFace for use by 13+ independent projects worldwide; designed and shipped a robust learning platform named, Sikhi University, containing 558+ courses built from the Sikh Library dataset using Claude Code.",
    ],
  },
  {
    role: "Technical Project Manager, Dosanjh Labs, Seattle, WA",
    dates: "March 2026 — Present",
    bullets: [
      "Built 12+ security & compliance products, 3 released as free open source (Ledger, Cairn, GurmukhiFix) and the rest in development, owning product strategy, roadmaps, and end-to-end SDLC from requirements through CI/CD deployment, using Claude Code.",
      "Built and launched Sightline, a GRC platform providing a unified view of compliance posture across 22+ frameworks by integrating data from organizational tools and systems into a single compliance dashboard.",
    ],
  },
  {
    role: "Technical Project Manager, University of Washington, Seattle, WA",
    dates: "Jan 2025 — March 2026",
    bullets: [
      "Served as CIO & System Security Officer for UW’s Center for Social Science Computation & Research (CSSCR), managing data servers and personally executing and certifying the secure destruction of restricted research and healthcare data.",
      "Administered 40 servers across multiple campus locations and led NIST SP 800-53 security audits for the College of Arts & Sciences, identifying control gaps and supporting remediation planning.",
      "Led the Speech and Hearing Sciences Clinic IT onboarding as Project Lead, conducting HIPAA security audits and coordinating five healthcare vendors, clinicians, and infrastructure stakeholders to resolve systems and server issues.",
      "Eliminated $30K annually in spending by leading the Speech & Hearing Sciences Clinic’s transition to centralized IT.",
      "Operationally led a 9-person infrastructure and help desk team, including 4 union civil-service staff, through multiple leadership vacancies, serving as interim Help Desk Manager and then Infrastructure manager for 3 months each, then training the new Infrastructure Manager. Managed work assignments, established formal ticket-dispatch accountability, and maintained uninterrupted college-wide service.",
      "Managed a $250K annual hardware lifecycle program as the team’s sole Workday buyer, forecasting device needs, aligning procurement to departmental budgets, and negotiating pricing with Dell and Apple.",
    ],
  },
  {
    role: "Senior Computer Specialist, University of Washington, Seattle, WA",
    dates: "Jan 2023 — Jan 2025",
    bullets: [
      "Designed and administered the Windows Autopilot & Jamf enrollment and lifecycle pipeline used to deploy & provision 2,000+ devices across the College of Arts & Sciences, enabling zero-touch enrollment at college-wide scale.",
      "Led a six-month network security migration across College of Arts & Sciences buildings with zero downtime, creating a reusable migration framework later adopted by IT teams across other UW colleges.",
    ],
  },
  {
    role: "Technical Program Manager, Tencent, Bellevue, WA",
    dates: "July 2022 — Dec 2022",
    bullets: [
      "Built a complete IT environment for a new gaming studio in five months, delivering AWS infrastructure, identity & endpoint management, networking, and 100+ multi-OS workstations ahead of launch while managing a $750K budget and supervising a Systems Administrator and Project Manager.",
      "Designed and implemented a unified JumpCloud MDM and Google Workspace SSO/MFA identity architecture that was adopted as the standard across Tencent studios in Los Angeles and Montreal.",
    ],
  },
  {
    role: "Lead Apprentice Systems Tech, Meta, Seattle, WA",
    dates: "Aug 2020 — Feb 2022",
    bullets: [
      "Mentored 30 technicians and externs, including 20 Year Up externs & 10 enterprise support techs, contributing to five extern conversions to full-time roles and helping the PNW Enterprise Support team rank #1 nationally in ticket resolution.",
      "Authored Linux porting documentation adopted by Meta’s Director of Enterprise Operations and BeyondTrust as a 1st-party supported solution, resolving compatibility issues for 5,000+ AR/VR engineers.",
    ],
  },
  {
    role: "Lead Technical Consultant, Rochester Community Schools, Rochester, MI",
    dates: "Aug 2019 — Nov 2020",
    bullets: [
      "Served as the operational IT lead during the COVID-19 response, directing six technical assistants across seven schools to complete a 1:1 Chromebook rollout and full asset inventory supporting 15,000 students across 31 schools in eight weeks.",
      "Developed a Google Workspace remote-learning curriculum adopted district-wide to support teachers and students during the transition to remote instruction.",
    ],
  },
  {
    role: "Technical Project Manager (Contract), Chef Koochooloo, Mountain View, CA",
    dates: "Aug 2019 – Nov 2019",
    bullets: [
      "Helped position the startup for $2M+ in funding from Nestlé and the Chilean government by defining MVP requirements, overseeing development, coordinating game-development vendors and developers, and managing stakeholders through launch across multiple Mountain View schools.",
    ],
  },
  {
    role: "Department Shares Administrator (Internship), Oakland University IT, Rochester, MI",
    dates: "Jan 2020 — April 2020",
    bullets: [
      "Managed and mentored student IT technicians while improving file-share, onboarding, and support workflows, reducing ticket requests by 40%.",
    ],
  },
  {
    role: "Technology Services Mentor, Oakland University Kresge Library, Rochester, MI",
    dates: "May 2018 — Jan 2020",
    bullets: [
      "Trained university employees across Mac, Windows, and Linux environments while resolving 30% of the team’s tickets.",
      "Reduced onboarding time by 40% by developing standardized documentation and leading the hiring and training of new work-study employees.",
    ],
  },
  {
    role: "Front Desk Coordinator, Oakland Community College Athletics, Auburn Hills, MI",
    dates: "Aug 2016 — April 2018",
    bullets: [
      "Reduced reservation-related support tickets by 90% by leading an overhaul of the athletics and student-club room reservation system.",
      "Managed facility and technology equipment supporting more than 10,000 students, faculty, and community members.",
    ],
  },
];

export const resumeEducation: string[] = [
  "Bachelor of Interdisciplinary Studies, Concentration in Technology Management; Minor in Information Technology — Oakland University",
  "Project Management Professional (PMP), Project Management Institute (PMI) — 2026 - Present",
  "Jamf Pro Certified Technician; Google Cloud Digital Leader; Cloud Security & Audit Fundamentals (AWS, Azure, GCP); InfoSec Cyber Incident Response; CPMAI Micro-Credential (PMI); HIMSA NOAH Product Support Engineer",
];

export const resumeLeadership: string[] = [
  "Speaker & Educator, Basics of Sikhi — Jan 2023 — Present | Delivered 100+ educational presentations across universities, Sikh Gurdwaras, and interfaith events in the U.S., Canada, U.K., and Malaysia.",
  "Board of Directors, University of Washington Professional Staff Organization — July 2024 – March 2026 | Chaired IT Committee supporting organizational technology and served as a voting member on UW Faculty Councils covering IT & Cybersecurity, Research, Faculty Benefits & Retirement.",
  "Director of Development, GrizzHacks — Feb 2019 — Dec 2020 | Led development teams building the GrizzHacks website and internal hackathon tools while coordinating with sponsors and leading technical workshops during hackathon events.",
];

export const resumeSkills: string[] = [
  "Program & Technical Management: Technical Program Management, Agile, Waterfall, Lean, Scrum, SDLC, Jira, Confluence, Azure DevOps, Roadmaps, Risk Management, Budget Management, Vendor Management, Stakeholder Management",
  "Security & Compliance: NIST CSF, NIST SP 800-53, HIPAA, FERPA, Risk Assessment, Security Audits, Incident Response, IAM, SSO/MFA",
  "Infrastructure & Endpoints: AWS, Google Cloud (GCP), Azure, Windows, Linux, macOS, Microsoft Intune, PDQ, Windows Autopilot, Jamf Pro, JumpCloud, Active Directory, Endpoint Lifecycle Management",
  "Automation & Development: PowerShell, Bash, Power Automate, HTML5, Drupal, Web Analytics, RAG Architecture, Claude Code, Github Copilot, GitHub Actions, CI/CD, DevSecOps",
  "Languages: English & Punjabi (fluent); Hindi & Urdu (conversational)",
];
