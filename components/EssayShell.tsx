import Link from 'next/link';
import Icon from './Icon';
import { categoryById, essayBySlug } from '@/app/writing/essays';

/**
 * Shared frame for a long-form essay: back link, header, the prose measure,
 * and the sources card. The title, dek and date come from the essays manifest
 * rather than being retyped here, so the index and the post can't disagree.
 *
 * Measure is 72ch. The HIG's guidance on reading length maps to roughly
 * 50–75 characters per line; 72 is the top of that, which suits a technical
 * essay with long proper nouns in it.
 */
export default function EssayShell({
  slug,
  sources,
  children,
}: {
  slug: string;
  /** Link list for the Sources card. Papers that carry a formal reference
   *  list in their body leave it out, and the card is not drawn. */
  sources?: { label: string; href: string }[];
  children: React.ReactNode;
}) {
  const essay = essayBySlug(slug);
  if (!essay) return null;
  const category = categoryById(essay.category);

  return (
    <article className="container-x relative pt-32 sm:pt-40 pb-24">
      <div
        className="absolute left-1/2 -translate-x-1/2 top-20 h-72 w-72 rounded-full bg-kesari-500/10 blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-[72ch] mx-auto">
        <Link href="/writing" className="link-control type-subhead font-medium text-ink-600 hover:text-navy-900 btn-press">
          <span className="rotate-180 inline-flex">
            <Icon name="arrow" size={15} />
          </span>{' '}
          All writing
        </Link>
      </div>

      <header className="relative max-w-[72ch] mx-auto mt-8 reveal is-visible">
        <p className="eyebrow">{essay.kind ?? category.label}</p>
        <h1 className="mt-4 type-display-2 text-navy-900">{essay.title}</h1>
        <p className="mt-6 type-title-4 font-normal text-ink-700">{essay.dek}</p>
        <p className="mt-6 type-subhead text-ink-500">
          By{' '}
          <Link href="/about" rel="author" className="text-navy-700 underline underline-offset-4">
            Jasvant Singh Dosanjh
          </Link>{' '}
          · <time dateTime={essay.published}>{essay.date}</time>
        </p>
        {essay.category === 'research' && (
          <p className="mt-5 rounded-xl border border-status-amber/30 bg-status-amber-bg px-4 py-3 type-subhead text-ink-700">
            {essay.kind === 'Research proposal' ? (
              <>
                <strong className="text-navy-900">Research proposal, not peer reviewed.</strong> It proposes a
                model and a study that have not yet been tested. Check the sources below before citing it.
              </>
            ) : essay.kind === 'Independent research' ? (
              <>
                <strong className="text-navy-900">Independent research, not peer-reviewed.</strong> Treat the
                findings as provisional and check the sources below before citing them.
              </>
            ) : (
              <>
                <strong className="text-navy-900">Working paper, not peer reviewed.</strong> This is independent
                research. Treat the findings as provisional and check the sources below before citing them.
              </>
            )}
          </p>
        )}
        <div className="mt-8 hairline" />
      </header>

      <div className="prose-jsd relative max-w-[72ch] mx-auto mt-10">{children}</div>

      <div className="relative max-w-[72ch] mx-auto mt-16">
        {sources && sources.length > 0 && (
        <div className="card border-glow p-6 sm:p-8">
          <h2 className="eyebrow">Sources</h2>
          <ul className="mt-4" role="list">
            {sources.map((s) => (
              <li key={s.href} className="flex gap-2.5 type-subhead leading-relaxed text-ink-600">
                <span className="mt-[1.2rem] h-1 w-1 rounded-full bg-kesari-500/70 shrink-0" aria-hidden="true" />
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-control py-2.5 text-navy-700 hover:underline underline-offset-4 break-words min-w-0"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        )}
        <p className="mt-6 type-footnote text-ink-500">
          Written by me. I may use AI tools for research, drafting help and proofreading; I check every
          claim and I am accountable for all of it.{' '}
          <Link href="/ai-policy#how-i-use-ai" className="text-navy-700 underline underline-offset-4">
            How I use AI in my writing
          </Link>
          .
        </p>
      </div>
    </article>
  );
}
