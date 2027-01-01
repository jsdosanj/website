import Link from 'next/link';
import BlogIndex from '@/components/BlogIndex';
import Icon from '@/components/Icon';
import Portrait from '@/components/Portrait';
import JsonLd from '@/components/JsonLd';
import SectionHeading from '@/components/SectionHeading';
import { posts as linkedinPosts } from '@/data/posts';
import { site } from '@/data/site';
import { pageGraph, pageMetadata, type PageDescriptor } from '@/lib/site-metadata';
import { categories, categoryById, essayBySlug, essays, FEATURED_SLUG } from './essays';
import GlassCta from '@/components/GlassCta';

const page: PageDescriptor = {
  path: '/writing',
  ogSlug: 'blog',
  title: 'Writing: Research, Tech, Religion & Philosophy',
  description:
    'Writing by Jasvant Singh Dosanjh: independent research on Sikh thought, AI alignment and AI’s mental-health effects, plus essays on tech, security, Sikhi, philosophy and life.',
  keywords: [
    'Jasvant Dosanjh blog', 'Jasvant Singh Dosanjh writing', 'AI alignment research',
    'AI and mental health', 'Sikh studies', 'Gurbani', 'katha', 'local AI', 'AI security essays', 'Sikhi essays', 'Sikh philosophy',
    'technology and religion', 'program management blog', 'independent AI research',
  ],
};

export const metadata = pageMetadata(page);

