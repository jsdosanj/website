import { Fragment } from 'react';
import EssayShell from '@/components/EssayShell';
import JsonLd from '@/components/JsonLd';
import { Contents, K, KeyTerms, Q } from '@/components/Scripture';
import { pageGraph, pageMetadata, postingGraph, type PageDescriptor } from '@/lib/site-metadata';
import { categoryById, essayBySlug } from '../essays';

const SLUG = 'the-double-search';
const essay = essayBySlug(SLUG)!;

const page: PageDescriptor = {
  path: `/blog/${SLUG}`,
  ogSlug: `blog-${SLUG}`,
  title: `${essay.title}: Khoj, Discovery and the Seeker in Katha Praman Sagar`,
  description:
    'A close reading of the khoj (search) chapter in Giani Mal Singh’s Katha Praman Sagar: the five senses of the word, the limits of worldly discovery, and the Sikh’s “double search” for a living and for life’s aim.',
  keywords: [
    'khoj', 'khojī', 'Katha Praman Sagar', 'Giani Mal Singh', 'Bhai Gurdas', 'Sikh epistemology',
    'science and religion', 'intellectual humility', 'Gurbani', 'Sikh philosophy', 'Sikh studies',
    'dohrī khoj',
  ],
};

const base = pageMetadata(page);
export const metadata = { ...base, openGraph: { ...base.openGraph, type: 'article' as const, publishedTime: essay.published, modifiedTime: essay.published, authors: ['Jasvant Singh Dosanjh'], section: 'Research', tags: page.keywords } };

/** Figure 1: Mal Singh's five senses of khoj, each with its proof-text read in context. */
const senses: { g: string; t: string; verse: React.ReactNode; reading: React.ReactNode }[] = [
  {
    g: 'ਢੂੰਡ', t: 'search',
    verse: <><i>bande khoj dil har roj</i>, Ang 727</>,
    reading: 'Search your own heart every day.',
  },
  {
    g: 'ਪਤਾ', t: 'a lead, directions',
    verse: <><i>mil satsangat khoj dasāī</i>, Ang 94</>,
    reading: 'In the congregation I ask the way.',
  },
  {
    g: 'ਖੁਰਾ', t: 'a hoofprint',
    verse: <><i>sāgar tario bāchhar khoj</i>, Ang 899</>,
    reading: 'The world-ocean, crossed as if it were a calf’s hoofprint.',
  },
  {
    g: 'ਪਿੱਛੇ', t: 'on the trail of',
    verse: <><i>hamrai khoj parahu mat koī</i>, Ang 324</>,
    reading: 'Let no one follow in my footsteps.',
  },
  {
    g: 'ਚਰਨ', t: 'the foot',
    verse: <><i>nadī tarandaṛī maiḍā khoj na khumbhai</i>, Ang 520</>,
    reading: 'Crossing the stream, my foot does not sink.',
  },
];

const contents: [string, string][] = [
  ['intro', 'Introduction'],
  ['s1', 'I. The source and the word'],
  ['s2', 'II. Five senses of khoj'],
  ['s3', 'III. The limits of worldly search'],
  ['s4', 'IV. The double search'],
  ['s5', 'V. How a seeker is made'],
  ['s6', 'VI. The seeker and the debater'],
  ['s7', 'VII. Conclusion'],
  ['refs', 'References'],
];

const terms: [string, string, React.ReactNode][] = [
  ['ਖੋਜ', 'khoj', 'Search; also a lead, a footprint, a trail, and the foot that makes it. The chapter’s subject.'],
  ['ਖੋਜੀ', 'khojī', 'A seeker; in older usage also a tracker, one who reads footprints (Nabha, 1930).'],
  ['ਬਾਦੀ', 'bādī', 'A debater: one who argues to win rather than to find out.'],
  ['ਦੋਹਰੀ ਖੋਜ', 'dohrī khoj', 'The “double search”: for a livelihood and for life’s aim, held together.'],
  ['ਗੁਜ਼ਰਾਨ', 'guzrān', 'Livelihood, getting by; what most worldly research serves.'],
  ['ਲਕਸ਼', 'lakash', 'Aim, target; the purpose of a life as a whole.'],
  ['ਅਮਾਨਤ', 'amānat', 'A trust: something placed in one’s keeping by another (Nabha, 1930).'],
  ['ਪਾਰਖੂ', 'pārkhū', 'An assayer or connoisseur: one who can tell the real jewel from the stone.'],
];

