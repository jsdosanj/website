import { Fragment } from 'react';
import EssayShell from '@/components/EssayShell';
import JsonLd from '@/components/JsonLd';
import { Contents, K, KeyTerms, Q } from '@/components/Scripture';
import { pageGraph, pageMetadata, postingGraph, type PageDescriptor } from '@/lib/site-metadata';
import { categoryById, essayBySlug } from '../essays';

const SLUG = 'priceless-hands';
const essay = essayBySlug(SLUG)!;

const page: PageDescriptor = {
  path: `/blog/${SLUG}`,
  ogSlug: `blog-${SLUG}`,
  title: `${essay.title}: Sevā, Humility and the Nine Kinds of Service in Gurbani`,
  description:
    'A close reading of the chapter on sevā (selfless service) in Giani Mal Singh’s Katha Praman Sagar: why service needs a humble mind and also makes one, the nine kinds of service and their proof-texts, and what research on volunteering can and cannot say about it.',
  keywords: [
    'sevā', 'seva', 'selfless service', 'haumai', 'ego', 'humility', 'langar', 'kār sevā', 'Khalsa',
    'Katha Praman Sagar', 'Giani Mal Singh', 'Bhai Gurdas', 'Kabitt Savaiye', 'volunteering', 'Sikh ethics',
    'Sikh studies',
  ],
};

const base = pageMetadata(page);
export const metadata = { ...base, openGraph: { ...base.openGraph, type: 'article' as const, publishedTime: essay.published, modifiedTime: essay.published, authors: ['Jasvant Singh Dosanjh'], section: 'Research', tags: page.keywords } };

/** Figure 1: the nine kinds of sevā as Katha Praman Sagar lists them (pp. 282–285), with corrected proof-texts. */
const nine: { g: string; t: string; what: string; line: React.ReactNode }[] = [
  { g: 'ਗੁਰ ਸੇਵਾ', t: 'service of the Guru', what: 'Guru Amar Das serving Guru Angad', line: <>Ang 651; Ang 644</> },
  { g: 'ਦੂਜੀ ਸੇਵਾ', t: '“second” service', what: 'A warning: serving gods and goddesses in place of the Guru', line: <>Ang 490; Kabitt 467</> },
  { g: 'ਸੰਤ ਸੇਵਾ', t: 'service of saints', what: 'Those whose every breath is remembrance', line: <>Ang 533</> },
  { g: 'ਸਾਧ ਸੇਵਾ', t: 'service of the holy', what: 'Those whose minds are free of disturbance', line: <>Ang 296; Ang 266</> },
  { g: 'ਗੁਰਸਿੱਖ ਸੇਵਾ', t: 'service of fellow Sikhs', what: 'Bathing, feeding, teaching a Sikh', line: <>Kabitt 673</> },
  { g: 'ਲੋਕ ਸੇਵਾ', t: 'public service', what: 'Langar, wells, bridges over seasonal streams', line: <>Ang 26</> },
  { g: 'ਗੁਰਸੰਗਤ ਸੇਵਾ', t: 'service of the congregation', what: 'Cooking, washing dishes, serving food in langar', line: <>none given</> },
  { g: 'ਕਾਰ ਸੇਵਾ', t: 'service of building', what: 'Historic gurdwaras, rest-houses, sarovars', line: <>none given</> },
  { g: 'ਖ਼ਾਲਸੇ ਦੀ ਸੇਵਾ', t: 'service of the Khalsa', what: 'Guru Gobind Singh’s words on serving the Sikhs', line: <>Dasam Granth, p. 716</> },
];

const contents: [string, string][] = [
  ['intro', 'Introduction'],
  ['s1', 'I. The source and the word'],
  ['s2', 'II. A chain of causes'],
  ['s3', 'III. Nine kinds of service'],
  ['s4', 'IV. Serving the one in the many'],
  ['s5', 'V. What research can and cannot say'],
  ['s6', 'VI. Service in an ordinary week'],
  ['s7', 'VII. Conclusion'],
  ['refs', 'References'],
];

const terms: [string, string, React.ReactNode][] = [
  ['ਸੇਵਾ', 'sevā', 'Service, attendance, worship. The Mahan Kosh also lists, as separate senses, “way, method” (Persian) and “habit, disposition.”'],
  ['ਹਉਮੈ', 'haumai', 'Literally “I-I”: ego, self-centredness; in Gurbani a “chronic disease.”'],
  ['ਮਨ ਨੀਵਾਂ', 'man nīvāṅ', 'A lowered, humble mind; in Katha Praman Sagar the condition of real service.'],
  ['ਨਿਹਕਾਮੀ', 'nihakāmī', 'Without desire for reward; Sukhmani’s condition for service that reaches God.'],
  ['ਦੂਜੀ ਸੇਵਾ', 'dūjī sevā', '“Second” or “other” service: devotion divided between the One and anything else.'],
  ['ਸਾਧੁ', 'sādhu', 'A holy person. The Mahan Kosh’s first gloss: “one who accomplishes the work of others; a benefactor.”'],
  ['ਲੰਗਰ', 'laṅgar', 'The Guru’s kitchen, where all sit and eat together; also, in the Mahan Kosh, a place where the destitute are fed.'],
  ['ਕਾਰ ਸੇਵਾ', 'kār sevā', 'Voluntary labour on gurdwaras and sacred pools.'],
  ['ਦਰਗਹ', 'daragah', 'The divine court; the presence of God.'],
];

