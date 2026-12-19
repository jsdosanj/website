// On-site writing — newest first. The index page, each post's metadata, the
// RSS feed and the sitemap all read from here, so a title or dek can only be
// written once.

/**
 * The five shelves the blog is organised into. Research is held to a different
 * standard of disclosure than the rest: everything filed there is a working
 * paper that has not been peer reviewed, and the post itself says so.
 */
export type CategoryId = 'research' | 'tech' | 'religion' | 'philosophy' | 'general';

export type Category = {
  id: CategoryId;
  label: string;
  /** One sentence, shown on the index and quoted by answer engines. */
  description: string;
};

export const categories: Category[] = [
  {
    id: 'research',
    label: 'Research',
    description:
      'Independent papers on Sikh thought and scripture, AI alignment, and the mental-health effects of AI use. Not peer reviewed; methods and sources are shown so you can check them.',
  },
  {
    id: 'tech',
    label: 'Tech',
    description:
      'AI, security, compliance and the craft of building local-first software people can trust, from someone who ships it.',
  },
  {
    id: 'religion',
    label: 'Religion',
    description:
      'Sikhi, Gurbani and heritage preservation, written from years of parchar (teaching) and seva (service).',
  },
  {
    id: 'philosophy',
    label: 'Philosophy',
    description:
      'Ethics, meaning and what responsibility looks like when the tools start thinking alongside us.',
  },
  {
    id: 'general',
    label: 'General',
    description: 'Everything else: lessons from work and life, notes from the road, and things worth sharing.',
  },
];

export const categoryById = (id: CategoryId) => categories.find((c) => c.id === id)!;

export type Essay = {
  slug: string;
  title: string;
  date: string;
  /** ISO date, for <article datePublished> and the Article JSON-LD. */
  published: string;
  dek: string;
  category: CategoryId;
  /** What kind of paper it is, shown in place of the category label (e.g. 'Research proposal'). */
  kind?: string;
};

export const essays: Essay[] = [
  {
    slug: 'healing-trauma-with-sikhi-and-psychology',
    title: 'Healing Trauma with Sikhi and Psychology',
    date: 'December 5, 2026',
    published: '2026-12-05',
    dek: 'A research proposal: how pairing Acceptance and Commitment Therapy with Simran, supporting Seva as freely chosen service, and partnering with gurdwaras could help Sikhs heal from trauma and grief.',
    category: 'research',
    kind: 'Research proposal',
  },
  {
    slug: 'beyond-the-book',
    title: 'Beyond the Book',
    date: 'December 2, 2026',
    published: '2026-12-02',
    dek: 'Viddiā, sahaj, and the measure of knowledge in Giani Mal Singh’s Katha Praman Sagar: a close reading of how the Sikh katha tradition judges learning by what it does to the knower.',
    category: 'research',
  },
  {
    slug: 'the-ai-race-just-fractured',
    title: 'The AI race just fractured, and the US did it to itself',
    date: 'June 22, 2026',
    published: '2026-06-22',
    dek: 'The US banned its own best models, Japan matched frontier benchmarks without a single frontier model, and China’s open-weight stack is closing fast. The AI landscape from two weeks ago is already gone.',
    category: 'tech',
  },
  {
    slug: 'the-future-of-ai-runs-on-your-device',
    title: 'AI just became a single point of failure, and the fix is local',
    date: 'June 13, 2026',
    published: '2026-06-13',
    dek: 'The U.S. government switched off the most powerful AI model on Earth overnight. Here’s why that’s the strongest argument yet for running AI you actually own.',
    category: 'tech',
  },
];

export const essayBySlug = (slug: string) => essays.find((e) => e.slug === slug);
