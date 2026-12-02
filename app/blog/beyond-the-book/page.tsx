import { Fragment } from 'react';
import EssayShell from '@/components/EssayShell';
import JsonLd from '@/components/JsonLd';
import { pageGraph, pageMetadata, postingGraph, type PageDescriptor } from '@/lib/site-metadata';
import { categoryById, essayBySlug } from '../essays';

const SLUG = 'beyond-the-book';
const essay = essayBySlug(SLUG)!;

const page: PageDescriptor = {
  path: `/blog/${SLUG}`,
  ogSlug: `blog-${SLUG}`,
  title: `${essay.title}: Viddiā and Sahaj in Katha Praman Sagar`,
  description:
    'A close reading of the viddiā chapter in Giani Mal Singh’s Katha Praman Sagar: true knowledge is measured by its effects, sahaj within and paraupkār without, set against Vedāntic self-knowledge.',
  keywords: [
    'Katha Praman Sagar', 'Giani Mal Singh', 'viddiā', 'vidya', 'sahaj', 'haumai', 'paraupkar',
    'Sikh katha tradition', 'Gurbani', 'Sikh philosophy', 'Gurmat and Vedanta', 'Sikh exegesis',
    'Sikh studies', 'brahm giān',
  ],
};

const base = pageMetadata(page);
export const metadata = { ...base, openGraph: { ...base.openGraph, type: 'article' as const, publishedTime: essay.published, modifiedTime: essay.published, authors: ['Jasvant Singh Dosanjh'], section: 'Research', tags: page.keywords } };

/** Lines joined with <br>, as the source sets multi-line verses. */
const lines = (ls: string[]) => ls.map((l, i) => (
  <Fragment key={i}>
    {i > 0 && <br />}
    {l}
  </Fragment>
));

/** A scripture quotation: Gurmukhi, transliteration, English, citation. */
function Q({ gu, tl, en, cite }: { gu: string[]; tl: string[]; en: React.ReactNode; cite: React.ReactNode }) {
  return (
    <figure className="gq">
      <p className="gq-gu gurmukhi" lang="pa">{lines(gu)}</p>
      <p className="gq-tl" lang="pa-Latn">{lines(tl)}</p>
      <p className="gq-en">{en}</p>
      <figcaption>{cite}</figcaption>
    </figure>
  );
}

/** A transliterated term followed by its Gurmukhi. */
function K({ children, g }: { children: React.ReactNode; g: string }) {
  return (
    <span className="term">
      {children}{' '}
      <b className="gurmukhi" lang="pa">{g}</b>
    </span>
  );
}

const typologyHeads = [
  { t: 'Toward self-display', s: 'learning used against others' },
  { t: 'Toward subsistence', s: 'learning used to make a living' },
  { t: 'Toward transformation', s: 'learning lived and turned outward' },
];

const typologyRows: { label: string; cells: React.ReactNode[] }[] = [
  {
    label: 'Way of reading',
    cells: [
      <>Chewing bones <span className="gurmukhi" lang="pa">ਹੱਡੀਆਂ ਚੱਬਣ</span>: the dog tastes its own blood</>,
      <>Eating flesh <span className="gurmukhi" lang="pa">ਮਾਸ ਖਾਣ</span>: fed but unchanged</>,
      <>Eating marrow <span className="gurmukhi" lang="pa">ਮਗਜ਼ ਖਾਣ</span>: understood and lived</>,
    ],
  },
  {
    label: 'Snake',
    cells: [
      'Spits its venom at others, dies with nothing',
      'Keeps its venom, feeds only itself',
      'Empties its venom, is filled with nectar',
    ],
  },
  {
    label: 'Exemplum',
    cells: [
      'Duryodhan; Brahmā, “burning in the fire of haumai”',
      'The professional reader, implied throughout',
      <>Yudhishthir; Nārad after <i>brahm viddiā</i></>,
    ],
  },
  {
    label: 'Gurbani’s verdict',
    cells: [
      <><i>paṛiā mūrakh</i>, the learned fool (Ang 140)</>,
      <><i>paṛe sune kiā hoī</i>, what comes of it? (Ang 655)</>,
      <><i>vidiā vīchārī tāṅ paraupkārī</i> (Ang 356)</>,
    ],
  },
];

const contents = [
  ['intro', 'Introduction'],
  ['s1', 'I. The source'],
  ['s2', 'II. Defining viddiā'],
  ['s3', 'III. Three ways of reading'],
  ['s4', 'IV. Brahmā and Nārad'],
  ['s5', 'V. Yudhishthir'],
  ['s6', 'VI. Conclusion'],
  ['refs', 'References'],
];

const sciences: [string, string, string][] = [
  ['ਬ੍ਰਹਮ ਗਿਆਨ', 'brahm giān', 'knowledge of the Divine'],
  ['ਰਸਾਇਣ', 'rasāiṇ', 'alchemy and herbal preparation'],
  ['ਸੂਤੀ ਕਥਾ', 'sūtī kathā', 'recitation of Veda and Upaniṣad'],
  ['ਵੇਦਾਂਤ', 'vedānt', 'the unity of self and Absolute'],
  ['ਜੋਤਸ਼', 'jotash', 'astronomy and astrology'],
  ['ਵਯਾਕਰਣ', 'vayākaraṇ', 'grammar and phonetics'],
  ['ਧਨੁਰ ਵਿੱਦਿਆ', 'dhanur viddiā', 'arms and archery'],
  ['ਜਲ ਤਰੰਗ', 'jal taraṅg', 'swimming and navigation'],
  ['ਮੰਤਰ', 'mantar', 'mantra and the science of sound'],
  ['ਵੈਦਕ', 'vaidak', 'medicine and pharmacology'],
  ['ਕੋਕ', 'kok', 'married and household life'],
  ['ਵਾਹਣ', 'vāhaṇ', 'riding and driving'],
  ['ਵਾਦਨ', 'vādan', 'instrumental music and rāg'],
  ['ਨੱਟ', 'naṭ', 'dance, drama and performance'],
];

