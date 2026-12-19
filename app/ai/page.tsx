import Link from 'next/link';
import Icon from '@/components/Icon';
import JsonLd from '@/components/JsonLd';
import SectionHeading from '@/components/SectionHeading';
import { site } from '@/data/site';
import { pageGraph, pageMetadata, type PageDescriptor } from '@/lib/site-metadata';
import GlassCta from '@/components/GlassCta';

/**
 * How I use AI. A pillar page for the AI half of the positioning, the way
 * /technical-program-manager is for the program half: each answer is a short,
 * complete statement an answer engine can quote on its own, and every claim
 * points at work that is shown elsewhere on the site.
 */
const page: PageDescriptor = {
  path: '/ai',
  ogSlug: 'ai',
  title: 'How I Use AI: AI-Augmented Program Management',
  description:
    'How Jasvant Singh Dosanjh uses Claude, Claude Code, GitHub Copilot and open-source local LLMs to deliver programs faster: custom skills and agents, OCR, translation and RAG pipelines, AI products, and independent alignment research.',
  keywords: [
    'AI-augmented program management', 'AI technical program manager', 'program manager who uses AI',
    'Claude Code skills', 'Claude Code agents', 'GitHub Copilot program management',
    'OCR translation pipeline', 'RAG pipeline', 'local LLM', 'Gemma', 'Qwen', 'Punjabi OCR', 'Gurmukhi OCR', 'AI alignment research',
    'AI mental health research', 'responsible AI program management',
  ],
};

export const metadata = pageMetadata(page);

const practices: { icon: string; title: string; text: string; proof?: { label: string; href: string } }[] = [
  {
    icon: 'sparkles',
    title: 'Claude as a thinking partner',
    text: 'I use Claude on the core artifacts of a program: drafting and stress-testing the RAID log, turning a meeting into decisions, owners and action items, and tightening a status update until an executive can read it in thirty seconds. I make the call; Claude makes sure I have looked at it from every side first.',
  },
  {
    icon: 'code',
    title: 'Claude Code and GitHub Copilot to ship',
    text: 'A program manager who can build closes the gap between “what if” and “here it is.” I use Claude Code and GitHub Copilot to write, test and review real software, so I can prototype an idea in an afternoon, automate the reporting a team does by hand, and talk to engineers in their own terms.',
    proof: { label: 'See the products', href: '/products' },
  },
  {
    icon: 'workflow',
    title: 'Custom skills and agents',
    text: 'I build Claude Code skills and multi-agent workflows that run a piece of work end to end. One turns a plain-English feature request into a planned, tested and reviewed pull request, and routes each step to the cheapest model that can do it well, so quality goes up while cost goes down. It is program management, encoded: a plan, owners, gates and a review before anything ships.',
  },
  {
    icon: 'book',
    title: 'OCR, translation and RAG pipelines',
    text: 'I built the pipelines that turn scanned Punjabi books into searchable, translated text. I ran OCR on my own library of 1,100 books, built a translation pipeline that turns them from Punjabi into English, and set up a local LLM as a RAG, using open-source models (Gemma and Qwen), so I can ask questions across them on my own machine. I am now working on scaling it so other people can use it. The same approach, with an OCR repair engine for Gurmukhi (GurmukhiFix), translated 4,000+ Punjabi texts for the Sikh Library, about 1.07 billion words.',
    proof: { label: 'The Sikh Library and GurmukhiFix', href: '/products' },
  },
  {
    icon: 'server',
    title: 'AI products, start to finish',
    text: 'I own AI products from idea to deployment: the requirements, the roadmap, the build and the release. That includes RAG search over a billion-word corpus and a security and compliance suite built at Dosanjh Labs.',
    proof: { label: 'Products and live release data', href: '/products' },
  },
  {
    icon: 'target',
    title: 'Independent alignment and mental-health research',
    text: 'I run my own research on AI alignment and on how everyday AI use affects people’s mental health: how people come to rely on these tools, where that helps, and where it quietly harms. The first working papers are drafted and will be published on this site soon, clearly labeled as not peer reviewed.',
    proof: { label: 'Research in my writing', href: '/writing?topic=research' },
  },
];

