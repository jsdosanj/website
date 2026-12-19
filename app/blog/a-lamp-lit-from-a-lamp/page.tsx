import { Fragment } from 'react';
import EssayShell from '@/components/EssayShell';
import JsonLd from '@/components/JsonLd';
import { Contents, K, KeyTerms, Q } from '@/components/Scripture';
import { pageGraph, pageMetadata, postingGraph, type PageDescriptor } from '@/lib/site-metadata';
import { categoryById, essayBySlug } from '../essays';

const SLUG = 'a-lamp-lit-from-a-lamp';
const essay = essayBySlug(SLUG)!;

const page: PageDescriptor = {
  path: `/blog/${SLUG}`,
  ogSlug: `blog-${SLUG}`,
  title: `${essay.title}: Satguru, the Ten Gurus and the Guruship of the Word`,
  description:
    'Who is the Guru in Sikh thought? A reading of what Gurbani, the Bhatts, Satta and Balvand, and Bhai Gurdas say about the Satguru, the one light in ten bodies, the seat of guruship and its passing to the Guru Granth Sahib.',
  keywords: [
    'Satguru', 'Guru', 'gurgaddī', 'guruship', 'jot', 'Shabad Guru', 'Guru Granth Sahib', 'Bhatt Savaiye',
    'Satta and Balvand', 'Siddh Gosht', 'Bhai Gurdas', 'Mahan Kosh', 'Sikh theology', 'Sikh studies',
  ],
};

const base = pageMetadata(page);
export const metadata = { ...base, openGraph: { ...base.openGraph, type: 'article' as const, publishedTime: essay.published, modifiedTime: essay.published, authors: ['Jasvant Singh Dosanjh'], section: 'Research', tags: page.keywords } };

/** Figure 1: passings of the guruship as witnessed in the Guru Granth Sahib itself, and the two later ones. */
const passings: { from: string; to: string; witness: React.ReactNode; ref: string }[] = [
  { from: 'Guru Nanak', to: 'Guru Angad', witness: <>“The light is the same, the way the same; the King has only changed his body.”</>, ref: 'Satta and Balvand, Ang 966' },
  { from: 'Guru Angad', to: 'Guru Amar Das', witness: <>“Angad, showing grace, established Amar as the Satguru.”</>, ref: 'Bhatt Mathura, Ang 1408' },
  { from: 'Guru Amar Das', to: 'Guru Ram Das', witness: <>“All the Sikhs, kin, sons and brothers fell at Ram Das’s feet.”</>, ref: 'Baba Sundar, Sadd, Angs 923–924' },
  { from: 'Guru Ram Das', to: 'Guru Arjan', witness: <>“To carry the world across, Guru Ram Das placed the Guru’s light in Arjan.”</>, ref: 'Bhatt Mathura, Ang 1409' },
  { from: 'Guru Arjan', to: 'the Granth (1604)', witness: <>Installed at Harmandir Sahib; tradition remembers Ang 783 as its first hukam.</>, ref: 'Tradition; Mann (2001)' },
  { from: 'Guru Gobind Singh', to: 'the Granth (1708)', witness: <>Guruship given to the scripture at Nanded, shortly before his death.</>, ref: 'Tradition; Nabha (1930)' },
];

const contents: [string, string][] = [
  ['intro', 'Introduction'],
  ['s1', 'I. The words'],
  ['s2', 'II. Person and word'],
  ['s3', 'III. One light, ten bodies'],
  ['s4', 'IV. The seat and its duty'],
  ['s5', 'V. Why the Gurus waited'],
  ['s6', 'VI. The book'],
  ['s7', 'VII. Conclusion'],
  ['refs', 'References'],
];

const terms: [string, string, React.ReactNode][] = [
  ['ਸਤਿਗੁਰੁ', 'satigur', 'The True Guru. The Mahan Kosh: Sanskrit sadguru; Guru Nanak; a teacher who gives the highest instruction.'],
  ['ਗੁਰੁ', 'gur, guru', 'Teacher of dharma; Guru Nanak; the Supreme, the Creator; and, as an adjective, “weighty, heavy.”'],
  ['ਜੋਤਿ', 'jot', 'Light; in Gurbani, the divine light that is present in all and was “the same” in each Guru.'],
  ['ਜੁਗਤਿ', 'jugat', 'Way, method, discipline; with jot, the pair Satta and Balvand use for what did not change between the Gurus.'],
  ['ਸਬਦੁ', 'sabad', 'The Word; in the Siddh Gosht, “the Shabad is the Guru.”'],
  ['ਗੁਰਮੰਤ੍ਰ', 'guramaṅtr', 'The Guru’s mantra, the Name as given by the Guru.'],
  ['ਗੁਰਿਆਈ', 'guriāī', 'Guruship, the Guru’s office; also called gurgaddī, the Guru’s seat.'],
  ['ਨਿਰਗੁਣ / ਸਰਗੁਣ', 'niragun / saragun', 'God without attributes and God with attributes: the unmanifest and the manifest.'],
];

