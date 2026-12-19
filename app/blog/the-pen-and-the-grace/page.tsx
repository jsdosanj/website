import { Fragment } from 'react';
import EssayShell from '@/components/EssayShell';
import JsonLd from '@/components/JsonLd';
import { Contents, K, KeyTerms, Q } from '@/components/Scripture';
import { pageGraph, pageMetadata, postingGraph, type PageDescriptor } from '@/lib/site-metadata';
import { categoryById, essayBySlug } from '../essays';

const SLUG = 'the-pen-and-the-grace';
const essay = essayBySlug(SLUG)!;

const page: PageDescriptor = {
  path: `/blog/${SLUG}`,
  ogSlug: `blog-${SLUG}`,
  title: `${essay.title}: Karam, Hukam and the Writing on the Forehead`,
  description:
    'What Gurbani means by karam, a single spelling that carries both the Sanskrit word for deed and the Arabic word for grace: the nine senses listed in the Katha Praman Sagar, the field and the seed, who writes the ledger, the three stores of karma, golden chains, suffering, the sakhis of the rewritten forehead, and the realm of grace in the Japji.',
  keywords: [
    'karam', 'karma', 'hukam', 'nadar', 'grace', 'lekh', 'sanchit', 'prarabdh', 'kriyaman', 'karam khand',
    'Japji', 'Katha Praman Sagar', 'Mahan Kosh', 'Suraj Prakash', 'Sikh theodicy', 'Sikh studies',
  ],
};

const base = pageMetadata(page);
export const metadata = { ...base, openGraph: { ...base.openGraph, type: 'article' as const, publishedTime: essay.published, modifiedTime: essay.published, authors: ['Jasvant Singh Dosanjh'], section: 'Research', tags: page.keywords } };

/** Figure 1: the nine senses of ਕਰਮ in Giani Mal Singh's Katha Praman Sagar (pp. 55–56), with corrected Angs. */
const senses: { name: string; g: string; t: string; src: string }[] = [
  { name: 'Deed', g: 'ਕਰਮ ਕਰਤ', t: 'What is done; an act, and the urge to act.', src: 'Angs 274, 730, 135' },
  { name: 'Grace', g: 'ਕਰਿ ਕਰਮ', t: 'Kindness, mercy, favour. From the Arabic karam, not the Sanskrit karma.', src: 'Angs 268, 183' },
  { name: 'Ritual', g: 'ਕਰਮ ਕਾਂਡ', t: 'Religious performance done for show.', src: 'Angs 162, 747, 890' },
  { name: 'Field', g: 'ਕਰਮ ਭੂਮਿ', t: 'The ground where deeds are sown: the world, the body.', src: 'Ang 176' },
  { name: 'Tree', g: 'ਕਰਮ ਪੇਡੁ', t: 'Action as the trunk from which faith flowers and wisdom fruits.', src: 'Ang 1168' },
  { name: 'Ritualist', g: 'ਕਰਮਾ ਕਾਰੀ', t: 'The one who performs the rites.', src: 'Ang 635' },
  { name: 'Ordainer', g: 'ਕਰਮਿ ਬਿਧਾਤਾ', t: 'God as the one who arranges what deeds bring.', src: 'Ang 1054' },
  { name: 'Realm', g: 'ਕਰਮ ਖੰਡ', t: 'The realm of grace, fourth of the Japji’s five.', src: 'Ang 8' },
  { name: 'Step', g: 'ਏਕ ਕਰਿ ਕਰਮ', t: 'A pace: from the Sanskrit krama, a stride.', src: 'Ang 1364' },
];

const contents: [string, string][] = [
  ['intro', 'Introduction'],
  ['s1', 'I. One spelling, two words'],
  ['s2', 'II. The field and the seed'],
  ['s3', 'III. Who writes the ledger?'],
  ['s4', 'IV. Karma had a beginning'],
  ['s5', 'V. Three stores of karma'],
  ['s6', 'VI. Golden chains'],
  ['s7', 'VII. Suffering and the pen'],
  ['s8', 'VIII. Can the writing change?'],
  ['s9', 'IX. The realm of grace'],
  ['s10', 'X. Conclusion'],
  ['refs', 'References'],
];

const terms: [string, string, React.ReactNode][] = [
  ['ਕਰਮ', 'karam', 'Deed (Sanskrit karma); also grace (Arabic karam). Context decides which.'],
  ['ਹੁਕਮ', 'hukam', 'Command, order (Arabic ḥukm); in Gurbani the will that orders all things.'],
  ['ਨਦਰਿ', 'nadari', 'The glance of grace.'],
  ['ਲੇਖ', 'lekh', 'What is written: the record on the forehead.'],
  ['ਸੰਚਿਤ', 'sañcit', 'Gathered: the store of past deeds not yet borne fruit.'],
  ['ਪ੍ਰਾਰਬਧ', 'prārabdh', 'Begun: the deeds that set this life in motion.'],
  ['ਕ੍ਰਿਯਮਾਣ', 'kriyamāṇ', 'Being done: the deeds of the present.'],
  ['ਹਉਮੈ', 'haumai', 'Ego; literally “I, me.”'],
  ['ਕਰਮ ਖੰਡ', 'karam khaṇḍ', 'The realm of grace in the Japji, Ang 8.'],
];

