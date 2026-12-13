import { Fragment } from 'react';
import EssayShell from '@/components/EssayShell';
import JsonLd from '@/components/JsonLd';
import { Contents, K, KeyTerms, Q } from '@/components/Scripture';
import { pageGraph, pageMetadata, postingGraph, type PageDescriptor } from '@/lib/site-metadata';
import { categoryById, essayBySlug } from '../essays';

const SLUG = 'the-eight-treasures';
const essay = essayBySlug(SLUG)!;

const page: PageDescriptor = {
  path: `/blog/${SLUG}`,
  ogSlug: `blog-${SLUG}`,
  title: `${essay.title}: The Four Aims of Life and Their Expansion in Gurbani`,
  description:
    'The classical four aims of life (dharma, artha, kama, moksha), read through the Mahan Kosh, Giani Mal Singh’s Katha Praman Sagar and the Guru Granth Sahib, and the four further “treasures” Gurbani names: knowledge, love, the Name and human birth itself. With Maslow, Mimamsa and Sikh economic ethics.',
  keywords: [
    'char padarath', 'four treasures', 'purusartha', 'dharma', 'artha', 'kama', 'moksha', 'gian', 'prem', 'naam',
    'janam padarath', 'jivan mukti', 'Maslow', 'self-transcendence', 'Sikh economic ethics', 'Sikh studies',
  ],
};

const base = pageMetadata(page);
export const metadata = { ...base, openGraph: { ...base.openGraph, type: 'article' as const, publishedTime: essay.published, modifiedTime: essay.published, authors: ['Jasvant Singh Dosanjh'], section: 'Research', tags: page.keywords } };

/** Figure 1: one line of Gurbani for each of the eight treasures (all verified against Shabad OS). */
const eight: { name: string; g: string; t: string; src: string }[] = [
  { name: 'Dharam', g: 'ਸਰਬ ਧਰਮ ਮਹਿ ਸ੍ਰੇਸਟ ਧਰਮੁ ॥', t: 'Of all dharmas, the highest dharma ...', src: 'Guru Arjan, Sukhmani, Ang 266' },
  { name: 'Arath', g: 'ਉਦਮੁ ਕਰੇਦਿਆ ਜੀਉ ਤੂੰ ਕਮਾਵਦਿਆ ਸੁਖ ਭੁੰਚੁ ॥', t: 'Make the effort and live; earning, enjoy comfort.', src: 'Guru Arjan, Gujri ki Var, Ang 522' },
  { name: 'Kām', g: 'ਇਛਾ ਪੂਰਕੁ ਸਰਬ ਸੁਖਦਾਤਾ ਹਰਿ ਜਾ ਕੈ ਵਸਿ ਹੈ ਕਾਮਧੇਨਾ ॥', t: 'The Lord fulfils desire and gives every comfort; the wish-granting cow is in his power.', src: 'Guru Ram Das, Dhanasari, Ang 669' },
  { name: 'Mokh', g: 'ਜੀਵਨ ਮੁਕਤਿ ਸੋ ਆਖੀਐ ਮਰਿ ਜੀਵੈ ਮਰੀਆ ॥', t: 'Liberated while living is one who dies to self and lives.', src: 'Guru Ram Das, Asa, Ang 449' },
  { name: 'Giān', g: 'ਗਿਆਨ ਪਦਾਰਥੁ ਪਾਈਐ ਤ੍ਰਿਭਵਣ ਸੋਝੀ ਹੋਇ ॥', t: 'When the treasure of knowledge is found, the three worlds are understood.', src: 'Guru Nanak, Sri Raag, Ang 60' },
  { name: 'Prem', g: 'ਪ੍ਰੇਮ ਪਦਾਰਥੁ ਪਾਈਐ ਗੁਰ ਭਗਤੀ ਮਨ ਧੀਰਿ ॥', t: 'The treasure of love is found through devotion to the Guru, with a steady mind.', src: 'Guru Amar Das, Asa, Ang 429' },
  { name: 'Nām', g: 'ਨਾਮੁ ਪਦਾਰਥੁ ਅਮਰੁ ਹੈ ਹਿਰਦੈ ਮੰਨਿ ਵਸਾਏ ॥', t: 'The treasure of the Name is undying; believe, and let it dwell in the heart.', src: 'Guru Nanak, Maru, Ang 1011' },
  { name: 'Janam', g: 'ਜਨਮੁ ਪਦਾਰਥੁ ਗੁਰਮੁਖਿ ਜੀਤਿਆ ਬਹੁਰਿ ਨ ਜੂਐ ਹਾਰਿ ॥', t: 'The Gurmukh has won the treasure of birth and will not lose it again at the gamble.', src: 'Guru Arjan, Sarang, Ang 1226' },
];