export default function Post() {
  const posting = postingGraph({
    path: page.path,
    ogSlug: `blog-${SLUG}`,
    title: `${essay.title}: Satguru, the Ten Gurus and the Guruship of the Word in Gurbani`,
    description: page.description!,
    published: essay.published,
    section: categoryById(essay.category).label,
    keywords: page.keywords,
  });

  return (
    <>
      <JsonLd data={pageGraph(page, [posting])} />
      <EssayShell slug={SLUG}>
        <p className="type-subhead text-ink-600">Working paper · December 2026</p>

        <div className="card p-6 sm:p-8 my-8 flex flex-col gap-6">
          <div>
            <h2 className="!mt-0 !text-base !font-semibold !text-kesari-700">Abstract</h2>
            <p>
              Sikhs speak of ten Gurus and of one Guru, of a person and of a book, of Guru Nanak and of the Word.
              How do these fit together? This essay gathers what the Guru Granth Sahib itself says about the{' '}
              <i>Satguru</i>: the hymns of the Gurus, the praise-poems of the Bhatts and of Satta and Balvand, and
              the <i>Vārāṅ</i> of Bhai Gurdas. It reads them alongside the definitions in Bhai Kahn Singh Nabha’s{' '}
              <i>Mahan Kosh</i> and recent scholarship on the making of the Sikh scripture.
            </p>
            <p className="!mb-0">
              I argue that Gurbani answers with a single image used in several ways: one light passing from body
              to body, “the same light, the same way,” the way one lamp lights another. On this view the Guru is
              never simply a human teacher, and guruship is not a rank that a person earns. It is a seat, with a
              duty attached, that the one light occupies in turn. That is why the Gurus could wait for it, why the
              one who passed it on remained Guru, and why it could finally pass to a book.
            </p>
          </div>
          <div className="text-center order-first" role="img" aria-label="The word satigur, True Guru, in Gurmukhi">
            <p className="gurmukhi !m-0 text-navy-900 text-[clamp(4.5rem,12vw,7.5rem)] leading-[1.15] font-medium" aria-hidden="true">
              <span className="text-kesari-700">ਸਤਿਗੁਰੁ</span>
            </p>
            <p className="!m-0 type-footnote text-ink-600" aria-hidden="true">
              satigur, the True Guru: one light, many lamps
            </p>
          </div>
        </div>

        <figure className="my-10 border-t-2 border-kesari-500">
          <figcaption className="mt-3 mb-4 type-subhead text-ink-600">
            Figure 1. Passings of the guruship. The first four are witnessed inside the Guru Granth Sahib itself;
            the last two rest on tradition and history.
          </figcaption>
          <div className="grid sm:grid-cols-[12rem_minmax(0,1fr)_11rem] border-t border-navy-800/12 text-[0.92rem] leading-snug">
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Passing</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Witness</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900 bg-paper-200">Source</div>
            {passings.map((p, i) => (
              <Fragment key={p.to}>
                <div className="pt-4 sm:p-3 sm:border-b border-navy-800/12">
                  <span className="text-kesari-700 font-semibold mr-1">{i + 1}</span>
                  <b className="font-semibold text-navy-900">{p.from}</b> <span className="text-ink-600">to {p.to}</span>
                </div>
                <div className="p-3 sm:border-b border-navy-800/12 text-ink-800">{p.witness}</div>
                <div className="p-3 border-b border-navy-800/12 text-ink-800 bg-paper-200">{p.ref}</div>
              </Fragment>
            ))}
          </div>
        </figure>

        <Contents items={contents} />

        <KeyTerms terms={terms} />

        <h2 id="intro">Introduction</h2>

        <p>
          Ask a Sikh child how many Gurus there are and you may get three different answers. Ten, counting from
          Guru Nanak to Guru Gobind Singh. Eleven, adding the Guru Granth Sahib. Or one, because, as the child has
          heard in the gurdwara, all of them are Guru Nanak. None of these answers is wrong, and the way they fit
          together is one of the most interesting things in Sikh theology.
        </p>

        <p>
          The question matters for more than counting. If the Guru was a series of wise men, then the Guru Granth
          Sahib is a collection of their writings, to be honoured as one honours a great book. If the Guru is
          something else, a light that has used a body and now uses a book, then bowing to the scripture means
          something quite different. Gurbani is not silent on this. It contains first-hand witnesses to the
          passing of the guruship, written by people who were there.
        </p>

        <p>
          This essay is based on my own lecture on the subject. Unlike the other papers in this series it does not
          follow a chapter of <i>Katha Praman Sagar</i>; it works directly from Gurbani. The lecture misplaced some
          references and attached one well-known question to the wrong hymn; I give the corrections as I go, and a
          full list is kept in the site’s verification log.
        </p>

        <h2 id="s1">I. The Words</h2>

        <p>
          Gurbani uses several words for the Guru: <i>satigur</i>, <i>gur</i>, <i>guru</i>, and in some places{' '}
          <i>sādh</i> and <i>sant</i>. The <i>Mahan Kosh</i> gives <K g="ਸਤਿਗੁਰੁ">satigur</K> two senses: Guru
          Nanak Dev, and “a teacher who gives the highest instruction,” from the Sanskrit <i>sadguru</i> (Nabha,
          1930, s.v. ਸਤਗੁਰ). Its entry for <K g="ਗੁਰੁ">guru</K> is much longer. A guru is a “teacher of dharma”;
          the word also names Guru Nanak, and also “the Supreme, the Creator”; and as an adjective it means
          “weighty, heavy” (Nabha, 1930, s.v. ਗੁਰੁ). That last sense is the root meaning. Copeman and Ikegame open
          their survey of gurus in South Asia with the dictionary entry that gives both the Sanskrit “weighty,
          grave” and, among its definitions, “each of the first ten leaders of the Sikh religion” (Copeman &amp;
          Ikegame, 2012).
        </p>

        <p>
          So the dictionary already holds the problem this essay is about. The same word names a human teacher, a
          particular person, and God. Gurbani does not treat these as three separate meanings that happen to share
          a word. It treats them as one. A hymn of Guru Ram Das says:
        </p>

        <Q
          gu={['ਸਤਿਗੁਰੁ ਮੇਰਾ ਸਦਾ ਸਦਾ ਨਾ ਆਵੈ ਨਾ ਜਾਇ ॥', 'ਓਹੁ ਅਬਿਨਾਸੀ ਪੁਰਖੁ ਹੈ ਸਭ ਮਹਿ ਰਹਿਆ ਸਮਾਇ ॥੧੩॥']}
          tl={['satigur merā sadā sadā nā āvai nā jāi', 'oh abināsī purakh hai sabh mahi rahiā samāi']}
          en="“My True Guru, forever and ever, neither comes nor goes. He is the imperishable Being, contained in all.”"
          cite="Guru Ram Das Ji, Rāg Sūhī (GGS, n.d., Ang 759)"
        />

        <p>
          The Satguru does not come and go, that is, is not born and does not die. The second line uses of the
          Satguru words that Gurbani elsewhere uses of God: imperishable, present in everything. Guru Arjan says it
          in five words: <span className="gurmukhi" lang="pa">ਗੁਰੁ ਪਰਮੇਸਰੁ ਏਕੋ ਜਾਣੁ</span>, “know the Guru and the
          Supreme Lord as one” (GGS, n.d., Ang 864).
        </p>

        <h2 id="s2">II. Person and Word</h2>

        <p>
          If the Satguru neither comes nor goes, who is meant? Gurbani names a person. Guru Arjan, closing a hymn
          of thanksgiving, says:
        </p>

        <Q
          gu={['ਸਭ ਤੇ ਵਡਾ ਸਤਿਗੁਰੁ ਨਾਨਕੁ ਜਿਨਿ ਕਲ ਰਾਖੀ ਮੇਰੀ ॥੪॥੧੦॥੫੭॥']}
          tl={['sabh te vaḍā satigur nānak jin kal rākhī merī']}
          en="“Greatest of all is the True Guru Nanak, who has kept my honour.”"
          cite="Guru Arjan Dev Ji, Rāg Sūhī (GGS, n.d., Ang 750)"
        />

        <p>
          Here “Nanak” is not the signature that closes most hymns but the subject of the sentence: the Satguru{' '}
          <i>is</i> Nanak. The <i>Savaiye</i> of the Bhatts, the court poets whose praise of the first five Gurus
          is included in the Guru Granth Sahib, say the same of each Guru in turn. The first of them opens:
        </p>

        <Q
          gu={['ਇਕ ਮਨਿ ਪੁਰਖੁ ਧਿਆਇ ਬਰਦਾਤਾ ॥', 'ਸੰਤ ਸਹਾਰੁ ਸਦਾ ਬਿਖਿਆਤਾ ॥', 'ਤਾਸੁ ਚਰਨ ਲੇ ਰਿਦੈ ਬਸਾਵਉ ॥', 'ਤਉ ਪਰਮ ਗੁਰੂ ਨਾਨਕ ਗੁਨ ਗਾਵਉ ॥੧॥']}
          tl={['ik man purakh dhiāi baradātā', 'saṅt sahār sadā bikhiātā', 'tās charan le ridai basāvau', 'tau param gurū nānak gun gāvau']}
          en="“With a single mind, meditate on the Being, the giver of blessings, the support of the saints, renowned forever. Taking His feet, I enshrine them in my heart, and then I sing the praises of the supreme Guru Nanak.”"
          cite="Bhatt Kalh, Savaiye of the First Guru (GGS, n.d., Ang 1389)"
        />

        <p>
          My lecture read the feet in the third line as Guru Nanak’s. Grammatically, <i>tās</i>, “His,” points back
          to the <i>purakh</i>, the Being, of the first line, and the fourth line then turns to Guru Nanak. The
          stanza can be read as moving from God to Guru, or as naming one reality twice. Either way it raises the
          lecture’s question. Guru Nanak no longer has feet that can be touched. What, then, is the Sikh asked to
          hold in the heart?
        </p>

        <p>Bhai Gurdas gives a direct answer:</p>

        <Q
          gu={['ਗੁਰ ਮੂਰਤਿ ਗੁਰ ਸਬਦੁ ਹੈ ਸਾਧਸੰਗਤਿ ਮਿਲਿ ਅੰਮ੍ਰਿਤ ਵੇਲਾ ।']}
          tl={['gur mūrat gur sabad hai sādhasaṅgat mil aṅmrit velā']}
          en="“The Guru’s image is the Guru’s Word, met in the holy congregation in the ambrosial hours.”"
          cite="Bhai Gurdas Ji, Vārāṅ, Vār 24, Pauṛī 11"
        />

        <p>
          And Guru Ram Das: <span className="gurmukhi" lang="pa">ਬਾਣੀ ਗੁਰੂ ਗੁਰੂ ਹੈ ਬਾਣੀ</span>, “the Word is the
          Guru, and the Guru is the Word” (GGS, n.d., Ang 982). The clearest statement, though, comes from Guru
          Nanak himself, in his long dialogue with the Siddh yogis. They ask him the question every spiritual
          teacher in his world was expected to answer:
        </p>

        <Q
          gu={['ਤੇਰਾ ਕਵਣੁ ਗੁਰੂ ਜਿਸ ਕਾ ਤੂ ਚੇਲਾ ॥']}
          tl={['terā kavaṇ gurū jis kā tū chelā']}
          en="“Who is your Guru, whose disciple are you?”"
          cite="Guru Nanak Dev Ji, Siddh Goshṭ, Rāg Rāmkalī (GGS, n.d., Ang 942)"
        />

        <Q
          gu={['ਸਬਦੁ ਗੁਰੂ ਸੁਰਤਿ ਧੁਨਿ ਚੇਲਾ ॥', 'ਅਕਥ ਕਥਾ ਲੇ ਰਹਉ ਨਿਰਾਲਾ ॥', 'ਨਾਨਕ ਜੁਗਿ ਜੁਗਿ ਗੁਰ ਗੋਪਾਲਾ ॥']}
          tl={['sabad gurū surat dhun chelā', 'akath kathā le rahau nirālā', 'nānak jug jug gur gopālā']}
          en="“The Word is the Guru; consciousness attuned to it is the disciple. Holding to the unspoken story, I remain detached. Nanak: through every age, the Lord of the world is the Guru.”"
          cite="Guru Nanak Dev Ji, Siddh Goshṭ, Rāg Rāmkalī (GGS, n.d., Ang 943)"
        />

        <p>
          My lecture attached the Siddhs’ question to a different hymn, in Rāg Soraṭh, which ends “Nanak has met
          that Guru: the infinite, transcendent Supreme Lord” (GGS, n.d., Ang 599). That line makes the same point,
          that Guru Nanak’s Guru is God. But the question and answer belong to the <i>Siddh Goshṭ</i>, and the
          answer there is sharper: the Guru is the <K g="ਸਬਦੁ">sabad</K>, the Word.
        </p>

        <p>
          Put these together and the lecture’s position follows. The Guru is a person, Guru Nanak; the Guru is the
          Word; the Guru is God. These are not three Gurus but one, met in three ways. The lecture put this
          strongly: Guru Nanak is not a human soul that became enlightened, but the divine light, which took a
          body as its vessel. It quoted a line of Guru Ram Das on the Guru’s body:
        </p>

        <Q
          gu={['ਗੁਰ ਅੰਮ੍ਰਿਤ ਭਿੰਨੀ ਦੇਹੁਰੀ ਅੰਮ੍ਰਿਤੁ ਬੁਰਕੇ ਰਾਮ ਰਾਜੇ ॥', 'ਜਿਨਾ ਗੁਰਬਾਣੀ ਮਨਿ ਭਾਈਆ ਅੰਮ੍ਰਿਤਿ ਛਕਿ ਛਕੇ ॥']}
          tl={['gur aṅmrit bhiṅnī dehurī aṅmrit burake rām rāje', 'jinā gurabāṇī man bhāīā aṅmrit chhak chhake']}
          en="“The Guru’s body is soaked in nectar, and sprinkles nectar. Those whose minds love the Guru’s Word drink it and drink again.”"
          cite="Guru Ram Das Ji, Rāg Āsā (GGS, n.d., Ang 449)"
        />

        <p>
          Notice how the second line moves at once from the body to the Word. The nectar that flows from the
          Guru’s body is drunk by those who love the <i>gurbāṇī</i>. This is a theological position, and I state it
          as the lecture’s. But it is built from Gurbani’s own lines, and those lines consistently refuse to
          separate the Guru’s person from the Guru’s Word.
        </p>

        <h2 id="s3">III. One Light, Ten Bodies</h2>

        <p>
          If the Guru is the light and not the body, then a change of body is not a change of Guru. The Guru
          Granth Sahib contains a remarkable witness to this. Satta and Balvand, the musicians of the Guru’s court,
          describe the moment Guru Nanak installed Guru Angad:
        </p>

        <Q
          gu={[
            'ਗੁਰਿ ਚੇਲੇ ਰਹਰਾਸਿ ਕੀਈ ਨਾਨਕਿ ਸਲਾਮਤਿ ਥੀਵਦੈ ॥',
            'ਸਹਿ ਟਿਕਾ ਦਿਤੋਸੁ ਜੀਵਦੈ ॥੧॥',
            'ਲਹਣੇ ਦੀ ਫੇਰਾਈਐ ਨਾਨਕਾ ਦੋਹੀ ਖਟੀਐ ॥',
            'ਜੋਤਿ ਓਹਾ ਜੁਗਤਿ ਸਾਇ ਸਹਿ ਕਾਇਆ ਫੇਰਿ ਪਲਟੀਐ ॥',
          ]}
          tl={[
            'gur chele raharās kīī nānak salāmat thīvadai',
            'sahi ṭikā ditos jīvadai',
            'lahaṇe dī pherāīai nānakā dohī khaṭīai',
            'jot ohā jugat sāi sahi kāiā pher palaṭīai',
          ]}
          en="“The Guru bowed to his disciple while Nanak was still alive; the King gave him the mark of succession while he lived. Lahina’s reign was proclaimed, earned by Nanak. The light is the same, the way is the same; the King has only changed his body.”"
          cite="Satta and Balvand, Rāmkalī kī Vār (GGS, n.d., Ang 966)"
        />

        <p>
          <i>Jot ohā jugat sāi</i>: the same <K g="ਜੋਤਿ">jot</K>, the same <K g="ਜੁਗਤਿ">jugat</K>. Only the{' '}
          <i>kāiā</i>, the body, has been changed. The Bhatt Mathura traces the same light through four bodies to a
          fifth:
        </p>

        <Q
          gu={[
            'ਜੋਤਿ ਰੂਪਿ ਹਰਿ ਆਪਿ ਗੁਰੂ ਨਾਨਕੁ ਕਹਾਯਉ ॥',
            'ਤਾ ਤੇ ਅੰਗਦੁ ਭਯਉ ਤਤ ਸਿਉ ਤਤੁ ਮਿਲਾਯਉ ॥',
            'ਅੰਗਦਿ ਕਿਰਪਾ ਧਾਰਿ ਅਮਰੁ ਸਤਿਗੁਰੁ ਥਿਰੁ ਕੀਅਉ ॥',
            'ਅਮਰਦਾਸਿ ਅਮਰਤੁ ਛਤ੍ਰੁ ਗੁਰ ਰਾਮਹਿ ਦੀਅਉ ॥',
            'ਗੁਰ ਰਾਮਦਾਸ ਦਰਸਨੁ ਪਰਸਿ ਕਹਿ ਮਥੁਰਾ ਅੰਮ੍ਰਿਤ ਬਯਣ ॥',
            'ਮੂਰਤਿ ਪੰਚ ਪ੍ਰਮਾਣ ਪੁਰਖੁ ਗੁਰੁ ਅਰਜੁਨੁ ਪਿਖਹੁ ਨਯਣ ॥੧॥',
          ]}
          tl={[
            'jot rūp har āp gurū nānak kahāyau',
            'tā te aṅgad bhayau tat siu tat milāyau',
            'aṅgad kirapā dhār amar satigur thir kīau',
            'amaradās amarat chhatr gur rāmah dīau',
            'gur rāmadās darasan paras kahi mathurā aṅmrit bayaṇ',
            'mūrat paṅch pramāṇ purakh gur arajun pikhahu nayaṇ',
          ]}
          en="“Hari Himself, in the form of light, was called Guru Nanak. From him came Angad, essence merged with essence. Angad, showing grace, established Amar as the True Guru; Amar Das gave Guru Ram the canopy of immortality. Having touched the sight of Guru Ram Das, says Mathura, speech turns to nectar. With your own eyes, behold the fifth form, the Being approved: Guru Arjan.”"
          cite="Bhatt Mathura, Savaiye of the Fifth Guru (GGS, n.d., Ang 1408)"
        />

        <p>
          The first line does not say that Guru Nanak became divine. It says that the divine, in the form of light,
          was called Guru Nanak. And the last line asks the listener to see, with their own eyes, Guru Arjan as the
          fifth form of the same light. A few stanzas later Mathura says that Guru Ram Das “placed
          the Guru’s light in Arjan,” and warns: “do not think there is any difference” between God and Guru (GGS,
          n.d., Ang 1409).
        </p>

        <p>
          The <i>Mahan Kosh</i> preserves an image, which it attributes to Guru Hargobind, that fits this exactly.
          Nabha lists four kinds of guru. The <i>bhriṅgī</i> insect turns some other insects into its own kind, but
          not all. The philosopher’s stone turns iron into gold, but does not make it a philosopher’s stone. The
          sandalwood tree makes nearby trees fragrant in season, but never the bamboo. The fourth is the{' '}
          <i>dīpak</i> guru, the lamp, which “makes another lamp alight just like itself” (Nabha, 1930, s.v. ਗੁਰੁ).
          A lamp lit from a lamp is not a copy or a successor in the ordinary sense. The flame is the same flame.
          That is what Satta and Balvand mean by “the same light, the same way.”
        </p>

        <p>
          The lecture took one more step. Gurbani speaks of God as both <i>niragun</i>, without attributes, and{' '}
          <i>saragun</i>, with attributes, and treats neither as lower than the other. Āsā kī Vār opens:
        </p>

        <Q
          gu={['ਆਪੀਨ੍ਹੈ ਆਪੁ ਸਾਜਿਓ ਆਪੀਨ੍ਹੈ ਰਚਿਓ ਨਾਉ ॥', 'ਦੁਯੀ ਕੁਦਰਤਿ ਸਾਜੀਐ ਕਰਿ ਆਸਣੁ ਡਿਠੋ ਚਾਉ ॥']}
          tl={['āpīnhai āp sājio āpīnhai rachio nāu', 'duyī kudarat sājīai kar āsaṇ ḍiṭho chāu']}
          en="“He made Himself by Himself, and by Himself fashioned the Name. Second, He made creation; taking His seat within it, He watches with delight.”"
          cite="Guru Nanak Dev Ji, Āsā kī Vār (GGS, n.d., Ang 463)"
        />

        <p>
          If the one God can be both beyond form and present within it, the lecture argued, there is no puzzle in
          one light appearing in ten forms. The lecture also warned against the urge to explain <i>why</i> it is
          so, quoting <i>Sukhmanī</i>: <span className="gurmukhi" lang="pa">ਪਿਤਾ ਕਾ ਜਨਮੁ ਕਿ ਜਾਨੈ ਪੂਤੁ</span>, “what
          does a son know of his father’s birth?” (GGS, n.d., Ang 284). We can describe what has been given. We are
          not placed to know why.
        </p>

        <h2 id="s4">IV. The Seat and Its Duty</h2>

        <p>
          If every Guru was always the one light, what changed when the guruship passed? The lecture’s answer is
          that guruship, <K g="ਗੁਰਿਆਈ">guriāī</K> or <i>gurgaddī</i>, the Guru’s seat, is an office with a task:
          to give the Name to the world as the <K g="ਗੁਰਮੰਤ੍ਰ">guramaṅtr</K>. The Name is everywhere, but it comes
          to a person through the Guru’s instruction: “all sins and faults are destroyed by repeating Hari’s Name
          through the Guru’s mantra” (Guru Arjan, <span className="gurmukhi" lang="pa">ਕਿਲਵਿਖ ਸਭਿ ਦੋਖ ਬਿਨਾਸਨੁ ਹਰਿ ਨਾਮੁ ਜਪੀਐ ਗੁਰ ਮੰਤਨ ਕੈ</span>,
          Ang 925). And the Guru is how God chooses to be met: “He took on His own body in the form of the holy one”
          (<span className="gurmukhi" lang="pa">ਸਾਧ ਰੂਪ ਅਪਨਾ ਤਨੁ ਧਾਰਿਆ</span>, Ang 1005).
        </p>

        <p>
          This raises an obvious question about the first Guru. If no one receives the Name except from a Guru,
          from whom did Guru Nanak receive it? Bhai Gurdas’s account of Guru Nanak’s mission begins:
        </p>

        <Q
          gu={[
            'ਪਹਿਲਾ ਬਾਬੇ ਪਾਯਾ ਬਖਸੁ ਦਰਿ ਪਿਛੋਦੇ ਫਿਰਿ ਘਾਲਿ ਕਮਾਈ ।',
            'ਬਾਬਾ ਪੈਧਾ ਸਚਿ ਖੰਡਿ ਨਉ ਨਿਧਿ ਨਾਮੁ ਗਰੀਬੀ ਪਾਈ ।',
            'ਬਾਬਾ ਦੇਖੈ ਧਿਆਨੁ ਧਰਿ ਜਲਤੀ ਸਭਿ ਪ੍ਰਿਥਵੀ ਦਿਸਿ ਆਈ ।',
            'ਬਾਝੁ ਗੁਰੂ ਗੁਬਾਰੁ ਹੈ ਹੈ ਹੈ ਕਰਦੀ ਸੁਣੀ ਲੁਕਾਈ ।',
          ]}
          tl={[
            'pahilā bābe pāyā bakhas dar pichhode phir ghāl kamāī',
            'bābā paidhā sach khaṅḍ nau nidh nām garībī pāī',
            'bābā dekhai dhiān dhar jalatī sabh prithavī dis āī',
            'bājh gurū gubār hai hai hai karadī suṇī lukāī',
          ]}
          en="“First the Baba received the gift at the Lord’s door; only afterwards did he labour. … The Baba was robed with honour in the realm of truth, and received the nine treasures of the Name, and humility. The Baba looked in meditation and saw the whole earth burning. Without the Guru there is pitch darkness: he heard the people crying out.”"
          cite="Bhai Gurdas Ji, Vārāṅ, Vār 1, Pauṛī 24"
        />

        <p>
          The order is the point. The gift came first, at the divine door; the discipline and the travels came
          after. Guru Nanak’s Guru was God directly, as the Soraṭh hymn and the <i>Siddh Goshṭ</i> both say. The
          lecture drew the consequence firmly: this is not a path open to anyone else. Guru Nanak could take God as
          Guru without a human Guru before him because he was the source of the line, not a member of it. Everyone
          after receives the Name through the seat he established.
        </p>

        <p>
          My lecture placed this moment at the Veīṅ river at Sultanpur, where, in the well-known story, Guru Nanak
          disappeared into the water for three days and came out with his mission. The <i>Mahan Kosh</i> records
          that Guru Nanak bathed in the Kālī Veīṅ while he lived at Sultanpur (Nabha, 1930, s.v. ਵੇਈਂ). But the
          disappearance and the return are told in the <i>janamsākhīs</i>, the later hagiographies of Guru Nanak,
          and not in Bhai Gurdas, who does not name a river. James Hegarty, studying one of them, the B40 Janam Sakhi, suggests that
          such narratives widened the “social appeal and cosmic scope” of Guru Nanak and his verse (Hegarty, 2010).
          The story may be true; it is simply a different kind of source, and I keep the two apart.
        </p>

        <h2 id="s5">V. Why the Gurus Waited</h2>

        <p>
          A common objection to the lecture’s view runs like this. If Guru Angad was always Guru, why did he serve
          Guru Nanak for years before taking the seat? The lecture answered by turning the question around.
        </p>

        <p>
          First, look at the other side of each passing. Satta and Balvand say that Guru Nanak bowed to his
          disciple “while Nanak was still alive” (Ang 966). If guruship were a rank held by one person at a time,
          then for that period Guru Nanak would have stopped being Guru. No Sikh would say so. But if Guru Nanak
          did not stop being Guru when Guru Angad took the seat, then Guru Angad need not have begun being Guru
          only when he took it. What changed hands was the seat and its duty, not the light.
        </p>

        <p>
          Second, the same pattern recurs. Guru Arjan grew up in the house of Guru Ram Das and did not take the
          seat until his father passed it on. Guru Tegh Bahadur, son of Guru Hargobind, lived through his father’s
          guruship and those of Guru Har Rai and Guru Har Krishan before the seat came to him. Each waited, not
          because the light was absent, but because the seat was occupied.
        </p>

        <p>
          Third, the passing was made public, and the Sikhs were told whom to bow to. The <i>Sadd</i> of Baba Sundar,
          composed on the passing of Guru Amar Das, describes the scene:
        </p>

        <Q
          gu={[
            'ਸਤਿਗੁਰੂ ਪਰਤਖਿ ਹੋਦੈ ਬਹਿ ਰਾਜੁ ਆਪਿ ਟਿਕਾਇਆ ॥',
            'ਸਭਿ ਸਿਖ ਬੰਧਪ ਪੁਤ ਭਾਈ ਰਾਮਦਾਸ ਪੈਰੀ ਪਾਇਆ ॥੪॥',
          ]}
          tl={['satigurū paratakh hodai bahi rāj āp ṭikāiā', 'sabh sikh baṅdhap put bhāī rāmadās pairī pāiā']}
          en="“While still present in the body, the True Guru sat and himself installed the reign. All the Sikhs, kin, sons and brothers, he set at Ram Das’s feet.”"
          cite="Baba Sundar, Rāmkalī Sadd (GGS, n.d., Ang 923)"
        />

        <Q
          gu={['ਮੋਹਰੀ ਪੁਤੁ ਸਨਮੁਖੁ ਹੋਇਆ ਰਾਮਦਾਸੈ ਪੈਰੀ ਪਾਇ ਜੀਉ ॥', 'ਸਭ ਪਵੈ ਪੈਰੀ ਸਤਿਗੁਰੂ ਕੇਰੀ ਜਿਥੈ ਗੁਰੂ ਆਪੁ ਰਖਿਆ ॥']}
          tl={['moharī put sanamukh hoiā rāmadāsai pairī pāi jīu', 'sabh pavai pairī satigurū kerī jithai gurū āp rakhiā']}
          en="“His son Mohri came forward and fell at Ram Das’s feet. Everyone falls at the feet of the True Guru, where the Guru has placed himself.”"
          cite="Baba Sundar, Rāmkalī Sadd (GGS, n.d., Ang 924)"
        />

        <p>
          <i>Jithai gurū āp rakhiā</i>: where the Guru has placed himself. The light chooses its lamp, and the Sikhs
          are told to bow there. My lecture added that Guru Amar Das himself stopped accepting the Sikhs’
          obeisance and directed it to Guru Ram Das. The <i>Sadd</i> does not say this in so many words; what it
          says is that the Guru set everyone, his own sons included, at his successor’s feet.
        </p>

        <h2 id="s6">VI. The Book</h2>

        <p>
          The same pattern, the lecture argued, explains the guruship of the Guru Granth Sahib. Tradition holds
          that Guru Arjan compiled the scripture, with Bhai Gurdas as scribe, and installed it at Harmandir Sahib in
          1604. It also remembers the first hukam, the first reading taken from it there, as a hymn of Guru Arjan
          on the completion of the sacred pool:
        </p>

        <Q
          gu={['ਸੰਤਾ ਕੇ ਕਾਰਜਿ ਆਪਿ ਖਲੋਇਆ ਹਰਿ ਕੰਮੁ ਕਰਾਵਣਿ ਆਇਆ ਰਾਮ ॥', 'ਧਰਤਿ ਸੁਹਾਵੀ ਤਾਲੁ ਸੁਹਾਵਾ ਵਿਚਿ ਅੰਮ੍ਰਿਤ ਜਲੁ ਛਾਇਆ ਰਾਮ ॥']}
          tl={['saṅtā ke kāraj āp khaloiā har kaṅm karāvaṇ āiā rām', 'dharat suhāvī tāl suhāvā vich aṅmrit jal chhāiā rām']}
          en="“For the work of the saints, the Lord Himself stood up; He came to have the work done. The land is beautiful, the pool is beautiful, filled with nectar-water.”"
          cite="Guru Arjan Dev Ji, Rāg Sūhī, Chhant (GGS, n.d., Ang 783)"
        />

        <p>
          Historians have shown that the making of the scripture was a longer and more complex process than the
          traditional account suggests. Gurinder Singh Mann’s study of the early manuscripts traces the{' '}
          <i>Adi Granth</i>’s origin, expansion and canonisation, and reaches findings that on many points “differ
          from the traditional Sikh position” (Mann, 2001). Jeevan Deol argues that in the earliest period several
          oral collections of the bani existed side by side before the written text settled into standard versions
          (Deol, 2001). None of this touches the theological claim, which is not about how the text was assembled
          but about what it became. It does mean that the dates and details of the tradition should be stated as
          tradition.
        </p>

        <p>
          By the same tradition, Guru Gobind Singh passed the guruship to the scripture at Nanded in 1708, shortly
          before his death; Nabha gives the year of his death as Samvat 1765 (Nabha, 1930, s.v. ਸਰਬਲੋਹ). In the
          same entry Nabha quotes a verse from the <i>Sarabloh Granth</i> that names the scripture the Guru’s
          “second form”:
        </p>

        <Q
          gu={['ਗੁਰੂ ਅਪਨਪੌ ਖਾਲਸੇ ਦੀਨਾ, ਦੁਤਿਯ ਰੂਪ ਸਤਿਗੁਰੁ ਗੁਰੁਗ੍ਰੰਥਾ']}
          tl={['gurū apanapau khālase dīnā, dutiy rūp satigur guragraṅthā']}
          en="“The Guru gave himself to the Khalsa; the True Guru’s second form is the Guru Granth.”"
          cite="Sarabloh Granth, as quoted in Nabha (1930, s.v. ਸਰਬਲੋਹ)"
        />

        <p>
          Nabha himself doubts that the <i>Sarabloh</i> is Guru Gobind Singh’s work. Among his reasons: it mentions
          a manual of prosody composed in Samvat 1776, eleven years after the Guru’s death. I quote it for what it is:
          an early witness to the belief, not proof of the event.
        </p>

        <p>
          On the lecture’s reading, nothing new happened in 1708 in kind. The light that had been called Guru Nanak
          was already present in the Word; the Bhatts and Bhai Gurdas had said so a century earlier. What passed in
          1708 was the seat, with its duty, and the instruction to the Sikhs about where to bow. Guru Gobind Singh
          did not stop being Guru, any more than Guru Nanak did when he bowed to Guru Angad. The lecture also
          suggested that the change in the Khalsa initiation, from the Guru’s foot-water (<i>charan pāhul</i>) to
          water stirred with the double-edged sword (<i>khaṇḍe dī pāhul</i>), looked forward to a time when the Guru
          would no longer have a human body. That is an interpretation I have not found stated in an early source,
          and I record it as a suggestion only.
        </p>

        <h2 id="s7">VII. Conclusion</h2>

        <p>
          The three answers the child gave at the start, ten, eleven and one, turn out to be the same answer seen
          from different sides. Gurbani names a person, Guru Nanak, as the Satguru, and in the same breath says that
          the Satguru neither comes nor goes. It names the Word as the Guru, and says that the Guru’s body is
          soaked in nectar. The way these fit together is the image of the lamp. The light is one; the lamps are
          many; when one lamp lights another, nothing is handed over except the flame, and the flame was never
          divided.
        </p>

        <p>
          What did pass from Guru to Guru was a seat and a task: to give the Name to the world. That is why the
          Gurus could wait for it without being less than Guru, why the one who handed it on remained Guru, and why
          it could at last be given to a book that holds nothing but the Word. Guru Nanak gave the Siddhs the
          answer three centuries before Nanded:
        </p>

        <Q
          gu={['ਸਬਦੁ ਗੁਰੂ ਸੁਰਤਿ ਧੁਨਿ ਚੇਲਾ ॥']}
          tl={['sabad gurū surat dhun chelā']}
          en="“The Word is the Guru; consciousness attuned to it is the disciple.”"
          cite="Guru Nanak Dev Ji, Siddh Goshṭ (GGS, n.d., Ang 943)"
        />

        <h2 id="refs">References</h2>
        <div className="refs">
          <p>
            Bhai Gurdas. (n.d.). <i>Vārāṅ</i>. Text verified against Shabad OS (2022).
          </p>
          <p>
            Copeman, J., &amp; Ikegame, A. (2012). The multifarious guru: An introduction. In J. Copeman &amp; A.
            Ikegame (Eds.), <i>The guru in South Asia: New interdisciplinary perspectives</i> (pp. 1–45).
            Routledge.{' '}
            <a href="https://doi.org/10.4324/9780203116258-1">https://doi.org/10.4324/9780203116258-1</a>
          </p>
          <p>
            Deol, J. S. (2001). Text and lineage in early Sikh history: Issues in the study of the Adi Granth.{' '}
            <i>Bulletin of the School of Oriental and African Studies</i>, <i>64</i>(1), 34–58.{' '}
            <a href="https://doi.org/10.1017/s0041977x01000039">https://doi.org/10.1017/s0041977x01000039</a>
          </p>
          <p>
            Hegarty, J. (2010). Re-thinking the guru: Towards a typology of forms of religious domination in
            pre-colonial Pañjab. <i>Religions of South Asia</i>, <i>3</i>(2), 183–202.{' '}
            <a href="https://doi.org/10.1558/rosa.v3i2.183">https://doi.org/10.1558/rosa.v3i2.183</a>
          </p>
          <p>
            Mann, G. S. (2001). <i>The making of Sikh scripture</i>. Oxford University Press.{' '}
            <a href="https://doi.org/10.1093/0195130243.001.0001">https://doi.org/10.1093/0195130243.001.0001</a>
          </p>
          <p>
            Nabha, K. S. (1930). <i>Gur shabad ratnākar mahān kosh</i> [Encyclopaedia of the Sikh literature].
            Digital edition, Rara Sahib / Isher Micro Media.{' '}
            <a href="https://sikhi.io/dictionary">https://sikhi.io/dictionary</a>
          </p>
          <p>
            Shabad OS. (2022). <i>Shabad OS database</i> (Version 4.8.7) [Data set].{' '}
            <a href="https://github.com/shabados/database">https://github.com/shabados/database</a>
          </p>
          <p><i>Sri Guru Granth Sahib</i>. (n.d.). Shiromani Gurdwara Parbandhak Committee.</p>
        </div>

        <p className="mt-10 type-footnote text-ink-600">
          © 2026 Jasvant Singh Dosanjh. Gurbani text follows the standard SGPC edition; Bhai Gurdas follows the
          Shabad OS text; the <i>Sarabloh</i> line is quoted as the <i>Mahan Kosh</i> gives it. Translations are
          the author’s own.
        </p>
      </EssayShell>
    </>
  );
}
