import { Fragment } from 'react';
import EssayShell from '@/components/EssayShell';
import JsonLd from '@/components/JsonLd';
import { Contents, K, KeyTerms, Q } from '@/components/Scripture';
import { pageGraph, pageMetadata, postingGraph, type PageDescriptor } from '@/lib/site-metadata';
import { categoryById, essayBySlug } from '../essays';

const SLUG = 'the-hidden-jewel';
const essay = essayBySlug(SLUG)!;

const page: PageDescriptor = {
  path: `/blog/${SLUG}`,
  ogSlug: `blog-${SLUG}`,
  title: `${essay.title}: A Close Reading of Guru Ram Das’s Sorath Hymn on the Jewel That Cannot Be Hidden`,
  description:
    'A line-by-line reading of Guru Ram Das’s five-verse hymn in Raag Sorath (Angs 607–608): eating the uneatable, the arrows of love, the gift that cannot be earned, the mute who tastes sweetness, and the jewel that cannot be hidden, set beside philosophy and psychology of mystical experience.',
  keywords: [
    'ratan', 'jewel', 'Guru Ram Das', 'Raag Sorath', 'achar charai', 'bibek', 'naam', 'grace', 'nadar',
    'ineffability', 'mystical experience', 'knowledge by acquaintance', 'William James', 'Sikh theology',
    'Sikh studies',
  ],
};

const base = pageMetadata(page);
export const metadata = { ...base, openGraph: { ...base.openGraph, type: 'article' as const, publishedTime: essay.published, modifiedTime: essay.published, authors: ['Jasvant Singh Dosanjh'], section: 'Research', tags: page.keywords } };

/** Figure 1: the image of the mute who tastes sweetness, in five voices of the Guru Granth Sahib (verified against Shabad OS). */
const mute: { g: string; t: string; src: string }[] = [
  { g: 'ਕਹੁ ਕਬੀਰ ਗੂੰਗੈ ਗੁੜੁ ਖਾਇਆ ਪੂਛੇ ਤੇ ਕਿਆ ਕਹੀਐ ॥', t: 'Says Kabir: the mute has eaten raw sugar. If asked, what can he say?', src: 'Bhagat Kabir, Gauri, Ang 334' },
  { g: 'ਗੂੰਗੈ ਮਹਾ ਅੰਮ੍ਰਿਤ ਰਸੁ ਚਾਖਿਆ ਪੂਛੇ ਕਹਨੁ ਨ ਜਾਈ ਹੋ ॥', t: 'The mute has tasted the great nectar; asked about it, he cannot tell.', src: 'Bhagat Namdev, Sorath, Ang 657' },
  { g: 'ਜਿਨ ਚਾਖਿਆ ਸੇਈ ਸਾਦੁ ਜਾਣਨਿ ਜਿਉ ਗੁੰਗੇ ਮਿਠਿਆਈ ॥', t: 'Those who taste it know the flavour, like the mute with a sweet.', src: 'Guru Nanak, Sorath, Ang 635' },
  { g: 'ਇਹੁ ਹਰਿ ਰਸੁ ਸੇਈ ਜਾਣਦੇ ਜਿਉ ਗੂੰਗੈ ਮਿਠਿਆਈ ਖਾਈ ॥', t: 'Only they know this taste of the Lord, as the mute who has eaten a sweet.', src: 'Guru Ram Das, Gauri ki Var, Ang 311' },
  { g: 'ਜਿਨਿ ਇਹ ਚਾਖੀ ਸੋਈ ਜਾਣੈ ਗੂੰਗੇ ਕੀ ਮਿਠਿਆਈ ॥', t: 'Whoever has tasted it knows it: the mute’s sweet.', src: 'Guru Ram Das, Sorath, Ang 607' },
];

const contents: [string, string][] = [
  ['intro', 'Introduction'],
  ['s1', 'I. The hymn'],
  ['s2', 'II. Eating the uneatable'],
  ['s3', 'III. Why the jewel seems hidden'],
  ['s4', 'IV. A gift you must keep asking for'],
  ['s5', 'V. The mute’s sweet'],
  ['s6', 'VI. The jewel that cannot be hidden'],
  ['s7', 'VII. Conclusion'],
  ['refs', 'References'],
];

