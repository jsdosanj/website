import { Fragment } from 'react';
import EssayShell from '@/components/EssayShell';
import JsonLd from '@/components/JsonLd';
import { Contents, K, KeyTerms, Q } from '@/components/Scripture';
import { pageGraph, pageMetadata, postingGraph, type PageDescriptor } from '@/lib/site-metadata';
import { categoryById, essayBySlug } from '../essays';

const SLUG = 'the-taste-of-the-name';
const essay = essayBySlug(SLUG)!;

const page: PageDescriptor = {
  path: `/blog/${SLUG}`,
  ogSlug: `blog-${SLUG}`,
  title: `${essay.title}: Ras, Kirtan and Naam Simran`,
  description:
    'What Gurbani means by ras, the taste of the Name: the nine aesthetic rasas and the “tenth,” Bhai Gurdas’s tasteless stone, how rāg, rahāu and attention work together in kirtan, Bhai Randhir Singh and the Akhand Kirtani Jatha, and what research on familiarity and group singing can and cannot explain about why kirtan and simran deepen each other.',
  keywords: [
    'ras', 'rasa', 'naam ras', 'kirtan', 'gurmat sangeet', 'rahao', 'surat', 'Bhai Gurdas', 'sil aloonee',
    'Bhai Randhir Singh', 'Akhand Kirtani Jatha', 'Jot Vigas', 'music and social bonding', 'Sikh studies',
  ],
};

const base = pageMetadata(page);
export const metadata = { ...base, openGraph: { ...base.openGraph, type: 'article' as const, publishedTime: essay.published, modifiedTime: essay.published, authors: ['Jasvant Singh Dosanjh'], section: 'Research', tags: page.keywords } };

/** Figure 1: four terms Gurbani uses for what happens in kirtan, and where each is grounded. */
const parts: { name: string; g: string; t: string; src: string }[] = [
  { name: 'Rāg', g: 'ਰਾਗੁ', t: 'The melodic mode a shabad is set in. Gurbani blesses the ragas that “quench all thirst.”', src: 'Ang 958; Sorath, Ang 1425' },
  { name: 'Rahāu', g: 'ਰਹਾਉ', t: 'The refrain: the line sung again after every verse, which holds the shabad’s centre.', src: 'Mahan Kosh s.v. ਰਹਾਉ, sense 4' },
  { name: 'Surati', g: 'ਸੁਰਤਿ', t: 'Attention, the listening faculty. In kirtan it is held on the Word.', src: 'Ang 879; Baldeep Singh (2011)' },
  { name: 'Ras', g: 'ਰਸੁ', t: 'The taste of the Name, which Gurbani says never goes flat.', src: 'Angs 169–170, 1333' },
];

const contents: [string, string][] = [
  ['intro', 'Introduction'],
  ['s1', 'I. The word ras'],
  ['s2', 'II. The tasteless stone'],
  ['s3', 'III. Sound, attention and the refrain'],
  ['s4', 'IV. Kirtan as food'],
  ['s5', 'V. A modern witness: Bhai Randhir Singh'],
  ['s6', 'VI. Does the taste compound?'],
  ['s7', 'VII. Kirtan today: disputes and voices'],
  ['s8', 'VIII. Conclusion'],
  ['refs', 'References'],
];

const terms: [string, string, React.ReactNode][] = [
  ['ਰਸ', 'ras', 'Taste, juice, savour; in Gurbani above all the taste of the Name.'],
  ['ਕੀਰਤਨ', 'kīrtan', 'Singing the praise of the Creator, set to rāg (Nabha, 1930).'],
  ['ਨਾਮ ਸਿਮਰਨ', 'nām simran', 'Remembrance of the Name, aloud or silently.'],
  ['ਰਾਗ', 'rāg', 'A melodic mode. The Guru Granth Sahib is arranged by rāg.'],
  ['ਰਹਾਉ', 'rahāu', 'The refrain of a shabad, repeated after each verse.'],
  ['ਸੁਰਤਿ', 'surati', 'Attention; the faculty of remembering and listening.'],
  ['ਸਿਲ ਅਲੂਣੀ', 'sil alūṇī', 'An unsalted stone: Bhai Gurdas’s image for the hard, tasteless discipline of Sikhi.'],
  ['ਅੰਮ੍ਰਿਤ ਵੇਲਾ', 'amrit velā', 'The ambrosial hours before dawn, kept for simran.'],
  ['ਜਥਾ', 'jathā', 'A band or company; here the Akhand Kirtani Jatha.'],
];

