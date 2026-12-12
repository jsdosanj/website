import { Fragment } from 'react';

/**
 * Building blocks shared by the research papers on Sikh thought: a scripture
 * quotation set as Gurmukhi, transliteration, English and citation, and an
 * inline term with its Gurmukhi beside it, plus the contents card and key-terms
 * glossary every paper carries. Quotation styles live in globals.css under
 * `.prose-jsd .gq` and `.prose-jsd .term`.
 */

/** Lines joined with <br>, as the source sets multi-line verses. */
const lines = (ls: string[]) => ls.map((l, i) => (
  <Fragment key={i}>
    {i > 0 && <br />}
    {l}
  </Fragment>
));

/**
 * A scripture quotation: Gurmukhi, transliteration, English, citation. Prose
 * quoted from a commentary may leave out the transliteration.
 */
export function Q({ gu, tl, en, cite }: { gu: string[]; tl?: string[]; en: React.ReactNode; cite: React.ReactNode }) {
  return (
    <figure className="gq">
      <p className="gq-gu gurmukhi" lang="pa">{lines(gu)}</p>
      {tl && <p className="gq-tl" lang="pa-Latn">{lines(tl)}</p>}
      <p className="gq-en">{en}</p>
      <figcaption>{cite}</figcaption>
    </figure>
  );
}

/** A transliterated term followed by its Gurmukhi. */
export function K({ children, g }: { children: React.ReactNode; g: string }) {
  return (
    <span className="term">
      {children}{' '}
      <b className="gurmukhi" lang="pa">{g}</b>
    </span>
  );
}

/** The contents card under a paper's abstract: [anchor id, label] pairs. */
export function Contents({ items }: { items: [string, string][] }) {
  return (
    <nav aria-label="Sections" className="card p-5 sm:p-6 my-10">
      <p className="eyebrow !mb-2">Contents</p>
      <ol className="grid sm:grid-cols-2 gap-x-6" role="list">
        {items.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`} className="link-control !no-underline">{label}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** A glossary of the paper's key terms: Gurmukhi, transliteration, meaning. */
export function KeyTerms({ terms }: { terms: [string, string, React.ReactNode][] }) {
  return (
    <figure className="my-10 border-t-2 border-kesari-500">
      <figcaption className="mt-3 mb-4 type-subhead text-ink-600">Key terms</figcaption>
      <dl className="grid sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] border-t border-navy-800/12 text-[0.92rem] leading-snug">
        {terms.map(([g, t, en]) => (
          <Fragment key={t}>
            <dt className="pt-3 sm:p-3 sm:border-b border-navy-800/12">
              <b className="gurmukhi font-medium text-navy-900" lang="pa">{g}</b>{' '}
              <i className="text-ink-700">{t}</i>
            </dt>
            <dd className="!m-0 pb-3 sm:p-3 border-b border-navy-800/12 text-ink-800">{en}</dd>
          </Fragment>
        ))}
      </dl>
    </figure>
  );
}