const contents: [string, string][] = [
  ['intro', 'Introduction'],
  ['s1', 'I. What is a padārath?'],
  ['s2', 'II. Dharam: what holds'],
  ['s3', 'III. Arath: the second foot'],
  ['s4', 'IV. Kām: the ladder of wanting'],
  ['s5', 'V. Mokh: liberation in this life'],
  ['s6', 'VI. The four further treasures'],
  ['s7', 'VII. The Giver, and conclusion'],
  ['refs', 'References'],
];

const terms: [string, string, React.ReactNode][] = [
  ['ਪਦਾਰਥ', 'padārath', 'Nabha’s senses include: the meaning of a word; a category of a philosophical school; dharma, artha, kama and moksha; a thing; wealth.'],
  ['ਚਾਰ ਪਦਾਰਥ', 'chār padārath', 'The four aims of life: dharma, artha, kama, moksha. In Sanskrit, the puruṣārthas, “aims of a person.”'],
  ['ਧਰਮ', 'dharam', 'From the root dhṛ, to hold. That which holds the world; right conduct; religion; merit.'],
  ['ਅਰਥ', 'arath', 'Purpose, meaning; also wealth and livelihood.'],
  ['ਕਾਮ', 'kām', 'Desire in general; in Gurbani’s list of the five thieves, lust.'],
  ['ਮੋਖ', 'mokh', 'Liberation (Sanskrit mokṣa), also called mukti.'],
  ['ਜੀਵਨ ਮੁਕਤਿ', 'jīvan mukti', 'Liberation while still living.'],
  ['ਗਿਆਨ', 'giān', 'Knowledge, spiritual understanding.'],
  ['ਪ੍ਰੇਮ', 'prem', 'Love, especially love of God.'],
  ['ਨਾਮ', 'nām', 'The Name: the presence of the One, remembered and lived.'],
];