export default function Post() {
  const posting = postingGraph({
    path: page.path,
    ogSlug: `blog-${SLUG}`,
    title: `${essay.title}: Ras, Kirtan and Naam Simran`,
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
              Many Sikhs who keep up <i>nām simran</i> report the same thing. After a while, kirtan begins to taste
              different. Every shabad seems to carry something, and the kirtan makes them want more simran, which
              in turn makes the next kirtan richer. The Punjabi word for that something is <i>ras</i>, taste. This
              essay asks what Gurbani means by it, and whether the claim that simran and kirtan “compound” each
              other can be made precise.
            </p>
            <p className="!mb-0">
              I read <i>ras</i> through the <i>Mahan Kosh</i> and Gurbani, and Bhai Gurdas’s image of the tasteless
              stone. I set out how rāg, the refrain (<i>rahāu</i>) and attention (<i>surati</i>) work together in
              kirtan, and turn to Bhai Randhir Singh as a modern witness. Research on familiarity and group singing
              explains part of the experience; it does not explain the claim Gurbani makes, that this taste never
              goes flat. I argue that the compounding is real but is better described as a widening of attention
              than as an account balance.
            </p>
          </div>
          <div className="text-center order-first" role="img" aria-label="The word ras, taste, in Gurmukhi">
            <p className="gurmukhi !m-0 text-navy-900 text-[clamp(4.5rem,12vw,7.5rem)] leading-[1.15] font-medium" aria-hidden="true">
              <span className="text-kesari-700">ਰਸ</span>
            </p>
            <p className="!m-0 type-footnote text-ink-600" aria-hidden="true">
              ras: taste
            </p>
          </div>
        </div>

        <figure className="my-10 border-t-2 border-kesari-500">
          <figcaption className="mt-3 mb-4 type-subhead text-ink-600">
            Figure 1. Four terms for what happens in kirtan, and where each is grounded. The first three are
            things the singer and listener do; the fourth is what Gurbani says they receive.
          </figcaption>
          <div className="grid sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_11rem] border-t border-navy-800/12 text-[0.92rem] leading-snug">
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Term</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">What it is</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900 bg-paper-200">Grounding</div>
            {parts.map((p, i) => (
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
          The lecture behind this essay began with an experience, not a text. I had been keeping up{' '}
          <K g="ਨਾਮ ਸਿਮਰਨ">nām simran</K> for some time when I noticed that every kirtan I heard seemed to carry
          something it had not carried before. Kirtanis I would once have thought ordinary sounded as if they had
          it in their voices. And the kirtan made me want to do more simran, not less. Guru Arjan names the two
          practices together in a single refrain:
        </p>

        <Q
          gu={['ਕੀਰਤਨ ਨਾਮੁ ਸਿਮਰਤ ਰਹਉ ਜਬ ਲਗੁ ਘਟਿ ਸਾਸੁ ॥੧॥ ਰਹਾਉ ॥']}
          tl={['kīratan nāmu simarat rahau jab lagu ghaṭi sāsu']}
          en="“Let me keep singing the praise and remembering the Name for as long as there is breath in this body.”"
          cite="Guru Arjan Dev Ji, Bilaval, Ang 818"
        />

        <p>
          A personal report is not evidence for anyone else, and I offer it only as the question this essay tries
          to answer. What is the “something”? Is it in the kirtan, in the listener, or in neither? And is it right
          to say, as I did in the lecture, that simran and kirtan <i>compound</i>, each raising the return on the
          other?
        </p>

        <p>
          In preparing the lecture for publication I checked every line of Gurbani and Bhai Gurdas against the
          Shabad OS database. I read the <i>Mahan Kosh</i> entries, Gobind Singh Mansukhani’s{' '}
          <i>Indian Classical Music and Sikh Kirtan</i> (1982), Beant Singh’s life of Bhai Randhir Singh, and a
          reprinted stanza of Bhai Randhir Singh’s poem <i>Jot Vigās</i>, all in the SikhLibrary corpus. I also
          looked up each academic source. Several Ang and <i>vār</i> numbers in the lecture were wrong. Some of its
          quotations, from articles and interviews I could not trace to a published text, are left out. The
          lecture also relied on books by Pashaura Singh, Arvind-pal Singh Mandair, Kapur Singh and Gurnam Singh
          that I have not been able to check page by page, so I do not quote them. The full list is in the site’s
          verification log.
        </p>

        <h2 id="s1">I. The Word Ras</h2>

        <p>
          The <i>Mahan Kosh</i> traces <K g="ਰਸ">ras</K> to a Sanskrit root meaning “to sound, to taste, to love”
          and gives a long list of senses: the sweetness the tongue tastes, the essence of food that nourishes the
          body, the nectar of a flower, love, water. Its ninth sense is the aesthetic one. In Indian poetics a{' '}
          <i>rasa</i> is the feeling that a poem or a play awakens in the audience, and the classical list has
          nine: love, laughter, pity, fury, heroism, fear, disgust, wonder and peace. Nabha illustrates them, many
          with lines from Gurbani (Nabha, 1930, s.v. ਰਸ). The Gurus knew the whole palette and used it.
        </p>

        <p>
          But Gurbani also speaks of a taste that is not one of the nine. Gobind Singh Mansukhani, in his study of
          Sikh kirtan, puts it this way: the classical theory has nine rasas, “the Gurus added the tenth rasa which
          is called Nam or Amrit rasa,” and although the moods of love, heroism and peace are often found in
          Gurbani, “the key factor is Amrit rasa” (Mansukhani, 1982, p. 52). Guru Ram Das describes it by
          comparison:
        </p>

        <Q
          gu={['ਜਿਤਨੇ ਰਸ ਅਨ ਰਸ ਹਮ ਦੇਖੇ ਸਭ ਤਿਤਨੇ ਫੀਕ ਫੀਕਾਨੇ ॥', 'ਹਰਿ ਕਾ ਨਾਮੁ ਅੰਮ੍ਰਿਤ ਰਸੁ ਚਾਖਿਆ ਮਿਲਿ ਸਤਿਗੁਰ ਮੀਠ ਰਸ ਗਾਨੇ ॥੨॥']}
          tl={['jitane ras an ras ham dekhe sabh titane phīk phīkāne', 'hari kā nāmu amrit rasu chākhiā mili satigur mīṭh ras gāne']}
          en="“All the tastes and other tastes I have tried, every one of them was flat. Meeting the True Guru, I tasted the amrit-taste of the Lord’s Name, sweet as the juice of sugarcane.”"
          cite="Guru Ram Das Ji, Gauri Purbi, Angs 169–170"
        />

        <p>
          The comparison is not between pleasure and duty. It is between two pleasures, and the Name wins on its
          own terms. This is why I resist calling <i>ras</i> simply an “aesthetic” category. The nine rasas belong
          to the performance and fade when it ends. The tenth, Gurbani says, is the taste of the Name itself, and
          it is the reason the music is there.
        </p>

        <h2 id="s2">II. The Tasteless Stone</h2>

        <p>
          If the Name is so sweet, why does simran so often taste of nothing? The lecture answered with a famous
          image from Bhai Gurdas:
        </p>

        <Q
          gu={['ਗੁਰ ਸਿਖੀ ਬਾਰੀਕ ਹੈ ਸਿਲ ਚਟਣੁ ਫਿਕੀ ।', 'ਤ੍ਰਿਖੀ ਖੰਡੇ ਧਾਰ ਹੈ ਉਹੁ ਵਾਲਹੁ ਨਿਕੀ ।']}
          tl={['gur sikhī bārīk hai sil chaṭaṇu phikī', 'trikhī khanḍe dhār hai uhu vālahu nikī']}
          en="“The Guru’s Sikhi is subtle, like licking a tasteless stone. It is sharper than a sword’s edge and finer than a hair.”"
          cite="Bhai Gurdas, Var 9, Pauri 2"
        />

        <p>
          The lecture placed this line at Var 1, Pauri 2; it is Var 9. It read the stone as the first stage of
          simran: the beginner repeats the Name, the mind wanders, and there is no taste yet. That is a fair use of
          the image, and every practitioner will recognise it. But Bhai Gurdas returns to the stone again and
          again, and he does something more surprising with it. The same image appears in the <i>vār</i> of
          Satta and Balwand in the Guru Granth Sahib, where Guru Angad’s obedience is described as licking “the
          unsalted stone of yoga” (Ang 966). Bhai Gurdas uses it at least five times, and twice he turns it inside
          out:
        </p>

        <Q
          gu={['ਸਿਲ ਅਲੂਣੀ ਚਟਣੀ ਲਖ ਅੰਮ੍ਰਿਤ ਪੇਲਾ ।੧੪।']}
          tl={['sil alūṇī chaṭaṇī lakh amrit pelā']}
          en="“Licking the unsalted stone surpasses a hundred thousand nectars.”"
          cite="Bhai Gurdas, Var 13, Pauri 14"
        />

        <Q
          gu={['ਸਿਲਾ ਅਲੂਣੀ ਚਟਣੀ ਸਾਦਿ ਨ ਪੁਜੈ ਲਖ ਲਖ ਮੇਵਾ ।']}
          tl={['silā alūṇī chaṭaṇī sādi na pujai lakh lakh mevā']}
          en="“Licking the unsalted stone: millions of fruits cannot match its taste.”"
          cite="Bhai Gurdas, Var 28, Pauri 4"
        />

        <p>
          The tasteless stone is not only the beginning, to be left behind when the taste arrives. It is the
          discipline itself, and Bhai Gurdas says it is sweeter than everything sweet. The beginner and the
          adept lick the same stone. What changes is the tongue. This is a sharper claim than the lecture made,
          and it will matter when we come to the idea of compounding.
        </p>

        <h2 id="s3">III. Sound, Attention and the Refrain</h2>

        <p>
          The Guru Granth Sahib is arranged by <K g="ਰਾਗ">rāg</K>. Most of its hymns sit under the name of a
          melodic mode, and many carry further musical directions. Guru Arjan blesses the modes themselves in a{' '}
          <i>salok</i> of the Ramkali <i>vār</i>:
        </p>

        <Q
          gu={['ਧੰਨੁ ਸੁ ਰਾਗ ਸੁਰੰਗੜੇ ਆਲਾਪਤ ਸਭ ਤਿਖ ਜਾਇ ॥', 'ਧੰਨੁ ਸੁ ਜੰਤ ਸੁਹਾਵੜੇ ਜੋ ਗੁਰਮੁਖਿ ਜਪਦੇ ਨਾਉ ॥']}
          tl={['dhannu su rāg surangaṛe ālāpat sabh tikh jāi', 'dhannu su jant suhāvaṛe jo guramukhi japade nāu']}
          en="“Blessed are those beautiful ragas; singing them, all thirst departs. Blessed are those beautiful beings who, facing the Guru, repeat the Name.”"
          cite="Guru Arjan Dev Ji, Ramkali ki Var, Ang 958"
        />

        <p>
          The two lines belong together. The rāg quenches thirst, and those who repeat the Name are blessed. A
          raga without simran is beautiful music; simran gives the thirst that the raga answers. In another{' '}
          <i>salok</i> Guru Arjan plays on the name of a raga: “In Sorath, drink that taste which never goes flat”
          (Ang 1425).
        </p>

        <p>
          What connects the sound to the taste? Guru Nanak names it in Ramkali:
        </p>

        <Q
          gu={['ਧੁਨਿ ਮਹਿ ਧਿਆਨੁ ਧਿਆਨ ਮਹਿ ਜਾਨਿਆ ਗੁਰਮੁਖਿ ਅਕਥ ਕਹਾਨੀ ॥੩॥']}
          tl={['dhuni mahi dhiānu dhiān mahi jāniā guramukhi akath kahānī']}
          en="“Attention within the sound, and knowing within the attention: facing the Guru, one tells the untellable story.”"
          cite="Guru Nanak Dev Ji, Ramkali, Ang 879"
        />

        <p>
          The verse joins three things: sound (<i>dhuni</i>), attention (<i>dhiān</i>) and knowing. In kirtan the
          attention is held inside the sound, and in that attention something is known that cannot be said. The
          Sikh word for this attention is <K g="ਸੁਰਤਿ">surati</K>. Bhai Baldeep Singh, a kirtan teacher in the
          oral lineage, argues that four elements are essential to kirtan: rāg, tāl, shabad, and{' '}
          <i>avadhānu</i> or <i>surat</i>, attention (Baldeep Singh, 2011). The fourth is the one an audience
          cannot hear and the one the taste depends on.
        </p>

        <p>
          The structure of the shabad itself trains this attention. Most shabads carry a <K g="ਰਹਾਉ">rahāu</K>{' '}
          line. The <i>Mahan Kosh</i> explains that in the Guru Granth Sahib <i>rahāu</i> means the{' '}
          <i>ṭek</i> or <i>sthāī</i>, “the line which, in singing, is used again and again after each verse”
          (Nabha, 1930, s.v. ਰਹਾਉ). The kirtani returns to it after every verse, and the listener returns with
          them. Each return is a small act of remembrance, brought back to the centre of the hymn. The lecture
          gave “ਸਾਚਾ ਨਾਮੁ ਮੇਰਾ ਆਧਾਰੋ” as the <i>rahāu</i> of <i>Anand Sāhib</i>. That line opens the fourth stanza
          of the <i>Anand</i> (Ang 917), but the <i>Anand</i> has no <i>rahāu</i>; the example does not hold,
          though the principle does.
        </p>

        <p>
          Gurminder Kaur Bhogal, a music theorist, describes how kirtan “prepares listeners to receive sound” in a
          way that attends to its aesthetic, bodily and metaphysical dimensions at once. Drawing on an essay by
          Bhai Vir Singh, she describes “a circular process of listening where struck sound sublates into
          unstruck sound” (Bhogal, 2026, abstract). The <i>struck</i> sound is the voice and the instrument; the{' '}
          <i>unstruck</i>, <i>anahad</i>, is the inner sound Gurbani speaks of. Guru Ram Das gives the same
          movement in the language of the body: “the nine doors are flat; the amrit-taste trickles through the
          tenth” (Ang 1323).
        </p>

        <h2 id="s4">IV. Kirtan as Food</h2>

        <p>
          Gurbani’s most persistent image for kirtan is food. In the second <i>ashtapadī</i> of Gauri, Guru Arjan
          describes those in whose hearts the Lord has placed the mantra:
        </p>

        <Q
          gu={['ਅਖੰਡ ਕੀਰਤਨੁ ਤਿਨਿ ਭੋਜਨੁ ਚੂਰਾ ॥', 'ਕਹੁ ਨਾਨਕ ਜਿਸੁ ਸਤਿਗੁਰੁ ਪੂਰਾ ॥੮॥੨॥']}
          tl={['akhanḍ kīratanu tini bhojanu chūrā', 'kahu nānak jisu satiguru pūrā']}
          en="“Unbroken kirtan is their food and their sweet bread; says Nanak, this is one who has the perfect True Guru.”"
          cite="Guru Arjan Dev Ji, Gauri, Ang 236"
        />

        <p>
          <i>Chūrā</i> is <i>chūrmā</i>, bread crumbled with ghee and sugar (Nabha, 1930, s.v. ਚੂਰਾ, sense 2): a
          rich, sweet food, not a ration. Kirtan is not medicine taken for its effect. It is a meal that is
          enjoyed. In Dhanasari, Guru Arjan closes a shabad with the same thought:
        </p>

        <Q
          gu={['ਹਰਿ ਧਨੁ ਸੰਚਨੁ ਹਰਿ ਨਾਮੁ ਭੋਜਨੁ ਇਹੁ ਨਾਨਕ ਕੀਨੋ ਚੋਲੑਾ ॥੪॥੮॥']}
          tl={['hari dhanu sanchanu hari nāmu bhojanu ihu nānak kīno cholhā']}
          en="“Gathering the wealth of the Lord, and the Lord’s Name for food: this, Nanak, I have made my feast.”"
          cite="Guru Arjan Dev Ji, Dhanasari, Ang 672"
        />

        <p>
          The lecture translated <i>cholhā</i> as “robe.” The <i>Mahan Kosh</i> gives it as a rich, tasty meal,
          and records the tradition that a woman brought such a meal to Guru Arjan at a village in Amritsar
          district, which took the name Cholha from this shabad (Nabha, 1930, s.v. ਚੋਲ੍ਹਾ). The point of the line
          is that the Name is the feast.
        </p>

        <h2 id="s5">V. A Modern Witness: Bhai Randhir Singh</h2>

        <p>
          No modern Sikh is more closely tied to the idea of kirtan as food than Bhai Randhir Singh. His life is
          told by Beant Singh in a short biography published by the Akhand Kirtani Jatha (B. Singh, 1978/2012).
          He was born on 7 July 1878 at Narangwal, in Ludhiana district, studied in Lahore, and took amrit on 14
          June 1903. He joined the Ghadar rising planned for 19 February 1915, was arrested, and spent the
          following years in prisons at Multan, Hazaribagh, Rajahmundry and Nagpur. Beant Singh records long
          hunger strikes and dark cells “day and night,” where he was not allowed to speak to any prisoner. He was
          released from Lahore Central Jail on 4 October 1930, “after a separation of sixteen long years,” and
          died on 16 April 1961 (B. Singh, 1978/2012, pp. 5–14).
        </p>

        <p>
          His most lasting legacy is a style of kirtan. The community of devotees that gathered around him, the
          Akhand Kirtani Jatha, holds long, often all-night programmes of unbroken kirtan. Inderjit Kaur, an
          ethnomusicologist, treats the “AKJ style” as one of the three main contemporary genres of{' '}
          <i>sabad kīrtan</i>, alongside the classical and the “light” styles (Kaur, 2024, 2026). Beant Singh
          attributes its spread to “the intense asceticism of his time in jail” (B. Singh, 1978/2012, p. 15).
        </p>

        <p>
          Bhai Randhir Singh was also a poet. A stanza of his long poem <i>Jot Vigās</i> was reprinted in the
          Sikh monthly <i>Sūrā</i> in June 1995, and it describes the work of the early morning:
        </p>

        <Q
          gu={['ਅੰਮ੍ਰਿਤ ਵੇਲੜਾ ਬਿਰਤੀਆਂ ਜੋੜਨੇ ਦਾ,', 'ਦੇਨਾ ਵੇਲ੍ਹ ਨ ਸੁਰਤਿ ਬਿਸਕੋਲ੍ਹਆਂ ਦਾ।', 'ਖਿਸਕੇ ਸੁਰਤਿ ਨਾ ਸ਼ਬਦ ਲਿਵਤਾਰ ਵਿਚੋਂ,', 'ਰਸ ਵਿਰੋਲਣਾ ਅਮੀ ਮਿਸਟੋਲ੍ਹਆਂ ਦਾ।']}
          tl={['amrit velaṛā biratīāṅ joṛane dā', 'denā velh na surati biskolhiāṅ dā', 'khisake surati nā shabad livatār vichoṅ', 'ras virolaṇā amī misṭolhiāṅ dā']}
          en="“The ambrosial hour is for joining the mind’s scattered turnings; give no leisure to the attention that slips. Let attention not slide from the unbroken thread of the Word: this is the time to churn the taste of sweet nectar.”"
          cite="Bhai Randhir Singh, Jot Vigās, stanza 34, as reprinted in Sūrā (June 1995)"
        />

        <p>
          The key verb is <i>virolaṇā</i>, to churn. Taste here is not simply given; it is churned, the way butter
          is churned from milk, by keeping the attention on the thread of the Word. The stanza gives the same
          recipe as Guru Nanak’s verse on sound and attention, in the language of a Punjabi kitchen. In another
          essay I discuss Bhai Randhir Singh’s diagnosis of a fellow prisoner: “there is love, there is longing,
          but alas, no taste” (Kartar Singh, 1975, p. 2). For him the difference between devotion and taste was
          real, and it was the difference that practice makes.
        </p>

        <h2 id="s6">VI. Does the Taste Compound?</h2>

        <p>
          The lecture’s central proposal was that simran and kirtan compound like interest. Each session of
          simran enlarges the capacity to taste; each taste in kirtan increases the desire for simran; so the next
          session begins from a higher base. It proposed seven stages, from the tasteless stone to the point
          where the inner sound is heard without any outer kirtan. The model is the lecture’s own, built from
          experience and from Bhai Randhir Singh’s writings. It is not stated in Gurbani, and it should be held as
          a hypothesis.
        </p>

        <p>
          Some of it can be checked against what is known about music and the mind. One study using brain imaging
          found that emotion-related and reward regions of the brain were “significantly more active for familiar
          relative to unfamiliar music,” and concluded that familiarity “seems to be a crucial factor in making
          the listeners emotionally engaged” (Pereira et al., 2011). On this account, part of what a long-time
          listener tastes in kirtan is the pleasure of recognition: the shabad, the refrain and the melodies have
          become their own. That is a real compounding effect, and it predicts exactly the experience I described
          in the introduction.
        </p>

        <p>
          Kirtan is also sung together. A study following adult-education classes over seven months found that
          people in singing classes bonded with each other much faster than people in craft or writing classes,
          an “ice-breaker effect” of singing (Pearce et al., 2015). A review of the evidence proposes two
          mechanisms for this: “self-other merging” when people move and sound in time together, and the release
          of endorphins during rhythmic group activity (Tarr et al., 2014). These findings fit Guru Ram Das’s
          longing for the company of those who remember: “let me be the servant of the Guru’s Sikhs, who
          meditate on the Lord night and day” (Ang 493). Taste is partly shared, and a sangat that sings together
          tastes more than any one of its members alone.
        </p>

        <p>
          What the research cannot reach is the claim Gurbani actually makes. Familiarity can wear off; music
          heard too often goes stale. Gurbani says the opposite of the Name:
        </p>

        <Q
          gu={['ਗੁਰਮੁਖਿ ਸਾਲਾਹਨਿ ਸੇ ਸਾਦੁ ਪਾਇਨਿ ਮੀਠਾ ਅੰਮ੍ਰਿਤੁ ਸਾਰੁ ॥', 'ਸਦਾ ਮੀਠਾ ਕਦੇ ਨ ਫੀਕਾ ਗੁਰਸਬਦੀ ਵੀਚਾਰੁ ॥੨॥']}
          tl={['guramukhi sālāhani se sādu pāini mīṭhā amritu sāru', 'sadā mīṭhā kade na phīkā gurasabadī vīchāru']}
          en="“Those who praise, facing the Guru, find the taste: the sweet, excellent amrit. It is always sweet and never goes flat; reflect on it through the Guru’s Word.”"
          cite="Guru Amar Das Ji, Prabhati, Ang 1333"
        />

        <p>
          This is where Bhai Gurdas’s stone helps. If the taste were only the pleasure of familiarity, it would
          rise and then fade. Bhai Gurdas says the stone itself, tasteless as it is, outweighs every nectar. The
          growth, on this reading, is not a balance that rises while the stone stays the same. It is the tongue
          that changes: the attention becomes able to taste what was always there. “Compounding” is a useful
          picture of how the practices feed each other. “Widening” may be the better word for what happens to the
          person.
        </p>

        <h2 id="s7">VII. Kirtan Today: Disputes and Voices</h2>

        <p>
          If taste depends on the kirtani’s attention and not only their skill, then questions follow about how
          kirtan is taught and paid for. Guru Arjan names the true kirtani in Ramkali: one who sings the Lord’s
          praises and “leaves behind the business and self-interest of maya” (Ang 885). The lecture drew on
          articles by a companion of Bhai Randhir Singh criticising professional kirtan and the post-1960 habit of
          long collective “Vāhigurū” recitation within kirtan programmes. I could not trace those articles to a
          published text I could read, so I do not quote them, but the debate is real.
        </p>

        <p>
          Scholars have entered it from several sides. Nirinjan Kaur Khalsa argues that modern reformers have
          tried to codify one “homogeneous ‘Gurmat Sangeet’ genre,” privileging written sources and “erasing the
          memory of operative practices passed down orally since the time of the Sikh Gurus” (Khalsa, 2012,
          abstract). Bhai Baldeep Singh likewise argues that much of the oral pedagogy has been lost, leaving “an
          apparent hermeneutic chaos” (Baldeep Singh, 2011, abstract). Gurminder Kaur Bhogal, listening to early
          recordings by women kirtanis such as Bibi Jaswant Kaur and Surinder Kaur, shows how they evoked{' '}
          <i>rasa</i> in their kirtan, and raises “the contentious issue of whether raag is one of several
          techniques” through which the Gurus’ words may join with music (Bhogal, 2016, abstract).
        </p>

        <p>
          These studies do not settle what kirtan should sound like. They do show that the question of taste
          cannot be answered by technique alone. Raga, rhythm and voice are the vessel. Whether the taste comes
          through depends on something the tradition calls <i>surati</i>, and that is not taught by notation.
        </p>

        <h2 id="s8">VIII. Conclusion</h2>

        <p>
          <i>Ras</i> is a small word with a large range: the sweetness on the tongue, the nine moods of poetry, and
          in Gurbani the taste of the Name, beside which every other taste is flat. Kirtan joins sound, a refrain
          that keeps returning to the centre, and an attention held inside the sound, and Gurbani promises that
          in that attention something is tasted that cannot be told.
        </p>

        <p>
          Part of the deepening that practitioners report can be explained: familiar music engages us more, and
          singing together binds people quickly. Part of it cannot, because Gurbani claims a taste that never goes
          flat. Bhai Gurdas’s stone holds the two together. The discipline is tasteless, and it is sweeter than
          a hundred thousand nectars. Simran and kirtan do feed each other. What grows is not the stone but the
          one who tastes it.
        </p>

        <h2 id="refs">References</h2>

        <div className="refs">
          <p>
            Baldeep Singh. (2011). What is kīrtan? Observations, interventions and personal reflections.{' '}
            <i>Sikh Formations</i>, <i>7</i>(3), 245–295.{' '}
            <a href="https://doi.org/10.1080/17448727.2011.637382">https://doi.org/10.1080/17448727.2011.637382</a>
          </p>
          <p>
            Bhai Gurdas. (n.d.). <i>Vārāṅ</i>. Text verified against Shabad OS (2022).
          </p>
          <p>
            Bhogal, G. K. (2016). Listening to female voices in Sikh kirtan. <i>Sikh Formations</i>,{' '}
            <i>13</i>(1–2), 48–77.{' '}
            <a href="https://doi.org/10.1080/17448727.2016.1147183">https://doi.org/10.1080/17448727.2016.1147183</a>
          </p>
          <p>
            Bhogal, G. K. (2026). Listening beyond music through Sikh music theory. <i>Music Theory Spectrum</i>.
            Advance online publication.{' '}
            <a href="https://doi.org/10.1093/mts/mtag048">https://doi.org/10.1093/mts/mtag048</a>
          </p>
          <p>
            Kartar Singh. (1975). <i>Ammrit kee hain?</i> (Balbir Singh, Ed.; 2nd ed.). Text consulted in the
            SikhLibrary corpus.{' '}
            <a href="https://huggingface.co/datasets/jsdosanj/SikhLibrary">
              https://huggingface.co/datasets/jsdosanj/SikhLibrary
            </a>
          </p>
          <p>
            Kaur, I. N. (2024). Sacred song, food, and the affective embodied experience of non-othering in the
            Sikh tradition. In <i>Music and dance as everyday South Asia</i> (pp. 229–242). Oxford University
            Press.{' '}
            <a href="https://doi.org/10.1093/oso/9780197566237.003.0015">
              https://doi.org/10.1093/oso/9780197566237.003.0015
            </a>
          </p>
          <p>
            Kaur, I. N. (2026). Sabad kīrtan and its intersensorial ecology of rhythms. In <i>Sensational
            rhythms of the ineffable</i> (pp. 21–50). Oxford University Press.{' '}
            <a href="https://doi.org/10.1093/oso/9780197538982.003.0002">
              https://doi.org/10.1093/oso/9780197538982.003.0002
            </a>
          </p>
          <p>
            Khalsa, N. K. (2012). Gurbani kirtan renaissance: Reviving musical memory, reforming Sikh identity.{' '}
            <i>Sikh Formations</i>, <i>8</i>(2), 199–229.{' '}
            <a href="https://doi.org/10.1080/17448727.2012.720751">https://doi.org/10.1080/17448727.2012.720751</a>
          </p>
          <p>
            Mansukhani, G. S. (1982). <i>Indian classical music and Sikh kirtan</i>. Text consulted in the
            SikhLibrary corpus; page numbers are those of the corpus.{' '}
            <a href="https://huggingface.co/datasets/jsdosanj/SikhLibrary">
              https://huggingface.co/datasets/jsdosanj/SikhLibrary
            </a>
          </p>
          <p>
            Nabha, K. S. (1930). <i>Gurushabad ratanakar mahan kosh</i>. Digital edition.{' '}
            <a href="https://sikhi.io/dictionary">https://sikhi.io/dictionary</a>
          </p>
          <p>
            Pearce, E., Launay, J., &amp; Dunbar, R. I. M. (2015). The ice-breaker effect: Singing mediates fast
            social bonding. <i>Royal Society Open Science</i>, <i>2</i>(10), 150221.{' '}
            <a href="https://doi.org/10.1098/rsos.150221">https://doi.org/10.1098/rsos.150221</a>
          </p>
          <p>
            Pereira, C. S., Teixeira, J., Figueiredo, P., Xavier, J., Castro, S. L., &amp; Brattico, E. (2011).
            Music and emotions in the brain: Familiarity matters. <i>PLoS ONE</i>, <i>6</i>(11), e27241.{' '}
            <a href="https://doi.org/10.1371/journal.pone.0027241">https://doi.org/10.1371/journal.pone.0027241</a>
          </p>
          <p>
            Randhir Singh. (1995, June). <i>Jot vigās</i>, stanza 34. Reprinted in <i>Sūrā</i>. Text consulted in
            the SikhLibrary corpus (“Bhai Randhir Singh jee di keertan shally”).
          </p>
          <p>
            Shabad OS. (2022). <i>Shabad OS database</i> (Version 4.8.7) [Data set].{' '}
            <a href="https://github.com/shabados/database">https://github.com/shabados/database</a>
          </p>
          <p>
            Singh, B. (2012). <i>Bhai Sahib Bhai Randhir Singh Ji: Jīvan te gurmat sāhit</i> (4th ed.; 1st ed.
            1978). Akhand Kirtani Jatha, Delhi. Text consulted in the SikhLibrary corpus.
          </p>
          <p><i>Sri Guru Granth Sahib</i>. (n.d.). Shiromani Gurdwara Parbandhak Committee.</p>
          <p>
            Tarr, B., Launay, J., &amp; Dunbar, R. I. M. (2014). Music and social bonding: “Self-other” merging
            and neurohormonal mechanisms. <i>Frontiers in Psychology</i>, <i>5</i>, 1096.{' '}
            <a href="https://doi.org/10.3389/fpsyg.2014.01096">https://doi.org/10.3389/fpsyg.2014.01096</a>
          </p>
        </div>

        <p className="mt-10 type-footnote text-ink-600">
          © 2026 Jasvant Singh Dosanjh. Gurbani text follows the standard SGPC edition, verified against Shabad
          OS. Translations of Gurbani, the <i>Mahan Kosh</i> and <i>Jot Vigās</i> are the author’s own.
        </p>
      </EssayShell>
    </>
  );
}
