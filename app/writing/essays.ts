// On-site writing — newest first. The index page, each post's metadata, the
// RSS feed and the sitemap all read from here, so a title or dek can only be
// written once.

/**
 * The five shelves the blog is organised into.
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
      'Independent papers on Sikh thought and scripture, AI alignment, and the mental-health effects of AI use. Methods and sources are shown so you can check them.',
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
  /** Zenodo concept DOI for a research paper (resolves to its latest version). */
  doi?: string;
};

export const essays: Essay[] = [
  {
    slug: 'who-speaks-in-na-ham-hindu',
    title: 'Who Speaks in ਨਾ ਹਮ ਹਿੰਦੂ ਨ ਮੁਸਲਮਾਨ? A Response to Sanu (2026)',
    date: 'January 1, 2027',
    published: '2027-01-01',
    dek: 'A response to Sanu (2026): the heading, the Faridkot ṭīkā and earlier scholarship place “We are neither Hindu nor Muslim” (Ang 1136) with Guru Arjan, and sources before 1849 show a distinct and sovereign Sikh Panth.',
    category: 'research',
    kind: 'Response paper',
    doi: '10.5281/zenodo.25874473',
  },
  {
    slug: 'the-pen-and-the-grace',
    title: 'The Pen and the Grace',
    date: 'December 19, 2026',
    published: '2026-12-19',
    dek: 'Karam in Gurbani: one spelling for deed and for grace, the field and the seed, who writes the ledger, golden chains, the rewritten forehead, and the realm of grace.',
    category: 'research',
    doi: '10.5281/zenodo.25873234',
  },
  {
    slug: 'the-taste-of-the-name',
    title: 'The Taste of the Name',
    date: 'December 19, 2026',
    published: '2026-12-19',
    dek: 'Ras, kirtan and naam simran: the tenth rasa, Bhai Gurdas’s tasteless stone, rāg and refrain, Bhai Randhir Singh, and what research on music can and cannot explain.',
    category: 'research',
    doi: '10.5281/zenodo.25873236',
  },
  {
    slug: 'the-nectar-within',
    title: 'The Nectar Within',
    date: 'December 19, 2026',
    published: '2026-12-19',
    dek: 'Amrit in Gurbani and in khande dī pāhul: the myth the Gurus set aside, the Word they put in its place, the dyer’s mordant, and how ceremony and grace fit together.',
    category: 'research',
    doi: '10.5281/zenodo.25873240',
  },
  {
    slug: 'breath-by-breath',
    title: 'Breath by Breath',
    date: 'December 19, 2026',
    published: '2026-12-19',
    dek: 'Naam simran in Gurbani, Bhai Gurdas and Bhai Randhir Singh, and what research on breathing and mantra can and cannot show.',
    category: 'research',
    doi: '10.5281/zenodo.25873242',
  },
  {
    slug: 'the-eight-treasures',
    title: 'The Eight Treasures',
    date: 'December 19, 2026',
    published: '2026-12-19',
    dek: 'The four classical aims of life in Gurbani, and the four further treasures it names: knowledge, love, the Name and human birth.',
    category: 'research',
    doi: '10.5281/zenodo.25873246',
  },
  {
    slug: 'the-discerning-mind',
    title: 'The Discerning Mind',
    date: 'December 19, 2026',
    published: '2026-12-19',
    dek: 'Bibek in Gurbani, the rahitnamas and the langar: how discernment of the mind became a rule of the kitchen, and why it must never become pride.',
    category: 'research',
    doi: '10.5281/zenodo.25873250',
  },
  {
    slug: 'the-hidden-jewel',
    title: 'The Hidden Jewel',
    date: 'December 19, 2026',
    published: '2026-12-19',
    dek: 'A close reading of Guru Ram Das’s Sorath hymn (Angs 607–608): eating the uneatable, the arrows of love, a gift you must keep asking for, and why the taste cannot be told but the jewel cannot be hidden.',
    category: 'research',
    doi: '10.5281/zenodo.25873254',
  },
  {
    slug: 'the-form-of-the-formless',
    title: 'The Form of the Formless',
    date: 'December 19, 2026',
    published: '2026-12-19',
    dek: 'Nirgun and sargun in Gurbani: why the Gurus refuse to choose between God without qualities and God with them, Bhai Gurdas’s garland and its fragrance, and whether bowing to the Guru Granth Sahib is idolatry.',
    category: 'research',
    doi: '10.5281/zenodo.25873258',
  },
  {
    slug: 'a-lamp-lit-from-a-lamp',
    title: 'A Lamp Lit from a Lamp',
    date: 'December 19, 2026',
    published: '2026-12-19',
    dek: 'Satguru and guruship in Gurbani: what the Bhatts, Satta and Balvand, and Bhai Gurdas say about one light in ten bodies, why the Gurus waited for the seat, and how it passed to the Word.',
    category: 'research',
    doi: '10.5281/zenodo.25873260',
  },
  {
    slug: 'priceless-hands',
    title: 'Priceless Hands',
    date: 'December 19, 2026',
    published: '2026-12-19',
    dek: 'Sevā in Giani Mal Singh’s Katha Praman Sagar: why service needs a humble mind and also makes one, the nine kinds of service and their proof-texts, and what research on volunteering can and cannot say.',
    category: 'research',
    doi: '10.5281/zenodo.25873268',
  },
  {
    slug: 'ghee-and-sugar',
    title: 'Ghee and Sugar',
    date: 'December 19, 2026',
    published: '2026-12-19',
    dek: 'Bhagti in Giani Mal Singh’s Katha Praman Sagar: why devotion is asked of everyone, Guru Hargobind’s parable of knowledge as ghee and devotion as sugar, and how nine inherited forms of devotion become one.',
    category: 'research',
    doi: '10.5281/zenodo.25873271',
  },
  {
    slug: 'the-ocean-in-the-pot',
    title: 'The Ocean in the Pot',
    date: 'December 19, 2026',
    published: '2026-12-19',
    dek: 'Grihast in Giani Mal Singh’s Katha Praman Sagar: how Gurbani answers the four stages of life, why it keeps renunciation but moves it inside the home, and what the Lāvāṅ ask of a marriage.',
    category: 'research',
    doi: '10.5281/zenodo.25873275',
  },
  {
    slug: 'before-the-first-step',
    title: 'Before the First Step',
    date: 'December 19, 2026',
    published: '2026-12-19',
    dek: 'Kirpā and effort in Giani Mal Singh’s Katha Praman Sagar: four channels of grace, two grades of it, and Gurbani’s answer to the old puzzle of grace and effort, a prayer to be made to try.',
    category: 'research',
    doi: '10.5281/zenodo.25873281',
  },
  {
    slug: 'the-double-search',
    title: 'The Double Search',
    date: 'December 19, 2026',
    published: '2026-12-19',
    dek: 'Khoj, discovery and the seeker in Giani Mal Singh’s Katha Praman Sagar: why the Sikh searches twice, for a living and for life’s aim, and why the seeker grows while the debater perishes.',
    category: 'research',
    doi: '10.5281/zenodo.25873285',
  },
  {
    slug: 'healing-trauma-with-sikhi-and-psychology',
    title: 'Healing Trauma with Sikhi and Psychology',
    date: 'December 5, 2026',
    published: '2026-12-05',
    dek: 'A research proposal: how pairing Acceptance and Commitment Therapy with Simran, supporting Seva as freely chosen service, and partnering with gurdwaras could help Sikhs heal from trauma and grief.',
    category: 'research',
    kind: 'Research proposal',
    doi: '10.5281/zenodo.25873945',
  },
  {
    slug: 'beyond-the-book',
    title: 'Beyond the Book',
    date: 'December 2, 2026',
    published: '2026-12-02',
    dek: 'Viddiā, sahaj, and the measure of knowledge in Giani Mal Singh’s Katha Praman Sagar: a close reading of how the Sikh katha tradition judges learning by what it does to the knower.',
    category: 'research',
    doi: '10.5281/zenodo.25873287',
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

/** The piece pinned at the top of /writing. Falls back to the newest if the slug goes missing. */
export const FEATURED_SLUG = 'healing-trauma-with-sikhi-and-psychology';