export default function Post() {
  const posting = postingGraph({
    path: page.path,
    ogSlug: `blog-${SLUG}`,
    title: `${essay.title}: Karam, Hukam and the Writing on the Forehead`,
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
              Most people who have heard of karma think of it as a law. Do good and good comes back. Do harm and
              harm comes back, in this life or the next. Gurbani uses the word constantly, but it does something
              stranger with it. The same spelling, <i>ਕਰਮ</i>, carries two different words: the Sanskrit{' '}
              <i>karma</i>, a deed, and the Arabic <i>karam</i>, generosity or grace. Guru Nanak puts them side by
              side in the Japji.
            </p>
            <p className="!mb-0">
              This essay follows the word through the nine senses listed by Giani Mal Singh, the farming images of
              Gurbani, the question of who writes the record of our deeds, the three “stores” of karma, and the
              claim that good deeds bind as surely as bad ones. It ends with the sakhis in which the Guru rewrites
              what was written on a forehead, and with the Japji’s realm of grace. I argue that in Gurmat karma is
              real but not sovereign. It is a pen in someone’s hand.
            </p>
          </div>
          <div className="text-center order-first" role="img" aria-label="The word karam, deed and grace, in Gurmukhi">
            <p className="gurmukhi !m-0 text-navy-900 text-[clamp(4.5rem,12vw,7.5rem)] leading-[1.15] font-medium" aria-hidden="true">
              <span className="text-kesari-700">ਕਰਮ</span>
            </p>
            <p className="!m-0 type-footnote text-ink-600" aria-hidden="true">
              karam: deed, and grace
            </p>
          </div>
        </div>

        <figure className="my-10 border-t-2 border-kesari-500">
          <figcaption className="mt-3 mb-4 type-subhead text-ink-600">
            Figure 1. The nine senses of <i>ਕਰਮ</i> listed in Giani Mal Singh’s <i>Katha Praman Sagar</i>{' '}
            (pp. 55–56), with one example phrase each. Three of the book’s Ang numbers are corrected here; see
            section I.
          </figcaption>
          <div className="grid sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_11rem] border-t border-navy-800/12 text-[0.92rem] leading-snug">
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Sense</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">What it means</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900 bg-paper-200">Where</div>
            {senses.map((p, i) => (
              <Fragment key={p.name}>
                <div className="pt-4 sm:p-3 sm:border-b border-navy-800/12">
                  <span className="text-kesari-700 font-semibold mr-1">{i + 1}. {p.name}</span>{' '}
                  <b className="gurmukhi font-medium text-navy-900" lang="pa">{p.g}</b>
                </div>
                <div className="p-3 sm:border-b border-navy-800/12 text-ink-800">{p.t}</div>
                <div className="p-3 border-b border-navy-800/12 text-ink-800 bg-paper-200">{p.src}</div>
              </Fragment>
            ))}
          </div>
        </figure>

        <Contents items={contents} />

        <KeyTerms terms={terms} />

        <h2 id="intro">Introduction</h2>

        <p>
          The fourth stanza of the Japji contains a line that most Sikhs know by heart and few stop to read
          slowly:
        </p>

        <Q
          gu={['ਕਰਮੀ ਆਵੈ ਕਪੜਾ ਨਦਰੀ ਮੋਖੁ ਦੁਆਰੁ ॥']}
          tl={['karamī āvai kapaṛā nadarī mokhu duāru']}
          en="“By karam comes the garment; by the glance of grace, the door of release.”"
          cite="Guru Nanak Dev Ji, Japji, Ang 2"
        />

        <p>
          The garment is the body. The usual reading is that our deeds earn us a body, and grace alone opens the
          door out of the round of births. Deeds bring us in; grace lets us out. But <i>karamī</i> can also be read
          as “by grace,” because the same spelling carries both words. Then the line says that grace gives the
          body and grace opens the door. The ambiguity is not a mistake to be fixed. It is the subject of this
          essay.
        </p>

        <p>
          The lecture behind this essay asked a simple question with a long history. If everything that happens
          to us follows from what we have done, what room is left for God? And if God decides everything, what
          room is left for us? Indian philosophy had argued about karma for two thousand years before Guru Nanak.
          Islam, which reached Punjab centuries before him, had its own vocabulary of command (<i>ḥukm</i>),
          decree and mercy. Gurbani draws on both and belongs to neither.
        </p>

        <p>
          In preparing the lecture for publication I checked every line of Gurbani, the Dasam Granth and Bhai
          Gurdas against the Shabad OS database. I read the karam chapter of Giani Mal Singh’s{' '}
          <i>Katha Praman Sagar</i> (pp. 55–71), the <i>Mahan Kosh</i> entries, and Raghbir Singh’s 1971 Panjab
          University doctoral thesis on karma in Guru Nanak, which is in the SikhLibrary corpus. I also looked up
          each academic source. Many Ang, <i>vār</i> and author attributions in the lecture were wrong, and so
          were a few in the <i>Katha Praman Sagar</i> itself. The lecture also relied on books by Bhai Randhir
          Singh, Kapur Singh, Arvind-pal Singh Mandair, Pashaura Singh and Nikky-Guninder Kaur Singh, and on a
          translation of the Sarbloh Granth, which I could not check page by page, so I do not quote them. The
          full list is in the site’s verification log.
        </p>

        <h2 id="s1">I. One Spelling, Two Words</h2>

        <p>
          Bhai Kahn Singh Nabha’s <i>Mahan Kosh</i> gives seven senses for <K g="ਕਰਮ">karam</K>, and they fall
          into three families (Nabha, 1930, s.v. ਕਰਮ). The first comes from Sanskrit <i>krama</i>, a stride, “a
          pace, about a yard and a half.” The second and largest comes from Sanskrit <i>karma</i>: work, a deed,
          “whatever is done,” and the one who does it. The third comes from Arabic <i>karam</i>, which Nabha
          glosses first as generosity and then as “kindness, mercy.” He illustrates the last with a line from
          Guru Nanak:
        </p>

        <Q
          gu={['ਨਾਨਕ ਨਾਮੁ ਮਿਲੈ ਵਡਿਆਈ ਏਦੂ ਉਪਰਿ ਕਰਮੁ ਨਹੀ ॥']}
          tl={['nānak nāmu milai vaḍiāī edū upari karamu nahī']}
          en="“Nanak, the Name is given, and with it glory; there is no grace greater than this.”"
          cite="Guru Nanak Dev Ji, Ramkali, Ang 903"
        />

        <p>
          Read as “deed,” the line would say that no action is higher than receiving the Name, which is not
          wrong. Read as Nabha reads it, it says that the Name is the highest gift. The difference matters,
          because the two readings point in opposite directions. One looks at what I do. The other looks at what
          is given to me.
        </p>

        <p>
          Giani Mal Singh, a <i>kathāvācak</i> (expounder) at Sri Darbar Sahib, opens the karam chapter of his{' '}
          <i>Katha Praman Sagar</i> with the same observation: “The word <i>karam</i> has come in Sri Guru Granth
          Sahib in many meanings” (M. Singh, 2010, p. 55). He lists nine, each with lines from Gurbani, and
          Figure 1 sets them out. Two of them repay a closer look here. The ninth sense, a step, comes from a
          short poem of Guru Arjan addressed to a figure called Musan:
        </p>

        <Q
          gu={['ਮੂਸਨ ਪ੍ਰੇਮ ਪਿਰੰਮ ਕੈ ਗਨਉ ਏਕ ਕਰਿ ਕਰਮ ॥੩॥']}
          tl={['mūsan prem piramm kai ganau ek kari karam']}
          en="“Musan, on the path of love for the Beloved, I count it all as a single step.”"
          cite="Guru Arjan Dev Ji, Chaubole, Ang 1364"
        />

        <p>
          Even here, where <i>karam</i> means only a stride, the subject is not effort measured out but love that
          makes distance small. And the seventh sense, <i>karami bidhātā</i>, is a phrase of Guru Amar Das: “The
          Gurmukh knows the Ordainer through karam” (Maru, Ang 1054). The Ordainer arranges what deeds bring; the
          Gurmukh comes to know him through grace. Both senses sit in five words.
        </p>

        <p>
          Lists like Mal Singh’s are a teaching device, and his has small slips. He gives Ang 687 for a line that
          stands on Ang 890, Ang 1044 for one on Ang 1054, and Ang 151 for one on Ang 157. I have corrected them in
          the figure and in what follows. The list itself holds up: every phrase is where the corrected Ang says.
        </p>

        <h2 id="s2">II. The Field and the Seed</h2>

        <p>
          When Gurbani speaks of karma as a deed, it reaches for the farm. The body is a field, the deed a seed,
          and the harvest cannot be refused. Guru Nanak, in the <i>Pahare</i> of Sri Rag:
        </p>

        <Q
          gu={['ਕਰਮ ਧਰਤੀ ਸਰੀਰੁ ਜੁਗ ਅੰਤਰਿ ਜੋ ਬੋਵੈ ਸੋ ਖਾਤਿ ॥']}
          tl={['karam dharatī sarīru jug antari jo bovai so khāti']}
          en="“In this age the body is the field of deeds: what one sows, one eats.”"
          cite="Guru Nanak Dev Ji, Sri Rag, Pahare, Ang 78"
        />

        <p>
          Guru Ram Das repeats the image almost word for word in his Gauri <i>vār</i> (Ang 308). Guru Arjan, in
          the twelve-month poem of Majh, joins it to the forehead:
        </p>

        <Q
          gu={['ਜੇਹਾ ਬੀਜੈ ਸੋ ਲੁਣੈ ਮਥੈ ਜੋ ਲਿਖਿਆਸੁ ॥']}
          tl={['jehā bījai so luṇai mathai jo likhiāsu']}
          en="“As one sows, so one reaps; that is what is written on the forehead.”"
          cite="Guru Arjan Dev Ji, Majh, Barah Maha, Ang 134"
        />

        <p>
          Sowing is something I do. Writing on the forehead is something done to me. The line holds both, and
          does not say which comes first. Shaikh Farid, whose couplets the Gurus placed in the Granth, gives the
          same law its sharpest form: “Farid, the farmer plants acacia and wants grapes from Bijaur; he spins wool
          and wants to wear silk” (Ang 1379). And Guru Nanak leaves no room for blaming anyone else:
        </p>

        <Q
          gu={['ਜੋ ਮੈ ਕੀਆ ਸੋ ਮੈ ਪਾਇਆ ਦੋਸੁ ਨ ਦੀਜੈ ਅਵਰ ਜਨਾ ॥੨੧॥']}
          tl={['jo mai kīā so mai pāiā dosu na dījai avar janā']}
          en="“What I did, that I received. Blame no one else.”"
          cite="Guru Nanak Dev Ji, Asa, Patti, Ang 433"
        />

        <p>
          Mal Singh adds a point that the farming image makes easy to see. A seed is not enough; the soil
          matters. “Karma is a seed; intention (<i>nīat</i>) is the soil.” A good seed in salt ground will not
          grow, and good ground with no seed in it grows nothing (M. Singh, 2010, pp. 57–58). Bowing to the Guru
          is a good seed, but Guru Nanak asks what the bow is worth “when the heart is impure” (Asa, Ang 470). The
          deed and the inner state that does it cannot be pulled apart. This will matter in section VI.
        </p>

        <h2 id="s3">III. Who Writes the Ledger?</h2>

        <p>
          If the field image were the whole story, karma would be a machine: seed in, fruit out, no one needed to
          run it. Some Indian schools did hold something close to this. Raghbir Singh’s thesis describes the Purva
          Mimamsa view of karma as working on its own, through an unseen potency (<i>apūrva</i>) that the deed leaves behind
          (R. Singh, 1971, contents, ch. I). Gurbani says plainly that this is not how it works. The pen has a hand.
        </p>

        <Q
          gu={['ਹੁਕਮਿ ਚਲਾਏ ਆਪਣੈ ਕਰਮੀ ਵਹੈ ਕਲਾਮ ॥']}
          tl={['hukami chalāe āpaṇai karamī vahai kalām']}
          en="“He drives all by his own command; the pen moves according to their deeds.”"
          cite="Guru Nanak Dev Ji, salok in Sarang ki Var, Ang 1241"
        />

        <p>
          The lecture gave this line to Guru Amar Das; it is Guru Nanak’s. Its two halves state the whole
          position. Deeds are taken into account: the pen writes “according to their deeds.” But the pen moves
          because it is driven. Raghbir Singh, commenting on the same line, puts it in the language of his
          time: “In Sikhism, it is believed that Karma itself is not capable of producing its retribution. It is
          the Will of God that controls the fruits of Karma” (R. Singh, 1971, p. 102). Mal Singh says the same in
          Punjabi: deeds by themselves are “dead,” and it is the <i>hukam</i> of the One who commands that gives
          them force (M. Singh, 2010, pp. 59, 67–68).
        </p>

        <p>
          The word for that will is <K g="ਹੁਕਮ">hukam</K>. It is Arabic, from the root that gives <i>ḥukm</i>,
          judgement or command, and it came to Guru Nanak through a long South Asian history. Mark Horowitz’s
          study of the word traces it from the Qur’an through the poetry of Kabir to Guru Nanak and his
          successors, and argues that Guru Nanak used it to express a divine order familiar to Indian traditions
          while keeping much of its Qur’anic sense (Horowitz, 2007). The second stanza of the Japji is the
          fullest statement:
        </p>

        <Q
          gu={[
            'ਹੁਕਮੀ ਉਤਮੁ ਨੀਚੁ ਹੁਕਮਿ ਲਿਖਿ ਦੁਖ ਸੁਖ ਪਾਈਅਹਿ ॥',
            'ਇਕਨਾ ਹੁਕਮੀ ਬਖਸੀਸ ਇਕਿ ਹੁਕਮੀ ਸਦਾ ਭਵਾਈਅਹਿ ॥',
            'ਹੁਕਮੈ ਅੰਦਰਿ ਸਭੁ ਕੋ ਬਾਹਰਿ ਹੁਕਮ ਨ ਕੋਇ ॥',
            'ਨਾਨਕ ਹੁਕਮੈ ਜੇ ਬੁਝੈ ਤ ਹਉਮੈ ਕਹੈ ਨ ਕੋਇ ॥੨॥',
          ]}
          tl={[
            'hukamī utamu nīchu hukami likhi dukh sukh pāīahi',
            'ikanā hukamī bakhasīs iki hukamī sadā bhavāīahi',
            'hukamai andari sabhu ko bāhari hukam na koi',
            'nānak hukamai je bujhai ta haumai kahai na koi',
          ]}
          en="“By hukam some are high and some low; by what hukam writes, pain and joy are received. By hukam some are forgiven; by hukam others wander forever. Everyone is within hukam; no one is outside it. Nanak, whoever understands hukam does not speak in ego.”"
          cite="Guru Nanak Dev Ji, Japji, pauri 2, Ang 1"
        />

        <p>
          Two features of this stanza shape everything that follows. First, the writing that brings pain and joy
          is done by hukam, not by the deeds themselves. Guru Nanak says it again in the Asa <i>vār</i>: “Nanak,
          the record is written by hukam” (Ang 466), and in Malar, “by hukam he writes the record on the head,
          without pen or ink” (Ang 1280). Guru Arjan pictures it: “the Unreachable One holds the pen in his hand
          and writes on the forehead” (Gauri, Ang 261). Second, the stanza ends not with a rule but with a
          change in the person: whoever understands hukam stops saying “I.” That is where the Gurus’ answer to
          karma will be found.
        </p>

        <p>
          Bhai Gurdas, the Gurus’ scribe and earliest interpreter, repeats the stanza’s claim in his own idiom:
          “Everyone is within hukam; whoever accepts hukam merges in poise” (Vār 1, pauri 13), and “everyone is
          within hukam; whose power is it to answer back?” (Vār 24, pauri 4). The lecture placed these in Vār 3
          and Vār 24, pauri 1. A salok of Guru Angad, set in Guru Ram Das’s Sarang <i>vār</i>, gives the
          stanza’s last line a striking turn:
        </p>

        <Q
          gu={['ਹੁਕਮੁ ਸਾਜਿ ਹੁਕਮੈ ਵਿਚਿ ਰਖੈ ਹੁਕਮੈ ਅੰਦਰਿ ਵੇਖੈ ॥', 'ਨਾਨਕ ਅਗਹੁ ਹਉਮੈ ਤੁਟੈ ਤਾਂ ਕੋ ਲਿਖੀਐ ਲੇਖੈ ॥੧॥']}
          tl={['hukamu sāji hukamai vichi rakhai hukamai andari vekhai', 'nānak agahu haumai tuṭai tāṅ ko likhīai lekhai']}
          en="“Having made the hukam, he keeps all within it and watches over them within it. Nanak, only when ego breaks before one goes is one written into the account.”"
          cite="Guru Angad Dev Ji, salok in Sarang ki Var, Ang 1243"
        />

        <p>
          There are two ledgers in this line. One records deeds. The other records those who are accepted. Entry
          into the second does not come from balancing the first. It comes when ego breaks.
        </p>

        <h2 id="s4">IV. Karma Had a Beginning</h2>

        <p>
          Many Indian schools held that karma has no beginning: every birth was caused by deeds in an earlier
          one, back without end. Gurbani asks the obvious question. Guru Arjan, in Suhi:
        </p>

        <Q
          gu={['ਜਬ ਕਛੁ ਨ ਸੀਓ ਤਬ ਕਿਆ ਕਰਤਾ ਕਵਨ ਕਰਮ ਕਰਿ ਆਇਆ ॥', 'ਅਪਨਾ ਖੇਲੁ ਆਪਿ ਕਰਿ ਦੇਖੈ ਠਾਕੁਰਿ ਰਚਨੁ ਰਚਾਇਆ ॥੧॥']}
          tl={['jab kachhu na sīo tab kiā karatā kavan karam kari āiā', 'apanā khelu āpi kari dekhai ṭhākuri rachanu rachāiā']}
          en="“When nothing existed, what was anyone doing? By what deed did anyone come? He made his own play and watches it; the Master made the creation.”"
          cite="Guru Arjan Dev Ji, Suhi, Ang 748"
        />

        <p>
          Bhagat Kabir puts the same challenge to those who teach karma as a chain: “You say the soul is bound by
          karma, but who gave the soul its karma?” (Gond, Ang 870). Raghbir Singh collects these lines, with one
          of Namdev, under the heading “The origin of Karma,” and concludes from Guru Nanak’s great creation hymn
          in Maru that “it was God’s Will that created Karma in the beginning” (R. Singh, 1971, p. 97). Mal Singh
          draws the consequence: karma in Gurmat is not beginningless and has no independent reality. It began
          when embodied beings began to act, “and whatever has a beginning must have an end” (M. Singh, 2010,
          pp. 66–67), as Guru Tegh Bahadur says of everything that is born (Ang 1429).
        </p>

        <p>
          This is a small move with large results. If karma had no beginning, it would be as old as God and
          could stand beside God as a second power. Because it had a beginning, it stands under God, and what
          stands under God can be ended by God.
        </p>

        <h2 id="s5">V. Three Stores of Karma</h2>

        <p>
          Sikh teachers have long used a threefold division of karma that is older than Sikhi. Raghbir Singh
          discusses it under the Bhagavad Gita (R. Singh, 1971, contents, ch. I), and Nabha sets it out
          under <i>karam</i>: <K g="ਕ੍ਰਿਯਮਾਣ">kriyamāṇ</K>, “what is being done now”; <K g="ਪ੍ਰਾਰਬਧ">prārabdh</K>,
          “by which this present body was obtained”; and <K g="ਸੰਚਿਤ">sañcit</K>, “what comes down from past
          births, whose fruit has not yet been tasted” (Nabha, 1930, s.v. ਕਰਮ). Gurbani does not use these three
          terms as a system. They are a teacher’s map laid over it, and they are useful as long as we remember
          that.
        </p>

        <p>
          Mal Singh quotes Kavi Santokh Singh’s <i>Gur Pratap Suraj</i> (1843) for the best-known image of the
          three. In the poem, Guru Gobind Singh asks Bhai Daya Singh to answer the Khalsa’s question about karma,
          and he answers with a quiver. The arrows resting in the quiver are <i>sañcit</i>. The arrow drawn to the
          bowstring is <i>kriyamāṇ</i>. The arrow already loosed is <i>prārabdh</i>: it cannot be called back,
          and it falls only when its force is spent (M. Singh, 2010, pp. 62–65, citing <i>Suraj</i>, rut 5,
          ansu 41). The image says what can be changed and what cannot. The arrow on the string can still be
          lowered. The ones in the quiver need never be shot. The one in flight will land.
        </p>

        <p>
          Prarabdh, Mal Singh adds, bears three fruits: the kind of body one is born into, the length of life,
          and the whole experience of pain, pleasure, honour and beauty within it (M. Singh, 2010, p. 65). Guru
          Nanak names the same limit in Maru: “The record of a former birth is not erased; whom can one blame for
          being born and dying?” (Ang 1014). The stored seeds are another matter. Mal Singh’s image is grain
          scorched by fire: it looks like grain, but it will never sprout. In the same way knowledge burns the
          stored deeds so that they can no longer give birth (M. Singh, 2010, pp. 65–66). Gurbani’s own image is
          faster still:
        </p>

        <Q
          gu={['ਤਿਨ ਕੇ ਪਾਪ ਇਕ ਨਿਮਖ ਸਭਿ ਲਾਥੇ ਜਿਨ ਗੁਰ ਬਚਨੀ ਹਰਿ ਜਾਪਿਆ ॥']}
          tl={['tin ke pāp ik nimakh sabhi lāthe jin gur bachanī hari jāpiā']}
          en="“All their sins are lifted in the blink of an eye, those who repeat the Name by the Guru’s word.”"
          cite="Guru Ram Das Ji, Tukhari, Ang 1115"
        />

        <h2 id="s6">VI. Golden Chains</h2>

        <p>
          Here Gurmat parts from the popular idea of karma most sharply. If the goal were a better balance of good
          deeds over bad, then the answer would be to do more good. Gurbani does not say that. Guru Arjan writes
          in Ramkali:
        </p>

        <Q
          gu={['ਤੀਰਥ ਨਾਇ ਨ ਉਤਰਸਿ ਮੈਲੁ ॥', 'ਕਰਮ ਧਰਮ ਸਭਿ ਹਉਮੈ ਫੈਲੁ ॥']}
          tl={['tīrath nāi na utarasi mailu', 'karam dharam sabhi haumai phailu']}
          en="“Bathing at pilgrim places does not wash off the filth. Rites and religious duties are all a spreading of ego.”"
          cite="Guru Arjan Dev Ji, Ramkali, Ang 890"
        />

        <p>
          Guru Amar Das says that people “do many rituals and observances,” but without the Name their pride is
          cursed (Gauri, Ang 162), and Guru Arjan that the rites and pieties that are seen are plundered by the
          tax-collector of death (Suhi, Ang 747). Mal Singh quotes a couplet that he attributes to the <i>Moksh Panth</i> of
          Pandit Gulab Singh, a Nirmala scholar; Nabha dates the work to Samvat 1835, about 1778 CE (Nabha,
          1930, s.v. ਗੁਲਾਬਸਿੰਘ):
        </p>

        <Q
          gu={['ਪਾਪ ਕਰਮ ਹੈ ਲੋਹ ਕੀ ਪੁੰਨ ਸੁਵਰਨ ਕੀ ਜਾਨ ॥', 'ਦੋਨੋਂ ਬੰਧਨ ਰੂਪ ਹੈ ਨਿਹਚੇ ਲੇਹੁ ਪਛਾਨ ॥']}
          tl={['pāp karam hai loh kī punn suvaran kī jān', 'dono bandhan rūp hai nihache lehu pachhān']}
          en="“Know sinful deeds as chains of iron and meritorious deeds as chains of gold. Both are bonds: recognise this for certain.”"
          cite="Moksh Panth, as quoted in Katha Praman Sagar, p. 57"
        />

        <p>
          The couplet is not Gurbani, and I have not seen it in an edition of the <i>Moksh Panth</i>, so it should
          be read as Mal Singh’s witness to a teaching tradition. But the teaching is Gurbani’s. Good deeds are
          better than bad ones; the Dasam Granth says that whoever does saintly deeds the world calls a god, and
          whoever does wicked deeds it calls a demon (Bachittar Natak, Dasam Granth, panna 48). What neither kind
          of deed does, by itself, is set a person free. The reason is the one the Japji gave: the problem is not
          the deed but the “I” that does it.
        </p>

        <p>
          Contemporary philosophy has begun to take this seriously. Keshav Singh, reconstructing Sikh ethics in
          the terms of analytic philosophy, argues that in Sikh scripture the five vices “have a unified source
          in the vice of haumai,” a false conception of oneself as singularly important and of the world as
          revolving around oneself (K. Singh, 2021, abstract). On that account a good deed done from haumai is
          still, at its root, the same vice. In his later book he describes Sikh ethics as a matter of truthful
          living, “living in a way that is true to the fundamental Oneness of all existence” (K. Singh, 2026,
          abstract). That is a philosopher’s way of saying what Guru Arjan says in the Sukhmani of the one who is
          free:
        </p>

        <Q
          gu={['ਕਰਮ ਕਰਤ ਹੋਵੈ ਨਿਹਕਰਮ ॥']}
          tl={['karam karat hovai nihakaram']}
          en="“Doing deeds, he is free of deeds.”"
          cite="Guru Arjan Dev Ji, Gauri Sukhmani, Ang 274"
        />

        <h2 id="s7">VII. Suffering and the Pen</h2>

        <p>
          Any account of karma is also an account of suffering. If pain is written by hukam, is God its author?
          The Japji does not flinch: “by what hukam writes, pain and joy are received.” Pashaura Singh’s study of
          Sikh theodicy, the problem of evil, takes the Guru Granth Sahib as “the authoritative response to the
          problem of evil and suffering,” and adds a caution worth keeping: “each generation will have its own
          view of that authoritative understanding based on its particular interpretation of the text” (P. Singh,
          1999/2013, abstract).
        </p>

        <p>
          Three things in Gurbani set limits on the answer. First, the One who writes is described in the Mul
          Mantar as <i>nirbhau</i> and <i>nirvair</i>, without fear and without enmity (Ang 1). Whatever the
          writing is, it is not revenge. Second, Gurbani refuses to let a person shift the blame: “what I did,
          that I received” (Ang 433). Third, it says that what has been written stands. Guru Nanak, in the{' '}
          <i>Oankar</i>:
        </p>

        <Q
          gu={['ਲੇਖੁ ਨ ਮਿਟਈ ਹੇ ਸਖੀ ਜੋ ਲਿਖਿਆ ਕਰਤਾਰਿ ॥']}
          tl={['lekhu na miṭaī he sakhī jo likhiā karatāri']}
          en="“The writing is not erased, my friend, that the Creator has written.”"
          cite="Guru Nanak Dev Ji, Ramkali, Dakhani Oankar, Ang 937"
        />

        <p>
          The lecture gave this line as Ang 931; it is on Ang 937. Taken alone it sounds like fate. But Gurbani
          does not leave it alone, and neither did the Sikh tradition. The question it raises is the one the next
          section takes up.
        </p>

        <h2 id="s8">VIII. Can the Writing Change?</h2>

        <p>
          Kavi Santokh Singh tells of a hill raja of Suket whom a Sikh named Bhai Kalyana brought to Guru Arjan.
          The Guru was reading the very line just quoted. The raja thought: if what God writes cannot be erased,
          why seek a Guru at all? The Guru’s answer, in Santokh Singh’s verse, holds both sides at once:
        </p>

        <Q
          gu={['ਲਿਖਿਆ ਪ੍ਰਭ ਕੈ, ਕੈ ਨਹਿ ਖੋਵਤ ॥', 'ਤਉ ਸਹਾਇਕ ਸਤਿਗੁਰ ਹੋਵਤ ॥੩॥']}
          tl={['likhiā prabh kai, kai nahi khovat', 'tau sahāik satigur hovat']}
          en="“What the Lord has written is not wiped out; even so, the True Guru becomes the helper.”"
          cite="Gur Pratap Suraj, ras 2, ansu 33–34, as quoted in Katha Praman Sagar, pp. 61–62"
        />

        <p>
          That night the raja dreamed a whole life: he died, was born into an outcaste family, married, raised
          children and died again. The next day, out hunting, he found the village of his dream and the family
          who knew him as husband and father. The Guru’s explanation, as Mal Singh retells it, was that this
          birth had been written for him, and the Guru had let him live it out in a single night (M. Singh, 2010,
          pp. 60–62). The lecture called this the story of “the king from Kalianna”; in the source Kalyana is the
          Sikh who brought him, and the raja is Hari Sen of Suket.
        </p>

        <p>
          A second story goes further. A woman came to Guru Hargobind asking for a son, and the Guru told her that
          none was written on her forehead. Bhai Gurdas, finding her downcast, told her to come back with pen and
          ink. The next day, as the Guru rode out to hunt, she stopped him; when he said it again, she held out
          the pen: “You are the writer here and there; write it now.”
          The Guru, pleased, began to write; the horse moved on as he wrote, and when he looked, the figure on
          the paper was a seven. She had seven sons (M. Singh, 2010, pp. 69–70, citing <i>Suraj</i>, ras 6, ansu 54).
          Mal Singh notes that Santokh Singh names the woman Desan and Giani Gian Singh names her Sulakhni, and
          that Santokh Singh tells a second version with Guru Gobind Singh at Talwandi Sabo, where again one son
          is asked for and seven are given (pp. 70–71, citing <i>Suraj</i>, ain 1, ansu 21).
        </p>

        <p>
          These are sakhis, not history. They were written down about two centuries after the events they
          describe, and they have come down in more than one form. Their value is as evidence of what the Sikh
          tradition believed about the Guru and the writing on the forehead. On that the two stories agree: what
          is written is real, and the Guru is not bound by it. Gurbani makes the same claim without a story.
          Bhagat Ramanand: “The Guru’s word cuts away millions of deeds” (Basant, Ang 1195). Guru Ram Das, using
          the oldest image in alchemy:
        </p>

        <Q
          gu={['ਲੋਹਾ ਪਾਰਸਿ ਭੇਟੀਐ ਕੰਚਨੁ ਹੋਇ ਆਇਆ ॥']}
          tl={['lohā pārasi bheṭīai kañchanu hoi āiā']}
          en="“When iron meets the philosopher’s stone, it becomes gold.”"
          cite="Guru Ram Das Ji, Sarang, Ang 1245"
        />

        <p>
          Raghbir Singh draws the doctrinal conclusion: in Guru Nanak, “Karma can be rectified or made
          ineffective by prayer and Grace of God,” which work as “counter-actions in the field of Karma” (R.
          Singh, 1971, p. 97). The iron does not stop being what it was by trying harder to be iron. It changes
          by contact.
        </p>

        <h2 id="s9">IX. The Realm of Grace</h2>

        <p>
          The Japji ends with five realms. After the realms of duty, knowledge and effort comes{' '}
          <K g="ਕਰਮ ਖੰਡ">karam khaṇḍ</K>:
        </p>

        <Q
          gu={['ਕਰਮ ਖੰਡ ਕੀ ਬਾਣੀ ਜੋਰੁ ॥', 'ਤਿਥੈ ਹੋਰੁ ਨ ਕੋਈ ਹੋਰੁ ॥']}
          tl={['karam khanḍ kī bāṇī joru', 'tithai horu na koī horu']}
          en="“The speech of the realm of karam is power. No one else is there, no one else.”"
          cite="Guru Nanak Dev Ji, Japji, pauri 37, Ang 8"
        />

        <p>
          Mal Singh lists this as its own sense of <i>karam</i>, and the lecture translated it as the realm of
          action. Nabha gives both readings and puts grace first: <i>karam khaṇḍ</i> is “the realm of grace, the
          state in which the grace and gift of Waheguru are received,” and only secondly “the stage of action”
          (Nabha, 1930, s.v. ਕਰਮਖੰਡ). The order of the Japji favours the first reading. The realm that comes
          after the realm of effort is hard to read as one more realm of effort, and the stanza says that those
          who dwell there are “mighty warriors” filled with the Lord (Ang 8). The Japji, which began its fourth stanza with{' '}
          <i>karamī āvai kapaṛā</i>, ends its ascent in the realm of <i>karam</i>, and by then the word has moved
          from the deed to the gift.
        </p>

        <p>
          That movement is not a doctrine that deeds do not matter. Guru Amar Das says that “by karam one meets
          the True Guru, and then the mind is attuned to the True Name” (salok in Bilaval ki Var, Ang 851); the
          lecture gave this to Guru Ram Das. Meeting the Guru is itself grace, and after it the deeds of the Gurmukh
          change. Sher Singh’s 1938 SOAS thesis, which describes itself as the first attempt to set out Sikh
          philosophy “on Western lines,” argued that the Gurus’ practical path is “a striking departure” from the three classical Indian
          paths of action, devotion and knowledge (S. Singh, 1938, abstract). Whatever one makes of his name for
          it, he saw the same thing. In Gurmat, karma is not one more path to God. It is the field in which grace
          is received or refused.
        </p>

        <h2 id="s10">X. Conclusion</h2>

        <p>
          The word <i>ਕਰਮ</i> in Gurbani holds the problem and the answer in one spelling. As <i>karma</i> it is
          the law of the field: what is sown is reaped, and no one else is to blame. As <i>karam</i> it is the
          grace that gives the body, opens the door and brings a person to the Guru. Between them stands hukam,
          the will that drives the pen. Karma is real, and it is not sovereign. It had a beginning, it works only
          because it is made to work, and what is written by it can be rewritten by the One who holds the pen.
        </p>

        <p>
          Several questions remain open. The threefold scheme of stored, begun and present karma is a teacher’s
          map, not Gurbani’s own vocabulary, and its fit should be tested line by line. The sakhis of the
          rewritten forehead need a critical study of their sources. And the relation between <i>karam</i> as
          grace and <i>nadari</i>, the glance, deserves a paper of its own. What the texts already make clear is
          the shape of the Gurus’ answer to the old question. It is not “do more good.” It is the line with which
          the Japji’s first stanza ends:
        </p>

        <Q
          gu={['ਹੁਕਮਿ ਰਜਾਈ ਚਲਣਾ ਨਾਨਕ ਲਿਖਿਆ ਨਾਲਿ ॥੧॥']}
          tl={['hukami rajāī chalaṇā nānak likhiā nāli']}
          en="“Walk in the hukam of the One whose will it is. Nanak, this too is written with us.”"
          cite="Guru Nanak Dev Ji, Japji, pauri 1, Ang 1"
        />

        <h2 id="refs">References</h2>

        <div className="refs">
          <p>
            Bhai Gurdas. (n.d.). <i>Vārāṅ</i>. Text verified against Shabad OS (2022).
          </p>
          <p>
            Horowitz, M. (2007). <i>(Dis)continuity between Sikhism and Islam: The development of hukam across
            religions</i> [Graduate thesis, University of South Florida].{' '}
            <a href="https://digitalcommons.usf.edu/etd/2223">https://digitalcommons.usf.edu/etd/2223</a>
          </p>
          <p>
            Nabha, K. S. (1930). <i>Gurushabad ratanakar mahan kosh</i>. Digital edition.{' '}
            <a href="https://sikhi.io/dictionary">https://sikhi.io/dictionary</a>
          </p>
          <p>
            Shabad OS. (2022). <i>Shabad OS database</i> (Version 4.8.7) [Data set].{' '}
            <a href="https://github.com/shabados/database">https://github.com/shabados/database</a>
          </p>
          <p>
            Singh, K. (2021). Vice and virtue in Sikh ethics. <i>The Monist</i>, <i>104</i>(3), 319–336.{' '}
            <a href="https://doi.org/10.1093/monist/onab003">https://doi.org/10.1093/monist/onab003</a>
          </p>
          <p>
            Singh, K. (2026). <i>Sikh ethics</i>. Cambridge University Press.{' '}
            <a href="https://doi.org/10.1017/9781009452311">https://doi.org/10.1017/9781009452311</a>
          </p>
          <p>
            Singh, M. (2010). <i>Katha praman sagar</i> [Ocean of proofs for katha]. Chattar Singh Jiwan Singh.
          </p>
          <p>
            Singh, P. (2013). Sikh perspectives on health and suffering: A focus on Sikh theodicy. In J. R.
            Hinnells &amp; R. Porter (Eds.), <i>Religion, health and suffering</i> (pp. 127–154). Routledge. (Original
            work published 1999){' '}
            <a href="https://doi.org/10.4324/9780203039243-10">https://doi.org/10.4324/9780203039243-10</a>
          </p>
          <p>
            Singh, R. (1971). <i>The concepts of karma and transmigration as revealed in the poetry of Guru Nanak
            in the background of ancient and medieval Indian thought</i> [Doctoral thesis, Panjab University].
            Text consulted in the SikhLibrary corpus.{' '}
            <a href="https://huggingface.co/datasets/jsdosanj/SikhLibrary">
              https://huggingface.co/datasets/jsdosanj/SikhLibrary
            </a>
          </p>
          <p>
            Singh, S. (1938). <i>Philosophy of Sikhism</i> [Doctoral thesis, SOAS University of London].{' '}
            <a href="https://doi.org/10.25501/soas.00029631">https://doi.org/10.25501/soas.00029631</a>
          </p>
          <p><i>Sri Dasam Granth</i>. (n.d.). Text verified against Shabad OS (2022).</p>
          <p><i>Sri Guru Granth Sahib</i>. (n.d.). Shiromani Gurdwara Parbandhak Committee.</p>
        </div>

        <p className="mt-10 type-footnote text-ink-600">
          © 2026 Jasvant Singh Dosanjh. Gurbani text follows the standard SGPC edition, verified against Shabad
          OS. Translations of Gurbani, the <i>Mahan Kosh</i>, the <i>Katha Praman Sagar</i> and the{' '}
          <i>Gur Pratap Suraj</i> are the author’s own.
        </p>
      </EssayShell>
    </>
  );
}