export default function Post() {
  const posting = postingGraph({
    path: page.path,
    ogSlug: `blog-${SLUG}`,
    title: `${essay.title}: Khoj, Discovery and the Seeker in Giani Mal Singh’s Katha Praman Sagar`,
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
              Modern culture admires research and assumes it knows what research is for. The short chapter on{' '}
              <i>khoj</i> (search) in Giani Mal Singh’s <i>Katha Praman Sagar</i> asks a prior question: what is
              a search, and what makes one finish in joy rather than in emptiness? This essay reads the chapter
              closely, corrects several of its references against the text of the Guru Granth Sahib and Bhai
              Gurdas, and reconstructs its argument.
            </p>
            <p className="!mb-0">
              Mal Singh does not set science against faith. He separates two aims that any search can serve,
              getting a living and finding life’s aim, and calls the Sikh’s search “double” because it must
              serve both. He then argues that the capacity to search is a trust, so that refusing to search is a
              moral failure. Read beside current psychology of intellectual humility, the chapter’s sharpest
              line, “the seeker grows, the debater perishes,” turns out to describe a measurable trait of mind.
            </p>
          </div>
          <div className="text-center order-first" role="img" aria-label="The word khojī, seeker, in Gurmukhi">
            <p className="gurmukhi !m-0 text-navy-900 text-[clamp(4.5rem,12vw,7.5rem)] leading-[1.15] font-medium" aria-hidden="true">
              {/* One run: splitting ਜ from its vowel sign ੀ breaks shaping (a dotted circle shows). */}
              ਖੋਜੀ
            </p>
            <p className="!m-0 type-footnote text-ink-600" aria-hidden="true">
              khojī, the seeker: one who follows the <i>khoj</i>, the trail
            </p>
          </div>
        </div>

        <figure className="my-10 border-t-2 border-kesari-500">
          <figcaption className="mt-3 mb-4 type-subhead text-ink-600">
            Figure 1. The five senses of <i>khoj</i> in <i>Katha Praman Sagar</i> (M. Singh, 2010, p. 248), each
            with its proof-text from the Guru Granth Sahib, read in its own context.
          </figcaption>
          <div className="grid sm:grid-cols-[9rem_repeat(2,minmax(0,1fr))] border-t border-navy-800/12 text-[0.92rem] leading-snug">
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Sense</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Proof-text</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900 bg-paper-200">What the line says</div>
            {senses.map((s, i) => (
              <Fragment key={s.t}>
                <div className="pt-4 sm:p-3 sm:border-b border-navy-800/12">
                  <span className="text-kesari-700 font-semibold mr-1">{i + 1}</span>
                  <b className="gurmukhi font-medium text-navy-900" lang="pa">{s.g}</b>{' '}
                  <span className="text-ink-600">{s.t}</span>
                </div>
                <div className="p-3 sm:border-b border-navy-800/12 text-ink-800">{s.verse}</div>
                <div className="p-3 border-b border-navy-800/12 text-ink-800 bg-paper-200">{s.reading}</div>
              </Fragment>
            ))}
          </div>
        </figure>

        <Contents items={contents} />

        <KeyTerms terms={terms} />

        <h2 id="intro">Introduction</h2>

        <p>
          Every university has research departments. Every school teaches the scientific method. We praise
          people who discover things, and we are right to: the search that mapped the genome and put
          instruments on the Moon is one of the great achievements of our species. But we rarely ask what a
          search is <i>for</i>, or why some people who find exactly what they were looking for end up
          disappointed anyway.
        </p>

        <p>
          The Sikh katha tradition asks those questions directly. In the chapter on{' '}
          <K g="ਖੋਜ">khoj</K> in <i>Katha Praman Sagar</i>, Giani Mal Singh, the late head granthi of Sri
          Harmandir Sahib, begins with the modern world’s research departments and ends with the Guru’s
          verdict on what kind of person a researcher should be:
        </p>

        <Q
          gu={['ਖੋਜੀ ਉਪਜੈ ਬਾਦੀ ਬਿਨਸੈ ਹਉ ਬਲਿ ਬਲਿ ਗੁਰ ਕਰਤਾਰਾ ॥']}
          tl={['khojī upjai bādī binsai hau bal bal gur kartārā']}
          en="“The seeker grows; the debater perishes. I am a sacrifice, a sacrifice to the Guru, the Creator.”"
          cite="Guru Nanak Dev Ji, Rāg Malār (GGS, n.d., Ang 1255)"
        />

        <p>
          This essay argues three things. First, Mal Singh treats <i>khoj</i> not as one act but as a family
          of related ideas (searching, following a lead, reading a footprint, staying on a trail), and the
          family resemblance tells us what he thinks a seeker is: a tracker. Second, he does not oppose
          science to spirituality. He distinguishes two aims that a search can serve, and argues that a Sikh’s
          search is <K g="ਦੋਹਰੀ ਖੋਜ">dohrī khoj</K>, a “double search,” because it must serve both. Third, he
          makes a moral claim that is easy to miss: the urge to search is a trust placed in us, and a person
          who never searches has betrayed it.
        </p>

        <p>
          A note on method. Katha compendia quote from memory and from oral tradition, and references drift.
          Where the chapter, or the lecture on which this essay is based, misplaces a line or reads it out of
          context, I have checked it against the standard text and say so. Those corrections turn out to
          matter for the argument, because several of the chapter’s richest images only appear when a verse is
          read in its own setting.
        </p>

        <h2 id="s1">I. The Source and the Word</h2>

        <p>
          <i>Katha Praman Sagar</i> (“Ocean of Proofs for Katha”) is a thematic storehouse for preachers.
          Each chapter gathers definitions, verses and stories that a <K g="ਕਥਾਕਾਰ">kathākār</K>, an expounder
          of scripture, can draw on when speaking on a topic (M. Singh, 2010). Its compiler, Giani Mal Singh,
          served as a granthi at Sri Harmandir Sahib and later as Jathedar of Takht Sri Kesgarh Sahib, and he
          belonged to the Giani school of interpretation with which katha is now most closely associated
          (Mandair, 2026). The chapter on khoj is short, four pages (pp. 248–251), and dense with quotation:
          seven lines from the Guru Granth Sahib, three passages from Bhai Gurdas, an anonymous Punjabi verse
          about Alexander, an Urdu couplet, and a story from the Purāṇas.
        </p>

        <p>
          Mal Singh opens, as he usually does, with the word itself. He gives its Sanskrit root as{' '}
          <i>khuj</i> and glosses that root, surprisingly, as <i>churānā</i>, “to steal,” before giving the
          Punjabi senses “to search, to find” (M. Singh, 2010, p. 248). He does not explain the connection, and
          I will not invent one for him. But the Guru Granth Sahib suggests why a word for searching might live
          near a word for theft. In a hymn of Guru Ram Das, the body is a village robbed by five thieves, and
          the Guru’s teaching is what tracks them down:
        </p>

        <Q
          gu={['ਪੰਚ ਚੋਰ ਮਿਲਿ ਲਾਗੇ ਨਗਰੀਆ ਰਾਮ ਨਾਮ ਧਨੁ ਹਿਰਿਆ ॥', 'ਗੁਰਮਤਿ ਖੋਜ ਪਰੇ ਤਬ ਪਕਰੇ ਧਨੁ ਸਾਬਤੁ ਰਾਸਿ ਉਬਰਿਆ ॥੨॥']}
          tl={['pañch chor mil lāge nagrīā rām nām dhan hiriā', 'gurmat khoj pare tab pakre dhan sābat rās ubariā']}
          en="“The five thieves joined together and fell upon the town, and stole the wealth of the Lord’s Name. Following the Guru’s teaching, I got on their trail and caught them, and the wealth was recovered whole.”"
          cite="Guru Ram Das Ji, Rāg Basant (GGS, n.d., Ang 1178)"
        />

        <p>
          Bhai Kahn Singh Nabha’s great dictionary of 1930, the <i>Mahan Kosh</i>, cites exactly this line to
          illustrate <i>khoj</i> as a footprint on the ground, and gives a second meaning for{' '}
          <K g="ਖੋਜੀ">khojī</K> beside “seeker”: a <i>paiṛū</i>, a tracker, one who knows how to read
          footprints (Nabha, 1930, s.vv. <span className="gurmukhi" lang="pa">ਖੋਜ</span>,{' '}
          <span className="gurmukhi" lang="pa">ਖੋਜੀ</span>). That older sense is the key to the chapter. In
          the Punjab village, the <i>khojī</i> was the person who could look at marks in the dust and say who
          had passed, which way, and how long ago. The seeker, in other words, does not invent what he finds.
          He reads traces of something real that has already passed by.
        </p>

        <h2 id="s2">II. Five Senses of Khoj</h2>

        <p>
          Mal Singh lists five senses of the word, each with a proof-text from the Guru Granth Sahib (p. 248).
          Figure 1 sets them out. Taken together they describe a complete act of tracking: the search, the
          lead, the print, the pursuit, and the foot that left the print.
        </p>

        <h3>1. Search</h3>

        <Q
          gu={['ਬੰਦੇ ਖੋਜੁ ਦਿਲ ਹਰ ਰੋਜ ਨਾ ਫਿਰੁ ਪਰੇਸਾਨੀ ਮਾਹਿ ॥', 'ਇਹ ਜੁ ਦੁਨੀਆ ਸਿਹਰੁ ਮੇਲਾ ਦਸਤਗੀਰੀ ਨਾਹਿ ॥੧॥ ਰਹਾਉ ॥']}
          tl={['bande khoj dil har roj nā phir paresānī māhi', 'ih ju dunīā sihar melā dastagīrī nāhi']}
          en="“O servant of God, search your heart every day, and do not wander in confusion. This world is a magic show, a fair; no one here will take you by the hand.”"
          cite="Bhagat Kabir Ji, Rāg Tilang (GGS, n.d., Ang 727)"
        />

        <p>
          The first sense is the plainest, and the verse is a command with a schedule: <i>har roj</i>, every
          day. Kabir addresses the listener as <i>bande</i>, “servant” (of God), in a hymn rich in Persian vocabulary,
          and the object of the search is not the world but the{' '}
          <i>dil</i>, the heart. The next verse explains why the instruction is needed. People are pleased
          with themselves for reading and re-reading, but what they read is <i>darog</i>, falsehood, and in
          their ignorance they <i>bād bakāhi</i>, “babble arguments” (Ang 727). The hymn, like the chapter,
          ends up contrasting the searcher with the arguer.
        </p>

        <h3>2. A lead</h3>

        <Q
          gu={['ਮਿਲਿ ਸਤਸੰਗਤਿ ਖੋਜੁ ਦਸਾਈ ਵਿਚਿ ਸੰਗਤਿ ਹਰਿ ਪ੍ਰਭੁ ਵਸੈ ਜੀਉ ॥੨॥']}
          tl={['mil satsangat khoj dasāī vich sangat har prabh vasai jīu']}
          en="“Joining the true congregation, I ask to be shown the way; within the congregation the Lord dwells.”"
          cite="Guru Ram Das Ji, Rāg Mājh (GGS, n.d., Ang 94)"
        />

        <p>
          Here <i>khoj</i> is not the act of searching but what you ask for when you are lost: directions, a
          lead. The lines just before it describe the failure of solitary effort: “I have searched my mind and
          body through and through; how can I meet my Beloved, O my mother?” (Ang 94). The solitary search has
          run out, and the seeker turns to a community of people who have walked the road. Science works the
          same way. No researcher starts from nothing. Each one asks for the <i>khoj</i>, the lead, from those
          who have gone before, and checks their own findings against a community of inquirers.
        </p>

        <h3>3. A hoofprint</h3>

        <Q
          gu={[
            'ਸਾਗਰੁ ਤਰਿਓ ਬਾਛਰ ਖੋਜ ॥',
            'ਖੇਦੁ ਨ ਪਾਇਓ ਨਹ ਫੁਨਿ ਰੋਜ ॥',
            'ਸਿੰਧੁ ਸਮਾਇਓ ਘਟੁਕੇ ਮਾਹਿ ॥',
            'ਕਰਣਹਾਰ ਕਉ ਕਿਛੁ ਅਚਰਜੁ ਨਾਹਿ ॥੩॥',
          ]}
          tl={['sāgar tario bāchhar khoj', 'khed na pāio nah phun roj', 'sindh samāio ghaṭuke māhi', 'karaṇhār kau kichh acharaj nāhi']}
          en="“I crossed the ocean as if it were a calf’s hoofprint; I met no pain, and no more grief. The ocean is held within a little pitcher. For the Creator, this is no wonder at all.”"
          cite="Guru Arjan Dev Ji, Rāg Rāmkalī (GGS, n.d., Ang 899)"
        />

        <p>
          This is the line most often misread, and the chapter itself misplaces it (it gives Ang 999). A{' '}
          <i>bāchhar</i> is a calf (Nabha, 1930, s.v. <span className="gurmukhi" lang="pa">ਬਾਛਰ</span>), and a{' '}
          <i>bāchhar khoj</i> is the little dent a calf’s hoof leaves in wet ground. The image is not of
          following a calf’s tracks across the sea. It is of size. To the person the Guru has carried across,
          the world-ocean of suffering turned out to be as small as a hoofprint you can step over. The verse
          then reverses the image: the ocean fits inside a pitcher. The vast becomes small, and the small holds
          the vast.
        </p>

        <p>
          That reversal is worth holding onto, because it is the shape of the whole chapter. The worldly
          search is vast and outward. The search Mal Singh recommends is small and inward. And the claim is that
          the small, inward search holds what the vast one cannot reach.
        </p>

        <h3>4. On the trail</h3>

        <Q
          gu={['ਹਮ ਅਪਤਹ ਅਪੁਨੀ ਪਤਿ ਖੋਈ ॥', 'ਹਮਰੈ ਖੋਜਿ ਪਰਹੁ ਮਤਿ ਕੋਈ ॥੧॥ ਰਹਾਉ ॥']}
          tl={['ham aptah apunī pat khoī', 'hamrai khoj parahu mat koī']}
          en="“I am without honour; I have lost my honour. Let no one follow on my trail.”"
          cite="Bhagat Kabir Ji, Rāg Gauṛī (GGS, n.d., Ang 324)"
        />

        <p>
          Mal Singh glosses the phrase simply: “let no one come after us” (p. 248). The context makes the line
          sharper. People are upset with Kabir for declaring that there is only One (Ang 324), and he answers with
          irony: yes, by your standards I have lost my honour, so do not follow me. The seeker’s trail leads away from social
          approval. Anyone who decides to search for truth seriously should expect, at least some of the time,
          to look foolish to people who are not searching.
        </p>

        <h3>5. The foot</h3>

        <Q
          gu={['ਨਦੀ ਤਰੰਦੜੀ ਮੈਡਾ ਖੋਜੁ ਨ ਖੁੰਭੈ ਮੰਝਿ ਮੁਹਬਤਿ ਤੇਰੀ ॥', 'ਤਉ ਸਹ ਚਰਣੀ ਮੈਡਾ ਹੀਅੜਾ ਸੀਤਮੁ ਹਰਿ ਨਾਨਕ ਤੁਲਹਾ ਬੇੜੀ ॥੧॥']}
          tl={['nadī tarandaṛī maiḍā khoj na khumbhai manjh muhabat terī', 'tau sah charaṇī maiḍā hīaṛā sītam har nānak tulhā beṛī']}
          en="“Crossing the river, my foot does not sink in the mud, for within me is love for You. O Husband-Lord, my heart is stitched to Your feet; the Lord is Nanak’s raft and boat.”"
          cite="Guru Arjan Dev Ji, salok in Gūjrī kī Vār (GGS, n.d., Ang 520)"
        />

        <p>
          In the last sense, <i>khoj</i> is the foot itself, the thing that makes the print. The verse is
          about wading across a river without getting stuck, and it explains how: love for the Lord keeps the
          foot from sinking, and the heart is “stitched” to the Lord’s feet. Notice that the word for “foot”
          shifts from the seeker’s <i>khoj</i> in the first line to the Lord’s <i>charaṇ</i> in the second. The
          seeker’s own foot can cross the river because it is bound to Another’s.
        </p>

        <p>
          Read together, the five senses move from effort to grace. They begin with a command to search, pass
          through asking for directions and reading signs, and end with the seeker’s foot carried by someone
          else’s. That movement, from striving to being held, is the argument of the chapter in miniature.
        </p>

        <h2 id="s3">III. The Limits of Worldly Search</h2>

        <p>Mal Singh begins the argument proper with the modern world:</p>

        <Q
          gu={['ਸੰਸਾਰਕ ਤੌਰ ’ਤੇ ਅੱਜ ਮਨੁੱਖ ਬੜੀਆਂ ਖੋਜਾਂ ਕਰੀ ਜਾ ਰਿਹਾ ਹੈ। ਖੋਜ ਕਰਨ ਵਾਲਾ ਸਾਇੰਸ ਤੌਰ ’ਤੇ ਚੰਦ੍ਰਮਾ ਤੱਕ ਪਹੁੰਚ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ, ਪਰ ਜਿੰਨਾ ਮਰਜ਼ੀ ਯਤਨ ਕਰ ਲਵੇ, ਭਾਈ ਗੁਰਦਾਸ ਜੀ ਦਾ ਕਥਨ ਹੈ ਕਿ ਓੜਕ ਨਹੀਂ ਪਾ ਸਕਦਾ।']}
          en="“In worldly terms, people today are making great discoveries. Through science the researcher talks of reaching the Moon. But however much effort he makes, Bhai Gurdas Ji says, he cannot reach the end.”"
          cite="(M. Singh, 2010, p. 248)"
        />

        <p>
          The tone matters. Mal Singh does not sneer at science. He grants its achievements, and on the next
          page he notes that universities across the world have built research
          departments for every subject (p. 249). His claim is narrower: there is an <i>oṛak</i>, an end or
          final limit, that this kind of search does not reach. The authority he cites is Bhai Gurdas:
        </p>

        <Q
          gu={[
            'ਖੋਜੀ ਖੋਜਨਿ ਖੋਜਿ ਦਹਿ ਦਿਸਿ ਧਾਵਹੀ ।',
            'ਚਿਰ ਜੀਵੈ ਲਖ ਹੋਇ ਨ ਓੜਕੁ ਪਾਵਹੀ ।',
            'ਖਰੇ ਸਿਆਣੇ ਹੋਇ ਨ ਮਨੁ ਸਮਝਾਵਹੀ ।',
            'ਲਉਬਾਲੀ ਦਰਗਾਹ ਚੋਟਾਂ ਖਾਵਹੀ ।੧੧।',
          ]}
          tl={['khojī khojan khoj dah dis dhāvhī', 'chir jīvai lakh hoi na oṛak pāvhī', 'khare siāṇe hoi na man samjhāvhī', 'laubālī dargāh choṭāṅ khāvhī']}
          en="“Seekers search and search, running in all ten directions. Though they live for ages, a hundred thousand of them, they do not reach the end. Very clever they become, yet they cannot bring their own mind to understanding; in the court of the Carefree One, they take blows.”"
          cite="Bhai Gurdas Ji, Vārāṅ, Vār 21, Pauṛī 11 (as cited in M. Singh, 2010, pp. 248–249)"
        />

        <p>
          The pauṛī makes two separate points. The first is about scale: the outward search can be extended
          forever, in every direction, for any length of time, and it will not arrive at the end, because the
          end is not out there. The second is about the searcher. The seekers become <i>khare siāṇe</i>, very
          clever indeed, and still cannot <i>man samjhāvhī</i>, “make their own mind understand.” You can know
          the chemistry of every star and still be ruled by your own anger. The word <i>laubālī</i>, from an
          Arabic phrase meaning “I do not care,” describes the divine court as fearless and beholden to no one
          (Nabha, 1930, s.v. <span className="gurmukhi" lang="pa">ਲਉਬਾਲੀ</span>): cleverness buys no favours
          there.
        </p>

        <p>
          Mal Singh’s second image explains why the outward search falls short. Every object, he says, keeps
          itself hidden, the way the <i>pāras</i>, the touchstone that turns iron to gold, looks like any other
          stone (p. 249). He then quotes Bhai Gurdas:
        </p>

        <Q
          gu={['ਪਾਰਸੁ ਪਥਰੁ ਆਖੀਐ ਲੁਕਿਆ ਰਹੈ ਨ ਆਪੁ ਜਣਾਏ ।', 'ਵਿਰਲਾ ਕੋਇ ਸਿਞਾਣਦਾ ਖੋਜੀ ਖੋਜਿ ਲਏ ਸੋ ਪਾਏ ।']}
          tl={['pāras pathar ākhīai lukiā rahai na āp jaṇāe', 'virlā koi siñāṇdā khojī khoj lae so pāe']}
          en="“The touchstone is called a stone; it stays hidden and does not make itself known. Rare is the one who recognises it: the seeker who searches it out is the one who finds it.”"
          cite="Bhai Gurdas Ji, Vārāṅ, Vār 16, Pauṛī 9 (as cited in M. Singh, 2010, p. 249)"
        />

        <p>
          (The lecture behind this essay placed these lines in Vār 19 and read them as “it neither hides nor
          announces itself.” The text says the opposite: <i>lukiā rahai</i>, it <i>stays hidden</i>. That is
          precisely Mal Singh’s point, and the pauṛī goes on to say that the touchstone turns eight metals into
          one, and that the company of the holy shapes the unshaped.) The touchstone does not look different
          from other stones. What differs is the person looking. Some truths are not hidden by being far
          away; they are hidden by looking ordinary, and only a trained eye can see them.
        </p>

        <h3>Two kinds of question, not two enemies</h3>

        <p>
          It would be easy to read this section as an attack on science. It is not, and the distinction
          Mal Singh draws has a close parallel in modern discussion of science and religion. The paleontologist
          Stephen Jay Gould argued that science and religion address different kinds of question and so need
          not compete, and in his final, posthumous book he described their proper relation as a “consilience of equal
          regard”: each distinct and autonomous, yet open to dialogue with the other (McGrath, 2021). Mal
          Singh’s version is simpler and, I think, more practical. He does not divide the world into two
          territories. He divides a single human activity, searching, by the two ends it can serve. That is the
          subject of the next section.
        </p>

        <h3>A story given “only for information”</h3>

        <p>
          One detail of method deserves notice. To illustrate a famous search, Mal Singh retells the Purāṇic
          story of the gods and demons churning the ocean of milk for fourteen jewels, one of them{' '}
          <i>amrit</i>, the nectar of immortality, and of the demon Rāhu who stole a sip (p. 249). He then adds
          a sentence of his own: “This mythological episode is given here only for information” (p. 250). This
          is a small window onto the katha tradition’s handling of inherited material. Shackle (2008) describes
          a long shift in Sikh commentary from an older, inclusive style that drew freely on the wider Indian
          tradition to a more boundary-conscious modern style. Mal Singh does both at once. He uses the story,
          because his listeners know it and it makes the point vividly, and he marks its status, so that no one
          mistakes illustration for doctrine.
        </p>

        <h2 id="s4">IV. The Double Search</h2>

        <p>
          The centre of the chapter is a single paragraph that turns from description to doctrine. Mal Singh
          contrasts the person who searches for wealth with the person who searches through Gurbani:
        </p>

        <Q
          gu={['ਹੋਰ ਸੰਸਾਰ ਦੀ ਕੋਈ ਵੀ ਖੋਜ ਹੈ, ਜੇਕਰ ਮਨੁੱਖ ਸਫਲ ਵੀ ਹੋ ਜਾਏ ਖੋਜ ਵਿਚ, ਤਾਂ ਵੀ ਅੰਤ ਉਦਾਸੀ ਹੈ, ਪਰ ਸ਼ਬਦ ਦੀ ਖੋਜ ਵਾਲਾ ਬੰਦਾ ਅੰਤ ਨੂੰ ਅਨੰਦਤ ਹੈ। ਅਸਲ ਵਿਚ ਇਸ ਦਾ ਇਹ ਕਾਰਨ ਹੈ ਕਿ ਬਾਕੀ ਖੋਜਾਂ ਤੋਂ ਜੋ ਫਲ ਮਿਲਣਾ ਸੀ ਉਹ ਜੀਵਨ ਗੁਜ਼ਾਰੇ ਲਈ ਸੀ, ਜੀਵਨ ਦਾ ਲਕਸ਼ ਨਹੀਂ ਸੀ, ਪਰ ਸ਼ਬਦ ਦੀ ਖੋਜ ਜੀਵਨ ਦਾ ਲਕਸ਼ ਹੈ। ਇਹੋ ਕਾਰਨ ਹੈ ਕਿ ਸਿੱਖ ਦੀ ਦੋਹਰੀ ਖੋਜ ਹੈ। ਇਹ ਗੁਜ਼ਰਾਨ ਖੋਜਦਾ ਹੈ ਗੁਜ਼ਰਾਨ ਵਾਸਤੇ ਅਤੇ ਲਕਸ਼ ਖੋਜਦਾ ਹੈ ਟਿਕਾਣੇ ਵਾਸਤੇ।']}
          en="“Whatever other worldly search there is, even if a person succeeds in it, the end is sadness. But the one who searches for the Shabad is joyful at the end. The real reason is that the fruit of the other searches was for getting through life, not for life’s aim, while the search for the Shabad is life’s aim. That is why the Sikh’s search is double: he searches for a livelihood, for the sake of a livelihood, and he searches for the aim, for the sake of a resting place.”"
          cite="(M. Singh, 2010, pp. 250–251)"
        />

        <p>
          Three ideas are packed into this passage, and each repays slow reading.
        </p>

        <h3>Success that ends in sadness</h3>

        <p>
          The first is a surprising claim about success: even a <i>successful</i> worldly search ends in{' '}
          <K g="ਉਦਾਸੀ">udāsī</K>, sadness or emptiness. The claim is not that worldly searches fail. It is
          that they succeed, and the success does not satisfy. Mal Singh’s explanation is structural. The fruit
          of most searches is <K g="ਗੁਜ਼ਾਰਾ">guzārā</K>, the means of getting through life: income, comfort,
          security, reputation. These are good things. But they are means, and a life spent acquiring only
          means arrives at the end holding a great many tools and no task.
        </p>

        <p>
          Twentieth-century psychiatry reached a strikingly similar diagnosis. The Viennese psychiatrist Viktor
          Frankl, a survivor of Auschwitz, described an “existential vacuum”: a sense of meaninglessness that
          could afflict people whose material needs were fully met. In 1964 Crumbaugh and Maholick built a
          questionnaire, the Purpose in Life test, to measure the condition Frankl called “noogenic
          neurosis,” a distress rooted in lack of meaning (Crumbaugh &amp; Maholick, 1964). Frankl and Mal Singh start from very different premises, and I do
          not claim they mean the same thing. But both describe a sadness that comes not from failure but from
          success without purpose.
        </p>

        <h3>Livelihood and aim</h3>

        <p>
          The second idea is the distinction itself: <K g="ਗੁਜ਼ਰਾਨ">guzrān</K>, livelihood, and{' '}
          <K g="ਲਕਸ਼">lakash</K>, aim. The Sikh, Mal Singh says, searches for both, and the grammar of his
          sentence is careful. He searches for livelihood “for the sake of livelihood,” that is, for what it
          is, without pretending it is more. And he searches for the aim “for the sake of a{' '}
          <i>ṭikāṇā</i>,” a resting place, a home. One search keeps the body going; the other tells it where to
          go.
        </p>

        <p>
          This is why the Sikh tradition has never required its seekers to leave the world. Earning an honest
          living, <i>kirat karnī</i>, is a duty, not a distraction. The Sikh is not asked to choose between a
          career and a soul. He or she is asked to pursue both, and to know which is which. A doctor who
          researches a cure is conducting a <i>guzrān</i> search of the highest value to others. The same
          doctor, sitting with Gurbani at dawn and asking what her own life is for, is conducting the other
          one. The failure Mal Singh warns against is not doing the first. It is doing <i>only</i> the first,
          and mistaking it for the second.
        </p>

        <h3>The search as a trust</h3>

        <p>The third idea is the most demanding:</p>

        <Q
          gu={['ਇਹ ਸਮਝਣਾ ਹੈ ਕਿ ਖੋਜ ਦੀ ਰੁਚੀ ਉਸ ਪ੍ਰਮਾਤਮਾ ਨੇ ਦਿੱਤੀ ਹੈ। ਸਮਝੋ ਜਿਹੜਾ ਮਨੁੱਖ ਖੋਜ ਨਹੀਂ ਕਰਦਾ, ਉਹ ਉਸ ਦੀ ਅਮਾਨਤ ਵਿਚ ਖ਼ਿਆਨਤ ਕਰਦਾ ਹੈ ਅਤੇ ਹੁਕਮ ਅਦੂਲੀ ਕਰਦਾ ਹੈ।']}
          en="“Understand that the inclination to search was given by God. Know that the person who does not search commits a breach of His trust, and disobeys His command.”"
          cite="(M. Singh, 2010, p. 251)"
        />

        <p>
          The key phrase is <i>amānat vich khiānat</i>, a breach of trust. An <K g="ਅਮਾਨਤ">amānat</K> is
          property placed in someone’s keeping by another (Nabha, 1930, s.v.{' '}
          <span className="gurmukhi" lang="pa">ਅਮਾਨਤ</span>): a deposit you hold but do not own. Both words are
          Arabic, and the idea has a famous antecedent in the Qur’an, which describes the Trust (<i>amāna</i>)
          being offered to the heavens, the earth and the mountains, which refused to bear it, and then taken
          up by humankind (Qur’an 33:72; Abdel Haleem, 2004). Mal Singh borrows the vocabulary of trust and
          applies it to a faculty: the urge to search, curiosity itself.
        </p>

        <p>
          The consequence is striking. If curiosity is a gift, intellectual laziness is not merely a missed
          opportunity; it is a kind of embezzlement. A person with a fine mind who never asks what life is
          for has not just wasted something of their own. They have failed to return what was lent. This puts
          Mal Singh in the company of what Keshav Singh (2026), reconstructing Sikh ethics in the terms of
          analytic philosophy, calls the tradition’s central demand: truthful living, a life that is true to
          the Oneness of all existence. On Mal Singh’s account, a life that never searches cannot be true in
          that sense, because it never finds out what it would have to be true to.
        </p>

        <h2 id="s5">V. How a Seeker Is Made</h2>

        <p>
          If the search is a duty, how is it done? The chapter answers in two images: the urgency of the sick,
          and the training of the jeweller.
        </p>

        <h3>Urgency</h3>

        <p>
          Mal Singh quotes a <i>kabitt</i> of Bhai Gurdas that describes “what a seeker should be like”
          (p. 250):
        </p>

        <Q
          gu={[
            'ਜੈਸੇ ਬ੍ਰਿਥਾਵੰਤ ਜੰਤ ਪੂਛੈ ਬੈਦ ਬੈਦ ਪ੍ਰਤਿ ਜੌ ਲੌ ਨ ਮਿਟਤ ਰੋਗ ਤੌ ਲੌ ਬਿਲਲਾਤ ਹੈ ।',
            'ਜੈਸੇ ਭੀਖ ਮਾਂਗਤ ਭਿਖਾਰੀ ਘਰਿ ਘਰਿ ਡੋਲੈ ਤੌ ਲੌ ਨਹੀਂ ਆਵੈ ਚੈਨ ਜੌ ਲੌ ਨ ਅਘਾਤ ਹੈ ।',
            'ਜੈਸੇ ਬਿਰਹਨੀ ਸੌਨ ਸਗਨ ਲਗਨ ਸੋਧੈ ਜੌ ਲੌ ਨ ਭਤਾਰ ਭੇਟੈ ਤੌ ਲੌ ਅਕੁਲਾਤ ਹੈ ।',
            'ਤੈਸੇ ਖੋਜੀ ਖੋਜੈ ਅਲ ਕਮਲ ਕਮਲ ਗਤਿ ਜੌ ਲੌ ਨ ਪਰਮ ਪਦ ਸੰਪਟ ਸਮਾਤ ਹੈ ।੫੮੭।',
          ]}
          tl={[
            'jaise brithāvant jant pūchhai baid baid prati jau lau na miṭat rog tau lau billāt hai',
            'jaise bhīkh māṅgat bhikhārī ghar ghar ḍolai tau lau nahīṅ āvai chain jau lau na aghāt hai',
            'jaise birhanī saun sagan lagan sodhai jau lau na bhatār bheṭai tau lau akulāt hai',
            'taise khojī khojai al kamal kamal gat jau lau na param pad sampaṭ samāt hai',
          ]}
          en="“As a sick person asks doctor after doctor, and cries out until the illness is gone; as a beggar wanders from house to house, and finds no rest until he is full; as a woman parted from her husband reads omens and auspicious hours, restless until she meets him: so the seeker searches, like the bee from lotus to lotus, until it is enclosed within the highest state.”"
          cite="Bhai Gurdas Ji, Kabitt Savaiye, Kabitt 587 (as cited in M. Singh, 2010, p. 250)"
        />

        <p>
          (The printed chapter numbers the kabitt 58 and the lecture 453; in the standard text it is 587.)
          The three comparisons share a single feature: none of these people can stop. The sick man does not
          visit one doctor and give up. The beggar does not take the first closed door as proof that there is
          no food. The separated wife does not decide that she can do without her husband. Their search ends
          only when its object is found. The kabitt’s last line adds a fourth figure, the bee, and with it an
          end that is not merely finding but absorption: the bee settles inside the lotus, the lotus closes at
          sunset, and the bee is enclosed. Mal Singh draws the moral: the seeker of the Shabad keeps searching
          “until he is absorbed in the Shabad. The search for the Shabad makes him into the form of the Shabad”
          (p. 250).
        </p>

        <p>
          The model of the seeker here is not the hobbyist. It is the patient. Authentic search, on this view,
          is driven by need, and a person who feels no need will not search for long.
        </p>

        <h3>Training the eye</h3>

        <p>The second image explains how a seeker learns to recognise what he finds:</p>

        <Q
          gu={['ਖੋਜ ਕਰਨ ਵਾਲਾ ਮਨੁੱਖ ਇਕ ਦਿਨ ਮੰਜ਼ਿਲ ’ਤੇ ਪਹੁੰਚ ਜਾਂਦਾ ਹੈ। ਜਿਵੇਂ ਰਤਨਾਂ ਦੀ ਪਰਖ ਵਿਚ ਲੱਗਿਆ ਮਨੁੱਖ ਪੱਥਰ ਵੇਖੀ ਜਾਵੇ, ਪੱਥਰਾਂ ਦੀਆਂ ਕਿਸਮਾਂ ਜੋ ਹਨ ਸਮਝਦਿਆਂ-ਸਮਝਦਿਆਂ ਰਤਨਾਂ ਦਾ ਪਾਰਖੂ ਬਣ ਜਾਂਦਾ ਹੈ। ਆਖ਼ਿਰ ਰਤਨ ਵੀ ਪੱਥਰ ਹੀ ਹਨ।']}
          en="“The one who searches reaches the destination one day. Just as a person engaged in testing jewels keeps looking at stones, and by coming to understand the kinds of stone, gradually becomes an assayer of jewels. After all, jewels too are only stones.”"
          cite="(M. Singh, 2010, p. 251)"
        />

        <p>
          He caps it with an Urdu couplet whose sense is that everything is known by the excellence of its
          inner quality: the ruby is a stone too, but it is a different stone (p. 251). The idea is precise and
          modern. A <K g="ਪਾਰਖੂ">pārkhū</K>, an assayer, does not learn to recognise rubies by studying rubies
          alone. She learns by looking at thousands of ordinary stones until the ruby stands out. Expertise is
          a trained perception, built by long exposure to what is <i>not</i> the thing you seek. Applied to
          the inner life, the image is encouraging: every false start, every mistaken idea of God, every
          practice that did not satisfy, is part of the training. The seeker who has examined many stones is
          not a failure. She is becoming a <i>pārkhū</i>.
        </p>

        <h3>Found through the Guru, found at home</h3>

        <p>
          The chapter ends with two verses on <i>amrit</i>, the nectar of immortality, which closes the loop
          with the Purāṇic churning story. The gods had to churn an ocean to find it. The Guru says:
        </p>

        <Q
          gu={['ਸੁਰਿ ਨਰ ਮੁਨਿ ਜਨ ਅੰਮ੍ਰਿਤੁ ਖੋਜਦੇ ਸੁ ਅੰਮ੍ਰਿਤੁ ਗੁਰ ਤੇ ਪਾਇਆ ॥', 'ਪਾਇਆ ਅੰਮ੍ਰਿਤੁ ਗੁਰਿ ਕ੍ਰਿਪਾ ਕੀਨੀ ਸਚਾ ਮਨਿ ਵਸਾਇਆ ॥']}
          tl={['sur nar mun jan amrit khojde su amrit gur te pāiā', 'pāiā amrit gur kirpā kīnī sachā man vasāiā']}
          en="“Gods, humans and silent sages search for amrit; that amrit is obtained from the Guru. The amrit is obtained when the Guru shows grace, and enshrines the True One in the mind.”"
          cite="Guru Amar Das Ji, Rāg Rāmkalī, Anand Sāhib (GGS, n.d., Ang 918)"
        />

        <Q
          gu={['ਖੋਜਤ ਖੋਜਤ ਅੰਮ੍ਰਿਤੁ ਪੀਆ ॥', 'ਖਿਮਾ ਗਹੀ ਮਨੁ ਸਤਗੁਰਿ ਦੀਆ ॥']}
          tl={['khojat khojat amrit pīā', 'khimā gahī man satgur dīā']}
          en="“Searching and searching, I drank the amrit. I took hold of forbearance, and gave my mind to the True Guru.”"
          cite="Guru Nanak Dev Ji, Rāg Rāmkalī, Dakhaṇī Oaṅkār (GGS, n.d., Ang 932)"
        />

        <p>
          The two verses hold together the chapter’s two movements. The search is real and long:{' '}
          <i>khojat khojat</i>, “searching, searching.” And its end is a gift: the amrit is obtained “from the
          Guru,” “when the Guru shows grace.” This is the same movement we saw in the five senses of the word,
          from effort to being carried. The search does not earn the amrit. It prepares the seeker to receive
          it.
        </p>

        <p>
          And where is it found? Not in the mountains where, in the Punjabi verse Mal Singh quotes, Alexander
          wandered day and night looking for the water of life and never drank a cup filled by his own hand
          (p. 249). Guru Amar Das gives the answer, with an image the lecture alluded to but did not quote:
        </p>

        <Q
          gu={['ਘਰ ਹੀ ਮਹਿ ਅੰਮ੍ਰਿਤੁ ਭਰਪੂਰੁ ਹੈ ਮਨਮੁਖਾ ਸਾਦੁ ਨ ਪਾਇਆ ॥', 'ਜਿਉ ਕਸਤੂਰੀ ਮਿਰਗੁ ਨ ਜਾਣੈ ਭ੍ਰਮਦਾ ਭਰਮਿ ਭੁਲਾਇਆ ॥']}
          tl={['ghar hī mahi amrit bharpūr hai manmukhā sād na pāiā', 'jiu kastūrī mirag na jāṇai bhramdā bharam bhulāiā']}
          en="“Within the home itself the amrit is brimming, but the self-willed do not taste it. Like the deer that does not know its own musk, they wander, lost in doubt.”"
          cite="Guru Amar Das Ji, Rāg Soraṭh (GGS, n.d., Ang 644)"
        />

        <p>
          The musk deer smells a fragrance and runs through the forest looking for its source, never
          realising that the scent comes from its own body. The image is the perfect inversion of Alexander’s
          quest. Guru Arjan states the same truth in <i>Sukhmanī</i>: “The nine treasures are in the amrit of
          God’s Name; its resting place is within the body” (<i>nau nidh amrit prabh kā nām / dehī mahi is kā
          bisrām</i>; GGS, n.d., Ang 293). The great outward search and the small inward one are looking for
          the same thing. Only one of them is looking in the right place.
        </p>

        <h2 id="s6">VI. The Seeker and the Debater</h2>

        <p>
          We can now return to the line with which this essay began, and which the lecture made its thesis:{' '}
          <i>khojī upjai bādī binsai</i>, “the seeker grows, the debater perishes.” (It is Guru Nanak’s, in
          Rāg Malār at Ang 1255; it does not appear in Bhai Gurdas, to whom the lecture also attributed it.) In
          context it follows a confession: “Focusing my attention on service, I sing His praises with joy; as
          the Guru’s follower I reflect on wisdom.” And it is followed by another: “I was low, shallow-minded
          and false; You adorn me through the Shabad” (Ang 1255). The seeker is not the clever one. He is the
          one who admits he was wrong and lets the Shabad correct him.
        </p>

        <p>
          The <K g="ਬਾਦੀ">bādī</K>, by contrast, is the person whose relationship to ideas is combat. He
          already has a position. He looks for evidence that supports it, ignores evidence that does not, and
          counts a conversation won when his opponent goes quiet. The verse says he “perishes,” and the reason
          is not hard to see. A mind that cannot be corrected cannot grow.
        </p>

        <p>
          Modern psychology has a name for the seeker’s trait: <i>intellectual humility</i>, the degree to
          which people recognise that their beliefs might be wrong. In a series of four studies, Leary and
          colleagues (2017) found that people high in intellectual humility were more open, more curious, more
          tolerant of ambiguity and less dogmatic. They were also more attuned to the actual strength of an
          argument when trying to be persuaded, and less inclined to accuse a politician who changed their mind of
          “flip-flopping.” A later review in <i>Nature Reviews Psychology</i> gathered the growing evidence on
          what predicts this trait and what follows from it (Porter et al., 2022). The research does not, of
          course, prove anything about the Guru’s verdict on the soul. But it shows that the distinction
          between <i>khojī</i> and <i>bādī</i> is not a pious abstraction. It picks out a real, measurable
          difference in how people hold their beliefs.
        </p>

        <p>
          Kabir’s hymn at Ang 727 makes the same contrast, and adds a schedule. The arguers read and re-read
          falsehood and babble disputes; the seeker searches his heart <i>har roj</i>, every day. Researchers
          who study contemplative practice have found that regular training in attention brings measurable
          benefits: a meta-analysis of mindfulness-based stress reduction in healthy adults pooled 29 studies and
          found it moderately effective for stress, anxiety, depression, distress and quality of life (Khoury
          et al., 2015). Mindfulness is not
          the same thing as <i>simran</i>, and Kabir’s aim is not stress reduction. But the evidence supports a
          more modest point that the tradition would recognise: a daily habit of looking inward changes the
          person who keeps it.
        </p>

        <h2 id="s7">VII. Conclusion</h2>

        <p>
          Mal Singh’s chapter on khoj is four pages long, and it carries a complete account of inquiry. The
          word itself, in its older sense, describes the seeker as a tracker who reads the traces of something
          real. Its five senses move from effort (search, ask, read, follow) to grace (the foot that does not
          sink because it is bound to the Lord’s). The outward search is honoured and limited: it can go on in
          ten directions forever without reaching the end, because the end is not outside. The Sikh is
          therefore asked to search twice, for a livelihood and for an aim, to keep the two distinct, and to
          neglect neither. And because the urge to search is a trust, the person who never searches has broken
          faith with the one who gave it.
        </p>

        <p>
          For a student, the practical meaning is plain enough. Study hard and do excellent work; that is the
          first search, and it is good. But do not let it be the only one. Bring the same honesty to the
          second: ask what your life is for, check your answer against people who have walked the road, be
          willing to be wrong, and do it every day. Above all, be a <i>khojī</i> and not a <i>bādī</i>. The
          debater wins arguments and stays the same. The seeker loses many of them, and grows.
        </p>

        <h2 id="refs">References</h2>
        <div className="refs">
          <p>Abdel Haleem, M. A. S. (Trans.). (2004). <i>The Qur’an</i>. Oxford University Press.</p>
          <p>
            Bhai Gurdas. (n.d.). <i>Kabitt savaiye</i> and <i>Vārāṅ</i>. Text verified against Shabad OS (2022).
          </p>
          <p>
            Crumbaugh, J. C., &amp; Maholick, L. T. (1964). An experimental study in existentialism: The
            psychometric approach to Frankl’s concept of noogenic neurosis. <i>Journal of Clinical
            Psychology</i>, <i>20</i>(2), 200–207.{' '}
            <a href="https://doi.org/10.1002/1097-4679(196404)20:2<200::AID-JCLP2270200203>3.0.CO;2-U">https://doi.org/10.1002/1097-4679(196404)20:2&lt;200::AID-JCLP2270200203&gt;3.0.CO;2-U</a>
          </p>
          <p>
            Khoury, B., Sharma, M., Rush, S. E., &amp; Fournier, C. (2015). Mindfulness-based stress reduction for
            healthy individuals: A meta-analysis. <i>Journal of Psychosomatic Research</i>, <i>78</i>(6),
            519–528.{' '}
            <a href="https://doi.org/10.1016/j.jpsychores.2015.03.009">https://doi.org/10.1016/j.jpsychores.2015.03.009</a>
          </p>
          <p>
            Leary, M. R., Diebels, K. J., Davisson, E. K., Jongman-Sereno, K. P., Isherwood, J. C., Raimi, K. T.,
            Deffler, S. A., &amp; Hoyle, R. H. (2017). Cognitive and interpersonal features of intellectual
            humility. <i>Personality and Social Psychology Bulletin</i>, <i>43</i>(6), 793–813.{' '}
            <a href="https://doi.org/10.1177/0146167217697695">https://doi.org/10.1177/0146167217697695</a>
          </p>
          <p>
            Mandair, A.-P. S. (2026). Sikh philosophy. In E. N. Zalta &amp; U. Nodelman (Eds.),{' '}
            <i>The Stanford encyclopedia of philosophy</i> (Spring 2026 ed.). Stanford University.{' '}
            <a href="https://plato.stanford.edu/archives/spr2026/entries/sikh-philosophy/">https://plato.stanford.edu/archives/spr2026/entries/sikh-philosophy/</a>
          </p>
          <p>
            McGrath, A. E. (2021). A consilience of equal regard: Stephen Jay Gould on the relation of science
            and religion. <i>Zygon: Journal of Religion and Science</i>, <i>56</i>(3).{' '}
            <a href="https://doi.org/10.1111/zygo.12733">https://doi.org/10.1111/zygo.12733</a>
          </p>
          <p>
            Nabha, K. S. (1930). <i>Gur shabad ratnākar mahān kosh</i> [Encyclopaedia of the Sikh literature].
            Digital edition, Rara Sahib / Isher Micro Media.{' '}
            <a href="https://sikhi.io/dictionary">https://sikhi.io/dictionary</a>
          </p>
          <p>
            Porter, T., Elnakouri, A., Meyers, E. A., Shibayama, T., Jayawickreme, E., &amp; Grossmann, I. (2022).
            Predictors and consequences of intellectual humility. <i>Nature Reviews Psychology</i>, <i>1</i>(9),
            524–536.{' '}
            <a href="https://doi.org/10.1038/s44159-022-00081-9">https://doi.org/10.1038/s44159-022-00081-9</a>
          </p>
          <p>
            Shabad OS. (2022). <i>Shabad OS database</i> (Version 4.8.7) [Data set].{' '}
            <a href="https://github.com/shabados/database">https://github.com/shabados/database</a>
          </p>
          <p>
            Shackle, C. (2008). Repackaging the ineffable: Changing styles of Sikh scriptural commentary.{' '}
            <i>Bulletin of the School of Oriental and African Studies</i>, <i>71</i>(2), 255–277.{' '}
            <a href="https://www.jstor.org/stable/40378770">https://www.jstor.org/stable/40378770</a>
          </p>
          <p>
            Singh, K. (2026). <i>Sikh ethics</i>. Cambridge University Press.{' '}
            <a href="https://doi.org/10.1017/9781009452311">https://doi.org/10.1017/9781009452311</a>
          </p>
          <p>
            Singh, M. (2010). <i>Katha praman sagar</i> [Ocean of proofs for katha]. Chattar Singh Jiwan Singh.
          </p>
          <p><i>Sri Guru Granth Sahib</i>. (n.d.). Shiromani Gurdwara Parbandhak Committee.</p>
        </div>

        <p className="mt-10 type-footnote text-ink-600">
          © 2026 Jasvant Singh Dosanjh. Gurbani text follows the standard SGPC edition; Bhai Gurdas follows
          the Shabad OS text. Translations of Gurbani and of <i>Katha Praman Sagar</i> are the author’s own.
        </p>
      </EssayShell>
    </>
  );
}
