// Five flagship programs, told at interview depth.
//
// A one-paragraph card can't show how a program was run, so each study below
// follows the order an interviewer asks in: the situation, what was in and out
// of scope, who had to be moved, how the work was sequenced, what was at risk,
// what went wrong, and the measured result.
//
// Everything here comes from the résumé and from facts Jasvant supplied. The
// `wentWrong` sections say what actually happened. A study with no friction in
// it reads like marketing, and the recovery is the part worth talking about.
// Copy is plain English on purpose: short sentences, no em dashes, and results
// stated as "did X, measured by Y, by doing Z".

export type CaseStudy = {
  slug: string;
  title: string;
  org: string;
  role: string;
  date: string;
  status: 'delivered' | 'active' | 'recovered';
  /** One-line framing shown in the index and at the top of the study. */
  summary: string;
  /** Headline figures for the study's metric strip. */
  metrics: { value: string; label: string }[];
  situation: string;
  /** `outOfScope` may be empty; the page then shows only the in-scope list. */
  scope: { inScope: string[]; outOfScope: string[] };
  stakeholders: { group: string; need: string }[];
  plan: { phase: string; detail: string }[];
  risks: { risk: string; mitigation: string }[];
  wentWrong: string;
  outcome: string[];
  /** What Jasvant would do differently. Every panel asks this. */
  retro: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'sikhi-io-ios-app',
    title: 'Taking Sikhi.io to iPhone and iPad: research to 1.0.0 in one month',
    org: 'Sikhi.io (Everythings13)',
    role: 'Lead Technical Product & Program Manager (Volunteer), product owner',
    date: 'Oct 2026 – Nov 2026',
    status: 'delivered',
    summary:
      'A platform with over 3 million unique visits a month and no native app. I ran one product program from market research through design, agile delivery and QA to a 1.0.0 App Store launch, with Android next. The app is now off the App Store while it moves to a different account and is rebranded.',
    metrics: [
      { value: '1 month', label: 'from kickoff to 1.0.0 on the App Store' },
      { value: '1 week', label: 'sprint length' },
      { value: '112', label: 'languages of SGGS translation' },
      { value: '~100,000', label: 'audio recordings in the library' },
    ],
    situation:
      'Sikhi.io reaches over 3 million unique visitors a month in more than 140 countries, almost all on the mobile web. Sangat read Gurbani, listen to kirtan and study on their phones, in gurdwaras and at home, often with poor signal. A website could not give them what a native app can: fast search, offline-friendly reading, background audio and a layout that works on an iPad on a presenter stand. Other Gurbani apps already existed, so the question was not whether to build an app. It was what a new one had to do that the others did not, and how to ship it fast without shipping something fragile. Everythings13 had also just taken Sikhi.io and its subsidiary projects under one roof, so the app was the first product delivered under that structure.',
    scope: {
      inScope: [
        'Market research: a feature-by-feature analysis of the existing Gurbani apps, and the gaps users and volunteers kept reporting',
        'Product definition: personas, a prioritized backlog and a 1.0.0 release scope',
        'Product design for iPhone and iPad, including an iPad and desktop-style layout with a presenter view',
        'Development in one-week agile sprints',
        'Translations at scale through our own translation pipeline: 112 languages for SGGS, 32 for Dasam and Sarbloh, 28 for Mahan Kosh, plus the Faridkot Teeka in English',
        'Tools for parchariks and ragis, learning material including the Santhiya curriculum, and about 100,000 recordings',
        '108FM, a radio that plays audio based on your location and time',
        'Extensive QA on iPhones and iPads, then App Store submission and launch',
      ],
      outOfScope: [
        'The Android app, which is the next release and reuses the research, backlog and translation work',
        'Rebuilding the Sikhi.io website or its subsidiary sites',
        'New translation or recording content beyond what the existing pipeline and library already held',
      ],
    },
    stakeholders: [
      { group: 'Sangat and everyday readers', need: 'Fast, accurate Gurbani search and reading, in their own language, on the phone in their hand' },
      { group: 'Parchariks and ragis', need: 'Tools for teaching and for kirtan, and a presenter view that works in a diwan' },
      { group: 'Students and learners', need: 'Structured learning material, including the Santhiya curriculum, that meets a beginner where they are' },
      { group: 'Scholars and translators', need: 'Translations that are attributed, accurate and handled with respect' },
      { group: 'Everythings13 leadership and the Sikhi.io team', need: 'A launch that reflects the platform’s standing, with a plan for Android after it' },
      { group: 'Apple App Review', need: 'A build that meets App Store guidelines on the first or second submission' },
    ],
    plan: [
      { phase: '1 · Initiating: charter and stakeholder register', detail: 'I wrote a short project charter: the problem, the 1.0.0 goal, the one-month window, success criteria and who could approve scope changes. I built a stakeholder register that rated each group by influence and interest, and set how often each would hear from me.' },
      { phase: '2 · Market research', detail: 'I analyzed the other Gurbani apps feature by feature: search speed, languages, reading experience, audio, tablet support and tools for sevadars. I wrote up where they were strong, where they were weak, and which gaps Sikhi.io could fill with assets it already had, such as the translation pipeline and the recording library. That became the positioning: depth of translation, speed of search, and tools built for the people who serve the sangat.' },
      { phase: '3 · Product definition and scope baseline', detail: 'I turned the research into personas, a prioritized backlog and a release scope for 1.0.0. I ranked items by value to the user against effort, and sorted them into must, should and later. I broke the must-haves into a work breakdown structure with owners, and froze that as the scope baseline. Anything outside it went through change control.' },
      { phase: '4 · Product design', detail: 'Design started before development did, and then ran one sprint ahead of it. I reviewed flows with the people who use the content most. The iPad and presenter view got its own design track, because a projected diwan screen has different needs from a phone.' },
      { phase: '5 · Agile delivery in one-week sprints', detail: 'We ran one-week sprints with planning, a daily check-in, a demo at the end and a retrospective. I owned the backlog and the sprint goals, kept a risk register that was reviewed every sprint, and tracked progress with a burndown against the 1.0.0 scope, not against a calendar of tasks.' },
      { phase: '6 · Quality management and QA', detail: 'I wrote the test approach alongside the backlog, not after it. Builds were tested on iPhones and iPads, including the tablet layout and the presenter view. Search and the translations got the most attention, because wrong or missing Gurbani text is the failure users would care about most. Defects were triaged by severity, and the release criteria said what could not ship open.' },
      { phase: '7 · Launch and closing', detail: 'I ran a release checklist: App Store listing and screenshots, privacy and review requirements, a final regression pass, a go or no-go review and a launch communication plan. After 1.0.0 shipped I held a lessons-learned session and handed the backlog for Android and the next iOS release into the roadmap.' },
    ],
    risks: [
      { risk: 'A one-month window invites scope creep, because every feature feels essential', mitigation: 'Freeze a scope baseline, rank the backlog and send every new request through change control with an explicit trade-off' },
      { risk: 'Wrong or missing Gurbani or translation text reaches users', mitigation: 'Make search and translation accuracy the first thing tested and a hard release criterion, and use the existing translation pipeline instead of one-off content' },
      { risk: 'The iPad and presenter view is built as an afterthought and works badly in a real diwan', mitigation: 'Give it its own design track and test it on real iPads, not only a simulator' },
      { risk: 'App Store review rejects the build and puts the launch date at risk', mitigation: 'Check the guidelines during design, prepare the listing early and leave room before the target date for a second submission' },
      { risk: 'A large audio library and 108FM slow the app or drain the battery', mitigation: 'Test playback on real devices in each sprint and treat performance as acceptance criteria, not a later polish item' },
      { risk: 'Building for iOS first leaves Android users waiting', mitigation: 'Say plainly that Android is coming, keep it as a roadmap item and keep the research, backlog and translations reusable' },
    ],
    wentWrong:
      'The tight window did what tight windows do: it made everything look like a must-have. Several good ideas for the diwan and learning features arrived in the first two sprints, and each one had a person behind it who cared about it. Saying no, or not yet, was the hardest part of the job. What worked was never saying no without a plan: each item went onto the ranked backlog with a reason and a target release, so people could see it was kept, just not in 1.0.0. The other lesson was testing. The first rounds on a phone looked fine and the tablet layout did not, which is the reason the iPad and presenter view got its own test pass on real devices. I would have put that device coverage into the test plan on day one, not the second week.',
    outcome: [
      'Sikhi.io for iOS shipped as version 1.0.0 on the App Store in one month, built in one-week sprints and tested on iPhones and iPads',
      'SGGS translations in 112 languages, Dasam and Sarbloh translations in 32 languages and Mahan Kosh translations in 28 languages, produced through our own translation pipeline',
      'The first app to include the Faridkot Teeka in English',
      'Current status: off the App Store while the app moves to a different account and is rebranded',
      'A fast Gurbani search, an iPad and desktop view with a presenter view, tools for parchariks and ragis, a Santhiya learning curriculum, close to 100,000 recordings and the 108FM location-aware radio',
      'Android app planned next, on the same research, backlog and translation foundation',
    ],
    retro:
      'The research decided more than the build did. Knowing which gaps the other apps left, and which assets we already owned, told us what to leave out as well as what to put in. Next time I would write the release criteria and the device test matrix in the first week, so quality is a plan from the start and not something the last week has to find. For Android, I would also set up cross-platform feedback early, so the first Android release starts from what real iOS users told us.',
  },
  {
    slug: 'department-onboarding-program',
    title: 'One repeatable process to move eight departments onto central IT',
    org: 'University of Washington, College of Arts & Sciences Dean’s Office',
    role: 'Program manager, departmental onboarding',
    date: 'Feb 2025 – Mar 2026',
    status: 'delivered',
    summary:
      'Eight departments ran their own IT. I built one process and used it to move each of them onto the Dean’s Office IT team, with a 2-hour response and 48-hour resolution target.',
    metrics: [
      { value: '8', label: 'departments moved onto central IT' },
      { value: '1–2 months', label: 'per department after the first' },
      { value: '3–4 months', label: 'for the first, the clinic' },
      { value: '2h / 48h', label: 'response and resolution target for every department' },
    ],
    situation:
      'Each department ran its own IT, and the Dean’s Office IT team (CAS IT) did not have a full picture of any of them. The eight departments were Speech and Hearing Sciences, Music, Anthropology, Statistics, Mathematics, the Jackson School of International Studies, Political Science and Biology. Each move involved the same groups: the dean, the chair, administrators, faculty, staff, UW-IT and facilities. Eight one-off migrations would have meant learning the same lessons eight times. So I built one process that could be reused, and ran every onboarding through it.',
    scope: {
      inScope: [
        'Move each department from its own IT onto the Dean’s Office IT team (CAS IT)',
        'Take a full inventory of the department’s equipment, software and infrastructure',
        'Record the department’s IT budget',
        'Find out what the department needs from IT, such as help desk, systems administration and web development',
        'Put the department on the CAS IT targets: 2-hour response, 48-hour resolution',
        'Build the reusable kit: workflows, Power Automate automations, a checklist, phases, a kickoff, a handoff, a runbook and documentation guidelines',
      ],
      outOfScope: [],
    },
    stakeholders: [
      { group: 'Dean', need: 'How the department can save money and keep faculty and staff happier, and how central IT can support the department’s research' },
      { group: 'Department chair and co-chair', need: 'Save money, raise faculty and staff satisfaction, white-glove IT support, help with technical projects, upkeep of the infrastructure, and a review of the IT budget' },
      { group: 'Administrators', need: 'Support during business hours, remote or in person, help automating workflows, an inventory, a hardware refresh lifecycle, and help setting up classrooms and labs' },
      { group: 'Faculty', need: 'Excellent IT support, help with their research, and help writing grants' },
      { group: 'Staff', need: 'Excellent IT support, help automating workflows, and better documentation' },
      { group: 'CAS IT (our own team)', need: 'What we can support without adding staff, what we would need to hire for, what is in the project backlog, and the state of the inventory' },
      { group: 'UW-IT', need: 'What access CAS IT needs, including network and DNS access and server needs' },
      { group: 'Facilities', need: 'Whether CAS IT needs physical access to rooms, labs and other spaces' },
    ],
    plan: [
      { phase: '1 · Kickoff (PMBOK: initiating)', detail: 'Start every department with the same kickoff. Identify the stakeholders (dean, chair and co-chair, administrators, faculty, staff, UW-IT and facilities), write down what each group needs, and agree on the goal: the department on CAS IT, with a 2-hour response and 48-hour resolution target. In PMBOK terms, this means knowing who is involved and what success looks like before any work starts.' },
      { phase: '2 · Investigate (PMBOK: planning)', detail: 'Work through the checklist to build a baseline: inventory, IT budget, infrastructure, vendors to keep in mind, and what the department needs from IT, such as help desk, systems administration and web development. In PMBOK terms this is gathering requirements and setting scope. It also answers CAS IT’s own questions: what it can support without adding staff, what it would need to hire for, and what is in the project backlog.' },
      { phase: '3 · Get access (PMBOK: risk and resource planning)', detail: 'Turn the checklist into access requests for IT, faculty, staff, the chair and the dean, and send them to UW-IT as soon as onboarding can begin. Facilities is asked for access to physical spaces. Access was the biggest risk in the first onboarding, so this step plans for it up front, as PMBOK risk management asks.' },
      { phase: '4 · Move to CAS IT (PMBOK: executing, monitoring and controlling)', detail: 'Do the move: help desk, systems administration and any other services the department needs. Power Automate workflows handle the steps that repeat. Track the department against the 2-hour response and 48-hour resolution targets, which is monitoring against a baseline in PMBOK terms, and deal with changes to the plan as they come up.' },
      { phase: '5 · Hand off and document (PMBOK: closing)', detail: 'Close the onboarding with a handoff and a runbook that follow the same documentation guidelines every time. In PMBOK terms this is the transition to operations plus lessons learned. The standard access plan came from the first onboarding and was reused for the rest.' },
    ],
    risks: [
      { risk: 'CAS IT cannot get into the department’s physical spaces, software or hardware', mitigation: 'A standard access plan, sent to UW-IT as soon as onboarding can start' },
      { risk: 'The former IT staff have left, so nobody can explain how things are set up', mitigation: 'A checklist of specific things to investigate, so the inventory, budget and infrastructure are found directly' },
      { risk: 'Each department gets a different process, and quality varies', mitigation: 'One kickoff, checklist, runbook and set of documentation guidelines used for all eight' },
    ],
    wentWrong:
      'The same problem came up in each department: making sure CAS IT had proper access to the physical spaces, software and hardware. After the first onboarding, the clinic, we wrote a standard plan for the access that IT, faculty, staff, the chair and the dean each needed. From then on we sent those requests to UW-IT as soon as we were told onboarding could begin. The two hardest departments were Speech and Hearing Sciences and Anthropology. In both, the former IT staff had already left, so we could not ask them for information or access.',
    outcome: [
      'All eight departments moved from their own IT to the Dean’s Office IT team',
      'For each one, a full picture of its inventory, IT budget and infrastructure, and a clear list of what it needs from IT',
      'Every department on the same targets: 2-hour response and 48-hour resolution',
      'The first onboarding, the clinic, took 3 to 4 months. The rest took 1 to 2 months each',
      'A reusable kit: workflows, Power Automate automations, checklist, phases, kickoff, handoff, runbook and documentation guidelines',
    ],
    retro:
      'I would change three things. First, I would ask the university PMI office for help building fuller documentation and runbooks. Second, I would attend faculty, staff and department meetings during the kickoff phase, so I meet every stakeholder in person and gather what the investigate phase needs. Third, I would get as much information as I could from the departing IT staff and teams before they leave. At the clinic and in Anthropology the old IT staff were already gone, and that made those two the hardest.',
  },
  {
    slug: 'clinic-onboarding',
    title: 'Onboarding a clinic onto central IT after its IT team left',
    org: 'University of Washington, Speech & Hearing Sciences Clinic',
    role: 'Program lead, department onboarding and technical projects',
    date: '2025 – 2026',
    status: 'recovered',
    summary:
      'A clinic lost its own IT staff and had little trust left in IT. Moving it to central IT took several projects. Rebuilding that trust was the first one, and nothing else could start until it was done.',
    metrics: [
      { value: '48h → 2h', label: 'response time, a 96% cut' },
      { value: '$30K/yr', label: 'duplicate spend removed' },
      { value: '7d → 48h', label: 'resolution time, to the CAS IT standard' },
      { value: '2 months', label: 'to rebuild the relationship' },
    ],
    situation:
      'The Speech and Hearing Sciences Clinic ran its own IT: its own staff, systems, servers and vendor contracts. The relationship with the college’s central IT had broken down over the years. The clinic’s response time had drifted to 48 hours and its resolution time to 7 days. Tickets went unanswered so often that clinical staff stopped filing them. Equipment was set up for IT’s convenience, not for how clinicians work. Then the clinic’s IT staff left, and the clinic came under central IT with no IT of its own. The systems moved over, and so did the distrust, which was now aimed at IT as a whole. Because the clinic holds patient data, every gap was also a HIPAA risk. The technical problems were real, but they were not the blocker. A department that no longer believed IT would answer was not going to hand over its systems because of a plan. So rebuilding the relationship became the first project.',
    scope: {
      inScope: [
        'Rebuild the working relationship between clinical staff and IT, as the first project',
        'Move the clinic onto central IT support, systems and servers, with no clinic IT staff left to hand over',
        'Run a HIPAA security audit of the clinic’s environment and fix what it finds',
        'Combine and renegotiate five overlapping clinical vendor relationships',
        'Bring the clinic up to the CAS IT standard: 2-hour response and 48-hour resolution',
        'Fix the systems and server faults the clinic had been living with',
      ],
      outOfScope: [
        'Choosing clinical software, which belongs to the clinicians',
        'Patient scheduling and records workflows',
        'Building renovation and physical plant',
      ],
    },
    stakeholders: [
      { group: 'Clinicians and clinical staff', need: 'Support that answers inside a patient appointment window, not the next day' },
      { group: 'Department faculty leadership', need: 'Proof that moving to central IT would not cost them control or speed' },
      { group: 'Five healthcare vendors', need: 'Clear technical ownership and one point of contact' },
      { group: 'Central IT infrastructure team', need: 'An environment they can support, not a pile of exceptions' },
      { group: 'College finance', need: 'The duplicate spend found and removed' },
    ],
    plan: [
      { phase: '1 · Rebuild the relationship first', detail: 'Before proposing anything, I met the clinicians on their terms and in their language. I fixed several long-standing complaints right away and asked for nothing in return. The first thing they saw from central IT was work delivered, not a plan to approve. The distrust had been earned by the team that left, so it could not be argued away, only outlasted. It took two months to go from hostile to cooperative, and nothing below could start until it did.' },
      { phase: '2 · Audit before promising', detail: 'With the clinic on board, I ran the HIPAA security audit and wrote down every finding. The scope was based on the real environment, not on what either side believed was there.' },
      { phase: '3 · Combine vendors', detail: 'I mapped which of the five vendors owned which system, cut the overlaps, and gave each remaining contract one owner.' },
      { phase: '4 · Migrate in clinical downtime', detail: 'I planned the systems and server cutover around the clinic’s patient schedule, so no appointment was affected.' },
      { phase: '5 · Commit to a response time', detail: 'I published the CAS IT commitment (2-hour response, 48-hour resolution) and the dispatch process behind it, so the numbers were a process and not just a promise.' },
    ],
    risks: [
      { risk: 'Clinicians refuse to cooperate because the last IT team let them down', mitigation: 'Deliver visible fixes early, with no strings attached, before asking for anything' },
      { risk: 'A HIPAA finding appears mid-migration and stops the work', mitigation: 'Audit first, so findings are known and planned for' },
      { risk: 'Vendor boundaries stay unclear and faults bounce between vendors', mitigation: 'Write down who owns each system and make one vendor accountable for each' },
      { risk: 'A cutover disrupts patient appointments', mitigation: 'Schedule all work against the clinic’s own calendar, in its downtime' },
    ],
    wentWrong:
      'Putting the relationship first was the right call, but two months is a long time with nothing to show. There were no migrated systems and no closed findings, only goodwill, and goodwill does not fit on a status report. The schedule kept running and the clinic had no IT of its own in the meantime. Holding the line against pressure to start cutting over early was the hardest part. It would have been easier if the trust-building had been a named project in the plan, with its own deliverables and dates, and not something that happened before the plan officially began.',
    outcome: [
      'Response time cut from 48 hours to 2 (a 96% improvement) and resolution time from 7 days to 48 hours, kept in place by a published dispatch process',
      '$30,000 a year in duplicate IT spend removed',
      'Five vendor relationships combined, each with clear technical ownership',
      'HIPAA audit findings fixed and compliance kept up under central IT',
      'A department with no IT staff of its own now runs fully on central IT, by design',
      'Two months from hostile to cooperative, which every other result depended on',
      'Several IT projects running at once in a department that had blocked single ones before',
      'Clinical staff filing tickets again and expecting an answer within two hours',
    ],
    retro:
      'Reading the stakeholder map before the systems diagram is what made this work. The technical scope was never the hard part. The trust gap was, and it showed in the first conversation. The gap was inherited: the team that left earned it, and it passed to whoever showed up next with the same label. An onboarding takes on the old team’s reputation along with its servers, so I now plan for that as its own workstream. What I would change is the planning, not the order. Trust-building was real work on the critical path. Naming it as a project with deliverables and dates would have saved me weeks of explaining why the Gantt chart looked empty.',
  },
  {
    slug: 'studio-buildout',
    title: 'A gaming studio’s IT, from zero to launch in five months',
    org: 'Tencent, Team Kaiju Studio',
    role: 'Technical Program Manager (Contract), buildout owner',
    date: '2022',
    status: 'delivered',
    summary:
      'An empty office, a fixed launch date, a $750K budget and no IT of any kind. Cloud, identity, network and 100+ workstations all had to exist and work on day one.',
    metrics: [
      { value: '5 months', label: 'from zero to fully working' },
      { value: '$750K', label: 'budget owned' },
      { value: '100+', label: 'multi-OS workstations delivered' },
      { value: '2 studios', label: 'later adopted the identity setup' },
    ],
    situation:
      'Tencent was opening a new games studio, and hiring set the launch date, not IT. There was no infrastructure, no identity provider, no network, no devices and no IT staff. A studio of engineers and artists would arrive expecting high-end workstations that worked. The budget was $750,000 and the team was one systems administrator and one project manager. Order mattered more than any single decision: identity had to exist before devices could be enrolled, and the network had to exist before either.',
    scope: {
      inScope: [
        'AWS cloud infrastructure for the studio',
        'Identity: MDM, single sign-on and multi-factor login across every platform',
        'Office networking from end to end',
        '100+ custom high-end multi-OS workstations, from spec to deployment',
        'Vendor selection and negotiation across the whole stack',
        'Setting up the studio’s IT service management on ITIL practices: asset tracking, change control, service requests, incident handling and a knowledge base',
        'Supervising a systems administrator and a project manager',
      ],
      outOfScope: [
        'Game engine and content pipeline tools, which belong to the studio’s technical directors',
        'Studio hiring and org design',
        'Office fit-out beyond network and workstation setup',
      ],
    },
    stakeholders: [
      { group: 'Studio leadership', need: 'Everything working on launch day, inside budget' },
      { group: 'Engineers and artists', need: 'Workstations strong enough for real production work, ready when they arrive' },
      { group: 'Tencent corporate IT', need: 'A setup consistent enough to support across studios' },
      { group: 'Vendors (Google, JumpCloud, AWS, Cisco, 1Password)', need: 'Clear requirements and realistic delivery dates' },
      { group: 'Finance and procurement', need: 'Spend tracked against the $750K limit' },
    ],
    plan: [
      { phase: '1 · Identity first', detail: 'I chose and set up JumpCloud MDM and Google Workspace single sign-on with MFA before anything else, because every later decision depended on one source of identity.' },
      { phase: '2 · Network and cloud in parallel', detail: 'I built the office network and the AWS infrastructure at the same time. Neither blocked the other, and both blocked devices.' },
      { phase: '3 · Vendor comparison', detail: 'I compared Google, JumpCloud, AWS, Cisco and 1Password against the studio’s needs, and did not just default to corporate standards.' },
      { phase: '4 · Workstation pipeline', detail: 'I specified, ordered, imaged and enrolled 100+ multi-OS machines through the MDM from phase one. They were zero-touch by design, not by retrofit. In ITIL terms this was service request management: a new hire’s machine was a standard request that fulfilled itself. Each machine was recorded as a configuration item (asset tag, owner, spec, enrollment state), so IT asset management was a by-product of the build and not a spreadsheet cleaned up afterwards.' },
      { phase: '5 · Handover', detail: 'I documented the setup so the studio’s own administrator could run it after my contract ended. I followed ITIL’s knowledge management practice: runbooks for the common incidents, a record of every standard change and a short guide for escalating anything the administrator could not fix alone.' },
    ],
    risks: [
      { risk: 'Hardware lead times slip past the launch date', mitigation: 'Order workstations against the identity milestone, not the launch date, to build in slack' },
      { risk: 'The identity choice locks the studio into a setup it outgrows', mitigation: 'Choose against the studio’s needs and write down the reasons for corporate review' },
      { risk: 'Two reports and a fixed date leave no room for rework', mitigation: 'Order the phases so each one’s output is the next one’s starting point, with no speculative work' },
      { risk: 'Changes to identity or network settings after launch break people’s work with no record of why', mitigation: 'Use a light change enablement process from day one: standard changes pre-approved and logged, anything touching identity or network reviewed first, with a rollback written down' },
      { risk: 'Workstations use up the budget before infrastructure is done', mitigation: 'Fund infrastructure first and treat workstation specs as the adjustable line' },
    ],
    wentWrong:
      'Hardware lead times were the constant threat. My first plan put workstation orders too late in the sequence, because they were the most visible step and I treated them as the last one. Re-ordering them against the identity milestone, not the launch date, won back the slack. But it meant fixing workstation specs before every requirements conversation was finished, and a few machines were more than their role needed. With a fixed launch date that was the right trade. With more time, I would have run the spec conversations earlier, in parallel.',
    outcome: [
      'Studio fully working on its launch date: cloud, identity, network and 100+ workstations',
      'Delivered in five months against a $750,000 budget',
      'The JumpCloud MDM and Google Workspace single sign-on and MFA setup, including the JumpCloud Go MFA rollout, became the standard for Tencent studios in Los Angeles and Montreal',
      'Handed over documented, so the studio’s own administrator could support it',
      'Ran the studio on a small set of ITIL practices from day one (service requests, asset and configuration records, change enablement, incident handling and knowledge management), scaled to a team of three and not a full service desk',
    ],
    retro:
      'Order long-lead hardware against the dependency that gates it, not against the date you need it. The other lesson held up too: choosing identity first made every later decision cheaper, and it is why two other studios could reuse the setup. ITIL helped most where I kept it small. I used only the practices the studio needed on day one, and left out the ones that would have been paperwork for a team of three.',
  },
  {
    slug: 'district-rollout',
    title: '15,000 students on 1:1 devices in eight weeks',
    org: 'Rochester Community Schools',
    role: 'Lead Technical Consultant, operational IT lead',
    date: '2020',
    status: 'delivered',
    summary:
      'The whole district closed, remote learning was not set up, and the school calendar set the deadline. Every one of 15,000 students needed a device. Every machine in 31 schools needed counting. Teachers had to be able to teach on it all.',
    metrics: [
      { value: '15,000', label: 'students given a device' },
      { value: '31', label: 'schools inventoried' },
      { value: '8 weeks', label: 'from start to finish' },
      { value: 'District-wide', label: 'curriculum adoption' },
    ],
    situation:
      'COVID-19 closed the district, and remote learning was not in place. All 15,000 students needed a Chromebook. The asset list was so incomplete that nobody knew what the district already owned. Teachers had no training on the tools they were about to depend on. The deadline was the school calendar, which does not move. The two halves of the job pulled against each other. Dell delivered every new Chromebook to one school, and the Chromebooks from every other school in the district were brought there too. So the rollout ran through one queue and one staging area at that school, and every technical assistant in the district worked there during the rollout. Normally the six assistants supported seven schools as their main job. At the same time, the inventory had to reach into all 31 schools, every cart, lab and classroom, to count what was there and pull what was dead.',
    scope: {
      inScope: [
        'A 1:1 Chromebook rollout: a device for each of 15,000 students, staged from one school where Dell delivered every Chromebook and the district’s other Chromebooks were brought together',
        'An inventory of every computer and laptop in all 31 schools, in every cart, lab and classroom',
        'Retiring and recycling old desktops and laptops as the count went',
        'A Google Workspace remote-learning curriculum for teachers',
        'Train-the-trainer sessions so IT staff at each school could teach it',
        'Directing six technical assistants across seven schools, and consulting in 10 of the 31 schools',
      ],
      outOfScope: [
        'Academic curriculum and lesson design, which belong to teaching staff',
        'Home internet for families',
        'Student information system changes',
      ],
    },
    stakeholders: [
      { group: 'Principals', need: 'Their students equipped and their teachers able to use the tools' },
      { group: 'Teachers', need: 'Training that worked for non-technical staff under time pressure' },
      { group: 'Families', need: 'Devices in hand, with pickup that worked within closure rules' },
      { group: 'District administration', need: 'An accurate asset list and accountability for 15,000 devices' },
      { group: 'Six technical assistants', need: 'A clear stage on the staging line, with no doubt about who owns what' },
    ],
    plan: [
      { phase: '1 · Count as you go', detail: 'I ran the inventory alongside distribution, not before it. Waiting for a clean count would have cost weeks the calendar did not have. Each new Chromebook was recorded to its student at handover, so distribution was its own audit trail.' },
      { phase: '2 · Work in parallel at one school', detail: 'I split the staging line into owned stages: unboxing, enrollment, asset tagging, cart building and handout. Six people could work on different batches at once, and nobody walked a device through every step.' },
      { phase: '3 · Walk every room in 31 schools', detail: 'We counted every computer and laptop in every cart, lab and classroom, and pulled dead machines for recycling as we went. I consulted in 10 of the 31 schools.' },
      { phase: '4 · Train the trainers', detail: 'I wrote the Google Workspace remote-learning curriculum once, then trained IT staff at each school to teach it locally. That was the only way to reach every teacher in the time we had.' },
      { phase: '5 · One path for escalations', detail: 'I kept a single point of escalation, so a blocked site could be unblocked in hours and not wait for a weekly meeting.' },
    ],
    risks: [
      { risk: 'An incomplete inventory means devices go missing', mitigation: 'Record each device to a student at handover, so distribution becomes the inventory' },
      { risk: 'One school becomes the limit for the whole district’s rollout', mitigation: 'Run the staging line in parallel stages and hand out by school and grade band' },
      { risk: 'Teachers get devices they cannot teach on', mitigation: 'Build and deliver the curriculum alongside the rollout, not after it' },
      { risk: 'Closure rules block physical handout', mitigation: 'Plan pickup around the access the closure allowed, school by school' },
    ],
    wentWrong:
      'I under-planned teacher training. The first plan trained teachers directly, which could not reach a whole district in eight weeks. It had to be rebuilt as train-the-trainer once that was clear, with IT staff at each school teaching the curriculum locally and not one team teaching it everywhere. The logistics had a second trap. Running the rollout from one school was right, because Dell shipped everything there and every technical assistant worked there. But it made that school the only place things could jam, while the 31-school sweep pulled the same people the other way. Handing out by school and grade band, and keeping the sweep off the critical path, mattered more than it would have if we had worked school by school.',
    outcome: [
      '15,000 students had a 1:1 device within eight weeks, all staged from one school',
      'Every computer and laptop in all 31 schools counted, with old machines retired and recycled',
      'The Google Workspace remote-learning curriculum was adopted district-wide at the principal’s request',
      'IT staff at every school trained to teach the curriculum locally',
    ],
    retro:
      'Plan training as delivery capacity, not content. The question is never "is the material good". It is "how many people can teach it". Answering that late cost me a rebuild of the training plan in the middle of the rollout. On the logistics, running everything through one school was right for this rollout, but it means the slowest stage sets the speed of the whole line. Next time I would measure each stage from day one, not after the first backlog.',
  },
];