export default function Post() {
  const posting = postingGraph({
    path: page.path,
    ogSlug: `blog-${SLUG}`,
    title: `${essay.title}: Sevā, Humility and the Nine Kinds of Service in Giani Mal Singh’s Katha Praman Sagar`,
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
              Why should washing dishes matter to the soul? This essay reads the chapter on <i>sevā</i>, selfless
              service, in Giani Mal Singh’s <i>Katha Praman Sagar</i>. The chapter makes a causal claim: service
              lowers the mind, a lowered mind loses its vices, a clean mind can hold knowledge, and knowledge
              becomes love of God. It then names nine kinds of service, from service of the Guru to service of the
              Khalsa, each with a proof-text. I check every proof-text against the sources and correct the
              chapter’s and my lecture’s references.
            </p>
            <p className="!mb-0">
              I argue that the chapter’s most important idea is a circle: service needs humility, and service
              makes humility. Gurbani’s own image for this is that ego is a disease whose medicine lies inside it.
              I end by setting the tradition beside research on volunteering and giving. That research supports a
              modest link between serving and wellbeing, but it cannot test the chapter’s central claim, and I say
              why.
            </p>
          </div>
          <div className="text-center order-first" role="img" aria-label="The word sevā, service, in Gurmukhi">
            <p className="gurmukhi !m-0 text-navy-900 text-[clamp(4.5rem,12vw,7.5rem)] leading-[1.15] font-medium" aria-hidden="true">
              <span className="text-kesari-700">ਸੇਵਾ</span>
            </p>
            <p className="!m-0 type-footnote text-ink-600" aria-hidden="true">
              sevā, service: the work that empties the vessel
            </p>
          </div>
        </div>

        <figure className="my-10 border-t-2 border-kesari-500">
          <figcaption className="mt-3 mb-4 type-subhead text-ink-600">
            Figure 1. The nine kinds of service in <i>Katha Praman Sagar</i> (M. Singh, 2010, pp. 282–285): what
            Mal Singh says each one is, and the proof-text he gives for it (references corrected).
          </figcaption>
          <div className="grid sm:grid-cols-[13rem_minmax(0,1fr)_10rem] border-t border-navy-800/12 text-[0.92rem] leading-snug">
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Kind</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">What it is</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900 bg-paper-200">Proof-text</div>
            {nine.map((n, i) => (
              <Fragment key={n.t}>
                <div className="pt-4 sm:p-3 sm:border-b border-navy-800/12">
                  <span className="text-kesari-700 font-semibold mr-1">{i + 1}</span>
                  <b className="gurmukhi font-medium text-navy-900" lang="pa">{n.g}</b>{' '}
                  <span className="text-ink-600">{n.t}</span>
                </div>
                <div className="p-3 sm:border-b border-navy-800/12 text-ink-800">{n.what}</div>
                <div className="p-3 border-b border-navy-800/12 text-ink-800 bg-paper-200">{n.line}</div>
              </Fragment>
            ))}
          </div>
        </figure>

        <Contents items={contents} />

        <KeyTerms terms={terms} />

        <h2 id="intro">Introduction</h2>

        <p>
          Walk into the kitchen of almost any gurdwara and you will find people who could be doing something more
          impressive. A surgeon is chopping onions. A software engineer is scrubbing a steel pot. A teenager who
          has an exam on Monday is wiping down the long mats where everyone sits to eat. None of them is paid, and
          most of them will not be thanked. Ask them why they are there and the answer is one word:{' '}
          <K g="ਸੇਵਾ">sevā</K>, service.
        </p>

        <p>
          To an outsider this can look like charity, a good deed done by people who are already good. The Sikh
          tradition says something stranger. It treats service less as the fruit of a changed person than as the
          tool that changes the person. You do not wash the dishes because you are humble. You wash them because
          you are not, and the washing is the cure.
        </p>

        <p>
          This essay follows that claim through one source: the chapter on sevā in Giani Mal Singh’s{' '}
          <i>Katha Praman Sagar</i>. I want to show what the chapter argues, check every text it relies on, and
          ask how far its claims can be tested.
        </p>

        <p>
          The essay is based on my own lecture on the chapter. That lecture, and the printed chapter, misplace a
          number of references; I give the corrected ones, and a full list is kept in the site’s verification
          log.
        </p>

        <h2 id="s1">I. The Source and the Word</h2>

        <p>
          <i>Katha Praman Sagar</i> is a storehouse of proofs for preachers, arranged by theme (M. Singh, 2010).
          Its compiler, Giani Mal Singh, served as a granthi at Sri Harmandir Sahib and wrote from within the
          Giani school with which katha is now most closely associated (Mandair, 2026). The chapter on sevā,
          titled “Service of nine kinds,” runs from page 281 to page 285. It opens with a definition:
        </p>

        <Q
          gu={[
            'ਸੇਵਾ—ਆਪਣੇ ਸਤਿਗੁਰੂ ਜੀ ਦੀ ਹਜ਼ੂਰੀ ਵਿਚ ਪਹੁੰਚ ਕੇ ਉਹਨਾਂ ਦੀ ਆਗਿਆ ਅਨੁਸਾਰ ਜਲ ਲਿਆ ਕੇ ਇਸ਼ਨਾਨ ਕਰਾਉਣਾ, ਪੱਖਾ ਝੱਲਣਾ, ਝਾੜੂ ਫੇਰਨਾ ... ਇਸੀ ਤਰ੍ਹਾਂ ਆਪ ਤੋਂ ਵੱਡਿਆਂ ਦੀ ਆਗਿਆ ਪਾਲਨ ਕਰਨੀ, ਗਰੀਬਾਂ ਅਨਾਥਾਂ ’ਤੇ ਦਇਆ ਕਰਕੇ ਉਹਨਾਂ ਦੀ ਸਹਾਇਤਾ ਕਰਨੀ, ਸੇਵਾ ਕਹੀ ਜਾਂਦੀ ਹੈ।',
          ]}
          en="“Service: to come into the presence of one’s True Guru and, as he commands, to fetch water and bathe him, to wave the fan, to sweep … In the same way, to obey those older than oneself, and to take pity on the poor and the orphaned and help them, is called service.”"
          cite="(M. Singh, 2010, p. 281)"
        />

        <p>
          Two things stand out. First, the list begins with the humblest jobs in a household: carrying water,
          fanning, sweeping. In the society the Gurus lived in, these were tasks for servants and for those
          whom caste placed lowest. Second, the definition does not stay with the Guru. It moves outward, to
          elders, and then to the poor and the orphaned. Service begins at the Guru’s feet but does not stay there.
        </p>

        <p>
          The <i>Mahan Kosh</i> gives sevā four senses. The first is the familiar one: service, attendance,
          worship. But Nabha also lists, as a separate word from Persian, “way, method,” and then “habit,
          disposition” (Nabha, 1930, s.v. ਸੇਵਾ). He is listing different meanings, not claiming they share a
          root, and I do not want to build too much on the coincidence. Still, it is a useful reminder. In
          Gurmat, service is not an occasional act. It is meant to become a way of going about things, and in the
          end a habit of the self.
        </p>

        <p>
          Mal Singh then quotes Bhai Gurdas on what a human body is for. The <i>Kabitt Savaiye</i> stanza he
          chooses moves through the body part by part:
        </p>

        <Q
          gu={[
            'ਚਿਰੰਕਾਲ ਮਾਨਸ ਜਨਮ ਨਿਰਮੋਲ ਪਾਏ ਸਫਲ ਜਨਮ ਗੁਰ ਚਰਨ ਸਰਨ ਕੈ ।',
            'ਲੋਚਨ ਅਮੋਲ ਗੁਰ ਦਰਸ ਅਮੋਲ ਦੇਖੇ ਸ੍ਰਵਨ ਅਮੋਲ ਗੁਰ ਬਚਨ ਧਰਨ ਕੈ ।',
            'ਨਾਸਕਾ ਅਮੋਲ ਚਰਨਾਰਬਿੰਦ ਬਾਸਨਾ ਕੈ ਰਸਨਾ ਅਮੋਲ ਗੁਰਮੰਤ੍ਰ ਸਿਮਰਨ ਕੈ ।',
            'ਹਸਤ ਅਮੋਲ ਗੁਰਦੇਵ ਸੇਵ ਕੈ ਸਫਲ ਚਰਨ ਅਮੋਲ ਪਰਦਛਨਾ ਕਰਨ ਕੈ ।੧੭।',
          ]}
          tl={[
            'chiraṅkāl mānas janam niramol pāe saphal janam gur charan saran kai',
            'lochan amol gur daras amol dekhe sravan amol gur bachan dharan kai',
            'nāsakā amol charanārabiṅd bāsanā kai rasanā amol guramaṅtr simaran kai',
            'hasat amol guradev sev kai saphal charan amol paradachhanā karan kai',
          ]}
          en="“After ages, the priceless human birth is gained; that birth bears fruit in the shelter of the Guru’s feet. The eyes are priceless that see the Guru’s priceless sight; the ears are priceless that hold the Guru’s word. The nose is priceless that breathes the fragrance of the Guru’s lotus feet; the tongue is priceless that remembers the Guru’s mantra. The hands are priceless and fruitful that serve the divine Guru; the feet are priceless that walk around him in reverence.”"
          cite="Bhai Gurdas Ji, Kabitt Savaiye, Kabitt 17 (as cited in M. Singh, 2010, p. 281)"
        />

        <p>
          The stanza gives each sense its proper work, and the hands get service. Bhai Gurdas puts the same
          thought the other way round in his <i>Vārāṅ</i>, in a stanza that curses each limb that does not do
          its work:
        </p>

        <Q
          gu={['ਧ੍ਰਿਗੁ ਸਿਰੁ ਜੋ ਗੁਰ ਨ ਨਿਵੈ ਗੁਰ ਲਗੈ ਨ ਚਰਣੀ ।', 'ਵਿਣੁ ਸੇਵਾ ਧ੍ਰਿਗੁ ਹਥ ਪੈਰ ਹੋਰ ਨਿਹਫਲ ਕਰਣੀ ।']}
          tl={['dhrig sir jo gur na nivai gur lagai na charaṇī', 'viṇ sevā dhrig hath pair hor nihaphal karaṇī']}
          en="“Cursed is the head that does not bow to the Guru and fall at the Guru’s feet. … Without service, cursed are the hands and feet; every other deed is fruitless.”"
          cite="Bhai Gurdas Ji, Vārāṅ, Vār 27, Pauṛī 10"
        />

        <p>
          The title of this essay comes from the first of these two stanzas. A hand has no value in itself.
          It becomes priceless by what it does.
        </p>

        <h2 id="s2">II. A Chain of Causes</h2>

        <p>
          The heart of the chapter is a short paragraph that reads almost like a proof in logic. It is worth
          quoting in full:
        </p>

        <Q
          gu={[
            'ਦੁਨੀਆਂ ਵਿਚ ਆ ਕੇ ਸੇਵਾ ਕਰਨੀ ਬੜੀ ਜ਼ਰੂਰੀ ਹੈ। ਸੇਵਾ ਤਾਂ ਹੀ ਹੋ ਸਕਦੀ ਹੈ ਜੇਕਰ ਮਨ ਨੀਵਾਂ ਹੋਵੇ। ਮਨ ਨੀਵਾਂ ਹੋਣ ਕਰਕੇ ਅਹੰਕਾਰਦਾਇਕ ਸਹਿਤ ਆਸੁਰੀ ਸੰਪਰਦਾ ਦੇ ਵਿਕਾਰ ਦੂਰ ਹੋ ਜਾਂਦੇ ਹਨ ਤੇ ਮਨ ਪਵਿੱਤਰ ਹੋ ਜਾਂਦਾ ਹੈ। ਸੋ ਮਨ ਦੇ ਨਿਰਮਲ ਹੋਣ ਨਾਲ ਗਿਆਨ ਦੀ ਪ੍ਰਾਪਤੀ ਹੁੰਦੀ ਹੈ ਤੇ ਗਿਆਨ ਦੀ ਪ੍ਰਾਪਤੀ ਹੋਣ ਕਰਕੇ ਵਾਹਿਗੁਰੂ ਨਾਲ ਪ੍ਰੇਮ ਪੈਂਦਾ ਹੈ ਤੇ ਵਾਹਿਗੁਰੂ ਦੇ ਚਰਨਾਂ ਵਿਚ ਜਗਾ (ਢੋਈ) ਮਿਲਦੀ ਹੈ।',
          ]}
          en="“Having come into the world, it is most necessary to serve. Service can only happen if the mind is lowered. Because the mind is lowered, the vices of the demonic disposition, pride among them, are removed, and the mind becomes pure. With the mind made clean, knowledge is gained; and because knowledge is gained, love for Vahiguru arises, and one finds a place, a shelter, at Vahiguru’s feet.”"
          cite="(M. Singh, 2010, p. 281)"
        />

        <p>
          Laid out step by step, the chain has five links. A lowered mind (<K g="ਮਨ ਨੀਵਾਂ">man nīvāṅ</K>) loses its
          vices. A mind without vices is pure. A pure mind can receive knowledge. Knowledge becomes love. Love
          finds its place at God’s feet. The phrase “demonic disposition,” <i>āsurī sampradā</i>, is borrowed
          from the older Indian vocabulary of divine and demonic natures; here it simply means the cluster of
          vices that pride holds together.
        </p>

        <p>
          Notice two things about this chain. The first is where knowledge sits. It is not the starting point but
          the fourth step. On this account a clever person who has not been made humble cannot really know God,
          however much they read, because there is no room in them for what they read. The lecture put this with
          an image: an ego-filled mind is a full vessel, and service empties it.
        </p>

        <p>
          The second is a puzzle. The paragraph says service is only possible with a lowered mind, and also that
          service is what lowers the mind. Which comes first? I think the circle is deliberate, and Gurbani has
          an image for it. In <i>Āsā kī Vār</i>, Guru Angad describes ego as a disease that carries its own cure:
        </p>

        <Q
          gu={['ਹਉਮੈ ਦੀਰਘ ਰੋਗੁ ਹੈ ਦਾਰੂ ਭੀ ਇਸੁ ਮਾਹਿ ॥', 'ਕਿਰਪਾ ਕਰੇ ਜੇ ਆਪਣੀ ਤਾ ਗੁਰ ਕਾ ਸਬਦੁ ਕਮਾਹਿ ॥']}
          tl={['haumai dīragh rog hai dārū bhī is māhi', 'kirapā kare je āpaṇī tā gur kā sabad kamāhi']}
          en="“Ego is a chronic disease, and its medicine is also within it. If He grants His grace, they live out the Guru’s word.”"
          cite="Guru Angad Dev Ji, Āsā kī Vār (GGS, n.d., Ang 466)"
        />

        <p>
          The medicine is inside the disease. You cannot attack ego head-on, because the attack is itself an
          act of ego: “look how humble I am becoming.” What you can do is give the self something to do that
          quietly works against it. Serving others is exactly such an act. You need a little humility to begin;
          the beginning makes a little more. The very next stanza of the same <i>Vār</i>, by Guru Nanak, makes
          the connection explicit:
        </p>

        <Q
          gu={['ਸੇਵ ਕੀਤੀ ਸੰਤੋਖੀਈਂ ਜਿਨ੍ਹੀ ਸਚੋ ਸਚੁ ਧਿਆਇਆ ॥', 'ਓਨ੍ਹੀ ਮੰਦੈ ਪੈਰੁ ਨ ਰਖਿਓ ਕਰਿ ਸੁਕ੍ਰਿਤੁ ਧਰਮੁ ਕਮਾਇਆ ॥']}
          tl={['sev kītī saṅtokhīīṅ jinhī sacho sach dhiāiā', 'onhī maṅdai pair na rakhio kar sukrit dharam kamāiā']}
          en="“The contented, who meditated on the Truest of the True, are the ones who served. They did not set foot in wrongdoing; they did good and lived by dharma.”"
          cite="Guru Nanak Dev Ji, Āsā kī Vār (GGS, n.d., Angs 466–467)"
        />

        <p>
          Gurbani also names the condition that keeps service from feeding the very ego it is meant to starve.
          In <i>Sukhmanī</i>, Guru Arjan writes:
        </p>

        <Q
          gu={['ਸੇਵਾ ਕਰਤ ਹੋਇ ਨਿਹਕਾਮੀ ॥', 'ਤਿਸ ਕਉ ਹੋਤ ਪਰਾਪਤਿ ਸੁਆਮੀ ॥']}
          tl={['sevā karat hoi nihakāmī', 'tis kau hot parāpat suāmī']}
          en="“One who serves without desire for reward attains the Master.”"
          cite="Guru Arjan Dev Ji, Sukhmanī (GGS, n.d., Ang 286)"
        />

        <p>
          The word is <K g="ਨਿਹਕਾਮੀ">nihakāmī</K>: without desire. Service done to be seen, praised or repaid is
          still service of the self. A few lines earlier the same stanza describes the servant who lives in the
          Guru’s house: he obeys the Guru’s command and “does not make himself known in any way.”
        </p>

        <p>
          Mal Singh closes his introduction with a further image: ego is like pitch darkness (<i>andh gubār</i>),
          and service is like light (M. Singh, 2010, pp. 281–282). He then quotes the end of a hymn of Guru Nanak.
          The image fits the hymn better than he says, because the whole hymn is about a lamp. Its refrain asks,
          “Without oil, how can the lamp burn?” and it ends:
        </p>

        <Q
          gu={['ਵਿਚਿ ਦੁਨੀਆ ਸੇਵ ਕਮਾਈਐ ॥', 'ਤਾ ਦਰਗਹ ਬੈਸਣੁ ਪਾਈਐ ॥', 'ਕਹੁ ਨਾਨਕ ਬਾਹ ਲੁਡਾਈਐ ॥੪॥੩੩॥']}
          tl={['vich dunīā sev kamāīai', 'tā daragah baisaṇ pāīai', 'kahu nānak bāh luḍāīai']}
          en="“Earn service in the midst of the world; then a seat is found in the divine court. Says Nanak: swing your arms free.”"
          cite="Guru Nanak Dev Ji, Sirī Rāg (GGS, n.d., Ang 26)"
        />

        <p>
          Two words carry the weight. <i>Vich dunīā</i>, in the midst of the world: the service the Guru asks for
          is not done by leaving society but inside it. And <i>tā</i>, then: the seat in the{' '}
          <K g="ਦਰਗਹ">daragah</K> follows from the service. Many readers, my lecture included, take this as a
          present condition, a way of living in God’s presence now, rather than only a reward after death. The
          verse allows that reading, though it does not force it. The image of the last line, a person swinging
          their arms as they walk, is of someone with nothing to hide and no burden to carry.
        </p>

        <h2 id="s3">III. Nine Kinds of Service</h2>

        <p>
          Having said what service does, Mal Singh divides it into nine kinds (Figure 1). He introduces the list
          modestly: “we can divide service into several parts.” It is a teaching scheme, not a doctrine from
          scripture, and its order is worth noticing. It starts with the Guru, passes through holy people and
          fellow Sikhs, opens out to the public, and ends with the Khalsa, the collective body of the Sikhs. In
          between it places a warning.
        </p>

        <h3>1. Service of the Guru</h3>

        <p>The first kind is the source of the rest. Mal Singh cites two saloks of Guru Amar Das:</p>

        <Q
          gu={['ਗੁਰ ਸੇਵਾ ਤੇ ਸੁਖੁ ਊਪਜੈ ਫਿਰਿ ਦੁਖੁ ਨ ਲਗੈ ਆਇ ॥', 'ਜੰਮਣੁ ਮਰਣਾ ਮਿਟਿ ਗਇਆ ਕਾਲੈ ਕਾ ਕਿਛੁ ਨ ਬਸਾਇ ॥']}
          tl={['gur sevā te sukh ūpajai phir dukh na lagai āi', 'jammaṇ maraṇā miṭ gaiā kālai kā kichh na basāi']}
          en="“From serving the Guru, peace wells up, and then pain does not come near. Birth and death are erased; death has no power at all.”"
          cite="Guru Amar Das Ji, Soraṭh kī Vār (GGS, n.d., Ang 651)"
        />

        <Q
          gu={['ਸਤਿਗੁਰ ਕੀ ਸੇਵਾ ਸਫਲੁ ਹੈ ਜੇ ਕੋ ਕਰੇ ਚਿਤੁ ਲਾਇ ॥', 'ਮਨਿ ਚਿੰਦਿਆ ਫਲੁ ਪਾਵਣਾ ਹਉਮੈ ਵਿਚਹੁ ਜਾਇ ॥']}
          tl={['satigur kī sevā saphal hai je ko kare chit lāi', 'man chiṅdiā phal pāvaṇā haumai vichahu jāi']}
          en="“Service of the True Guru bears fruit, if one does it with the mind attached. One receives the fruit the mind longs for, and ego leaves from within.”"
          cite="Guru Amar Das Ji, Soraṭh kī Vār (GGS, n.d., Ang 644)"
        />

        <p>
          The condition is <i>chit lāi</i>, with attention, with the heart in it. Service done absent-mindedly
          is chores. The example Mal Singh gives is Guru Amar Das himself, who in old age served Guru Angad for
          twelve years and was then installed as Guru in his place (M. Singh, 2010, p. 282). The lecture told the
          story in its traditional form: the old man carrying water before dawn, in every season. The point is
          the outcome. The servant did not simply earn a reward; he became the one he served. Mal Singh adds that
          the preacher can expand here, as time allows, on service of the ten Gurus and of the Guru Granth Sahib.
        </p>

        <h3>2. “Second” service: a warning</h3>

        <p>
          The second item is not a kind of service to practise but one to avoid. Mal Singh defines{' '}
          <K g="ਦੂਜੀ ਸੇਵਾ">dūjī sevā</K> as leaving the Guru’s service to serve gods and goddesses, and quotes Guru
          Amar Das:
        </p>

        <Q
          gu={[
            'ਹਰਿ ਕੀ ਤੁਮ ਸੇਵਾ ਕਰਹੁ ਦੂਜੀ ਸੇਵਾ ਕਰਹੁ ਨ ਕੋਇ ਜੀ ॥',
            'ਹਰਿ ਕੀ ਸੇਵਾ ਤੇ ਮਨਹੁ ਚਿੰਦਿਆ ਫਲੁ ਪਾਈਐ ਦੂਜੀ ਸੇਵਾ ਜਨਮੁ ਬਿਰਥਾ ਜਾਇ ਜੀ ॥੧॥',
          ]}
          tl={[
            'har kī tum sevā karahu dūjī sevā karahu na koi jī',
            'har kī sevā te manahu chiṅdiā phal pāīai dūjī sevā janam birathā jāi jī',
          ]}
          en="“Serve Hari; serve no other. From serving Hari, the fruit the mind longs for is gained; in other service, life goes to waste.”"
          cite="Guru Amar Das Ji, Rāg Gūjarī (GGS, n.d., Ang 490)"
        />

        <p>
          He then gives a stanza of Bhai Gurdas that piles up images of divided loyalty. Its first and last lines
          run:
        </p>

        <Q
          gu={[
            'ਦੋਇ ਦਰਪਨ ਦੇਖੈ ਏਕ ਮੈ ਅਨੇਕ ਰੂਪ ਦੋਇ ਨਾਵ ਪਾਵ ਧਰੈ ਪਹੁਚੈ ਨ ਪਾਰਿ ਹੈ ।',
            'ਗੁਰਸਿਖ ਹੋਇ ਆਨ ਦੇਵ ਸੇਵ ਟੇਵ ਗਹੈ ਸਹੈ ਜਮ ਡੰਡ ਧ੍ਰਿਗ ਜੀਵਨੁ ਸੰਸਾਰ ਹੈ ।੪੬੭।',
          ]}
          tl={[
            'doi darapan dekhai ek mai anek rūp doi nāv pāv dharai pahuchai na pār hai',
            'gurasikh hoi ān dev sev ṭev gahai sahai jam ḍaṅḍ dhrig jīvan saṅsār hai',
          ]}
          en="“Look into two mirrors and one face becomes many; set your feet in two boats and you never reach the far shore. … One who has become a Sikh of the Guru yet takes up the habit of serving other gods suffers death’s punishment; cursed is such a life in the world.”"
          cite="Bhai Gurdas Ji, Kabitt Savaiye, Kabitt 467 (as cited in M. Singh, 2010, p. 283)"
        />

        <p>
          The middle lines add a traveller torn between two roads and a village with two kings. In Mal Singh’s
          own definition, the “other” in dūjī sevā is another object of worship. My lecture widened it: the
          professional who trades away integrity for a promotion, or the student who chases prestige over truth,
          is also standing in two boats. I think the extension is fair to the stanza’s logic, which is about
          divided loyalty in general, but it is an application, not what the text says.
        </p>

        <h3>3 and 4. Service of saints and of the holy</h3>

        <p>
          Mal Singh defines a <i>sant</i> by inner condition, not by dress or title: one who remembers God with
          every breath and whose life is spent for others. The proof-text is a prayer of Guru Arjan:
        </p>

        <Q
          gu={[
            'ਪ੍ਰਭ ਇਹੈ ਮਨੋਰਥੁ ਮੇਰਾ ॥',
            'ਕ੍ਰਿਪਾ ਨਿਧਾਨ ਦਇਆਲ ਮੋਹਿ ਦੀਜੈ ਕਰਿ ਸੰਤਨ ਕਾ ਚੇਰਾ ॥ ਰਹਾਉ ॥',
            'ਪ੍ਰਾਤਹਕਾਲ ਲਾਗਉ ਜਨ ਚਰਨੀ ਨਿਸ ਬਾਸੁਰ ਦਰਸੁ ਪਾਵਉ ॥',
            'ਤਨੁ ਮਨੁ ਅਰਪਿ ਕਰਉ ਜਨ ਸੇਵਾ ਰਸਨਾ ਹਰਿ ਗੁਨ ਗਾਵਉ ॥੧॥',
          ]}
          tl={[
            'prabh ihai manorath merā',
            'kirapā nidhān daiāl mohi dījai kar saṅtan kā cherā',
            'prātahakāl lāgau jan charanī nis bāsur daras pāvau',
            'tan man arap karau jan sevā rasanā har gun gāvau',
          ]}
          en="“O God, this is my heart’s wish: treasure of mercy, compassionate one, grant me this, make me the servant of the saints. At dawn let me fall at the feet of Your people; night and day let me see them. Offering body and mind, let me serve Your people, and with my tongue sing Hari’s praises.”"
          cite="Guru Arjan Dev Ji, Rāg Devagandhārī (GGS, n.d., Ang 533)"
        />

        <p>
          For the <i>sādh</i>, Mal Singh quotes <i>Sukhmanī</i>, “He is called a sādh whose deeds are spotless”
          (<span className="gurmukhi" lang="pa">ਸਾਧ ਨਾਮ ਨਿਰਮਲ ਤਾ ਕੇ ਕਰਮ</span>, Ang 296), and a line from a work he
          calls the <i>Sārkutāvalī</i>, attributed to a Pandit Haridayal: the sādh is one whose mind has no{' '}
          <i>upādhi</i>, no disturbance (M. Singh, 2010, pp. 283–284). I have not been able to identify this work,
          so I report the line only as Mal Singh gives it. The <i>Mahan Kosh</i> supports the gloss: among the
          senses of <i>upādhi</i> it lists “trouble, upheaval” (Nabha, 1930, s.v. ਉਪਾਧਿ). It also adds something
          the chapter does not say. Nabha’s first definition of <K g="ਸਾਧੁ">sādhu</K> is “one who accomplishes the
          work of others; a benefactor” (Nabha, 1930, s.v. ਸਾਧੁ). On this definition the holy person is already
          someone who serves. To serve the sādh is to serve a servant.
        </p>

        <Q
          gu={['ਚਾਰਿ ਪਦਾਰਥ ਜੇ ਕੋ ਮਾਗੈ ॥', 'ਸਾਧ ਜਨਾ ਕੀ ਸੇਵਾ ਲਾਗੈ ॥']}
          tl={['chār padārath je ko māgai', 'sādh janā kī sevā lāgai']}
          en="“Whoever asks for the four great gifts, let them take up the service of the holy.”"
          cite="Guru Arjan Dev Ji, Sukhmanī (GGS, n.d., Ang 266)"
        />

        <p>
          The “four gifts” are the classical aims of life: <i>dharam</i> (right conduct), <i>arath</i>{' '}
          (prosperity), <i>kām</i> (fulfilled desire) and <i>mokh</i> (liberation). The claim is not that service
          replaces ordinary flourishing but that it is the road to all of it.
        </p>

        <h3>5. Service of fellow Sikhs</h3>

        <p>
          Here the scheme turns sideways, from those above us to those beside us. Mal Singh quotes one of Bhai
          Gurdas’s most striking stanzas, which measures small acts of care for a fellow Sikh against the great
          merit-making rituals of the day:
        </p>

        <Q
          gu={[
            'ਪੰਚ ਬਾਰ ਗੰਗ ਜਾਇ ਬਾਰ ਪੰਚ ਪ੍ਰਾਗ ਨਾਇ ਤੈਸਾ ਪੁੰਨ ਏਕ ਗੁਰਸਿਖ ਕਉ ਨਵਾਏ ਕਾ ।',
            'ਸਿਖ ਕਉ ਪਿਲਾਇ ਪਾਨੀ ਭਾਉ ਕਰ ਕੁਰਖੇਤ ਅਸ੍ਵਮੇਧ ਜਗ ਫਲ ਸਿਖ ਕਉ ਜਿਵਾਏ ਕਾ ।',
            'ਜੈਸੇ ਸਤ ਮੰਦਰ ਕੰਚਨ ਕੇ ਉਸਾਰ ਦੀਨੇ ਤੈਸਾ ਪੁੰਨ ਸਿਖ ਕਉ ਇਕ ਸਬਦ ਸਿਖਾਏ ਕਾ ।',
            'ਜੈਸੇ ਬੀਸ ਬਾਰ ਦਰਸਨ ਸਾਧ ਕੀਆ ਕਾਹੂ ਤੈਸਾ ਫਲ ਸਿਖ ਕਉ ਚਾਪ ਪਗ ਸੁਆਏ ਕਾ ।੬੭੩।',
          ]}
          tl={[
            'paṅch bār gaṅg jāi bār paṅch prāg nāi taisā puṅn ek gurasikh kau navāe kā',
            'sikh kau pilāi pānī bhāu kar kurakhet asvamedh jag phal sikh kau jivāe kā',
            'jaise sat maṅdar kaṅchan ke usār dīne taisā puṅn sikh kau ik sabad sikhāe kā',
            'jaise bīs bār darasan sādh kīā kāhū taisā phal sikh kau chāp pag suāe kā',
          ]}
          en="“To go five times to the Ganges and bathe five times at Prayag: such is the merit of bathing one Sikh of the Guru. Lovingly to give a Sikh water is worth a pilgrimage to Kurukshetra; to feed a Sikh earns the fruit of the horse sacrifice. As if one had built seven temples of gold: such is the merit of teaching a Sikh one shabad. As if one had seen a holy man twenty times: such is the fruit of pressing a Sikh’s feet and letting him sleep.”"
          cite="Bhai Gurdas Ji, Kabitt Savaiye, Kabitt 673 (as cited in M. Singh, 2010, p. 284)"
        />

        <p>
          Every comparison sets a costly, public, merit-earning act against a small, private act of care. The
          pilgrimage, the royal sacrifice, the golden temple all lose to a cup of water and a lesson. My lecture
          drew the obvious application for students: explaining something you understand to a classmate who is
          struggling, or teaching a younger child one shabad, is exactly the kind of act this stanza prizes.
        </p>

        <h3>6. Public service</h3>

        <p>
          <i>Lok sevā</i> is service of people at large. Mal Singh’s examples are the institutions of the Gurus’
          time: the langar, wells such as the one at Chheharta Sahib, bridges over seasonal streams, wells and
          tanks for water. He adds that in the present day public service takes many more forms (M. Singh, 2010,
          p. 284). His proof-text is again the closing verse of Guru Nanak’s lamp hymn, “earn service in the midst
          of the world.” What these examples share is that they are institutions, not single gifts. A well serves
          strangers for generations after the person who dug it is gone.
        </p>

        <p>
          Recent scholarship reads seva in the same structural way. Pashaura Singh describes how, from Guru
          Nanak’s time, “the doctrine and praxis of sevā” and the institution of langar “became the pillars of a
          moral economy” aimed at the welfare of all (P. Singh, 2024). Nadia Singh’s study of Sikh relief work
          during the Covid-19 pandemic in India shows the same ideas at work in a modern crisis, where she argues
          that Sikhs treated seva, activism and humanitarian relief as equal pillars of their response (N. Singh,
          2022).
        </p>

        <h3>7 and 8. Service of the congregation, and service of building</h3>

        <p>
          For these two Mal Singh gives descriptions but no proof-texts. <i>Gursangat sevā</i> is the work of the
          langar: cooking, washing dishes, serving food (M. Singh, 2010, p. 285). <K g="ਕਾਰ ਸੇਵਾ">Kār sevā</K> is
          the building and upkeep of historic gurdwaras, of rest-houses for pilgrims, and of sacred pools.
        </p>

        <p>
          The langar deserves a pause, because it is where the chapter’s psychology and the Gurus’ social
          teaching meet. In the langar everyone sits on the same floor and eats the same food, and the dishes
          everyone eats from are washed by whoever volunteers. In a society that treated the washing of other
          people’s plates as polluting, the Gurus made it a sacred act and asked everyone to do it. My lecture
          argued that this works on the person who serves, not only on society: you cannot wash the bowl a
          stranger has just eaten from while holding on to the belief that you are above them. That is an
          interpretation, but it is the one the chapter’s causal chain invites.
        </p>

        <p>
          The <i>Mahan Kosh</i> entry on <i>kār</i> holds a small surprise. Most of its senses are “work, deed,
          task,” and one is a religious due, such as the tenth of one’s income (<i>dasvandh</i>). But Nabha also lists a
          separate word from Arabic, “the depth of a river or well; the silt of a well or tank,” and quotes the{' '}
          <i>Suraj Granth</i>: “digging, they bring the silt out” (Nabha, 1930, s.v. ਕਾਰ). I do not claim that
          the name kār sevā comes from this second word; Nabha treats them as different words. But the best-known
          form of kār sevā has always been the cleaning of the silt from the sacred pools, and the coincidence is
          worth knowing.
        </p>

        <h3>9. Service of the Khalsa</h3>

        <p>
          The last kind is the most collective. Mal Singh quotes the <i>Khālsā Mahimā</i>, “The Glory of the
          Khalsa,” in the Dasam Granth. In it Guru Gobind Singh speaks of his Sikhs, and says that all he has came
          through them:
        </p>

        <Q
          gu={[
            'ਸੇਵ ਕਰੀ ਇਨਹੀ ਕੀ ਭਾਵਤ ਅਉਰ ਕੀ ਸੇਵ ਸੁਹਾਤ ਨ ਜੀ ਕੋ ॥',
            'ਦਾਨ ਦਯੋ ਇਨਹੀ ਕੋ ਭਲੋ ਅਰੁ ਆਨ ਕੋ ਦਾਨ ਨ ਲਾਗਤ ਨੀਕੋ ॥',
            'ਆਗੈ ਫਲੈ ਇਨਹੀ ਕੋ ਦਯੋ ਜਗ ਮੈ ਜਸੁ ਅਉਰ ਦਯੋ ਸਭ ਫੀਕੋ ॥',
            'ਮੋ ਗ੍ਰਹ ਮੈ ਤਨ ਤੇ ਮਨ ਤੇ ਸਿਰ ਲਉ ਧਨ ਹੈ ਸਭ ਹੀ ਇਨਹੀ ਕੋ ॥੩॥',
          ]}
          tl={[
            'sev karī inahī kī bhāvat aur kī sev suhāt na jī ko',
            'dān dayo inahī ko bhalo ar ān ko dān na lāgat nīko',
            'āgai phalai inahī ko dayo jag mai jas aur dayo sabh phīko',
            'mo grah mai tan te man te sir lau dhan hai sabh hī inahī ko',
          ]}
          en="“Serving these is what pleases me; no other service delights my heart. Giving to these is good; giving to others does not seem fitting. What is given to these bears fruit hereafter and honour in this world; all other giving is tasteless. In my house, from body and mind to my very head, all the wealth there is belongs to these.”"
          cite="Guru Gobind Singh Ji, Khālsā Mahimā, Savaiyā 3 (Dasam Granth, n.d., p. 716)"
        />

        <p>
          The verse turns the whole scheme around. It began with the Sikh serving the Guru. It ends with the Guru
          saying that everything he has belongs to the Sikhs. Mal Singh draws the same reversal from two lines of
          the Guru Granth Sahib: “whoever serves their own True Guru is worshipped by all” (Guru Amar Das,{' '}
          <span className="gurmukhi" lang="pa">ਜਿ ਸਤਿਗੁਰੁ ਸੇਵੇ ਆਪਣਾ ਤਿਸ ਨੋ ਪੂਜੇ ਸਭੁ ਕੋਇ</span>, Ang 511), and
          “those who win over the True Guru are worshipped by all” (Guru Ram Das, Ang 451). The servant becomes
          the one served. That is what happened to Guru Amar Das, and the chapter suggests it is the shape of
          service itself.
        </p>

        <h2 id="s4">IV. Serving the One in the Many</h2>

        <p>
          My lecture went one step past the chapter. If ego is the belief that I am a separate self at the centre
          of things, and service steadily weakens that belief, then service points toward the realisation that
          the self and God are not two. The lecture quoted a hymn of Guru Nanak:
        </p>

        <Q
          gu={['ਆਤਮਾ ਪਰਾਤਮਾ ਏਕੋ ਕਰੈ ॥', 'ਅੰਤਰ ਕੀ ਦੁਬਿਧਾ ਅੰਤਰਿ ਮਰੈ ॥੧॥']}
          tl={['ātamā parātamā eko karai', 'aṅtar kī dubidhā aṅtar marai']}
          en="“The self and the supreme Self become one; the doubleness within dies within.”"
          cite="Guru Nanak Dev Ji, Rāg Dhanāsarī (GGS, n.d., Ang 661)"
        />

        <p>
          I should be careful here. In its own hymn this verse is not about service. The lines before it say that
          God is remembered when He casts His glance of grace, and that the soul then softens and stays absorbed
          in love. The route the hymn names is grace and remembrance. The link to service is an interpretation,
          though one the chapter supports, since its chain also ends in love and a place at God’s feet.
        </p>

        <p>
          The interpretation is also close to how the tradition itself talks. The title of Ronki Ram’s recent
          study of seva describes it as serving “the spark of the divine” in others (Ram, 2026). The moment the
          lecture tried to describe is a familiar one to people who serve in langar. You look at the person you
          are handing a plate to and do not see their job, their caste or their clothes, only a person, and for a
          moment the one serving and the one served are not two. Whether this is a glimpse of the oneness the
          hymn speaks of is not something an essay can settle. But it is what the chain of causes predicts.
        </p>

        <h2 id="s5">V. What Research Can and Cannot Say</h2>

        <p>
          The chapter’s claims are religious, not medical. Still, it is fair to ask whether anything about
          serving others can be observed from outside. Some of it can.
        </p>

        <p>
          The largest body of evidence concerns volunteering. A meta-analysis of studies of adults aged 55 and
          over found that, after controlling for health and other factors, volunteering was associated with a 24
          per cent lower risk of death. The same review found preliminary evidence that the association was
          stronger among people who were more publicly religious (Okun et al., 2013). A broader systematic review
          was more cautious. Long-term cohort studies linked volunteering with less depression and greater life
          satisfaction and wellbeing, though not with better physical health. The randomised trials did not
          confirm these findings, and the authors concluded that “the causal mechanisms remain unclear”
          (Jenkinson et al., 2013).
        </p>

        <p>
          A second line of research concerns giving. In a well-known study, people who were randomly assigned to
          spend money on others reported more happiness than those assigned to spend it on themselves (Dunn et
          al., 2008). A large registered replication twelve years later supported the effect, but found it
          smaller than first thought and dependent on how the study was run. One of its three experiments found
          no difference at all (Aknin et al., 2020).
        </p>

        <p>
          Three cautions follow. First, these studies measure volunteering and giving in general, mostly in
          Western countries. They do not measure seva as the chapter defines it: service directed to the Guru,
          done with attention and without desire for reward. Second, the honest summary is “a modest association,
          not yet a proven cause.” Third, and most important, none of this research tests the chapter’s actual
          claim. Mal Singh does not say that service makes you live longer or feel happier. He says it lowers the
          mind, cleans it, and makes it able to receive knowledge of God. There is no instrument for that.
        </p>

        <p>
          What the research does show is that the tradition is not asking people to act against their own good.
          Serving others is, on the evidence, at least compatible with a good life, and probably part of one.
          Sukhmanī’s condition adds a final twist. Service done in order to gain a benefit, even a benefit to
          one’s health, is not yet nihakāmī. The research may describe a side-effect. It cannot be the motive.
        </p>

        <h2 id="s6">VI. Service in an Ordinary Week</h2>

        <p>
          My lecture ended with practical advice for students, and I keep some of it here because the chapter’s
          own definition already reaches into ordinary life: obeying elders and helping the poor are, for Mal
          Singh, as much sevā as fanning the Guru.
        </p>

        <p>
          At home, service means doing the household’s work with the attention one would bring to the langar, and
          meeting a difficult family member with patience rather than pride. At work, it means doing the job
          honestly and well without needing the credit, teaching a junior colleague without condescension, and
          putting professional skills at the service of people who cannot pay for them. At school, where grades
          and rankings reward exactly the self-regard the chapter warns against, it means helping a struggling
          classmate for their sake rather than to look clever.
        </p>

        <p>
          The test the lecture proposed was simple and uncomfortable: do the people who live with you experience
          your presence as care or as pressure? The ego will answer quickly and defensively. The honest answer is
          where practice begins.
        </p>

        <h2 id="s7">VII. Conclusion</h2>

        <p>
          The chapter on sevā is short, and much of it is a list. But beneath the list is a serious idea about how
          people change. Pride cannot be argued away, and attacking it head-on only feeds it. What weakens it is
          practice: small, repeated, physical acts of care, done without an audience and without a wish for
          reward. Those acts make the mind lower, a lower mind becomes clean, and a clean mind has room for what
          the Guru teaches. The circle the chapter seems to fall into, that service needs humility and also
          creates it, turns out to be the point. As Guru Angad says, the medicine is inside the disease.
        </p>

        <p>
          The nine kinds of service draw that circle outward until it takes in the whole world: the Guru, the
          holy, fellow Sikhs, the public, the congregation, the buildings, the Khalsa. And at the end the circle
          closes. The Guru who was served says that everything he has belongs to those who serve.
        </p>

        <p>
          Bhai Gurdas asks one question of a human life: what did the hands do? Not what did they hold, or earn,
          or sign. The eyes are priceless when they see the Guru. The hands are priceless when they serve.
        </p>

        <Q
          gu={['ਹਸਤ ਅਮੋਲ ਗੁਰਦੇਵ ਸੇਵ ਕੈ ਸਫਲ ਚਰਨ ਅਮੋਲ ਪਰਦਛਨਾ ਕਰਨ ਕੈ ।']}
          tl={['hasat amol guradev sev kai saphal charan amol paradachhanā karan kai']}
          en="“The hands are priceless and fruitful that serve the divine Guru; the feet are priceless that walk around him in reverence.”"
          cite="Bhai Gurdas Ji, Kabitt Savaiye, Kabitt 17"
        />

        <h2 id="refs">References</h2>
        <div className="refs">
          <p>
            Aknin, L. B., Dunn, E. W., Proulx, J., Lok, I., &amp; Norton, M. I. (2020). Does spending money on others
            promote happiness?: A registered replication report. <i>Journal of Personality and Social
            Psychology</i>, <i>119</i>(2), e15–e26.{' '}
            <a href="https://doi.org/10.1037/pspa0000191">https://doi.org/10.1037/pspa0000191</a>
          </p>
          <p>
            Bhai Gurdas. (n.d.). <i>Kabitt savaiye</i> and <i>Vārāṅ</i>. Text verified against Shabad OS (2022).
          </p>
          <p>
            <i>Dasam Granth</i>. (n.d.). Text and page numbers verified against Shabad OS (2022).
          </p>
          <p>
            Dunn, E. W., Aknin, L. B., &amp; Norton, M. I. (2008). Spending money on others promotes happiness.{' '}
            <i>Science</i>, <i>319</i>(5870), 1687–1688.{' '}
            <a href="https://doi.org/10.1126/science.1150952">https://doi.org/10.1126/science.1150952</a>
          </p>
          <p>
            Jenkinson, C. E., Dickens, A. P., Jones, K., Thompson-Coon, J., Taylor, R. S., Rogers, M., Bambra, C. L.,
            Lang, I., &amp; Richards, S. H. (2013). Is volunteering a public health intervention? A systematic review
            and meta-analysis of the health and survival of volunteers. <i>BMC Public Health</i>, <i>13</i>, 773.{' '}
            <a href="https://doi.org/10.1186/1471-2458-13-773">https://doi.org/10.1186/1471-2458-13-773</a>
          </p>
          <p>
            Mandair, A.-P. S. (2026). Sikh philosophy. In E. N. Zalta &amp; U. Nodelman (Eds.),{' '}
            <i>The Stanford encyclopedia of philosophy</i> (Spring 2026 ed.). Stanford University.{' '}
            <a href="https://plato.stanford.edu/archives/spr2026/entries/sikh-philosophy/">https://plato.stanford.edu/archives/spr2026/entries/sikh-philosophy/</a>
          </p>
          <p>
            Nabha, K. S. (1930). <i>Gur shabad ratnākar mahān kosh</i> [Encyclopaedia of the Sikh literature].
            Digital edition, Rara Sahib / Isher Micro Media.{' '}
            <a href="https://sikhi.io/dictionary">https://sikhi.io/dictionary</a>
          </p>
          <p>
            Okun, M. A., Yeung, E. W., &amp; Brown, S. (2013). Volunteering by older adults and risk of mortality: A
            meta-analysis. <i>Psychology and Aging</i>, <i>28</i>(2), 564–577.{' '}
            <a href="https://doi.org/10.1037/a0031519">https://doi.org/10.1037/a0031519</a>
          </p>
          <p>
            Ram, R. (2026). Serving for the ‘spark of the divine’: Conceptualizing seva in Sikhism.{' '}
            <i>Sikh Formations</i>. Advance online publication.{' '}
            <a href="https://doi.org/10.1080/17448727.2026.2694169">https://doi.org/10.1080/17448727.2026.2694169</a>
          </p>
          <p>
            Shabad OS. (2022). <i>Shabad OS database</i> (Version 4.8.7) [Data set].{' '}
            <a href="https://github.com/shabados/database">https://github.com/shabados/database</a>
          </p>
          <p>
            Singh, M. (2010). <i>Katha praman sagar</i> [Ocean of proofs for katha]. Chattar Singh Jiwan Singh.
          </p>
          <p>
            Singh, N. (2022). Sikhism and Covid-19: Ethics of community service and activism.{' '}
            <i>Sikh Formations</i>, <i>19</i>(3), 264–276.{' '}
            <a href="https://doi.org/10.1080/17448727.2022.2084946">https://doi.org/10.1080/17448727.2022.2084946</a>
          </p>
          <p>
            Singh, P. (2024). Sikh economic ethics. In <i>The Oxford handbook of religion and economic ethics</i>{' '}
            (pp. 88–104). Oxford University Press.{' '}
            <a href="https://doi.org/10.1093/oxfordhb/9780192894328.013.10">https://doi.org/10.1093/oxfordhb/9780192894328.013.10</a>
          </p>
          <p><i>Sri Guru Granth Sahib</i>. (n.d.). Shiromani Gurdwara Parbandhak Committee.</p>
        </div>

        <p className="mt-10 type-footnote text-ink-600">
          © 2026 Jasvant Singh Dosanjh. Gurbani text follows the standard SGPC edition; Bhai Gurdas and the Dasam
          Granth follow the Shabad OS text; prose from <i>Katha Praman Sagar</i> is quoted from the printed
          edition. Translations are the author’s own.
        </p>
      </EssayShell>
    </>
  );
}