export default function Blog() {
  const postsUrl = `${site.socials.linkedin}/recent-activity/all/`;
  // The pinned piece leads the page; the newest essay stands in if the slug is ever removed.
  const latest = essayBySlug(FEATURED_SLUG) ?? essays[0];
  const counts = Object.fromEntries(categories.map((c) => [c.id, essays.filter((e) => e.category === c.id).length]));

  // The Blog node every post's `isPartOf` points at, with its posts listed so
  // a crawler that lands here sees the whole body of work under one author.
  const blog = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${site.url}/writing#writing`,
    url: `${site.url}/writing`,
    name: `${site.founder}: Writing`,
    description: page.description,
    inLanguage: 'en',
    author: { '@id': `${site.url}/#person` },
    publisher: { '@id': `${site.url}/#person` },
    about: categories.map((c) => ({ '@type': 'Thing', name: c.label, description: c.description })),
    blogPost: essays.map((e) => ({
      '@type': e.category === 'research' ? 'ScholarlyArticle' : 'BlogPosting',
      '@id': `${site.url}/writing/${e.slug}#article`,
      headline: e.title,
      url: `${site.url}/writing/${e.slug}`,
      datePublished: e.published,
      articleSection: categoryById(e.category).label,
      author: { '@id': `${site.url}/#person` },
    })),
  };

  return (
    <>
      <JsonLd data={pageGraph(page, [blog])} />

      {/* ===================== HERO ===================== */}
      <section className="relative pt-36 sm:pt-48 pb-4 overflow-hidden">
        <div
          className="absolute left-1/2 -translate-x-1/2 top-20 h-80 w-80 rounded-full bg-kesari-500/10 blur-[100px]"
          aria-hidden="true"
        />
        <div className="container-x relative">
          <p className="reveal is-visible eyebrow">Writing</p>
          <h1 className="mt-4 type-display-2 text-navy-900 max-w-4xl" data-kinetic>
            <span className="kin-line">
              <span className="kin-inner">Research, essays &amp; notes on tech, faith and ideas</span>
            </span>
          </h1>
          <p className="reveal mt-5 max-w-2xl text-ink-600 leading-relaxed">
            Independent papers on Sikh thought and scripture, AI alignment and how AI affects mental
            health, essays on technology and security, and writing on Sikhi, philosophy and life. Every post shows its
            sources.
          </p>
          <div className="reveal mt-6 control-row">
            <GlassCta href="/feed.xml" variant="secondary">
              Subscribe via RSS
            </GlassCta>
            <Link href="/ai-policy#how-i-use-ai" className="btn btn-quiet">
              How I use AI in my writing <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===================== LATEST ===================== */}
      {latest && (
        <section className="container-x mt-14" aria-labelledby="latest-heading">
          <h2 id="latest-heading" className="sr-only">Featured</h2>
          <Link
            href={`/writing/${latest.slug}`}
            className="reveal group block card card-hover border-glow overflow-hidden btn-press"
          >
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_16rem]">
              <div className="p-6 sm:p-10">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="eyebrow">Featured · {latest.kind ?? categoryById(latest.category).label}</span>
                  <span className="type-mono-sm text-ink-500">
                    <time dateTime={latest.published}>{latest.date}</time>
                  </span>
                </span>
                <p className="mt-4 type-title-1 text-navy-900 group-hover:text-kesari-700 transition-colors">
                  {latest.title}
                </p>
                <p className="mt-4 max-w-2xl type-body text-ink-600 leading-relaxed">{latest.dek}</p>
                <span className="mt-6 link-control type-subhead font-semibold text-navy-700">
                  Read the {latest.category === 'research' ? 'paper' : 'post'} <Icon name="arrow" size={16} />
                </span>
              </div>
              <div
                className="hidden md:grid place-items-center bg-gradient-to-br from-navy-800 to-navy-950 text-kesari-400 gurmukhi type-display-1"
                aria-hidden="true"
                lang="pa"
              >
                ੴ
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* ===================== ALL WRITING ===================== */}
      {/* Papers and posts in one list: research is a topic like any other. */}
      <section id="all" className="container-x mt-20 scroll-mt-28">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem] gap-10 xl:gap-16 items-start">
          <div className="max-w-3xl">
            <h2 id="posts" className="reveal type-title-1 text-navy-900 scroll-mt-28">Papers &amp; posts</h2>
            <p className="mt-3 type-subhead text-ink-600 leading-relaxed">
              Everything in one place, newest first. Filter by topic to see only research, or only posts.
            </p>
            <div className="mt-6">
              <BlogIndex
                items={essays.map((e) => ({ ...e, categoryLabel: e.kind ?? categoryById(e.category).label }))}
                topics={categories.map((c) => ({ id: c.id, label: c.label, count: counts[c.id] ?? 0 }))}
              />
            </div>
          </div>

          <aside className="sticky top-28 space-y-6" aria-label="About the author">
            <div className="hidden lg:block overflow-hidden rounded-3xl border border-paper-400">
              <Portrait
                src="/images/beyond-tudor.webp"
                alt="Jasvant smiling in a violet turban and saffron shawl in front of a half-timbered house"
                className="aspect-[3/4]"
                focus="50% 50%"
                sizes="22rem"
              />
            </div>
            <div>
              <p className="font-display type-title-4 text-navy-900">Jasvant Singh Dosanjh</p>
              <p className="mt-1 type-subhead text-ink-600">
                Technical Program Manager in Seattle. I build with AI every day, research what it does to
                people, and write about technology, Sikhi and the questions in between.
              </p>
              <div className="mt-1 control-row">
              <Link href="/about" className="link-control type-subhead font-semibold text-navy-700">
                More about me <Icon name="arrow" size={16} />
              </Link>
              <Link href="/ai" className="link-control type-subhead font-semibold text-navy-700">
                How I use AI <Icon name="arrow" size={16} />
              </Link>
              </div>
            </div>
            <div className="card p-5">
              <p className="type-label text-kesari-700">Research standards</p>
              <p className="mt-2 type-footnote text-ink-600 leading-relaxed">
                Research posts are independent working papers. They state
                their methods and limits, and they link every source. Corrections are dated and noted
                in the post. Each paper is also archived on Zenodo with a DOI, so it can be cited.
              </p>
              <a
                href={site.socials.zenodo}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 link-control type-subhead font-medium text-navy-700 underline underline-offset-4"
              >
                All papers on Zenodo
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* ===================== TOPICS ===================== */}
      <section className="container-x mt-24" aria-labelledby="topics-heading">
        <div className="reveal">
          <p className="eyebrow">Topics</p>
          <h2 id="topics-heading" className="mt-3 type-title-1 text-navy-900">What I write about</h2>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3" role="list">
          {categories.map((c) => (
            <li key={c.id} className="reveal">
              <a href={`/writing?topic=${c.id}#posts`} className="group card card-hover p-6 h-full flex flex-col btn-press">
                <span className="flex items-center justify-between gap-3">
                  <span className="type-title-4 text-navy-900 group-hover:text-kesari-700 transition-colors">
                    {c.label}
                  </span>
                  <span className="type-mono-sm text-ink-500">
                    {counts[c.id] ? `${counts[c.id]} ${counts[c.id] === 1 ? 'post' : 'posts'}` : 'Coming soon'}
                  </span>
                </span>
                <span className="mt-3 type-subhead text-ink-600 leading-relaxed">{c.description}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* ===================== LINKEDIN POSTS ===================== */}
      <section className="container-x mt-24">
        <SectionHeading eyebrow="From LinkedIn" title="More short-form posts">
          <p className="reveal mt-4 max-w-2xl text-ink-600 leading-relaxed">
            I share most of my day-to-day thinking on LinkedIn, from AI and cybersecurity to heritage
            and seva. Here are a few recent ones.
          </p>
        </SectionHeading>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {linkedinPosts.map((p) => (
            <a
              key={p.url}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal card card-hover border-glow p-6 flex flex-col group btn-press"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="type-label text-kesari-700">{p.category}</span>
                <span className="type-mono-sm text-ink-500">{p.date}</span>
              </div>
              <h3 className="mt-3 font-display type-body font-semibold text-navy-900 group-hover:text-kesari-700 transition-colors">
                {p.title}
              </h3>
              <p className="mt-3 type-subhead leading-relaxed text-ink-600 flex-1">{p.excerpt}</p>
              <div className="mt-5 flex flex-wrap items-center gap-1.5">
                {p.tags.map((t) => (
                  <span key={t} className="type-mono-sm text-ink-600 border border-line/12 rounded-md px-2 py-1">
                    {t}
                  </span>
                ))}
                <span className="ml-auto link-control type-subhead font-medium text-kesari-700">
                  <Icon name="linkedin" size={14} /> Read
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="reveal mt-10 text-center">
          <GlassCta href={postsUrl} newTab>
            <Icon name="linkedin" size={18} /> See all my posts on LinkedIn <Icon name="arrow" size={18} />
          </GlassCta>
        </div>
      </section>
    </>
  );
}