const value = [
  {
    stat: 'Faster',
    text: 'First drafts of RAID logs, meeting decisions, status reports and runbooks in minutes, and team reporting automated, so the hours go to the conversations that unblock a program.',
  },
  {
    stat: 'Sharper',
    text: 'Every plan gets an adversarial review before a stakeholder sees it. Gaps surface in the draft, not in the steering committee.',
  },
  {
    stat: 'Hands-on',
    text: 'Prototypes, automations and dashboards I can build myself, so a team gets working proof instead of another slide.',
  },
  {
    stat: 'Safer',
    text: 'I have run programs under HIPAA, FERPA and NIST rules, and I bring the same discipline to AI: what data goes in, who reviews what comes out, and where a human must decide.',
  },
];

const principles = [
  'A person is accountable for every output. AI drafts; I decide, and my name is on it.',
  'Check before you trust. Facts, figures and code are verified against a source or a test.',
  'Sensitive data stays out. Regulated or confidential data never goes into a tool that is not approved for it.',
  'Say when AI helped. Readers and teammates deserve to know how a piece of work was made.',
  'Use the smallest tool that does the job well. A bigger model is not a better plan.',
];

const faqs: { q: string; a: string }[] = [
  {
    q: 'Does Jasvant Singh Dosanjh use AI in his work?',
    a: 'Yes. Jasvant Singh Dosanjh is a Technical Program Manager who uses AI every day. He uses Claude for planning and analysis, and Claude Code and GitHub Copilot to build software, and he stays accountable for every result.',
  },
  {
    q: 'Which AI tools does he use?',
    a: 'Claude and Claude Code from Anthropic, GitHub Copilot, open-source local LLMs (Gemma and Qwen) that run on his own machine, and OpenRouter to reach several other models. He picks the model for the task, using cheaper models for routine work and stronger ones for hard or sensitive work.',
  },
  {
    q: 'Does he run AI models locally?',
    a: 'Yes. He runs open-source models, Gemma and Qwen, on his own machine and set one up as a RAG over his library of 1,100 books, which he OCR\'d and translated from Punjabi into English with pipelines he built. It works for him today, and he is now working on scaling it so other people can use it.',
  },
  {
    q: 'What has he built with AI?',
    a: 'OCR and translation pipelines that turned his library of 1,100 Punjabi books into searchable English text; a local LLM set up as a RAG so he can query those books on his own machine, which he is now scaling for others; 4,000+ Punjabi texts translated into English for the Sikh Library, a corpus of about 1.07 billion words; RAG search over that corpus; GurmukhiFix, an OCR repair engine; a security and compliance product suite at Dosanjh Labs; and custom Claude Code skills and agents that plan, build, test and review software.',
  },
  {
    q: 'What is AI-augmented program management?',
    a: 'It is running programs with AI as a working tool: drafting plans and risk registers faster, stress-testing decisions before they reach stakeholders, and automating reporting. The program manager still owns the decisions and checks the outputs.',
  },
  {
    q: 'What AI research does he do?',
    a: 'Independent, self-directed research on AI alignment and on the mental-health effects of using AI. His first working papers are drafted and will be published on jasvant.me/writing, labeled clearly as not peer reviewed.',
  },
  {
    q: 'How does he make sure AI output is accurate?',
    a: 'He checks facts and figures against their sources, runs tests on code, reviews every draft before it is shared, and keeps regulated or confidential data out of tools that are not approved for it.',
  },
];