export default function Post() {
  const posting = postingGraph({
    path: page.path,
    ogSlug: `blog-${SLUG}`,
    title: `${essay.title}: The Four Aims of Life and Their Expansion in Gurbani`,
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
              Indian thought has long named four aims of a human life: <i>dharma</i>, right order; <i>artha</i>,
              wealth and purpose; <i>kāma</i>, desire; and <i>mokṣa</i>, liberation. Gurbani knows these as the{' '}
              <i>chār padārath</i>, the four treasures, and refers to them as something its hearers already
              understood. This essay reads each of the four through the <i>Mahan Kosh</i>, Giani Mal Singh’s{' '}
              <i>Katha Praman Sagar</i> and the Guru Granth Sahib.
            </p>
            <p className="!mb-0">
              I then turn to four further treasures that Gurbani names with the same word: knowledge, love, the
              Name and human birth itself. Along the way I compare the Sikh reading with a Mimamsa model of the
              aims, with Maslow’s hierarchy of needs (including the self-transcendence he added late in life), and
              with recent work on Sikh economic ethics. I argue that Gurbani does not reject the old four. It
              moves their source. All of them become gifts of one Giver, and the treasures it adds are the ones
              that make the gifts worth having.
            </p>
          </div>
          <div className="text-center order-first" role="img" aria-label="The word padarath, treasure, in Gurmukhi">
            <p className="gurmukhi !m-0 text-navy-900 text-[clamp(4.5rem,12vw,7.5rem)] leading-[1.15] font-medium" aria-hidden="true">
              <span className="text-kesari-700">ਪਦਾਰਥ</span>
            </p>
            <p className="!m-0 type-footnote text-ink-600" aria-hidden="true">
              padārath: the treasure, the thing that matters
            </p>
          </div>
        </div>

        <figure className="my-10 border-t-2 border-kesari-500">
          <figcaption className="mt-3 mb-4 type-subhead text-ink-600">
            Figure 1. Eight treasures, one line each. The first four are the classical aims of life; the last
            four are treasures Gurbani names with the same word, <i>padārath</i>. The grouping into eight follows
            Mal Singh (2010, p. 139).
          </figcaption>
          <div className="grid sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_11rem] border-t border-navy-800/12 text-[0.92rem] leading-snug">
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Line</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Meaning</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900 bg-paper-200">Source</div>
            {eight.map((e, i) => (
              <Fragment key={e.src}>
                <div className="pt-4 sm:p-3 sm:border-b border-navy-800/12">
                  <span className="text-kesari-700 font-semibold mr-1">{i + 1}. {e.name}</span>{' '}
                  <b className="gurmukhi font-medium text-navy-900" lang="pa">{e.g}</b>
                </div>
                <div className="p-3 sm:border-b border-navy-800/12 text-ink-800">{e.t}</div>
                <div className="p-3 border-b border-navy-800/12 text-ink-800 bg-paper-200">{e.src}</div>
              </Fragment>
            ))}
          </div>
        </figure>

        <Contents items={contents} />

        <KeyTerms terms={terms} />

        <h2 id="intro">Introduction</h2>

        <p>
          What is a human life for? Most cultures have tried to answer with a list. Ancient India’s best-known
          list has four items: live rightly, earn a living, enjoy what is good to enjoy, and in the end be free.
          The list is old enough that, by the time of the Gurus, it could be mentioned in passing, the way we
          might mention “life, liberty and the pursuit of happiness.” Guru Arjan does exactly that in{' '}
          <i>Sukhmani</i>:
        </p>

        <Q
          gu={['ਚਾਰਿ ਪਦਾਰਥ ਜੇ ਕੋ ਮਾਗੈ ॥', 'ਸਾਧ ਜਨਾ ਕੀ ਸੇਵਾ ਲਾਗੈ ॥']}
          tl={['chāri padārath je ko māgai', 'sādh janā kī sevā lāgai']}
          en="“If someone asks for the four treasures, let them commit themselves to serving the holy.”"
          cite="Guru Arjan Dev Ji, Gauri Sukhmani, Ang 266"
        />

        <p>
          The line takes the four for granted and says something new about where they come from. That move,
          keeping the old framework but changing its source, is what this essay follows. It also asks a second
          question. Gurbani uses the same word, <K g="ਪਦਾਰਥ">padārath</K>, for other treasures not on the old
          list: knowledge, love, the Name and human birth. What happens to a list of life’s aims when these are
          added to it?
        </p>

        <p>
          The essay is based on a lecture I gave on the <i>chār padārath</i>, which drew closely on the chapter
          of the same name in Giani Mal Singh’s <i>Katha Praman Sagar</i> (2010, pp. 133–141). The lecture gave
          many Ang numbers wrongly (most of them correctly given in Mal Singh’s book) and in a few places claimed
          more than its sources do. I give the corrected references, say where I am reporting Mal Singh’s reading
          rather than the plain sense of a verse, and keep a full list in the site’s verification log.
        </p>

        <h2 id="s1">I. What Is a Padārath?</h2>

        <p>
          The Sanskrit <i>padārtha</i> joins <i>pada</i>, a word, and <i>artha</i>, its meaning. Bhai Kahn Singh
          Nabha lists six senses (Nabha, 1930, s.v. ਪਦਾਰਥ). The first is literal: “the meaning of a word, the
          sense of a line.” The second is technical: a category recognised by one of the schools of philosophy,
          as when the Vaisheshika school counts six <i>padārthas</i> (substance, quality, action, universal,
          particular and inherence) and the Nyaya school sixteen. The third is the one this essay is about:
          “according to the Puranas, dharma, artha, kama and moksha.” The fourth and fifth are everyday: a thing;
          wealth.
        </p>

        <p>
          Mal Singh, quoting a dictionary of the Guru Granth Sahib by Vir Singh, gives three senses: a root thing
          or subject; an object; and wealth (Mal Singh, 2010, p. 133). Taken together, the word slides from “what
          a thing means” to “what a thing is worth.” A <i>padārath</i> is something that matters.
        </p>

        <p>
          In Sanskrit thought the four aims are called <i>puruṣārthas</i>, “aims of a person.” They were not
          understood the same way by every school. Aleksandar Uskokov (2026) reconstructs the model of the
          Mimamsa school, for which the Veda is a manual for securing human happiness through <i>dharma</i>,
          understood as a causal link, beyond the senses, that can be known only from scripture. Mal Singh
          quotes the founding Mimamsa definition in the same spirit: dharma is that “from which arises the
          accomplishment of liberation” (2010, p. 133). So the four were never simply a shopping list. Each
          school had a view about what connects them, and which comes first. Gurbani, as we will see, has its
          own.
        </p>

        <h2 id="s2">II. Dharam: What Holds</h2>

        <p>
          <K g="ਧਰਮ">Dharam</K> comes from the Sanskrit root <i>dhṛ</i>, to hold or support. Nabha’s first sense
          is “that which holds the world, on which the universe rests” (1930, s.v. ਧਰਮ). Mal Singh divides it in
          two: a particular dharma, following one’s own chosen Lord and Guru; and a common dharma, “shared by the
          whole world, such as the worship of God,” which is “the dharma of all humanity” (2010, p. 133).
        </p>

        <p>
          Gurbani’s answer to “which dharma?” is short:
        </p>

        <Q
          gu={['ਸਰਬ ਧਰਮ ਮਹਿ ਸ੍ਰੇਸਟ ਧਰਮੁ ॥', 'ਹਰਿ ਕੋ ਨਾਮੁ ਜਪਿ ਨਿਰਮਲ ਕਰਮੁ ॥']}
          tl={['sarab dharam mahi sresaṭ dharamu', 'hari ko nāmu japi niramal karamu']}
          en="“Of all dharmas, the highest dharma is to repeat the Lord’s Name and do pure deeds.”"
          cite="Guru Arjan Dev Ji, Gauri Sukhmani, Ang 266"
        />

        <p>
          And it pictures dharma not as a wall but as a ladder: <i>sant kā māragu dharam kī paüṛī ko vaḍabhāgī
          pāe</i>, “the way of the saints is the ladder of dharma; only the very fortunate find it” (Guru Arjan,
          Sorath, Ang 622). The root sense, “what holds,” returns in <i>Sukhmani</i> as a claim about the Name:
        </p>

        <Q
          gu={['ਨਾਮ ਕੇ ਧਾਰੇ ਸਗਲੇ ਜੰਤ ॥', 'ਨਾਮ ਕੇ ਧਾਰੇ ਖੰਡ ਬ੍ਰਹਮੰਡ ॥']}
          tl={['nām ke dhāre sagale jant', 'nām ke dhāre khaṇḍ brahamaṇḍ']}
          en="“By the Name all creatures are held up; by the Name the worlds and galaxies are held up.”"
          cite="Guru Arjan Dev Ji, Gauri Sukhmani, Ang 284"
        />

        <p>
          Mal Singh draws the conclusion: where the scriptures call the Name dharma, they mean that the One who
          holds all things, and remembrance of that One, <i>is</i> dharma (2010, p. 135). He illustrates it with
          Guru Tegh Bahadur, who gave his life when the Mughal state sought to convert Hindus by force, and
          quotes the nineteenth-century <i>Panth Prakash</i> of Giani Gian Singh, which calls the Guru{' '}
          <i>hind dī chādar</i>, the covering of India. That account belongs to later tradition. What the Guru’s
          own hymns show, as J. S. Grewal (2011) notes, is a Guru writing in a new situation of confrontation
          with the state, and using a rich vocabulary for the state of liberation, including <i>jīvan mukti</i>{' '}
          and the “fearless state,” <i>nirbhai pad</i>.
        </p>

        <h2 id="s3">III. Arath: The Second Foot</h2>

        <p>
          <K g="ਅਰਥ">Arath</K> means both “purpose” and “wealth.” Nabha gives both, and Mal Singh adds that the
          old science of statecraft and economics was called the <i>Arthashastra</i> for the same reason (2010,
          p. 136). His image for its place in life is the most memorable in the chapter: <i>dhan ate dharam
          manukkhī zindagī de do pair han</i>, “wealth and dharma are the two feet of a human life” (p. 136). A
          life with one foot limps.
        </p>

        <p>
          Mal Singh goes on to a broad contrast between the West, rich but restless, and Indian renunciants who
          called the world a fraud and left it, so that the land fell into poverty. My lecture repeated this. It
          is a sweeping generalisation about whole civilisations, and I do not rest anything on it. The point
          underneath it is sound, and Gurbani makes it directly:
        </p>

        <Q
          gu={['ਉਦਮੁ ਕਰੇਦਿਆ ਜੀਉ ਤੂੰ ਕਮਾਵਦਿਆ ਸੁਖ ਭੁੰਚੁ ॥', 'ਧਿਆਇਦਿਆ ਤੂੰ ਪ੍ਰਭੂ ਮਿਲੁ ਨਾਨਕ ਉਤਰੀ ਚਿੰਤ ॥']}
          tl={['udamu karediā jīu tūṅ kamāvadiā sukh bhuñchu', 'dhiāidiā tūṅ prabhū milu nānak utarī chiṅt']}
          en="“Make the effort and live; earning, enjoy comfort. Meditating, meet God, Nanak, and anxiety is gone.”"
          cite="Guru Arjan Dev Ji, salok in Gujri ki Var, Ang 522"
        />

        <p>
          Effort, earning and meditation sit in one couplet, with no sense that the first two are lower. Guru
          Gobind Singh’s hymn in Raag Ramkali makes the same point from the other side: true renunciation is not
          a matter of leaving home. “O mind, practise renunciation like this: take every house to be the forest,
          and stay detached within the mind” (<i>Shabad Hazare</i>, Dasam Granth, p. 709).
        </p>

        <p>
          Pashaura Singh’s (2024) study of Sikh economic ethics describes the same pattern historically. He
          argues that Guru Nanak developed a notion of “spiritual capital alongside material capital,” put the
          weight on earning a living through honest labour, remembering the Name and sharing with the needy, and
          that <i>sevā</i> and the langar became the pillars of a moral economy aimed at <i>sarbat dā bhalā</i>,
          the welfare of all. <i>Arath</i>, in this light, is not a concession to the body. It is half of what
          the Gurus meant by a whole life.
        </p>

        <h2 id="s4">IV. Kām: The Ladder of Wanting</h2>

        <p>
          In Gurbani’s list of the five thieves, <K g="ਕਾਮ">kām</K> means lust. As one of the four aims, it means
          something much wider. Mal Singh: “<i>Kām</i> is the name of wishing; the name of desires is{' '}
          <i>kām</i>” (2010, p. 137). He quotes a couplet: “Everyone says <i>kām</i>, <i>kām</i>, but no one knows
          what <i>kām</i> is: whatever the mind desires, that is called <i>kām</i>.”
        </p>

        <p>
          He then names four levels of wanting. First, that our work go forward without obstacles. Second, to be
          respected. Third, to be happy. Fourth, to reach God. And he reads a stanza of Guru Ram Das as showing all
          four fulfilled:
        </p>

        <Q
          gu={[
            'ਜਿਨੀ ਗੁਰਮੁਖਿ ਨਾਮੁ ਧਿਆਇਆ ਤਿਨਾ ਫਿਰਿ ਬਿਘਨੁ ਨ ਹੋਈ ਰਾਮ ਰਾਜੇ ॥',
            'ਜਿਨੀ ਸਤਿਗੁਰੁ ਪੁਰਖੁ ਮਨਾਇਆ ਤਿਨ ਪੂਜੇ ਸਭੁ ਕੋਈ ॥',
            'ਜਿਨੑੀ ਸਤਿਗੁਰੁ ਪਿਆਰਾ ਸੇਵਿਆ ਤਿਨੑਾ ਸੁਖੁ ਸਦ ਹੋਈ ॥',
            'ਜਿਨੑਾ ਨਾਨਕੁ ਸਤਿਗੁਰੁ ਭੇਟਿਆ ਤਿਨੑਾ ਮਿਲਿਆ ਹਰਿ ਸੋਈ ॥੨॥',
          ]}
          tl={[
            'jinī guramukhi nāmu dhiāiā tinā phiri bighanu na hoī rām rāje',
            'jinī satiguru purakhu manāiā tin pūje sabhu koī',
            'jinhī satiguru piārā seviā tinhā sukhu sad hoī',
            'jinhā nānaku satiguru bheṭiā tinhā miliā hari soī',
          ]}
          en="“Those who, as Gurmukhs, meditate on the Name meet no obstacle again, O Lord King. Those who please the True Guru are honoured by all. Those who serve the beloved True Guru have peace forever. Those who meet Nanak, the True Guru, meet the Lord himself.” (2)"
          cite="Guru Ram Das Ji, Asa, Ang 451"
        />

        <p>
          The mapping is Mal Singh’s, not the hymn’s own, but it fits remarkably well: no obstacle, honour,
          peace, the Lord. The stanza is a ladder of wanting, and every rung is reached the same way.
        </p>

        <p>
          My lecture compared this ladder with Abraham Maslow’s hierarchy of needs, first set out in 1943, and
          said the difference is that Maslow’s top step, self-actualisation, is about the self while the Sikh top
          step is about God. That contrast needs correcting. Mark Koltko-Rivera (2006) shows that the usual
          account of the hierarchy is “inaccurate as a description of Maslow’s later thought”: Maslow amended his
          model, “placing self-transcendence as a motivational step beyond self-actualization.” Koltko-Rivera
          argues that taking this seriously would bring the psychology of religion and spirituality into the
          mainstream of psychology. So the late Maslow and Mal Singh agree more than the lecture allowed: the
          highest wanting points beyond the self. Where they still differ is in what lies beyond. For Maslow it
          is a motive; for Guru Ram Das it is a meeting.
        </p>

        <p>
          The last word on <i>kām</i> in the lecture came from Guru Ram Das too: “The Lord fulfils desire and gives
          every comfort; the wish-granting cow is in his power” (Dhanasari, Ang 669). Desire is not denied. It
          is given a destination.
        </p>

        <h2 id="s5">V. Mokh: Liberation in This Life</h2>

        <p>
          <K g="ਮੋਖ">Mokh</K> is liberation. Mal Singh’s definition is the traditional one: freedom from the
          noose of birth and death, cut through devotion to the Timeless (2010, p. 138). Gurbani’s picture of
          what the soul is freed from is vivid:
        </p>

        <Q
          gu={[
            'ਕਈ ਜਨਮ ਭਏ ਕੀਟ ਪਤੰਗਾ ॥',
            'ਕਈ ਜਨਮ ਗਜ ਮੀਨ ਕੁਰੰਗਾ ॥',
            'ਕਈ ਜਨਮ ਪੰਖੀ ਸਰਪ ਹੋਇਓ ॥',
            'ਕਈ ਜਨਮ ਹੈਵਰ ਬ੍ਰਿਖ ਜੋਇਓ ॥੧॥',
            'ਮਿਲੁ ਜਗਦੀਸ ਮਿਲਨ ਕੀ ਬਰੀਆ ॥',
            'ਚਿਰੰਕਾਲ ਇਹ ਦੇਹ ਸੰਜਰੀਆ ॥੧॥ ਰਹਾਉ ॥',
          ]}
          tl={[
            'kaī janam bhae kīṭ pataṅgā',
            'kaī janam gaj mīn kuraṅgā',
            'kaī janam paṅkhī sarap hoio',
            'kaī janam haivar brikh joio',
            'milu jagadīs milan kī barīā',
            'chiraṅkāl ih deh saṅjarīā, rahāu',
          ]}
          en="“In many births you were a worm and a moth; in many, an elephant, a fish, a deer; in many, a bird and a snake; in many, yoked as a horse, or a tree. (1) Meet the Lord of the world: this is the time for meeting. After a very long time you have this body.” (Pause)"
          cite="Guru Arjan Dev Ji, Gauri, Ang 176"
        />

        <p>
          Mal Singh then summarises how the schools understood liberation: as endless heaven won by ritual
          (Purva Mimamsa); as reaching one’s chosen deity (Puranas and Tantras); as the end of twenty-one kinds
          of suffering (Nyaya and Vaisheshika); as the end of three kinds of suffering (Samkhya); as the soul
          resting in the space beyond the world (Jains); as eternal paradise (Christians and Muslims); and as
          knowing the self (Vedanta) (2010, pp. 138–139). These are his summaries and I report them as such.
        </p>

        <p>
          What distinguishes the Gurbani view is not chiefly the picture of the end but its timing. Liberation
          is something that can happen in this life:
        </p>

        <Q
          gu={['ਜੀਵਨ ਮੁਕਤਿ ਸੋ ਆਖੀਐ ਮਰਿ ਜੀਵੈ ਮਰੀਆ ॥']}
          tl={['jīvan mukati so ākhīai mari jīvai marīā']}
          en="“They are called liberated while living who die to self, and live having died.”"
          cite="Guru Ram Das Ji, Asa, Ang 449"
        />

        <p>
          My lecture said that the Sikh liberated soul does not dissolve into the One but “retains individuality
          in blissful union.” Gurbani does not settle the question so neatly. It also uses the image of merging
          completely: “As water comes and blends with water, so light merges into light” (Guru Arjan, Gauri,
          Ang 278). Arvind-Pal Singh Mandair (2023) argues that Sikh thought about death, “deathless states” and
          “this life” resists the usual either-or, and needs “a form of logic more conducive to the understanding
          of death and immortality.” I take that as a caution: the Sikh contribution is less a new map of the
          afterlife than an insistence that the human body, now, is “the time for meeting.”
        </p>

        <h2 id="s6">VI. The Four Further Treasures</h2>

        <p>
          Here Mal Singh makes his most distinctive claim: “Gurbani has named four more treasures; with the first
          four, all eight are these: dharma, artha, kama, moksha, <i>giān</i>, <i>prem</i>, <i>nām</i>,{' '}
          <i>janam</i>” (2010, p. 139). Gurbani does not give such a list of eight in any one place. What it
          does is use the word <i>padārath</i> again and again for things outside the old four. Mal Singh gathers
          these uses, and the grouping is his. Each of the four can be read from the text itself. The full set of
          verses he quotes, with corrected references, is in the verification log; Figure 1 gives one for each.
        </p>

        <p>
          <b>Knowledge, giān.</b> “When the treasure of knowledge is found, the three worlds are understood”
          (Ang 60). The same hymn warns that one who has lost it is “cheated and robbed.” And it comes from the
          Guru: <i>giān padārathu mati gur te pāiai</i>, “the treasure of knowledge and understanding is found
          from the Guru” (Guru Arjan, Gujri, Ang 520).
        </p>

        <p>
          <b>Love, prem.</b> Guru Amar Das uses the phrase three times in the passages Mal Singh collects: love is
          found “through devotion to the Guru, with a steady mind” (Asa, Ang 429); it is found when the True Name
          is one’s support (Sorath, Ang 638); and in Maru he calls it <i>piram padārathu</i> (Ang 1089). Guru
          Arjan identifies it with the Name: “the treasure of love is the Name, brother, which destroys attachment
          to Maya” (Sorath, Ang 640).
        </p>

        <p>
          <b>The Name, nām.</b> “The treasure of the Name is undying” (Guru Nanak, Maru, Ang 1011). It is
          received “with ease” and is “the greatness of the True Guru” (Guru Ram Das, Malar, Ang 1265), and it is
          “an inexhaustible store” (Guru Amar Das, Ramkali, Ang 911).
        </p>

        <p>
          <b>Human birth, janam.</b> The last is the most surprising. Gurbani calls birth itself a treasure: “the
          Gurmukh has won the treasure of birth and will not lose it again at the gamble” (Guru Arjan, Sarang,
          Ang 1226); one who departs having won it “has come and is accepted” (Maru, Ang 1007); it “bears fruit”
          when love is planted in the mind (Ramkali, Ang 963). Read beside Ang 176 above, the logic is clear.
          After countless births, this one is the chance to meet. That makes it the treasure through which the
          others are received.
        </p>

        <p>
          The four added treasures differ from the classical four in one important way. Dharma, artha, kama and
          moksha are aims: things a person pursues. Knowledge, love and the Name are, in these verses, things
          that are <i>found</i> or <i>given</i>, almost always “from the Guru.” Birth is given before we can aim at
          anything. Gurbani’s additions shift the list from what we seek to what we receive.
        </p>

        <h2 id="s7">VII. The Giver, and Conclusion</h2>

        <p>
          That shift is the theological heart of the subject. Twice Guru Arjan names all four classical aims in
          one line, and both times the subject of the line is the Giver:
        </p>

        <Q
          gu={['ਅਰਥ ਧਰਮ ਕਾਮ ਮੋਖ ਕਾ ਦਾਤਾ ॥', 'ਪੂਰੀ ਭਈ ਸਿਮਰਿ ਸਿਮਰਿ ਬਿਧਾਤਾ ॥੩॥']}
          tl={['arath dharam kām mokh kā dātā', 'pūrī bhaī simari simari bidhātā']}
          en="“He is the Giver of wealth, dharma, desire and liberation. Remembering, remembering the Maker of destiny, I am fulfilled.” (3)"
          cite="Guru Arjan Dev Ji, Bilaval, Angs 805–806"
        />

        <Q
          gu={['ਸਾਧਸੰਗਿ ਆਰਾਧਨਾ ਹਰਿ ਨਿਧਿ ਆਪਾਰ ॥', 'ਧਰਮ ਅਰਥ ਅਰੁ ਕਾਮ ਮੋਖ ਦੇਤੇ ਨਹੀ ਬਾਰ ॥੨॥']}
          tl={['sādhasaṅgi ārādhanā hari nidhi āpār', 'dharam arath aru kām mokh dete nahī bār']}
          en="“In the company of the holy, worship the Lord, the boundless treasure, who does not delay in giving dharma, wealth, desire and liberation.” (2)"
          cite="Guru Arjan Dev Ji, Bilaval, Ang 816"
        />

        <p>
          (My lecture gave these as Angs 804 and 826.) In the Sanskrit models, each aim had its own means: ritual
          for heaven, knowledge for release, statecraft for wealth. In these lines there is one means for all four,
          remembrance and the company of the holy, and one source. That is the same move we saw in the first line
          of this essay, where whoever wants the four treasures is sent to serve the saints.
        </p>

        <p>
          So Gurbani neither rejects the old aims of life nor ranks them as lower and higher in the usual way.
          Earning and enjoying are not obstacles to liberation; they are, with it, gifts of one hand. What Gurbani
          adds are the treasures that make the gifts worth having: the knowledge to see them, the love to enjoy
          them rightly, the Name that is their source, and the birth in which all of it can happen. Guru Arjan
          describes finding them as opening an inheritance:
        </p>

        <Q
          gu={['ਪੀਊ ਦਾਦੇ ਕਾ ਖੋਲਿ ਡਿਠਾ ਖਜਾਨਾ ॥', 'ਤਾ ਮੇਰੈ ਮਨਿ ਭਇਆ ਨਿਧਾਨਾ ॥੧॥']}
          tl={['pīū dāde kā kholi ḍiṭhā khajānā', 'tā merai mani bhaiā nidhānā']}
          en="“I opened and saw the treasure of my father and grandfather, and then my mind found its treasure.” (1)"
          cite="Guru Arjan Dev Ji, Gauri, Ang 186"
        />

        <h2 id="refs">References</h2>

        <div className="refs">
          <p>
            <i>Dasam Granth</i>. (n.d.). Shabad Hazare, Ramkali Patshahi 10. Text verified against Shabad OS
            (2022).
          </p>
          <p>
            Grewal, J. S. (2011). ‘Frighten no one and be afraid of none’. In <i>History, literature, and
            identity: Four centuries of Sikh tradition</i> (pp. 136–153). Oxford University Press.{' '}
            <a href="https://doi.org/10.1093/acprof:oso/9780198070740.003.0008">
              https://doi.org/10.1093/acprof:oso/9780198070740.003.0008
            </a>
          </p>
          <p>
            Koltko-Rivera, M. E. (2006). Rediscovering the later version of Maslow’s hierarchy of needs:
            Self-transcendence and opportunities for theory, research, and unification. <i>Review of General
            Psychology</i>, <i>10</i>(4), 302–317.{' '}
            <a href="https://doi.org/10.1037/1089-2680.10.4.302">https://doi.org/10.1037/1089-2680.10.4.302</a>
          </p>
          <p>
            Mandair, A.-P. S. (2023). Death, deathless states, and time-consciousness in Sikh philosophy.{' '}
            <i>Religious Studies</i>, <i>60</i>(S1), S91–S103.{' '}
            <a href="https://doi.org/10.1017/s0034412523000598">https://doi.org/10.1017/s0034412523000598</a>
          </p>
          <p>
            Maslow, A. H. (1943). A theory of human motivation. <i>Psychological Review</i>, <i>50</i>(4),
            370–396.{' '}
            <a href="https://doi.org/10.1037/h0054346">https://doi.org/10.1037/h0054346</a>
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
            Singh, M. (2010). <i>Katha praman sagar</i>. Chattar Singh Jiwan Singh.
          </p>
          <p>
            Singh, P. (2024). Sikh economic ethics. In R. C. Amore &amp; A. Barrera (Eds.), <i>The Oxford handbook of
            religion and economic ethics</i> (pp. 88–104). Oxford University Press.{' '}
            <a href="https://doi.org/10.1093/oxfordhb/9780192894328.013.10">
              https://doi.org/10.1093/oxfordhb/9780192894328.013.10
            </a>
          </p>
          <p><i>Sri Guru Granth Sahib</i>. (n.d.). Shiromani Gurdwara Parbandhak Committee.</p>
          <p>
            Uskokov, A. (2026). The Mīmāṁsā model of puruṣārtha and the role of scripture. In{' '}
            <i>Deciphering the hidden meaning: Language and the highest good in early Advaita Vedānta</i> (pp.
            31–71). Oxford University Press.{' '}
            <a href="https://doi.org/10.1093/oso/9780197861493.003.0002">
              https://doi.org/10.1093/oso/9780197861493.003.0002
            </a>
          </p>
        </div>

        <p className="mt-10 type-footnote text-ink-600">
          © 2026 Jasvant Singh Dosanjh. Gurbani text follows the standard SGPC edition, verified against Shabad
          OS. Translations are the author’s own.
        </p>
      </EssayShell>
    </>
  );
}
