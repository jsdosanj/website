import Link from 'next/link';
import Icon from '@/components/Icon';
import JsonLd from '@/components/JsonLd';
import { resumeAsOf, resumeEducation, resumeExperience, resumeLeadership, resumeSkills } from '@/data/resume';
import { site } from '@/data/site';
import { pageGraph, pageMetadata, type PageDescriptor } from '@/lib/site-metadata';
import PrintButton from './PrintButton';

/**
 * The web résumé. It renders data/resume.ts, which is the current PDF's text
 * word for word (without the phone number and email: the site lists neither,
 * and points people to the contact form). The PDF download stays alongside it.
 */
const page: PageDescriptor = {
  path: '/resume',
  ogSlug: 'resume',
  title: 'Résumé',
  description: `The live web résumé of ${site.founder}. ${site.positioning}`,
  keywords: ['resume', 'CV', 'Technical Program Manager resume', 'TPM resume', 'program manager CV', 'printable resume'],
};

export const metadata = pageMetadata(page);

export default function Resume() {
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${site.url}/resume#profilepage`,
    name: `${site.founder}: Résumé`,
    mainEntity: { '@id': `${site.url}/#person` },
  };

  return (
    <>
      <JsonLd data={pageGraph(page, [profile])} />

      <section className="resume-shell container-x pt-32 sm:pt-40 pb-20">
        {/* Screen-only controls */}
        <div className="no-print reveal is-visible flex flex-wrap items-end justify-between gap-4 max-w-[62rem] mx-auto mb-8">
          <div>
            <p className="eyebrow">Résumé</p>
            <h1 className="mt-3 type-title-1 font-bold text-navy-900" data-kinetic>
              <span className="kin-line"><span className="kin-inner">Résumé</span></span>
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <PrintButton />
          </div>
        </div>

        {/* PDF download — same content, 2-page ATS layout */}
        <div className="no-print reveal max-w-[62rem] mx-auto mb-8">
          <p className="type-label font-semibold text-ink-500 mb-2.5">Prefer the PDF?</p>
          <div className="flex flex-wrap gap-1.5">
            {site.resumes.map((r) => (
              <a key={r.href} href={r.href} download className="tab-btn">
                <span className="text-ink-400" aria-hidden="true">#</span> {r.short}
                <Icon name="download" size={13} className="inline ml-1 -mt-0.5" />
              </a>
            ))}
          </div>
        </div>

        {/* The résumé document itself: the PDF's text, section for section. */}
        <article className="resume-doc max-w-[62rem] mx-auto card border-glow p-8 sm:p-12">
          <header className="pb-8 hairline">
            <h2 className="type-title-2 font-bold text-navy-900">{site.founder}</h2>
            <p className="mt-3 type-subhead">
              <Link href="/contact" className="link-control text-navy-700 hover:underline underline-offset-4">
                {site.url.replace('https://', '')}
              </Link>
              <span className="no-print text-ink-500"> · To get in touch, use the contact form.</span>
            </p>
          </header>

          <section className="py-8 hairline">
            <h3 className="eyebrow">Professional Experience</h3>
            <div className="mt-5 space-y-6">
              {resumeExperience.map((r) => (
                <div key={r.role + r.dates} className="resume-entry">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="font-display type-callout font-semibold text-navy-900">{r.role}</h4>
                    <span className="type-mono-sm text-ink-500 shrink-0">{r.dates}</span>
                  </div>
                  <ul className="mt-2 space-y-1.5" role="list">
                    {r.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5 type-subhead text-ink-600 leading-relaxed">
                        <span className="mt-1.5 h-1 w-1 rounded-full bg-navy-600 shrink-0" aria-hidden="true" />
                        <span className="min-w-0">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {(
            [
              ['Education', resumeEducation],
              ['Leadership', resumeLeadership],
              ['Skills', resumeSkills],
            ] as const
          ).map(([heading, items], i) => (
            <section key={heading} className={i < 2 ? 'py-8 hairline' : 'pt-8'}>
              <h3 className="eyebrow">{heading}</h3>
              <ul className="mt-5 space-y-2" role="list">
                {items.map((t) => {
                  // Skills lines lead with a label ("Security & Compliance: …"); set it in bold.
                  const cut = heading === 'Skills' ? t.indexOf(':') : -1;
                  return (
                    <li key={t} className="flex gap-2.5 type-subhead text-ink-600 leading-relaxed">
                      <span className="mt-1.5 h-1 w-1 rounded-full bg-navy-600 shrink-0" aria-hidden="true" />
                      <span className="min-w-0">
                        {cut > 0 ? (
                          <>
                            <strong className="text-navy-900">{t.slice(0, cut + 1)}</strong>
                            {t.slice(cut + 1)}
                          </>
                        ) : (
                          t
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </article>

        <p className="no-print reveal mt-8 text-center type-caption text-ink-500 max-w-[62rem] mx-auto">
          This page carries the same text as the PDF above, current as of {resumeAsOf}.
        </p>
      </section>
    </>
  );
}
