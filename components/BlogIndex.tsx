'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import GlassCta from '@/components/GlassCta';

type Item = {
  slug: string;
  title: string;
  date: string;
  published: string;
  dek: string;
  category: string;
  categoryLabel: string;
};

type Topic = { id: string; label: string; count: number };

/**
 * The filterable post list on /writing.
 *
 * The server renders every post, so with JavaScript off (and for crawlers) the
 * full list is in the HTML. The filter is a row of toggle buttons rather than
 * tabs: it narrows one list rather than swapping between panels. The chosen
 * topic is mirrored into `?topic=` so a filtered view can be linked to, and
 * the topic cards further down the page link in the same way.
 *
 * Items are deliberately not `.reveal`: an element revealed on scroll while
 * filtered out is measured at zero size and can stick at opacity 0.
 */
export default function BlogIndex({ items, topics }: { items: Item[]; topics: Topic[] }) {
  const [active, setActive] = useState('all');

  useEffect(() => {
    const read = () => {
      const t = new URLSearchParams(window.location.search).get('topic');
      setActive(t && topics.some((x) => x.id === t) ? t : 'all');
    };
    read();
    window.addEventListener('popstate', read);
    return () => window.removeEventListener('popstate', read);
  }, [topics]);

  const choose = (id: string) => {
    setActive(id);
    const url = new URL(window.location.href);
    if (id === 'all') url.searchParams.delete('topic');
    else url.searchParams.set('topic', id);
    window.history.replaceState(null, '', url);
  };

  const shown = active === 'all' ? items : items.filter((i) => i.category === active);
  const activeLabel = topics.find((t) => t.id === active)?.label;

  return (
    <div>
      <div role="group" aria-label="Filter writing by topic" className="flex flex-wrap gap-1.5">
        {[{ id: 'all', label: 'All', count: items.length }, ...topics].map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={active === t.id}
            onClick={() => choose(t.id)}
            className="tab-btn"
          >
            {t.label} <span className="text-ink-500">{t.count}</span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {active === 'all' ? `Showing all ${shown.length} posts` : `Showing ${shown.length} ${activeLabel} posts`}
      </p>

      {shown.length > 0 ? (
        <ul className="mt-6 space-y-5" role="list">
          {shown.map((p) => (
            <li key={p.slug}>
              <Link href={`/writing/${p.slug}`} className="group block card card-hover border-glow p-6 btn-press">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="type-label text-kesari-700">{p.categoryLabel}</span>
                  <span className="type-mono-sm text-ink-500">
                    <time dateTime={p.published}>{p.date}</time>
                  </span>
                  {p.category === 'research' && <span className="chip chip-recovered">Not peer reviewed</span>}
                </span>
                <h3 className="mt-2 type-title-3 text-navy-900 group-hover:text-kesari-700 transition-colors">
                  {p.title}
                </h3>
                <p className="mt-3 type-subhead text-ink-600">{p.dek}</p>
                <span className="mt-4 link-control type-subhead font-semibold text-navy-700">
                  Read the {p.category === 'research' ? 'paper' : 'post'} <Icon name="arrow" size={16} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 card p-6 sm:p-8">
          <p className="type-title-4 text-navy-900">Nothing under {activeLabel} yet.</p>
          <p className="mt-2 type-subhead text-ink-600 leading-relaxed">
            The first pieces are being written now. Subscribe to the RSS feed and they will reach you the
            day they go up.
          </p>
          <div className="mt-4 control-row">
            <GlassCta href="/feed.xml" variant="secondary">
              Subscribe via RSS
            </GlassCta>
            <button type="button" onClick={() => choose('all')} className="btn btn-quiet">
              Show all posts
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