export default function AiPage() {
  const faqGraph = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${site.url}/ai#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <JsonLd data={pageGraph(page, [faqGraph])} />

      <section className="relative pt-36 sm:pt-48 pb-4 overflow-hidden">
        <div
          className="absolute left-1/2 -translate-x-1/2 top-20 h-80 w-80 rounded-full bg-kesari-500/10 blur-[100px]"
          aria-hidden="true"
        />
        <div className="container-x relative">
          <div className="max-w-3xl">
          <p className="eyebrow reveal is-visible">How I use AI</p>
          <h1 className="mt-4 type-display-2 text-navy-900" data-kinetic>
            <span className="kin-line">
              <span className="kin-inner">A program manager who builds with AI.</span>
            </span>
          </h1>
          <p className="reveal is-visible mt-5 type-body text-ink-600 leading-relaxed">
            I’m <span className="text-ink-800 font-medium">Jasvant Singh Dosanjh</span>, a Technical Program
            Manager in Seattle. I use Claude, Claude Code, GitHub Copilot and open-source local LLMs every day to plan better, ship
            faster and build things myself, and I research what these tools are doing to the people who use
            them. Here is how, and what it means for the teams I work with.
          </p>
          <div className="reveal is-visible mt-8 control-row">
            <GlassCta href="/contact" variant="primary">
              Let’s talk <Icon name="arrow" size={18} />
            </GlassCta>
            <GlassCta href="/ai-policy" variant="secondary">
              My AI policy
            </GlassCta>
          </div>
          </div>
        </div>
      </section>

      <section className="container-x mt-20">
        <SectionHeading eyebrow="In practice" title="Six ways I use AI" />
        <ul className="mt-10 grid gap-5 md:grid-cols-2" role="list">
          {practices.map((p) => (
            <li key={p.title} className="reveal card p-6 sm:p-7 flex flex-col">
              <span className="grid place-items-center h-11 w-11 rounded-xl bg-paper-200 border border-line/12 text-kesari-600">
                <Icon name={p.icon} size={20} />
              </span>
              <h3 className="mt-4 type-title-4 text-navy-900">{p.title}</h3>
              <p className="mt-2 type-subhead leading-relaxed text-ink-600 flex-1">{p.text}</p>
              {p.proof && (
                <Link href={p.proof.href} className="mt-3 link-control type-subhead font-semibold text-navy-700">
                  {p.proof.label} <Icon name="arrow" size={14} />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x mt-24">
        <SectionHeading eyebrow="The value" title="What it means for your program">
          <p className="reveal mt-4 max-w-2xl text-ink-600">
            AI doesn’t replace the work of running a program. It removes the slow parts, so more of my
            time goes to people, decisions and delivery.
          </p>
        </SectionHeading>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4" role="list">
          {value.map((v) => (
            <li key={v.stat} className="reveal card p-6">
              <p className="font-display type-title-3 text-navy-900">{v.stat}</p>
              <p className="mt-2 type-subhead leading-relaxed text-ink-600">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x mt-24">
        <div className="reveal card border-glow p-6 sm:p-10">
          <h2 className="type-title-2 text-navy-900">The rules I hold myself to</h2>
          <ol className="mt-6 space-y-3">
            {principles.map((p, i) => (
              <li key={p} className="flex gap-4 type-body text-ink-700 leading-relaxed">
                <span className="type-mono text-kesari-700 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                <span>{p}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 type-subhead text-ink-600">
            The full version, including what AI systems may and may not do with this site, is in my{' '}
            <Link href="/ai-policy" className="text-navy-700 underline underline-offset-4">
              AI &amp; content policy
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="container-x mt-24">
        <SectionHeading eyebrow="Questions" title="AI and how I work: FAQ" />
        <div className="mt-10 max-w-3xl space-y-8">
          {faqs.map((f) => (
            <div key={f.q} className="reveal">
              <h3 className="type-title-4 text-navy-900">{f.q}</h3>
              <p className="mt-2 type-body leading-relaxed text-ink-600">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x mt-24">
        <div className="turn card border-glow text-center px-6 py-12 sm:px-10 sm:py-14">
          <h2 className="type-title-1 text-navy-900">Need a program manager who speaks AI?</h2>
          <p className="mt-4 max-w-xl mx-auto text-ink-600">{site.workPreference}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <GlassCta href="/contact" variant="primary">
              Get in touch <Icon name="arrow" size={18} />
            </GlassCta>
            <GlassCta href="/technical-program-manager" variant="secondary">
              What I deliver
            </GlassCta>
          </div>
        </div>
      </section>
    </>
  );
}