export default function Post() {
  const posting = postingGraph({
    path: page.path,
    ogSlug: `blog-${SLUG}`,
    title: `${essay.title}: Viddiā, Sahaj, and the Measure of Knowledge in Giani Mal Singh’s Katha Praman Sagar`,
    description: page.description!,
    published: essay.published,
    section: categoryById(essay.category).label,
    keywords: page.keywords,
  });

  return (
    <>
      <JsonLd data={pageGraph(page, [posting])} />
      <EssayShell slug={SLUG}>
        <p className="type-subhead text-ink-600">
          Department of Integrative Studies, Oakland University · Writing sample, revised December 2026
        </p>

        {/* Abstract, beside the word the paper is about. */}
        <div className="card p-6 sm:p-8 my-8 flex flex-col gap-6">
          <div>
            <h2 className="!mt-0 !text-base !font-semibold !text-kesari-700">Abstract</h2>
            <p>
              Modern institutions measure knowledge by content and credential. The chapter on <i>viddiā</i>{' '}
              (knowledge, learning) in Giani Mal Singh’s <i>Katha Praman Sagar</i>, a compendium of the Sikh
              katha tradition, measures it by its effects. This essay reads that chapter closely and argues
              that Mal Singh defines viddiā by what it does to the knower: true knowledge must yield{' '}
              <i>sahaj</i>, a settled equanimity, and turn outward as <i>paraupkār</i>, benefit to others.
            </p>
            <p className="!mb-0">
              He builds this definition through exempla, and the most revealing of them set Gurmat against
              the Vedāntic claim “I am Brahman.” The chapter is inclusive in its sources but exclusive in its
              orientation: it draws freely on Purāṇic, epic and even Upaniṣadic material, and draws its
              boundary at a single point, the self that makes knowledge its own possession.
            </p>
          </div>
          <div className="text-center order-first" role="img" aria-label="The word viddiā in Gurmukhi, with its root vid highlighted">
            <p className="gurmukhi !m-0 text-navy-900 text-[clamp(4.5rem,12vw,7.5rem)] leading-[1.15] font-medium" aria-hidden="true">
              <span className="text-kesari-700">ਵਿੱਦਿ</span>ਆ
            </p>
            <p className="!m-0 type-footnote text-ink-600" aria-hidden="true">
              viddiā, from the root <i>vid</i> <span className="gurmukhi">ਵਿਦ</span>, “to know”
            </p>
          </div>
        </div>

        {/* Figure 1. On phones each row becomes a block, each cell labelled. */}
        <figure className="my-10 border-t-2 border-kesari-500">
          <figcaption className="mt-3 mb-4 type-subhead text-ink-600">
            Figure 1. Mal Singh’s typology of knowing. The same learning, read in three directions; the
            chapter’s images and exempla line up behind each.
          </figcaption>
          <div className="grid sm:grid-cols-[7.5rem_repeat(3,minmax(0,1fr))] border-t border-navy-800/12 text-[0.92rem] leading-snug">
            <div className="hidden sm:block border-b border-navy-800/12" />
            {typologyHeads.map((h, i) => (
              <div key={h.t} className={`hidden sm:block p-3 border-b border-navy-800/12 ${i === 2 ? 'bg-paper-200' : ''}`}>
                <span className="block font-semibold text-navy-900">{h.t}</span>
                <span className="block text-ink-600 text-[0.85rem]">{h.s}</span>
              </div>
            ))}
            {typologyRows.map((r) => (
              <Fragment key={r.label}>
                <div className="pt-4 sm:p-3 sm:border-b border-navy-800/12 font-semibold sm:font-normal text-kesari-700 sm:text-ink-600 text-[0.85rem]">
                  {r.label}
                </div>
                {r.cells.map((c, i) => (
                  <div key={i} className={`p-3 border-b border-navy-800/12 text-ink-800 ${i === 2 ? 'bg-paper-200' : ''}`}>
                    <span className="block sm:hidden text-[0.8rem] text-ink-600">{typologyHeads[i]!.t}</span>
                    {c}
                  </div>
                ))}
              </Fragment>
            ))}
          </div>
        </figure>

        <nav aria-label="Sections" className="card p-5 sm:p-6 my-10">
          <p className="eyebrow !mb-2">Contents</p>
          <ol className="grid sm:grid-cols-2 gap-x-6" role="list">
            {contents.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="link-control !no-underline">{label}</a>
              </li>
            ))}
          </ol>
        </nav>

        <h2 id="intro">Introduction</h2>

        <p>
          What makes knowledge true knowledge? Modern universities usually answer by content and credential:
          what a person has studied, and which degree certifies it. The Sikh tradition gives a different
          answer. In the <i>Sri Guru Granth Sahib</i> (GGS), a learned person who remains ruled by greed and
          pride is still called a fool:
        </p>

        <Q
          gu={['ਪੜਿਆ ਮੂਰਖੁ ਆਖੀਐ ਜਿਸੁ ਲਬੁ ਲੋਭੁ ਅਹੰਕਾਰਾ ॥']}
          tl={['paṛiā mūrakh ākhīai jis lab lobh ahankārā']}
          en="“The learned one who harbours greed, avarice and pride is called a fool.”"
          cite="Guru Nanak Dev Ji, Rāg Mājh (GGS, n.d., Ang 140)"
        />

        <p>
          Learning, on this view, is measured not by what it contains but by what it does to the person who
          holds it. The verse does not deny that the fool is learned. It concedes the learning and withholds
          the name of knowledge. That concession is the starting point of this essay.
        </p>

        <p>
          The essay examines how this measure is developed in the Sikh katha tradition, through a close
          reading of the chapter on <K g="ਵਿੱਦਿਆ">viddiā</K> in Giani Mal Singh’s <i>Katha Praman Sagar</i>{' '}
          (M. Singh, 2010, pp. 252–264). I argue that Mal Singh defines viddiā by its effects rather than its
          content. True knowledge, for him, must produce <K g="ਸਹਜ">sahaj</K>, an inner equanimity, and must
          turn outward as <K g="ਪਰਉਪਕਾਰ">paraupkār</K>, service to others. He builds this definition through a
          series of exempla, and the most revealing of them set Gurmat against Vedāntic claims to
          self-knowledge.
        </p>

        <p>
          Read closely, the chapter does two things at once. It locates the failure of knowledge in a
          particular orientation of the self, <K g="ਹਉਮੈ">haumai</K>, the self turned in on itself. And it uses
          inherited Purāṇic, epic and Upaniṣadic material to mark Sikh thought off from its neighbours, while
          borrowing from those same neighbours almost everything except the point at issue. The chapter is,
          in a phrase, inclusive in its sources and exclusive in its orientation. That combination, I suggest,
          places it in an interesting position between the two broad styles of Sikh exegesis that scholars
          have described: the older, Indic-inclusive oral commentaries and the more boundary-conscious
          reformist commentaries of the twentieth century.
        </p>

        <p>
          The essay proceeds in six parts. Section I introduces <i>Katha Praman Sagar</i>, its compiler and
          the katha genre. Section II follows Mal Singh’s definition of viddiā and his account of its
          breadth. Section III examines his typology of three ways of reading. Section IV analyses the
          exempla of Brahmā and Nārad, where the argument against Vedānta is sharpest, and places that
          argument in the context of modern scholarship on Sikh exegesis. Section V turns to the positive
          exemplum of Yudhishthir. Section VI draws conclusions about how the katha tradition understands
          knowledge and the self.
        </p>

        <h2 id="s1">I. The Source: <i>Katha Praman Sagar</i> and the Katha Tradition</h2>

        <p>
          Katha, the oral exposition of Gurbani in the gurdwara, is one of the main channels through which
          Sikhs have learned to interpret scripture. The word derives from the Sanskrit <i>kath</i>, to speak
          or narrate. Sikh tradition traces the practice’s formal beginning to Guru Arjan, who is said to
          have asked Bhai Gurdas to expound a hymn each day, and its later lineage to Bhai Mani Singh, from
          whom the Giani school of interpretation descends (T. Singh, n.d.). A <K g="ਕਥਾਕਾਰ">kathākār</K>{' '}
          recites a shabad, explains its difficult words, paraphrases it verse by verse, and then draws out
          its meaning with supporting quotations and stories before reciting it again (T. Singh, n.d.). Unlike
          the line-by-line <K g="ਟੀਕਾ">ṭīkā</K> (commentary), katha is expansive and illustrative. Its
          authority rests on the speaker’s command of a wide range of sources and on the force of the
          exempla he chooses.
        </p>

        <p>
          Those supporting quotations are called <K g="ਪ੍ਰਮਾਣ">pramāṇ</K>, “proofs” or “authorities,” and{' '}
          <i>Katha Praman Sagar</i>, the “Ocean of Proofs for Katha,” is a written storehouse of them. It is
          organised by theme. Each chapter gathers definitions, verses and stories that a kathākār could draw
          on when speaking on a topic. The book is a working tool, written for practitioners rather than for
          academic readers, and that is what makes it valuable here: it records what a senior practitioner
          considered the right materials for teaching about knowledge, and in what order.
        </p>

        <p>
          Its compiler held some of the most visible offices in the tradition. Giani Mal Singh, of Tajoke
          village in Sangrur district, served for many years as a granthi at Sri Harmandir Sahib, Amritsar,
          and was named its head granthi in 2013 (“Giani Jagtar Singh and Giani Mal Singh,” 2013; “Giani Mal
          Singh Appointed,” 2013). On 22 August 2013 he became Jathedar of Takht Sri Kesgarh Sahib at Anandpur
          Sahib, one of the five Takhts, and held that office until his death on 15 August 2017, aged 63
          (Press Trust of India, 2017; Tribune News Service, 2017). On his death the Chief Minister of Punjab
          described him as a great Sikh scholar and theologian (Tribune News Service, 2017).{' '}
          <i>Katha Praman Sagar</i> is in print in Punjabi from Chattar Singh Jiwan Singh, Amritsar (M. Singh,
          2010). Mal Singh is therefore not a marginal voice. He speaks from the centre of the institutional
          tradition and from the Giani lineage that, as Mandair (2026) notes, is the school with which katha
          is now most closely associated.
        </p>

        <p>
          The chapter on viddiā (pp. 252–264) quotes Gurbani alongside a wide range of other texts: the{' '}
          <i>Sārkutāvalī</i> of Pandit Haridyal; a verse on the fourteen sciences attributed to Kālidās of the
          court of Raja Bhoj; a Janamsākhī attributed to Bhai Mani Singh; the <i>Sūraj Prakāsh</i> of Bhai
          Santokh Singh; and the Rahitnāmā attributed to Bhai Desa Singh. It also retells episodes from the
          Purāṇic and epic repertoire: Brahmā and the Vedas, Nārad and his brothers, Yudhishthir and his
          teacher Droṇāchārya.
        </p>

        <p>
          This range of sources matters for interpretation. The chapter is not a commentary on a single text
          but an argument assembled from many, and its choices of what to quote, which stories to tell and in
          what order reveal the compiler’s own view of what knowledge is for. Scholarship on Sikh exegesis
          gives us a frame for reading those choices. Shackle (2008) describes a broad historical shift in
          Sikh scriptural commentary: earlier commentaries, oral in style, showed a catholic inclusiveness
          towards the wider Indic tradition, and in the twentieth century they were largely displaced by the
          more exclusive approach of reformist commentators, written in Modern Standard Panjabi and shaped in
          part by reaction to Ernest Trumpp’s dismissive English translation. P. Singh (2023) similarly
          stresses that Sikh interpretive traditions reflect the conditions in which they arose, and that
          while the colonial period moved interpretation from oral exposition towards print and reference
          works, newer audiovisual media have helped revive oral exegesis. <i>Katha Praman Sagar</i>, a
          printed compendium designed to feed living oral performance, sits squarely in that hybrid space. As
          I will argue in Section IV, it also sits between Shackle’s two styles.
        </p>

        <h2 id="s2">II. Defining Viddiā</h2>

        <h3>Knowing by acquaintance</h3>

        <p>Mal Singh opens with etymology:</p>

        <Q
          gu={['ਵਿੱਦਿਆ-ਵਿਦ-ਧਾਤੂ ਤੋਂ ਵਿੱਦਿਆ ਸ਼ਬਦ ਬਣਿਆ ਹੈ, ਸੋ ਵਿਦ ਨਾਮ ਜਾਣਨ ਦਾ ਹੈ, ਕਿਸੇ ਚੀਜ਼ ਜਾਂ ਵਸਤੂ ਨੂੰ ਜਾਣ ਲੈਣ ਦਾ ਨਾਮ ਵਿੱਦਿਆ ਹੈ।']}
          tl={['viddiā: vid dhātū toṅ viddiā shabad baṇiā hai, so vid nām jāṇan dā hai; kise chīz jāṅ vastū nūṅ jāṇ laiṇ dā nām viddiā hai.']}
          en={<>“Viddiā: the word viddiā is formed from the root <i>vid</i>. <i>Vid</i> is the name for knowing; coming to know any thing or object is called viddiā.”</>}
          cite="(M. Singh, 2010, p. 252)"
        />

        <p>
          The root’s range is wider than the English “education.” <i>Vid</i> names knowing by direct
          acquaintance, the way one knows heat by touching fire, rather than knowing by report. Mal Singh
          extends the definition further: viddiā also includes the ability to make things, to perform any
          kind of work, and to understand the world (p. 252). On this account viddiā is not a body of
          information one possesses. It is a capacity one develops, spanning practical skill, artistic mastery
          and inner reflection. The mason who builds a true wall, the rāgī who has absorbed a rāg, and the
          seeker who understands the <K g="ਆਤਮਾ">ātmā</K> all have viddiā.
        </p>

        <p>
          This breadth matters for what follows. Because viddiā names a capacity rather than a stock, it can
          be asked the question a stock cannot: where is it going? Information has no direction. A capacity is
          always exercised toward something. The whole chapter can be read as an answer to that question.
        </p>

        <h3>The wealth that travels</h3>

        <p>
          Verses from the <i>Sārkutāvalī</i> of Pandit Haridyal frame the chapter’s priorities. The first
          makes learning a lifelong duty and sets it against wealth:
        </p>

        <Q
          gu={['ਤਬ ਲਗ ਵਿਦਿਆ ਪੜੇ ਜਬ ਲਗ ਘਟਿ ਮੈ ਪਰਾਨ ॥', 'ਜਹਾਂ ਧਨੀ ਪਹੁੰਚੇ ਨਹੀਂ ਤਹਾਂ ਪਹੁੰਚੇ ਵਿਦਿਵਾਨ ॥']}
          tl={['tab lag vidiā paṛe jab lag ghaṭ mai parān', 'jahāṅ dhanī pahuñche nahīṅ tahāṅ pahuñche vidivān']}
          en="“Study as long as there is breath in the body. Where the wealthy cannot reach, there the learned one reaches.”"
          cite={<><i>Sārkutāvalī</i>, Pandit Haridyal (as cited in M. Singh, 2010, p. 252)</>}
        />

        <p>
          The duty to learn ends with the breath, not with a degree or a salary. And the learned person
          “reaches” what the wealthy cannot: not territory, which money buys, but trust, respect and the
          company of the wise. Later verses develop the contrast between kinds of value that are local and a
          kind that is not:
        </p>

        <Q
          gu={['ਮੁਗਧ ਪੁਜ ਨਿਜ ਧਾਮ ਮੈਂ ਪ੍ਰਭੁ ਪੁਜ ਨਿਜ ਨੱਗ੍ਰੂ ॥', 'ਰੂਪ ਪੁਜ ਸੁਦੇਸ ਮੈਂ ਪੁਜਤ ਗੁਣੀ ਸਮੱਗ੍ਰੂ ॥']}
          tl={['mugadh puj nij dhām maiṅ prabh puj nij naggrū', 'rūp puj sudes maiṅ pujat guṇī samaggrū']}
          en="“The fool is honoured in his own house, the ruler in his own city, beauty in its own land; the person of virtue is honoured everywhere.”"
          cite={<><i>Sārkutāvalī</i>, ch. 3 (as cited in M. Singh, 2010, p. 255)</>}
        />

        <p>
          Wealth, rank and beauty are honoured only inside their own circles. The value of learning travels
          with the knower. The <i>Sārkutāvalī</i> calls viddiā a hidden and incalculable wealth:
        </p>

        <Q
          gu={['ਗੁਪਤ ਪ੍ਰਥੀਨ ਅਟੁਲੂ ਧਨ ਵਿਦਯਾ ਨਰ ਬਪੁ ਜਾਣ ॥', 'ਵਿਦਯਾ ਜਸ ਸੁਖ ਭੋਗ ਦੇ ਵਿਦਯਾ ਗੁਰ ਗੁਰ ਮਾਣ ॥੧੧॥']}
          tl={['gupat prathīn aṭulū dhan vidyā nar bap jāṇ', 'vidyā jas sukh bhog de vidyā gur gur māṇ']}
          en="“Know that learning is a person’s hidden, imperishable, incalculable wealth. Learning gives renown, ease and enjoyment; learning is the honour of the great.”"
          cite={<><i>Sārkutāvalī</i>, v. 11 (as cited in M. Singh, 2010, p. 255)</>}
        />

        <p>And it supplies the chapter’s first memorable image:</p>

        <Q
          gu={['ਰੂਪ ਦਰਬ ਜੈਥਨ ਸਹਤ ਸੁਕੁਲ ਜਨਮ ਬਹੁ ਬੀਧ ॥', 'ਵਿਦਯਾ ਬਿਨ ਸੋਭਤ ਨਹੀਂ ਜਿਉ ਕੇਸੁ ਬਿਨ ਗੰਧ ॥੧੮॥']}
          tl={['rūp darab jaithan sahat sukul janam bahu bīdh', 'vidyā bin sobhat nahīṅ jiu kesu bin gandh']}
          en={<>“Beauty, wealth, youth, a good family and noble birth of every kind: without learning none of these shines, like the <i>kesū</i> flower without fragrance.”</>}
          cite={<><i>Sārkutāvalī</i>, v. 18 (as cited in M. Singh, 2010, p. 255)</>}
        />

        <p>
          The <i>kesū</i> (<i>palāsh</i>, the flame-of-the-forest) is a well-chosen flower: brilliant orange
          and famously without scent. The image is not of something ugly but of something that has every
          visible quality and lacks the one that cannot be seen. It anticipates the chapter’s later argument
          that the outward marks of learning can be complete while the substance is missing. The cumulative
          effect of these verses is to separate the value of knowledge from the value of property. Knowledge
          cannot be stolen, taxed or confiscated at a border, and its worth goes wherever the knower goes.
        </p>

        <h3>The fourteen viddiā</h3>

        <p>
          Mal Singh then sets out the traditional <K g="ਚੌਦਾਂ ਵਿੱਦਿਆ">chaudāṅ viddiā</K>, the fourteen sciences,
          quoting a list attributed to Kālidās and a parallel summary from the Janamsākhī attributed to Bhai
          Mani Singh (M. Singh, 2010, pp. 252–254). The Kālidās verse reads:
        </p>

        <Q
          gu={[
            'ਬ੍ਰਹਮ ਗਿਆਨ, ਰਸਾਇਣੇ, ਸੂਤੀ ਕਥਾ, ਵੈਦਿੰਯਸ, ਤਥਾ ਜੋਤਸੰ ॥',
            'ਵਯਾਕਰਣੰਚ, ਧਨੁਰਧਰੇ, ਜਲਤਰੰਗ, ਮੰਤਰਾਖਰੇ, ਵੈਦਕੇ ॥',
            'ਕੋਕ, ਵਾਹਣੇ, ਵਾਜਣੇ, ਨਟ ਨਿਰਤੇ ਸੰਬੋਧਣੇ ਚਾਤਰੀ ॥',
            'ਵਿਦਿਆ ਨਾਮ ਚੜਤਰ ਦਸ ਪੂਤੀ ਦਿਨੇ ॥',
          ]}
          tl={[
            'brahm giān, rasāiṇe, sūtī kathā, vaidiṅyas, tathā jotasaṅ',
            'vayākaraṇañch, dhanurdhare, jaltaraṅg, mantrākhare, vaidake',
            'kok, vāhaṇe, vājaṇe, naṭ nirte sambodhaṇe chātrī',
            'vidiā nām chaṛtar das pūtī dine',
          ]}
          en="“Knowledge of the Divine, alchemy, scriptural recitation, Vedānta and astronomy; grammar, archery, water-craft, mantra and medicine; the household arts, riding, instrumental music, and the skill of dance and drama: these are named the fourteen sciences.”"
          cite={<><i>Bhoj Prabodh</i>, attributed to Kālidās (as cited in M. Singh, 2010, pp. 252–253)</>}
        />

        <p>As Mal Singh glosses them (pp. 252–254), the fourteen are:</p>

        <ol className="numbered">
          {sciences.map(([g, t, en]) => (
            <li key={t}>
              <b className="gurmukhi font-medium text-navy-900" lang="pa">{g}</b> {t}: {en}
            </li>
          ))}
        </ol>

        <p>
          Mal Singh adds that each has sixty-four sub-branches (p. 254), so the list is less a curriculum than
          a map of everything a person can come to know. His point, he says, is to show where knowledge may
          be found, not to stop at naming it.
        </p>

        <p>
          Two features of the list matter for the argument that follows. First, it does not rank practical,
          artistic and scholarly knowledge against one another. The musician and the physician, the swimmer
          and the grammarian stand side by side; the modern hierarchy of professional degree over craft is
          simply absent. Second, <K g="ਬ੍ਰਹਮ ਗਿਆਨ">brahm giān</K> stands first. Mal Singh glosses it through
          Sukhmani Sahib, where the brahm giānī is one whose mind and speech are both true:
        </p>

        <Q
          gu={['ਮਨਿ ਸਾਚਾ ਮੁਖਿ ਸਾਚਾ ਸੋਇ ॥']}
          tl={['man sāchā mukh sāchā soi']}
          en="“True in mind, true in speech.”"
          cite="Guru Arjan Dev Ji, Gauṛī Sukhmanī (GGS, n.d., Ang 272)"
        />

        <p>
          The gloss is significant. Brahm giān is defined not as a doctrine about the Divine but as a
          condition of the person: the alignment of inner and outer. The ordering therefore implies a
          structure. Knowledge of the Divine is not one specialty among fourteen but the frame that orients
          the other thirteen, the way a compass is not one more item in a traveller’s pack. The list also
          contains, at its fourth place, <i>vedānt</i> itself, presented without polemic as a legitimate
          science. This will matter in Section IV: Mal Singh’s quarrel is not with Vedānta as a field of
          learning but with one way of holding it. As the following sections show, the chapter’s central
          claim is that knowledge without the right orientation fails, however vast it may be.
        </p>

        <h2 id="s3">III. Three Ways of Reading</h2>

        <p>
          Having mapped what can be known, Mal Singh turns to how it is known. He sorts readers into three
          types, each named by an image of eating (M. Singh, 2010, p. 256).
        </p>

        <p>
          The first reads <K g="ਮਗਜ਼ ਖਾਣ ਦੀ ਤਰਾਂ"><i>magaz khāṇ dī tarāṅ</i></K>, “like eating the marrow,” the
          richest and most nourishing part. This reader grasps what a text teaches and lives by it. The second
          reads <K g="ਮਾਸ ਖਾਣ ਦੀ ਤਰਾਂ"><i>mās khāṇ dī tarāṅ</i></K>, “like eating the flesh.” This reader takes
          in the content only to earn a living and support a household; the knowledge feeds the reader without
          changing him. The third reads <K g="ਹੱਡੀਆਂ ਚੱਬਣ ਦੀ ਤਰਾਂ"><i>haḍḍīāṅ chabbaṇ dī tarāṅ</i></K>, “like
          chewing bones.” This reader uses learning to look down on those who have not studied. Mal Singh’s
          image is pointed: a dog gnaws a dry bone until its gums bleed, and it mistakes the taste of its own
          blood for nourishment (p. 256).
        </p>

        <p>
          The typology is notable for what it does not measure. None of the three types is defined by how
          much a reader knows or how difficult the texts are. All three may have read the same books. What
          separates them is the direction of their reading: toward transformation, toward subsistence, or
          toward self-display. Nor is the middle type condemned. Reading to feed a family is honest work, and
          Mal Singh does not call it a failure; he simply notes that it leaves the reader as it found him. The
          scale runs from harm, through neutrality, to transformation.
        </p>

        <p>
          The bone-chewer’s failure is also a form of self-deception, and here the image does real
          philosophical work. The dog is not merely unfed; it is injured, and it experiences the injury as
          nourishment. Knowledge in the service of pride, on this account, does not merely fail to help. It
          actively harms the knower while concealing the harm, because the pleasure of superiority feels like
          the pleasure of understanding. This is why the condition is so hard to correct from inside: the
          evidence that would reveal it is exactly what the bone-chewer reads as success.
        </p>

        <p>
          Mal Singh anchors the third type in the verse of Guru Nanak quoted at the opening (GGS, n.d., Ang
          140). The word <i>mūrakh</i> is significant. The verse does not call such a person wicked, which
          would be a moral judgment. It calls him a fool, which is a judgment about knowledge itself. The proud
          scholar has had every opportunity to know and has missed the one thing that matters. The katha
          tradition here takes a single line of Gurbani and builds from it a theory of reading. The value of
          learning lies in the reader’s orientation, and the decisive orientation is whether learning serves
          or resists haumai.
        </p>

        <h2 id="s4">IV. Brahmā and Nārad: Gurmat Against Vedāntic Self-Knowledge</h2>

        <h3>Brahmā: the most learned knower, unconsoled</h3>

        <p>The chapter’s sharpest argument comes in two exempla of learned figures who did not find peace. The first is Brahmā:</p>

        <Q
          gu={['ਸੋ ਜੇ ਵਿੱਦਿਆ ਪੜ੍ਹ ਕੇ ਗੁਣ ਗ੍ਰਹਿਣ ਕੀਤੇ ਜਾਣ ਤਾਂ ਹੀ ਸਫਲੀ ਹੈ। ਸੋ ਇਸ ਵਿੱਦਿਆ ਤੋਂ ਬਿਨਾਂ ਤਾਂ ਬ੍ਰਹਮਾ ਵਰਗਿਆਂ ਨੂੰ ਸ਼ਾਂਤੀ ਨਾ ਆਈ, ਜਿਸ ਨੇ ਵੇਦਾਂਤ ਸ਼ਾਸਤਰ ਰਚਿਆ, ਜਿਸ ਵਿਚ ਅਹੰਗਰੇ ਉਪਾਸ਼ਨਾ ਨੂੰ ਮੁਖ ਰੱਖਿਆ ਕਿ ਮੈਂ ਹੀ ਬ੍ਰਹਮ ਹਾਂ, ਪਰ ਸ਼ਾਸਤਰਾਂ ਨੂੰ ਰਚ ਕੇ ਵੀ ਸ਼ਾਂਤੀ ਨਾ ਆਈ, ਮਨ ਹਉਮੈ ਦੀ ਅੱਗ ਵਿਚ ਸੜਦਾ ਹੀ ਰਿਹਾ। ਸ਼ਰਧਾ, ਭਾਵਨਾ, ਪ੍ਰੇਮ ਤੇ ਬ੍ਰਹਮ ਗਿਆਨ ਬਿਨਾਂ ਤਾਂ ਕੇਵਲ ਉੱਚ ਗਿਆਨ ਹੀ ਹੈ।']}
          tl={['so je viddiā paṛh ke guṇ grahiṇ kīte jāṇ tāṅ hī saphalī hai. so is viddiā toṅ binā tāṅ brahmā vargiāṅ nūṅ shāntī nā āī, jis ne vedānt shāstar rachiā, jis vich ahaṅgre upāshnā nūṅ mukh rakhiā ki maiṅ hī brahm hāṅ, par shāstrāṅ nūṅ rach ke vī shāntī nā āī, man haumai dī agg vich saṛdā hī rahiā. shardhā, bhāvnā, prem te brahm giān binā tāṅ keval uchch giān hī hai.']}
          en="“Learning is fruitful only if, having studied, one takes on its virtues. Without this learning, peace did not come even to the likes of Brahmā, who composed the Vedānta śāstra and placed at its centre the worship of the ego, ‘I alone am Brahm.’ Even after composing the śāstras, peace did not come; his mind kept burning in the fire of haumai. Without faith, devotion, love and knowledge of the Divine, there is only high knowledge.”"
          cite="(M. Singh, 2010, p. 261)"
        />

        <p>
          The attribution of the Vedānta śāstra to Brahmā is mythic rather than historical, and it should be
          read for its rhetorical function. By making the creator of the Vedas the author of Vedānta, Mal
          Singh selects the most authoritative knower imaginable. No one could be better read; Brahmā’s
          learning is scripture itself. He then shows that this knower’s learning failed by the one standard
          that matters, the state of his mind. The phrase <i>keval uchch giān</i>, “only high knowledge,” is
          precise. Mal Singh does not say Brahmā’s learning was false or low. He grants that it was the highest
          knowledge there is, and says that without <K g="ਸ਼ਰਧਾ">shardhā</K>, <K g="ਪ੍ਰੇਮ">prem</K> and brahm
          giān it remained only that.
        </p>

        <p>
          The target is specific. The Upaniṣadic formula <i>ahaṃ brahmāsmi</i>, “I am Brahman” (
          <i>Bṛhadāraṇyaka Upaniṣad</i> 1.4.10), is read not as an insight into the unity of self and Absolute
          but as the self’s ultimate self-assertion. Where Advaita Vedānta locates liberation in the self’s
          recognition of its identity with Brahman, Mal Singh locates the failure of knowledge in that very
          move: the “I” claims the place of the Divine, and haumai is not dissolved but enthroned. His phrase
          for this, <i>ahaṅgre upāshnā</i>, “worship of the ego,” turns the vocabulary of devotion against
          itself. The Vedāntin, on this reading, is still a worshipper; he has simply installed himself in the
          shrine.
        </p>

        <p>
          This reading is polemical, and it is not a fair account of Vedānta as its own interpreters
          understand it. For Śaṅkara and his successors, the “I” of <i>ahaṃ brahmāsmi</i> is precisely not the
          empirical ego, which is to be negated; the realisation is the dissolution of the very individuality
          Mal Singh says it inflates. That is exactly what makes the passage valuable as evidence. It shows a
          Sikh interpreter defining Gurmat against a neighbouring tradition and choosing to draw the boundary
          at the question of the self, not at the question of God.
        </p>

        <h3>Where the boundary falls</h3>

        <p>
          The choice of boundary becomes clearer against the history of Sikh exegesis. Mandair (2009) argues
          that the Singh Sabha reformers of the late nineteenth and early twentieth centuries were concerned
          less with Hindu ritual as such than with the influx of Vedāntic ideas from the Udāsī and Nirmalā
          schools throughout the nineteenth century (p. 218, as cited in Kalra, 2010). Nirmalā scholars,
          trained in Sanskrit learning, had used Advaita Vedānta as a device for bringing Sikh concepts into
          line with classical Indian philosophy, reading the Guru’s teaching from a non-dualist standpoint;
          modernist Sikh thinkers vigorously contested such readings (Mandair, 2026). Mandair’s larger
          argument is that the reformers’ response took shape inside colonial categories: in translating{' '}
          <i>gurmat</i> into the language of “religion,” they came to define Sikhism as a distinct monotheistic
          faith, separate from but parallel to Hinduism, and drew its boundaries in ontological terms, God
          over against world (Mandair, 2009; see also Mandair, 2022, p. 14, on “Sikh philosophy” as a category
          formed in that encounter).
        </p>

        <p>
          Mal Singh’s chapter fits neither side of that story cleanly, and that is its interest. In its
          materials it belongs to Shackle’s (2008) older, inclusive style. It quotes Kālidās, retells Purāṇic
          stories without apology, and lists Vedānta among the fourteen legitimate sciences. A reformist
          commentator might have purged much of this. Yet Mal Singh does not assimilate Gurmat to Advaita as
          the Nirmalā commentators did. He draws a boundary, and draws it sharply. But the boundary is not the
          reformers’ ontological one. He does not object that Vedānta confuses creature and Creator, or that
          monism betrays monotheism. He objects that a certain way of holding the claim “I am Brahman” leaves
          the knower’s mind burning. His criterion is not doctrinal but diagnostic: what does this knowledge
          do to haumai?
        </p>

        <p>
          This suggests a third position between assimilation and exclusion. The chapter is inclusive in its
          sources and exclusive in its orientation. It will take learning from anywhere, as its closing
          citation of Bhai Desa Singh’s Rahitnāmā explicitly allows (Section VI), but it judges every piece of
          learning by a single test. Mandair’s own account of haumai helps explain why that test sits where it
          does. He glosses haumai as “I am myself,” the self-affirmation that produces the <i>manmukh</i> self,
          and stresses that Sikh thought does not seek to annihilate the ego but to redirect it, converting
          self-attachment into other-attachment through <i>nām simaran</i> (Mandair, 2026). On that reading,
          Mal Singh’s objection to <i>ahaṃ brahmāsmi</i> is that it takes the grammar of haumai, “I am,” and
          extends it to infinity instead of turning it outward.
        </p>

        <p>Mal Singh supports the point with Bhagat Kabīr:</p>

        <Q
          gu={['ਕਿਆ ਪੜੀਐ ਕਿਆ ਗੁਨੀਐ ॥ ਕਿਆ ਬੇਦ ਪੁਰਾਨਾਂ ਸੁਨੀਐ ॥', 'ਪੜੇ ਸੁਨੇ ਕਿਆ ਹੋਈ ॥ ਜਉ ਸਹਜ ਨ ਮਿਲਿਓ ਸੋਈ ॥੧॥']}
          tl={['kiā paṛīai kiā gunīai, kiā bed purānāṅ sunīai', 'paṛe sune kiā hoī, jau sahaj na milio soī']}
          en="“What use is reading, what use is reflecting, what use is hearing the Vedas and Purāṇas? What comes of reading and hearing, if sahaj is not attained?”"
          cite="Bhagat Kabīr Ji, Rāg Soraṭh (GGS, n.d., Ang 655)"
        />

        <p>
          Kabīr’s verse supplies the criterion the whole chapter applies. The measure of knowledge is sahaj, a
          settled equanimity. Sahaj is not ignorance and not withdrawal. It is the condition of a self no
          longer driven by its own assertion: engaged without grasping, active without agitation. Kabīr does
          not deny the value of the Vedas and Purāṇas; he asks what they have produced. That is the same
          question Mal Singh puts to Brahmā.
        </p>

        <h3>Nārad: the same learning, turned</h3>

        <p>
          The second exemplum shows that the failure can be repaired. Nārad has mastered a vast range of
          learning: music, grammar, the four Vedas, all the śāstras. When his brothers ask whether his mind
          has become still and whether peace has come, he admits it has not. They tell him he has not yet
          begun the knowledge that matters. Nārad then seeks it, and is told what it is:
        </p>

        <Q
          gu={['ਉਹ ਹੈ ਅਧਿਆਤਮਕ ਵਿੱਦਿਆ ਜੋ ਅਧਿਸ਼ਟਾਨ ਸਰੂਪ ਪ੍ਰਮੇਸ਼ਰ ਸਾਹਿਬਾਂ ਦਾ ਆਪਣਾ ਆਪ ਰੂਪ ਹੈ, ਉਸ ਦੀ ਪ੍ਰਾਪਤੀ ਵਾਲੀ ਜੋ ਵਿੱਦਿਆ ਹੈ ਭਾਵ ਬ੍ਰਹਮ ਵਿੱਦਿਆ।']}
          tl={['uh hai adhiātmak viddiā jo adhishṭān sarūp parmeshar sāhibāṅ dā āpṇā āp rūp hai, us dī prāptī vālī jo viddiā hai bhāv brahm viddiā.']}
          en={<>“That is spiritual knowledge, which is the very form of the all-sustaining Lord; the knowledge that leads to attaining it, that is to say, <i>brahm viddiā</i>.”</>}
          cite="(M. Singh, 2010, p. 262)"
        />

        <p>
          Having attained it, Nārad reports that it brings him <K g="ਅਨੰਦ">anand</K>, bliss, and that without
          it his life would have been wasted.
        </p>

        <p>
          The story has a source worth noticing. It closely parallels a famous Upaniṣadic dialogue: in the{' '}
          <i>Chāndogya Upaniṣad</i> (7.1), Nārada comes to Sanatkumāra, recites the long list of sciences he
          has mastered, from the Ṛgveda to grammar and the fine arts, and confesses that he knows only the
          texts and not the self, and that he is in sorrow (Olivelle, 1996). In Purāṇic tradition Sanatkumāra
          is one of Brahmā’s mind-born sons, and so Nārada’s brother, which matches Mal Singh’s “brothers.” If
          this is the story’s ancestor, then Mal Singh’s most pointed critique of Vedānta is built from an
          Upaniṣadic narrative. The polemic, in other words, is not a rejection of the Indic inheritance. It is
          a contest over how to read it. Mal Singh keeps the Upaniṣad’s diagnosis, learning without peace, and
          changes its cure: the object of the final knowledge is not the <i>ātman</i> recognised as Brahman but
          the all-sustaining Lord, attained through devotion and named <i>brahm viddiā</i>.
        </p>

        <p>
          Read together, the two exempla make a precise claim. Brahmā and Nārad both possess the highest
          learning available. Brahmā’s learning remains bent toward the self and leaves him burning. Nārad’s
          is turned toward the Divine and brings him peace. The difference lies not in the quantity or quality
          of what each knows but in the orientation of the knower. Two lines of Gurbani that Mal Singh cites
          state the principle directly:
        </p>

        <Q
          gu={['ਜੋ ਪ੍ਰਾਣੀ ਗੋਵਿੰਦੁ ਧਿਆਵੈ ॥', 'ਪੜਿਆ ਅਣਪੜਿਆ ਪਰਮ ਗਤਿ ਪਾਵੈ ॥੧॥']}
          tl={['jo prāṇī govind dhiāvai', 'paṛiā aṇpaṛiā param gat pāvai']}
          en="“Whoever meditates on the Lord, literate or illiterate, attains the supreme state.”"
          cite="Guru Arjan Dev Ji, Rāg Gauṛī (GGS, n.d., Ang 197)"
        />

        <Q
          gu={['ਹਰਿ ਪੜੁ ਹਰਿ ਲਿਖੁ ਹਰਿ ਜਪਿ ਹਰਿ ਗਾਉ ਹਰਿ ਭਉਜਲੁ ਪਾਰਿ ਉਤਾਰੀ ॥']}
          tl={['har paṛ har likh har jap har gāu har bhaujal pār utārī']}
          en="“Read the Lord, write the Lord, repeat the Lord, sing the Lord; the Lord carries you across the terrifying world-ocean.”"
          cite="Guru Ram Das Ji, Rāg Dhanāsarī (GGS, n.d., Ang 669)"
        />

        <p>
          The first line removes literacy as a condition of spiritual standing; the second keeps every act of
          literacy and redirects it. Gurbani here does not reject reading. It redirects it. When learning
          fails to bring peace, the fault is not in the intellect but in its direction: the engine runs, but
          it is pointed at itself.
        </p>

        <h2 id="s5">V. Yudhishthir and Knowledge That Is Lived</h2>

        <h3>Two letters</h3>

        <p>
          Where Brahmā and Nārad show the failure and recovery of knowledge, Mal Singh’s account of
          Yudhishthir shows its success. Yudhishthir and Duryodhan are both pupils of Droṇāchārya. Asked
          whether he has read his lessons, Duryodhan says he has read everything; asked whether he has found a
          good person in the world, he says he has found none. Yudhishthir says he has learned only two
          letters: do not become angry, and speak the truth. When his teacher strikes him, he neither grows
          angry nor lies. He has already practised what he learned (M. Singh, 2010, p. 261).
        </p>

        <p>
          The story in this form is not found in the Sanskrit epic; it belongs to the popular repertoire of
          Mahābhārata tales, and its second episode recalls the epic’s scene in which Dharma, in disguise,
          tests Yudhishthir with questions. That is typical of katha, which values a story for what it can
          teach more than for its pedigree. A second test follows. Dharam Rāj, disguised as a butcher, asks
          Yudhishthir which way a cow has gone:
        </p>

        <Q
          gu={['ਅੱਖਾਂ ਦੇਖਦੀਆਂ ਹਨ, ਪਰ ਬੋਲਦੀਆਂ ਨਹੀਂ। ਜ਼ਬਾਨ ਬੋਲਦੀ ਹੈ, ਪਰ ਵੇਖਦੀ ਨਹੀਂ। ਹੱਥ ਇਸ਼ਾਰਾ ਕਰ ਸਕਦੇ ਹਨ, ਪਰ ਤੁਰ ਕੇ ਨਹੀਂ ਜਾ ਸਕਦੇ। ਇਉਂ ਸਾਰੇ ਇੰਦਰੇ ਆਪਣੀ ਆਪਣੀ ਕਿਰਿਆ ਕਰਦੇ ਹਨ, ਤੈਨੂੰ ਦੱਸੇ ਕੌਣ?']}
          tl={['akkhāṅ dekhdīāṅ han, par boldīāṅ nahīṅ. zabān boldī hai, par vekhdī nahīṅ. hatth ishārā kar sakde han, par tur ke nahīṅ jā sakde. iuṅ sāre indre āpṇī āpṇī kiriā karde han, tainūṅ dasse kauṇ?']}
          en="“The eyes see, but do not speak. The tongue speaks, but does not see. The hands can point, but cannot walk. So each of the senses does its own work: who is there to tell you?”"
          cite="(M. Singh, 2010, p. 261)"
        />

        <p>
          Dharam Rāj falls at his feet. The answer refuses both a lie and a betrayal: Yudhishthir neither
          deceives the butcher nor delivers the cow. It is also an observation about knowing. No single
          faculty delivers complete knowledge, and testimony is bounded by the position of the one who
          testifies. Seeing is not saying; the one who saw is not the one who speaks. Yudhishthir’s honesty
          includes honesty about the limits of what any knower can claim, which is precisely the honesty
          Brahmā lacked when he said “I alone am Brahm.” The two exempla mirror each other. One knower claims
          everything and is consumed; the other claims only what each faculty can bear, and is honoured by
          Dharma itself.
        </p>

        <h3>Virtue taken in</h3>

        <p>
          Mal Singh draws the moral with the sentence quoted above: <i>viddiā paṛh ke guṇ grahiṇ kīte jāṇ tāṅ
          hī saphalī hai</i>, “learning is fruitful only if, having studied, one takes on its virtues” (p. 261).
          It is worth noticing that in the chapter this sentence also opens the Brahmā passage. The same
          criterion that crowns Yudhishthir condemns Brahmā; the two stories are the positive and negative
          proofs of one claim.
        </p>

        <p>
          The contrast is between knowledge displayed and knowledge embodied. Duryodhan can recite what he
          has read; Yudhishthir has become what he read. The two figures complete the typology of Section III.
          Duryodhan, who finds no good person anywhere, is the bone-chewer, using learning to condemn others.
          Yudhishthir, with only two letters, is the reader who eats the marrow. The criterion this yields is
          practical and observable: to know whether education is working, look at how a person handles anger,
          injustice and the temptation to lie.
        </p>

        <h3>The third eye</h3>

        <p>The chapter extends this picture with a graded image of vision:</p>

        <Q
          gu={['ਦੁਇ ਦੁਇ ਲੋਚਨ ਸਰਬਣਾ, ਵਿਦਵਾਨਾ ਤ੍ਰੀਈ ਲੋਚਨਾ, ਪੰਡਤਾਨਾ ਸਪਤਾਨਾ, ਬ੍ਰਹਮ ਗਿਆਨੀ ਅਨੰਤ ਲੋਚਨਾ।']}
          tl={['dui dui lochan sarbaṇā, vidvānā trīī lochanā, paṇḍtānā saptānā, brahm giānī anant lochanā']}
          en="“All have two eyes; the learned have three; the scholars seven; the knower of the Divine has infinite eyes.”"
          cite="(M. Singh, 2010, p. 257)"
        />

        <p>
          Each form of knowledge adds a way of seeing: the surface, then the structure beneath it, then the
          history and systems around it, and finally a sight that is no longer one viewpoint among others. The
          brahm giānī sees, in effect, with the Divine’s own sight. The image completes Yudhishthir’s answer.
          His eyes, tongue and hands each had a partial view; the infinite-eyed knower is the one in whom
          partial views no longer compete. Gurbani, as Mal Singh reads it, warns against confusing the outward
          signs of learning with this inner sight:
        </p>

        <Q
          gu={[
            'ਪੜਿ ਪੁਸ੍ਤਕ ਸੰਧਿਆ ਬਾਦੰ ॥ ਸਿਲ ਪੂਜਸਿ ਬਗੁਲ ਸਮਾਧੰ ॥',
            'ਮੁਖਿ ਝੂਠੁ ਬਿਭੂਖਨ ਸਾਰੰ ॥ ਤ੍ਰੈਪਾਲ ਤਿਹਾਲ ਬਿਚਾਰੰ ॥',
            'ਗਲਿ ਮਾਲਾ ਤਿਲਕ ਲਿਲਾਟੰ ॥ ਦੁਇ ਧੋਤੀ ਬਸਤ੍ਰ ਕਪਾਟੰ ॥',
            'ਜੋ ਜਾਨਸਿ ਬ੍ਰਹਮੰ ਕਰਮੰ ॥ ਸਭ ਫੋਕਟ ਨਿਸਚੈ ਕਰਮੰ ॥',
            'ਕਹੁ ਨਾਨਕ ਨਿਸਚੌ ਧੵਾਵੈ ॥ ਬਿਨੁ ਸਤਿਗੁਰ ਬਾਟ ਨ ਪਾਵੈ ॥੧॥',
          ]}
          tl={[
            'paṛ pustak sandhiā bādaṅ, sil pūjas bagul samādhaṅ',
            'mukh jhūṭh bibhūkhan sāraṅ, traipāl tihāl bichāraṅ',
            'gal mālā tilak lilāṭaṅ, dui dhotī bastra kapāṭaṅ',
            'jo jānas brahmaṅ karmaṅ, sabh phokaṭ nischai karmaṅ',
            'kahu nānak nischau dhiāvai, bin satigur bāṭ na pāvai',
          ]}
          en="“One reads books, says the evening prayers and disputes; worships stones and sits in a heron’s trance; tells lies and calls them finery; recites the three-footed Gāyatrī three times a day; wears a rosary at the neck and a mark on the brow, two loincloths and a cloth over the head. One who knew the way of Brahm would know all these rites are hollow. Says Nanak: meditate with firm faith; without the True Guru the path is not found.”"
          cite="Guru Nanak Dev Ji, Salok Sahaskritī (GGS, n.d., Ang 1353)"
        />

        <p>
          The verse’s list belongs with the <i>kesū</i> flower of Section II: every visible mark of learning is
          present, and the one invisible quality is absent. Gurbani elsewhere recasts the instruments of
          learning rather than discarding them:
        </p>

        <Q
          gu={[
            'ਜਾਲਿ ਮੋਹੁ ਘਸਿ ਮਸੁ ਕਰਿ ਮਤਿ ਕਾਗਦੁ ਕਰਿ ਸਾਰੁ ॥',
            'ਭਾਉ ਕਲਮ ਕਰਿ ਚਿਤੁ ਲੇਖਾਰੀ ਗੁਰ ਪੁਛਿ ਲਿਖੁ ਬੀਚਾਰੁ ॥',
            'ਲਿਖੁ ਨਾਮੁ ਸਾਲਾਹ ਲਿਖੁ ਲਿਖੁ ਅੰਤੁ ਨ ਪਾਰਾਵਾਰੁ ॥੧॥',
          ]}
          tl={[
            'jāl moh ghas mas kar mat kāgad kar sār',
            'bhāu kalam kar chit lekhārī gur puchh likh bīchār',
            'likh nām sālāh likh likh ant na pārāvār',
          ]}
          en="“Burn attachment and grind it into ink; make the intellect the finest paper. Make love the pen and consciousness the scribe; ask the Guru, and write reflection. Write the Name, write its praise, write that which has no end or limit.”"
          cite="Guru Nanak Dev Ji, Sirīrāg (GGS, n.d., Ang 16)"
        />

        <p>
          Ink, paper, pen and scribe all remain, but each is turned toward a new purpose. The same movement
          shapes Guru Nanak’s <i>Paṭṭī</i>, which takes the letters a pandit teaches and makes each one a lesson
          on the Divine:
        </p>

        <Q
          gu={['ਸਸੈ ਸੋਇ ਸ੍ਰਿਸਟਿ ਜਿਨਿ ਸਾਜੀ ਸਭਨਾ ਸਾਹਿਬੁ ਏਕੁ ਭਇਆ ॥']}
          tl={['sasai soi srisaṭ jin sājī sabhnā sāhib ek bhaiā']}
          en={<>“<i>Sassā</i>: the One who fashioned the creation is the one Master of all.”</>}
          cite="Guru Nanak Dev Ji, Rāg Āsā, Paṭṭī Likhī (GGS, n.d., Ang 432)"
        />

        <p>
          The alphabet is not abandoned; it is taught again, from the beginning, with a new referent. The
          katha tradition’s ideal knower, on this reading, is not one who gives up learning but one whose
          learning has been reoriented, letter by letter.
        </p>

        <h2 id="s6">VI. Conclusion: Viddiā, the Self, and Sahaj</h2>

        <p>The chapter’s argument converges on a single line of Gurbani:</p>

        <Q
          gu={['ਵਿਦਿਆ ਵੀਚਾਰੀ ਤਾਂ ਪਰਉਪਕਾਰੀ ॥']}
          tl={['vidiā vīchārī tāṅ paraupkārī']}
          en="“When learning is reflected upon, one becomes a benefactor of others.”"
          cite="Guru Nanak Dev Ji, Rāg Āsā (GGS, n.d., Ang 356)"
        />

        <p>
          The verse names both conditions of true knowledge that the chapter develops. The first is{' '}
          <K g="ਵੀਚਾਰ">vīchār</K>, reflection: learning turned over until it becomes part of the knower, not
          merely read or memorised. The second is paraupkār, benefit to others: the knower’s transformation
          does not end in himself. The sequence matters. Reflection without service would be the second snake
          below, nourishing only itself; service without reflection would lack the inner change that makes it
          more than activity. Education, on this line, is not complete when the student succeeds. It is
          complete when others benefit from what the student has become.
        </p>

        <p>
          Mal Singh’s closing image restates the progression. He describes three kinds of snakes. The first
          spits its venom at others and dies having gained nothing. The second keeps its venom and feeds only
          on what passes by. The third empties itself of venom on the night of the full moon and is filled
          with nectar, an image he links to Bhagat Kabīr:
        </p>

        <Q
          gu={['ਸੋਮਵਾਰਿ ਸਸਿ ਅੰਮ੍ਰਿਤੁ ਝਰੈ ॥ ਚਾਖਤ ਬੇਗਿ ਸਗਲ ਬਿਖ ਹਰੈ ॥']}
          tl={['somvār sas amrit jharai, chākhat beg sagal bikh harai']}
          en="“On Monday the moon showers nectar; tasting it, all poison is quickly removed.”"
          cite="Bhagat Kabīr Ji, Gauṛī Vār Kabīr Jīu ke (GGS, n.d., Ang 344; M. Singh, 2010, p. 257)"
        />

        <p>
          The three snakes map onto the three readers of Section III, as Figure 1 sets out. Only the third
          rids itself of what poisons it, and only an emptied vessel can be filled. Mal Singh then quotes the{' '}
          <i>Sūraj Prakāsh</i> on the partnerships every quality requires:
        </p>

        <Q
          gu={[
            'ਗੁਣ ਬਿਹੀਨ ਪੁਜਾ ਕਹਾ, ਬਿਦਿਆ ਬਿਨ ਮਾਨਾ। ਜੀਤ ਕਹਾਂ ਬਿਨ ਸੁਰਤਾ, ਮਨ ਬਿਥ ਬਿਨ ਧਯਾਨਾ।',
            'ਬਿਨ ਸੰਤੋਖ ਉਰ ਸੁਖ ਕਹਾ, ਤਪ ਬਿਨਾ ਨ ਰਾਜੁ। ਗਯਾਨ ਕਹਾਂ ਬਿਨ ਸਤਿਗੁਰੁ, ਸੋਭਾ ਬਿਨ ਲਾਜੁ ॥੮॥',
          ]}
          tl={[
            'guṇ bihīn pujā kahā, bidiā bin mānā; jīt kahāṅ bin surtā, man bith bin dhayānā',
            'bin santokh ur sukh kahā, tap binā na rāju; gayān kahāṅ bin satiguru, sobhā bin lāju',
          ]}
          en="“What is honour without virtue, or esteem without learning? What is victory without valour, or meditation with a restless mind? What ease in the heart without contentment? Without austerity there is no rule. What is knowledge without the True Guru, or glory without honour?”"
          cite={<><i>Sūraj Prakāsh</i>, rās 3, aṃsu 38, Bhai Santokh Singh (as cited in M. Singh, 2010, p. 263)</>}
        />

        <p>
          Every item in the verse needs its partner, and knowledge’s partner is the Satguru. The need for a
          Guru, in this chapter, is not a confession of helplessness. It names the one thing the knower cannot
          supply from within: someone who can see which way his knowledge is pointing and turn it before it
          burns him, as Nārad’s brothers turned him.
        </p>

        <p>The chapter ends not by closing knowledge off but by opening it:</p>

        <Q
          gu={['ਗੁਰਮੁਖੀ ਅੱਖਰ ਜੋ ਹੈ ਭਾਈ। ਸਿੱਖ, ਸਿੱਖ ਤੇ ਸੀਖਹੁ ਜਾਈ।', 'ਔਰ ਜੋ ਵਿਦਿਆ ਜਹ ਤਹ ਹੋਈ। ਅਵਰਨ ਤੇ ਵੀ ਲੇਵਹੁ ਸੋਈ।']}
          tl={['gurmukhī akhar jo hai bhāī, sikh sikh te sīkhahu jāī', 'aur jo vidiā jah tah hoī, avran te vī levahu soī']}
          en="“The Gurmukhi letters, brother: Sikhs, learn them from one another. And whatever other learning exists, wherever it may be, take that too from others.”"
          cite="Rahitnāmā attributed to Bhai Desa Singh (as cited in M. Singh, 2010, p. 264)"
        />

        <p>
          The katha tradition’s critique of learning, then, is not anti-intellectual. It begins with the
          Guru’s letters and then sends the learner everywhere, welcoming every kind of knowledge, provided
          that knowledge is oriented rightly. The closing verse is also the chapter’s own method made
          explicit: Mal Singh has taken learning from Kālidās, the Purāṇas, the epic and the Upaniṣads, and
          tested all of it by Gurbani.
        </p>

        <h3>Three conclusions and an open question</h3>

        <p>
          This study suggests three conclusions about how the katha tradition understands knowledge. First, it
          defines viddiā functionally, by its effects on the knower and on others, rather than by its content.
          The test is sahaj within and paraupkār without. Second, it locates the decisive variable in the
          self. Brahmā, Nārad, Duryodhan and Yudhishthir differ not in what they know but in whether their
          knowing serves haumai or dissolves it. Third, it uses this criterion to draw boundaries, reading
          Vedānta’s highest claim to self-knowledge as the self’s highest self-assertion. Because the
          criterion is diagnostic rather than doctrinal, the boundary it draws differs from both the Nirmalā
          assimilation of Gurmat to Advaita and the reformist separation of Sikhism as a distinct “religion.”
          The chapter takes its materials from the wider Indic world and its measure from Gurbani alone.
        </p>

        <p>
          The second conclusion opens a larger question. In Mal Singh’s account, the self is both the place
          where knowledge fails and the place where it is fulfilled. Brahmā’s mind, “burning in the fire of
          haumai,” describes a condition of inner distress that no amount of learning relieves; Nārad’s
          describes that distress resolved into bliss. Gurbani states the paradox directly:
        </p>

        <Q
          gu={['ਹਉਮੈ ਦੀਰਘ ਰੋਗੁ ਹੈ ਦਾਰੂ ਭੀ ਇਸੁ ਮਾਹਿ ॥']}
          tl={['haumai dīragh rog hai dārū bhī is māhi']}
          en="“Haumai is a chronic illness, yet its remedy also lies within it.”"
          cite="Guru Angad Dev Ji, Āsā kī Vār (GGS, n.d., Ang 466)"
        />

        <p>
          If the remedy lies within the illness, then the self that burns is also the self that can be turned,
          and the movement from distress to sahaj is not an escape from the self but a reorientation of it.
          This is consistent with Mandair’s (2026) reading of haumai as something to be redirected rather than
          destroyed, and it is what the chapter’s exempla dramatise. How the Sikh interpretive tradition, from
          katha compendia like <i>Katha Praman Sagar</i> to the ṭīkās and the writings of twentieth-century
          interpreters, understands this self, and the role it plays in the movement from inner distress to
          sahaj, is a question this essay can only begin to raise. It is the question I am continuing to
          explore further with the grace of Guru Granth Sahib Ji.
        </p>

        <h2 id="refs">References</h2>
        <div className="refs">
          <p>
            Giani Jagtar Singh and Giani Mal Singh assume new roles at Sikh shrines. (2013, August 23).{' '}
            <i>Sikh24</i>.{' '}
            <a href="https://www.sikh24.com/2013/08/23/giani-jagtar-singh-and-giani-mal-singh-assume-new-roles-at-sikh-shrines/">https://www.sikh24.com/2013/08/23/giani-jagtar-singh-and-giani-mal-singh-assume-new-roles-at-sikh-shrines/</a>
          </p>
          <p>
            Giani Mal Singh appointed as Kesgarh Sahib’s new jathedar. (2013, August 15). <i>Singh Station</i>.{' '}
            <a href="https://singhstation.net/giani-mal-singh-appointed-as-kesgarh-sahibs-new-jathedar/">https://singhstation.net/giani-mal-singh-appointed-as-kesgarh-sahibs-new-jathedar/</a>
          </p>
          <p>
            Kalra, V. S. (2010). Rupturing the religious past in the postcolonial present.{' '}
            <i>Religions of South Asia</i>, <i>4</i>(2), 181–187.{' '}
            <a href="https://doi.org/10.1558/rosa.v4i2.181">https://doi.org/10.1558/rosa.v4i2.181</a>
          </p>
          <p>
            Mandair, A.-P. S. (2009). <i>Religion and the specter of the West: Sikhism, India, postcoloniality,
            and the politics of translation</i>. Columbia University Press.
          </p>
          <p>
            Mandair, A.-P. S. (2022). <i>Sikh philosophy: Exploring gurmat concepts in a decolonizing world</i>.
            Bloomsbury Academic.
          </p>
          <p>
            Mandair, A.-P. S. (2026). Sikh philosophy. In E. N. Zalta &amp; U. Nodelman (Eds.),{' '}
            <i>The Stanford encyclopedia of philosophy</i> (Spring 2026 ed.). Stanford University.{' '}
            <a href="https://plato.stanford.edu/archives/spr2026/entries/sikh-philosophy/">https://plato.stanford.edu/archives/spr2026/entries/sikh-philosophy/</a>
          </p>
          <p>Olivelle, P. (Trans.). (1996). <i>Upaniṣads</i>. Oxford University Press.</p>
          <p>
            Press Trust of India. (2017, August 15). Jathedar of Takht Kesgarh Sahib passes away.{' '}
            <i>Business Standard</i>.{' '}
            <a href="https://www.business-standard.com/article/pti-stories/jathedar-of-takht-kesgarh-sahib-passes-away-117081500886_1.html">https://www.business-standard.com/article/pti-stories/jathedar-of-takht-kesgarh-sahib-passes-away-117081500886_1.html</a>
          </p>
          <p>
            Shackle, C. (2008). Repackaging the ineffable: Changing styles of Sikh scriptural commentary.{' '}
            <i>Bulletin of the School of Oriental and African Studies</i>, <i>71</i>(2), 255–277.{' '}
            <a href="https://www.jstor.org/stable/40378770">https://www.jstor.org/stable/40378770</a>
          </p>
          <p>
            Singh, M. (2010). <i>Katha praman sagar</i> [Ocean of proofs for katha]. Chattar Singh Jiwan Singh.
          </p>
          <p>
            Singh, P. (2023). Sikh interpretive traditions. In P. Singh &amp; A.-P. S. Mandair (Eds.),{' '}
            <i>The Sikh world</i>. Routledge.{' '}
            <a href="https://doi.org/10.4324/9780429455322-29">https://doi.org/10.4324/9780429455322-29</a>
          </p>
          <p>
            Singh, T. (n.d.). Kathā. In H. Singh (Ed.), <i>The encyclopaedia of Sikhism</i>. Punjabi University.{' '}
            <a href="https://eos.learnpunjabi.org/KATHA.html">https://eos.learnpunjabi.org/KATHA.html</a>
          </p>
          <p><i>Sri Guru Granth Sahib</i>. (n.d.). Shiromani Gurdwara Parbandhak Committee.</p>
          <p>
            Tribune News Service. (2017, August 15). Takht Kesgarh Sahib jathedar Giani Mal Singh passes away.{' '}
            <i>The Tribune</i>.{' '}
            <a href="https://www.tribuneindia.com/news/archive/punjab/takht-kesgarh-sahib-jathedar-giani-mal-singh-passes-away-452490/">https://www.tribuneindia.com/news/archive/punjab/takht-kesgarh-sahib-jathedar-giani-mal-singh-passes-away-452490/</a>
          </p>
        </div>

        <p className="mt-10 type-footnote text-ink-600">
          © 2026 Jasvant Singh Dosanjh. Gurbani text follows the standard SGPC edition. Translations of
          Gurbani and of <i>Katha Praman Sagar</i> are the author’s own.
        </p>
      </EssayShell>
    </>
  );
}