const terms: [string, string, React.ReactNode][] = [
  ['ਰਤਨੁ', 'ratanu', 'Jewel; in the Mahan Kosh, a precious stone, “or any wondrous thing.” In Gurbani, often the Name.'],
  ['ਅਚਰੁ', 'acharu', 'Literally “what cannot be grazed or eaten.” Nabha lists four senses, including “ignorance,” citing this hymn.'],
  ['ਸਿਧਿ', 'sidhi', 'Accomplishment, spiritual perfection.'],
  ['ਬੁਧਿ', 'budhi', 'Understanding, discerning intellect.'],
  ['ਭ੍ਰਮੁ', 'bhramu', 'Doubt, wandering, confusion.'],
  ['ਬਿਬੇਕ', 'bibek', 'Discernment: settling the true nature of a thing. In Khalsa usage, also firm keeping of the Rahit.'],
  ['ਸਰਣਾਈ', 'saraṇāī', 'Sanctuary, refuge; the place of the one who has surrendered.'],
  ['ਵਡਿਆਈ', 'vaḍiāī', 'Glory, greatness, honour.'],
  ['ਗੂੰਗਾ', 'gūṅgā', 'A mute person; in the Sant image, one who tastes and cannot tell.'],
];

export default function Post() {
  const posting = postingGraph({
    path: page.path,
    ogSlug: `blog-${SLUG}`,
    title: `${essay.title}: A Close Reading of Guru Ram Das’s Sorath Hymn on the Jewel That Cannot Be Hidden`,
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
              Guru Ram Das’s five-verse hymn in Raag Sorath (Angs 607–608) contains two lines that seem to
              contradict each other. One says that the one who has tasted God is like a mute who has eaten
              something sweet and cannot describe it. The other says that a jewel, once it is real in someone,
              cannot be hidden even if they try. This essay reads the whole hymn line by line, using the{' '}
              <i>Mahan Kosh</i> and parallel passages to settle its harder words, especially the puzzling opening
              phrase “to eat the uneatable.”
            </p>
            <p className="!mb-0">
              I then set the hymn beside philosophy and psychology of religious experience: William James on
              ineffability, the philosophical idea of knowledge by acquaintance, and a study of how people actually
              describe their deepest experiences. I argue that the two lines do not conflict. What cannot be said
              is the taste. What cannot be hidden is the life that the taste produces.
            </p>
          </div>
          <div className="text-center order-first" role="img" aria-label="The word ratan, jewel, in Gurmukhi">
            <p className="gurmukhi !m-0 text-navy-900 text-[clamp(4.5rem,12vw,7.5rem)] leading-[1.15] font-medium" aria-hidden="true">
              <span className="text-kesari-700">ਰਤਨੁ</span>
            </p>
            <p className="!m-0 type-footnote text-ink-600" aria-hidden="true">
              ratanu, the jewel: hidden, and not hidden
            </p>
          </div>
        </div>

        <figure className="my-10 border-t-2 border-kesari-500">
          <figcaption className="mt-3 mb-4 type-subhead text-ink-600">
            Figure 1. The mute who tastes sweetness: one image in five voices of the Guru Granth Sahib. Guru Ram
            Das’s line in this hymn belongs to a shared language of the Sants and the Gurus.
          </figcaption>
          <div className="grid sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_11rem] border-t border-navy-800/12 text-[0.92rem] leading-snug">
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Line</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Meaning</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900 bg-paper-200">Source</div>
            {mute.map((m, i) => (
              <Fragment key={m.src}>
                <div className="pt-4 sm:p-3 sm:border-b border-navy-800/12">
                  <span className="text-kesari-700 font-semibold mr-1">{i + 1}</span>
                  <b className="gurmukhi font-medium text-navy-900" lang="pa">{m.g}</b>
                </div>
                <div className="p-3 sm:border-b border-navy-800/12 text-ink-800">{m.t}</div>
                <div className="p-3 border-b border-navy-800/12 text-ink-800 bg-paper-200">{m.src}</div>
              </Fragment>
            ))}
          </div>
        </figure>

        <Contents items={contents} />

        <KeyTerms terms={terms} />

        <h2 id="intro">Introduction</h2>

        <p>
          Imagine you have a jewel so bright that it shines through your pocket. You could wrap it in cloth, put
          it in a box, bury it. It would still glow through. Now imagine that almost everyone you know has such a
          jewel, and almost none of them can see it.
        </p>

        <p>
          That is the picture at the centre of a short hymn by Guru Ram Das, the fourth Guru, in Raag Sorath. It
          is a <i>pañchpadā</i>, a hymn of five verses, and it sits across Angs 607 and 608 of the Guru Granth
          Sahib. In it a jewel, <K g="ਰਤਨੁ">ratanu</K>, is both hidden and impossible to hide. The person who has
          found it can say nothing about it, and yet everything about them gives it away.
        </p>

        <p>
          This essay reads the hymn line by line. I want to ask what its harder words mean, how its two central
          images fit together, and what modern thinking about religious experience can add, and cannot add, to
          what the hymn already says.
        </p>

        <p>
          The essay is based on a lecture I gave on this hymn at a youth retreat, where it was the{' '}
          <i>hukamnāmā</i>, the hymn read out as the day’s command. That lecture gave some references wrongly and
          read some lines more freely than the text allows. I give the corrected references, mark where I am
          reading homiletically, and keep a full list in the site’s verification log.
        </p>

        <h2 id="s1">I. The Hymn</h2>

        <p>Here is the hymn in full.</p>

        <Q
          gu={[
            'ਸੋਰਠਿ ਮਹਲਾ ੪ ਪੰਚਪਦਾ ॥',
            'ਅਚਰੁ ਚਰੈ ਤਾ ਸਿਧਿ ਹੋਈ ਸਿਧੀ ਤੇ ਬੁਧਿ ਪਾਈ ॥',
            'ਪ੍ਰੇਮ ਕੇ ਸਰ ਲਾਗੇ ਤਨ ਭੀਤਰਿ ਤਾ ਭ੍ਰਮੁ ਕਾਟਿਆ ਜਾਈ ॥੧॥',
            'ਮੇਰੇ ਗੋਬਿਦ ਅਪੁਨੇ ਜਨ ਕਉ ਦੇਹਿ ਵਡਿਆਈ ॥',
            'ਗੁਰਮਤਿ ਰਾਮ ਨਾਮੁ ਪਰਗਾਸਹੁ ਸਦਾ ਰਹਹੁ ਸਰਣਾਈ ॥ ਰਹਾਉ ॥',
            'ਇਹੁ ਸੰਸਾਰੁ ਸਭੁ ਆਵਣ ਜਾਣਾ ਮਨ ਮੂਰਖ ਚੇਤਿ ਅਜਾਣਾ ॥',
            'ਹਰਿ ਜੀਉ ਕ੍ਰਿਪਾ ਕਰਹੁ ਗੁਰੁ ਮੇਲਹੁ ਤਾ ਹਰਿ ਨਾਮਿ ਸਮਾਣਾ ॥੨॥',
            'ਜਿਸ ਕੀ ਵਥੁ ਸੋਈ ਪ੍ਰਭੁ ਜਾਣੈ ਜਿਸ ਨੋ ਦੇਇ ਸੁ ਪਾਏ ॥',
            'ਵਸਤੁ ਅਨੂਪ ਅਤਿ ਅਗਮ ਅਗੋਚਰ ਗੁਰੁ ਪੂਰਾ ਅਲਖੁ ਲਖਾਏ ॥੩॥',
            'ਜਿਨਿ ਇਹ ਚਾਖੀ ਸੋਈ ਜਾਣੈ ਗੂੰਗੇ ਕੀ ਮਿਠਿਆਈ ॥',
            'ਰਤਨੁ ਲੁਕਾਇਆ ਲੂਕੈ ਨਾਹੀ ਜੇ ਕੋ ਰਖੈ ਲੁਕਾਈ ॥੪॥',
            'ਸਭੁ ਕਿਛੁ ਤੇਰਾ ਤੂ ਅੰਤਰਜਾਮੀ ਤੂ ਸਭਨਾ ਕਾ ਪ੍ਰਭੁ ਸੋਈ ॥',
            'ਜਿਸ ਨੋ ਦਾਤਿ ਕਰਹਿ ਸੋ ਪਾਏ ਜਨ ਨਾਨਕ ਅਵਰੁ ਨ ਕੋਈ ॥੫॥੯॥',
          ]}
          tl={[
            'soraṭhi mahalā 4 paṅchapadā',
            'acharu charai tā sidhi hoī sidhī te budhi pāī',
            'prem ke sar lāge tan bhītari tā bhramu kāṭiā jāī',
            'mere gobid apune jan kau dehi vaḍiāī',
            'guramati rām nāmu paragāsahu sadā rahahu saraṇāī, rahāu',
            'ihu saṃsāru sabhu āvaṇ jāṇā man mūrakh cheti ajāṇā',
            'hari jīu kripā karahu guru melahu tā hari nāmi samāṇā',
            'jis kī vathu soī prabhu jāṇai jis no dei su pāe',
            'vasatu anūp ati agam agochar guru pūrā alakhu lakhāe',
            'jini ih chākhī soī jāṇai gūṅge kī miṭhiāī',
            'ratanu lukāiā lūkai nāhī je ko rakhai lukāī',
            'sabhu kichhu terā tū aṅtarajāmī tū sabhanā kā prabhu soī',
            'jis no dāti karahi so pāe jan nānak avaru na koī',
          ]}
          en="“Sorath, Fourth Guru, five verses. If one eats the uneatable, perfection comes, and from perfection, understanding. When the arrows of love strike within the body, doubt is cut away. (1) O my Gobind, give your servant glory. Through the Guru’s teaching, make the Name of Ram shine, so that I may stay in your sanctuary forever. (Pause) This whole world is coming and going; O foolish, ignorant mind, remember him. Dear Lord, be kind and bring me to the Guru, so that I may merge in the Lord’s Name. (2) The thing belongs to God; he alone knows it. Whoever he gives it to, receives it. It is a thing beyond compare, far beyond reach and beyond the senses; the perfect Guru shows the unseen. (3) Whoever has tasted it knows it: the mute’s sweet. A jewel, though hidden, does not stay hidden, even if someone keeps it hidden. (4) Everything is yours; you know every heart; you are the Lord of all. Whoever you give the gift to, receives it; servant Nanak says, there is no other. (5)”"
          cite="Guru Ram Das Ji, Sorath, Angs 607–608"
        />

        <p>
          A few points about its shape. The “Pause” line, <i>rahāu</i>, is the hymn’s centre: the line the singer
          returns to. Here it is a prayer, not a statement. Gobind, give your servant glory; make the Name shine;
          let me stay in your sanctuary. The five verses around it move in a clear order. The first is about what
          happens inside a person. The second is about the world and the mind. The third is about the gift. The
          fourth is about tasting and showing. The fifth hands everything back to God.
        </p>

        <h2 id="s2">II. Eating the Uneatable</h2>

        <p>
          The hymn opens with a riddle: <span className="gurmukhi" lang="pa">ਅਚਰੁ ਚਰੈ</span>,{' '}
          <i>acharu charai</i>. The verb <i>charnā</i> means to graze, as cattle do. <i>Acharu</i> is what cannot
          be grazed. So, literally: “if one eats the uneatable.” What is that?
        </p>

        <p>
          Bhai Kahn Singh Nabha’s <i>Mahan Kosh</i> gives the word four senses: (1) what does not move, the inert;
          (2) what is not fit to eat; (3) the Creator, who is forever unmoving; and (4) <i>avidyā</i>, ignorance.
          For the fourth sense he quotes exactly this line (Nabha, 1930, s.v. ਅਚਰ). On Nabha’s reading, then, the
          line means: when a person consumes their own ignorance, perfection comes.
        </p>

        <p>
          A parallel passage points the same way. Guru Amar Das, in Raag Gauri, uses the same phrase in a hymn
          about the untamed mind:
        </p>

        <Q
          gu={['ਮਨੁ ਅਸਾਧੁ ਸਾਧੈ ਜਨੁ ਕੋਇ ॥', 'ਅਚਰੁ ਚਰੈ ਤਾ ਨਿਰਮਲੁ ਹੋਇ ॥', 'ਗੁਰਮੁਖਿ ਇਹੁ ਮਨੁ ਲਇਆ ਸਵਾਰਿ ॥']}
          tl={['manu asādhu sādhai janu koi', 'acharu charai tā niramalu hoi', 'guramukhi ihu manu laiā savāri']}
          en="“The mind cannot be tamed; rare is the one who tames it. If one eats the uneatable, one becomes pure. The Gurmukh has set this mind in order.”"
          cite="Guru Amar Das Ji, Gauri, Ang 159"
        />

        <p>
          Just before these lines, the same hymn calls the mind “a drunken elephant” and the Guru the goad that
          controls it. In context, what cannot be eaten is the wild mind itself, with its ignorance and ego. To
          “eat” it is to master it. Both readings, Nabha’s and the parallel, agree: the opening of Guru Ram Das’s
          hymn is about overcoming something inside, not about taking something in.
        </p>

        <p>
          Notice the order that follows. First perfection, <K g="ਸਿਧਿ">sidhi</K>, then understanding,{' '}
          <K g="ਬੁਧਿ">budhi</K>. We usually assume we must understand something before we can do it. The hymn
          reverses this. Understanding comes <i>after</i> the hard inner work, not before it.
        </p>

        <p>
          My lecture read <i>acharu charai</i> more freely, as “eating what the world calls uneatable”: choosing a
          discipline everyone else thinks is too much, and above all the decision to take Amrit. I want to be clear
          that this is a homiletic application, not the plain sense of the line. It can still be defended as an
          application. Mastering one’s ignorance rarely happens without some outward cost: rising early, refusing
          what others accept, keeping promises others find strange. The lecture linked this to a phrase used at the
          retreat, <K g="ਅਜਰ">ajar</K> nū̃ jarnā, “bearing the unbearable.” Nabha’s first sense of <i>ajar</i> is
          “what cannot be borne,” and he quotes Sukhmani: <span className="gurmukhi" lang="pa">ਸਾਧੂ ਕੈ ਸੰਗਿ ਅਜਰੁ ਸਹੈ</span>,
          “in the company of the holy, one bears the unbearable” (Ang 271; Nabha, 1930, s.v. ਅਜਰ).
        </p>

        <p>
          Social science has something modest to say about costly commitments. Richard Sosis and Eric Bressler
          collected historical data on eighty-three nineteenth-century American communes and asked whether those
          that imposed costlier requirements on their members survived longer. Their results “support aspects of”
          the theory that demanding rituals and taboos strengthen cooperation within a group (Sosis &amp; Bressler,
          2003). That is a finding about groups lasting, not about souls being purified. But it suggests that the
          lecture’s instinct, that a demanding commitment can hold a life together, is not merely pious.
        </p>

        <p>
          The second line of the verse names the force that makes the inner work possible: the{' '}
          <i>arrows</i> of love. <span className="gurmukhi" lang="pa">ਪ੍ਰੇਮ ਕੇ ਸਰ ਲਾਗੇ ਤਨ ਭੀਤਰਿ</span>, “when
          the arrows of love strike within the body.” Love here is not soft. It wounds, and what it wounds is{' '}
          <K g="ਭ੍ਰਮੁ">bhramu</K>, doubt and wandering. The arrow does not make the soul restless. It ends the
          restlessness.
        </p>

        <h2 id="s3">III. Why the Jewel Seems Hidden</h2>

        <p>
          If the jewel shines so brightly, why do so few see it? The second verse answers:{' '}
          <span className="gurmukhi" lang="pa">ਇਹੁ ਸੰਸਾਰੁ ਸਭੁ ਆਵਣ ਜਾਣਾ ਮਨ ਮੂਰਖ ਚੇਤਿ ਅਜਾਣਾ</span>, “this whole
          world is coming and going; O foolish, ignorant mind, remember him.” The jewel is not far away. The mind is
          looking at the wrong things, the things that arrive and leave.
        </p>

        <p>
          Guru Amar Das gives the same diagnosis in an image that fits this hymn closely. My lecture cited it as
          Ang 1156; it is on Ang 644:
        </p>

        <Q
          gu={[
            'ਘਰ ਹੀ ਮਹਿ ਅੰਮ੍ਰਿਤੁ ਭਰਪੂਰੁ ਹੈ ਮਨਮੁਖਾ ਸਾਦੁ ਨ ਪਾਇਆ ॥',
            'ਜਿਉ ਕਸਤੂਰੀ ਮਿਰਗੁ ਨ ਜਾਣੈ ਭ੍ਰਮਦਾ ਭਰਮਿ ਭੁਲਾਇਆ ॥',
          ]}
          tl={['ghar hī mahi aṃmritu bharapūru hai manamukhā sādu na pāiā', 'jiu kasatūrī miragu na jāṇai bhramadā bharami bhulāiā']}
          en="“The home within is brimming with nectar, but the self-willed do not get its taste. Like the deer that does not know its own musk, they wander, lost in doubt.”"
          cite="Guru Amar Das Ji, salok in Sorath ki Var, Ang 644"
        />

        <p>
          The musk deer smells the scent everywhere and runs from place to place looking for it, never realising
          that it comes from its own body. The nectar, like the jewel, is already “at home.” What is missing is
          not the treasure but the ability to tell where it is.
        </p>

        <p>
          That ability has a name in Sikh vocabulary: <K g="ਬਿਬੇਕ">bibek</K>. Many Sikhs hear the word and think
          first of strict rules about food. Nabha’s first definition is broader: “settling the true nature of a
          thing.” His second sense is the Khalsa usage, “firm keeping of the rules of the Sikh faith”; his third is
          “a religious decision” (Nabha, 1930, s.v. ਬਿਬੇਕ). The rules are meant to serve the first sense. They are
          a training in telling the lasting from the passing.
        </p>

        <p>
          My lecture divided bibek into three areas, which I keep here as a teaching device. The first is what one
          takes into the body. The second is what one takes into the mind: the company one keeps, in person and,
          today, on a screen. Kabir’s couplet says it plainly:{' '}
          <span className="gurmukhi" lang="pa">ਕਬੀਰ ਮਨੁ ਪੰਖੀ ਭਇਓ ਉਡਿ ਉਡਿ ਦਹ ਦਿਸ ਜਾਇ ॥ ਜੋ ਜੈਸੀ ਸੰਗਤਿ ਮਿਲੈ ਸੋ ਤੈਸੋ ਫਲੁ ਖਾਇ ॥</span>{' '}
          “Kabir, the mind has become a bird; it flies off in all ten directions. Whatever company it finds, that
          is the fruit it eats” (Ang 1369). The third, and deepest, is how one sees the world as a whole: as
          beautiful, and passing. This is the bibek the hymn’s second verse asks for.
        </p>

        <h2 id="s4">IV. A Gift You Must Keep Asking For</h2>

        <p>
          The third verse makes a claim that can seem to undo everything before it:{' '}
          <span className="gurmukhi" lang="pa">ਜਿਸ ਕੀ ਵਥੁ ਸੋਈ ਪ੍ਰਭੁ ਜਾਣੈ ਜਿਸ ਨੋ ਦੇਇ ਸੁ ਪਾਏ</span>. “The thing belongs
          to God; he alone knows it. Whoever he gives it to, receives it.” If the jewel is purely a gift, what is
          the point of eating the uneatable, or of bibek?
        </p>

        <p>
          The hymn does not answer by argument. It answers by grammar. The pause line is in the imperative mood,
          addressed to God: make the Name shine, let me stay in your sanctuary. The second verse ends the same
          way: be kind, bring me to the Guru. A gift that cannot be earned can still be asked for, and the asking
          is itself the practice. Guru Amar Das puts the two halves side by side in Sri Raag:
        </p>

        <Q
          gu={['ਆਪੇ ਦੇਇ ਤ ਪਾਈਐ ਹੋਰੁ ਕਰਣਾ ਕਿਛੂ ਨ ਜਾਇ ॥', 'ਦੇਵਣ ਵਾਲੇ ਕੈ ਹਥਿ ਦਾਤਿ ਹੈ ਗੁਰੂ ਦੁਆਰੈ ਪਾਇ ॥']}
          tl={['āpe dei ta pāīai horu karaṇā kichhū na jāi', 'devaṇ vāle kai hathi dāti hai gurū duārai pāi']}
          en="“If he himself gives, then we receive; nothing else can be done. The gift is in the Giver’s hand; it is received at the Guru’s door.”"
          cite="Guru Amar Das Ji, Sri Raag, Ang 33"
        />

        <p>
          The gift is in the Giver’s hand. But it is received at a particular place, “the Guru’s door,” and one has
          to go and stand there. The lecture put this in terms of friendship, and I think the comparison is fair.
          No one can earn a friend’s love by counting the hours spent together. Yet no friendship survives without
          those hours. The hours are not payment. They are what love looks like from the outside. Guru Ram Das
          himself uses the word friend:{' '}
          <span className="gurmukhi" lang="pa">ਹਰਿ ਨਾਮੁ ਪਿਤਾ ਹਰਿ ਨਾਮੋ ਮਾਤਾ ਹਰਿ ਨਾਮੁ ਸਖਾਈ ਮਿਤ੍ਰੁ ਹਮਾਰਾ</span>, “The
          Lord’s Name is my father, the Name is my mother, the Name is my companion and friend” (Ang 592).
        </p>

        <p>
          J. S. Grewal notes that in Guru Angad’s short body of verse, the themes already include God’s{' '}
          <i>nadar</i> (gracious glance), “the Guru and his grace, the nām and the shabad” (Grewal, 2011). Grace
          and the Name are bound together from the beginning of the Sikh tradition. Guru Ram Das’s hymn is one
          clear statement of a conviction that runs through it.
        </p>

        <h2 id="s5">V. The Mute’s Sweet</h2>

        <p>
          The fourth verse begins with the hymn’s most famous image:{' '}
          <span className="gurmukhi" lang="pa">ਜਿਨਿ ਇਹ ਚਾਖੀ ਸੋਈ ਜਾਣੈ ਗੂੰਗੇ ਕੀ ਮਿਠਿਆਈ</span>. “Whoever has tasted it
          knows it: the mute’s sweet.” A person who cannot speak eats something delicious. Their face lights up.
          They know the sweetness completely. Ask them to describe it and they cannot say a word.
        </p>

        <p>
          As Figure 1 shows, this image did not begin with Guru Ram Das. Kabir and Namdev use it; so does Guru
          Nanak; and Guru Ram Das uses it twice. It belongs to the shared idiom of the North Indian Sants and the
          Gurus. Each time, its point is the same. There is a kind of knowing that comes only from tasting.
        </p>

        <p>
          Modern philosophy has a name for this. To be acquainted with something, in the philosopher’s sense, “is
          to be directly aware of it” (Duncan, 2021). The idea goes back to Bertrand Russell’s distinction between
          knowledge by acquaintance and knowledge by description, and it has had a revival in recent work on
          perception and self-knowledge. A famous thought experiment by Frank Jackson makes the point vivid. Mary is
          a scientist who knows every physical fact about colour but has lived all her life in a black-and-white
          room. When she first sees red, does she learn something new (Jackson, 1986)? Most people feel that she
          does. The mute with the sweet is Mary in a Punjabi village.
        </p>

        <p>
          William James, writing in 1902, made “ineffability” the first mark of mystical experience. The subject of
          such a state, he wrote, “immediately says that it defies expression,” and so “its quality must be
          directly experienced; it cannot be imparted or transferred to others” (James, 1902, Lecture XVI). Later
          writers have asked why this should be. William Braud lists several possible reasons: the experience may
          be too large for the focused part of attention to hold; memories may not transfer well from an unusual
          state to an ordinary one; language, culture and brain all impose limits. He adds that none of this rules
          out the possibility that the experience is, in fact, of something transcendent (Braud, 2002).
        </p>

        <p>
          The hymn adds something none of these accounts quite says. The mute does not merely fail to describe the
          sweet. The mute <i>knows</i> it, better than any describer could. The line ranks the two kinds of
          knowledge: tasting over telling. This is not a rejection of study. It is a warning against confusing
          study with arrival. My lecture put it in a sentence I will keep: you cannot think your way to the taste.
        </p>

        <h2 id="s6">VI. The Jewel That Cannot Be Hidden</h2>

        <p>
          Then, in the very next line, the hymn seems to say the opposite:{' '}
          <span className="gurmukhi" lang="pa">ਰਤਨੁ ਲੁਕਾਇਆ ਲੂਕੈ ਨਾਹੀ ਜੇ ਕੋ ਰਖੈ ਲੁਕਾਈ</span>. “A jewel, though hidden,
          does not stay hidden, even if someone keeps it hidden.” (My lecture quoted this line as “ਲੁਕੈ ਨ ਲਾਗੈ”;
          the text reads <i>lūkai nāhī</i>.) If the experience cannot be told, how can it fail to stay secret?
        </p>

        <p>
          A recent study suggests the tension is real but not a contradiction. David Yaden and colleagues asked 777
          people to write about their most significant spiritual or religious experience, and analysed the words
          they used. “Mystical experiences are often described as ‘ineffable,’” they note, “however, people readily
          speak about their mystical experiences if asked about them.” Those who scored high on a measure of
          mystical experience used language that was “more socially and spatially inclusive,” words like “close,”
          “we” and “with,” and used fewer overtly religious words. The authors conclude that “people can
          meaningfully communicate their mystical experiences” (Yaden et al., 2016).
        </p>

        <p>
          I find the detail about “we” and “with” striking. The people in the study did not mainly describe the
          experience. They showed its effect, in a turn toward others. That is close to what the hymn claims. The
          taste cannot be told. But the person who has tasted is changed, and the change shows: in how they speak
          to the person serving their food, in how they take bad news, in what their face does when they wake.
          What cannot be hidden is not the taste but the life.
        </p>

        <p>
          This brings us back to the pause line and its prayer for <K g="ਵਡਿਆਈ">vaḍiāī</K>, glory. Nabha’s
          entry gives “greatness” and “honour,” and one of his examples is Guru Arjan’s line in Sorath,{' '}
          <span className="gurmukhi" lang="pa">ਪ੍ਰਗਟ ਭਈ ਸਗਲੇ ਜੁਗ ਅੰਤਰਿ ਗੁਰ ਨਾਨਕ ਕੀ ਵਡਿਆਈ</span>, “Guru Nanak’s glory
          became manifest throughout all ages” (Ang 611; Nabha, 1930, s.v. ਵਡਿਆਈ). The glory the servant asks for is not
          fame. It is the jewel, showing through.
        </p>

        <h2 id="s7">VII. Conclusion</h2>

        <p>
          The hymn ends by handing everything back:{' '}
          <span className="gurmukhi" lang="pa">ਸਭੁ ਕਿਛੁ ਤੇਰਾ ਤੂ ਅੰਤਰਜਾਮੀ</span>, “Everything is yours; you know every
          heart.” Whoever is given the gift receives it, “and there is no other.” Read as a whole, the hymn makes a
          single movement. The wild mind is mastered and doubt is pierced by love (verse 1). The mind turns from
          what comes and goes (verse 2). The seeker asks for a gift that only God can give (verse 3). Once tasted,
          the gift cannot be told, yet it cannot be hidden either (verse 4). And all of it was God’s from the start
          (verse 5).
        </p>

        <p>
          My lecture closed with lines from Guru Arjan in Raag Asa, which say in two lines what the hymn has been
          describing:
        </p>

        <Q
          gu={['ਏਕੁ ਤੂੰ ਤਾ ਸਭੁ ਕਿਛੁ ਹੈ ਮੈ ਤੁਧੁ ਬਿਨੁ ਦੂਜਾ ਨਾਹੀ ॥੧॥', 'ਬਾਬਾ ਬਿਖੁ ਦੇਖਿਆ ਸੰਸਾਰੁ ॥']}
          tl={['eku tūṅ tā sabhu kichhu hai mai tudhu binu dūjā nāhī', 'bābā bikhu dekhiā saṃsāru']}
          en="“With you, the One, everything is; for me there is no other but you. Father, I have seen the world to be poison.”"
          cite="Guru Arjan Dev Ji, Asa, Ang 382"
        />

        <p>
          These words do not come at the start of the path. They are what a person says after tasting. The hymn’s
          promise is that the taste, though it cannot be described, will not stay hidden. The life that follows it
          is its only adequate description.
        </p>

        <h2 id="refs">References</h2>

        <div className="refs">
          <p>
            Braud, W. G. (2002). Thoughts on the ineffability of the mystical experience.{' '}
            <i>International Journal for the Psychology of Religion</i>, <i>12</i>(3), 141–160.{' '}
            <a href="https://doi.org/10.1207/s15327582ijpr1203_02">https://doi.org/10.1207/s15327582ijpr1203_02</a>
          </p>
          <p>
            Duncan, M. (2021). Acquaintance. <i>Philosophy Compass</i>, <i>16</i>(3), e12727.{' '}
            <a href="https://doi.org/10.1111/phc3.12727">https://doi.org/10.1111/phc3.12727</a>
          </p>
          <p>
            Grewal, J. S. (2011). In the master’s footsteps. In <i>History, literature, and identity: Four
            centuries of Sikh tradition</i> (pp. 37–45). Oxford University Press.{' '}
            <a href="https://doi.org/10.1093/acprof:oso/9780198070740.003.0003">https://doi.org/10.1093/acprof:oso/9780198070740.003.0003</a>
          </p>
          <p>
            Jackson, F. (1986). What Mary didn’t know. <i>The Journal of Philosophy</i>, <i>83</i>(5), 291–295.{' '}
            <a href="https://doi.org/10.2307/2026143">https://doi.org/10.2307/2026143</a>
          </p>
          <p>
            James, W. (1902). <i>The varieties of religious experience: A study in human nature</i>. Longmans,
            Green and Co.{' '}
            <a href="https://doi.org/10.1037/10004-000">https://doi.org/10.1037/10004-000</a>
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
          <p>
            Sosis, R., &amp; Bressler, E. R. (2003). Cooperation and commune longevity: A test of the costly
            signaling theory of religion. <i>Cross-Cultural Research</i>, <i>37</i>(2), 211–239.{' '}
            <a href="https://doi.org/10.1177/1069397103037002003">https://doi.org/10.1177/1069397103037002003</a>
          </p>
          <p><i>Sri Guru Granth Sahib</i>. (n.d.). Shiromani Gurdwara Parbandhak Committee.</p>
          <p>
            Yaden, D. B., Eichstaedt, J. C., Schwartz, H. A., Kern, M. L., Le Nguyen, K. D., Wintering, N. A., Hood,
            R. W., Jr., &amp; Newberg, A. B. (2016). The language of ineffability: Linguistic analysis of mystical
            experiences. <i>Psychology of Religion and Spirituality</i>, <i>8</i>(3), 244–252.{' '}
            <a href="https://doi.org/10.1037/rel0000043">https://doi.org/10.1037/rel0000043</a>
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
