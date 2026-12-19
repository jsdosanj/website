import { Fragment } from 'react';
import EssayShell from '@/components/EssayShell';
import JsonLd from '@/components/JsonLd';
import { Contents, K, KeyTerms, Q } from '@/components/Scripture';
import { pageGraph, pageMetadata, postingGraph, type PageDescriptor } from '@/lib/site-metadata';
import { categoryById, essayBySlug } from '../essays';

const SLUG = 'the-nectar-within';
const essay = essayBySlug(SLUG)!;

const page: PageDescriptor = {
  path: `/blog/${SLUG}`,
  ogSlug: `blog-${SLUG}`,
  title: `${essay.title}: Amrit in Gurbani and in Khande dī Pāhul`,
  description:
    'What Gurbani means by amrit, the nectar of immortality: the Puranic myth it sets aside, the Word and the Name it puts in its place, the claim that the nectar is already inside, the dyer’s image of pāh, the history of charan pāhul and khande dī pāhul, the ceremony as the Rehat Maryada gives it, and the question of how ritual and grace fit together.',
  keywords: [
    'amrit', 'amrit sanchar', 'khande di pahul', 'pahul', 'charan pahul', 'Panj Pyare', 'Khalsa', 'Vaisakhi 1699',
    'Sikh Rehat Maryada', 'Katha Praman Sagar', 'Mahan Kosh', 'Bhai Randhir Singh', 'Gurbani', 'Sikh studies',
  ],
};

const base = pageMetadata(page);
export const metadata = { ...base, openGraph: { ...base.openGraph, type: 'article' as const, publishedTime: essay.published, modifiedTime: essay.published, authors: ['Jasvant Singh Dosanjh'], section: 'Research', tags: page.keywords } };

/** Figure 1: four senses of amrit and where each is taught. */
const senses: { name: string; g: string; t: string; src: string }[] = [
  { name: 'The nectar of the gods', g: 'ਸੁਧਾ', t: 'A drink churned from the ocean that keeps the gods from dying.', src: 'Purāṇas; retold and set aside in Katha Praman Sagar, p. 72' },
  { name: 'The Word and the Name', g: 'ਸਬਦੁ · ਨਾਮੁ', t: 'The only nectar Gurbani recognises: the Guru’s Word, and the Name it carries.', src: 'Angs 644, 1238, 982' },
  { name: 'The taste within', g: 'ਅੰਮ੍ਰਿਤ ਰਸੁ', t: 'The felt sweetness of the Name, already placed inside the body.', src: 'Angs 598, 951, 657' },
  { name: 'The water of initiation', g: 'ਖੰਡੇ ਦੀ ਪਾਹੁਲ', t: 'Water and sugar stirred with a khanda while five banis are read, given by five Sikhs.', src: 'Sikh Rehat Maryada (1945); Mahan Kosh s.v. ਅਮ੍ਰਿਤ, sense 2' },
];

const contents: [string, string][] = [
  ['intro', 'Introduction'],
  ['s1', 'I. The word and the myth'],
  ['s2', 'II. One nectar: the Word'],
  ['s3', 'III. The nectar inside the vessel'],
  ['s4', 'IV. Pāh: the dyer’s mordant'],
  ['s5', 'V. From charan pāhul to khande dī pāhul'],
  ['s6', 'VI. The ceremony as the Panth gives it'],
  ['s7', 'VII. The taste that cannot be told'],
  ['s8', 'VIII. Ceremony and grace'],
  ['s9', 'IX. Conclusion'],
  ['refs', 'References'],
];

const terms: [string, string, React.ReactNode][] = [
  ['ਅੰਮ੍ਰਿਤ', 'amrit', 'Literally “not-dead” (Sanskrit a-mṛta): the nectar of immortality. In Gurbani, the Word and the Name.'],
  ['ਪਾਹੁਲ', 'pāhul', 'Initiation water. Nabha derives it from pāh, the mordant that fixes dye.'],
  ['ਪਾਹ', 'pāh', 'A mordant such as alum, applied to cloth so that colour will take.'],
  ['ਚਰਣ ਪਾਹੁਲ', 'charan pāhul', 'Initiation by water that had touched the Guru’s feet, used before 1699.'],
  ['ਖੰਡੇ ਦੀ ਪਾਹੁਲ', 'khande dī pāhul', 'Initiation by water stirred with a double-edged sword, begun at Vaisakhi 1699.'],
  ['ਪੰਜ ਪਿਆਰੇ', 'panj piāre', 'The Cherished Five: the five Sikhs who prepare and give amrit.'],
  ['ਬਾਟਾ', 'bāṭā', 'The iron bowl in which amrit is prepared.'],
  ['ਰਸ', 'ras', 'Taste, savour: the felt sweetness of the Name.'],
  ['ਨਦਰਿ', 'nadari', 'The gracious glance of the One: grace.'],
];

export default function Post() {
  const posting = postingGraph({
    path: page.path,
    ogSlug: `blog-${SLUG}`,
    title: `${essay.title}: Amrit in Gurbani and in Khande dī Pāhul`,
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
              <i>Amrit</i> means “not-dead.” In Indian myth it is the drink that keeps the gods alive. In Sikh life
              it names two things at once: the Word of the Guru, and the water of initiation given by five Sikhs.
              This essay asks how the two are related. I read the word through the <i>Mahan Kosh</i> and Giani Mal
              Singh’s <i>Katha Praman Sagar</i>, then follow it through the Guru Granth Sahib, where the nectar is
              the Word and is said to be inside every body already.
            </p>
            <p className="!mb-0">
              I then turn to history: the older initiation by the Guru’s foot-water, the Vaisakhi of 1699 as recent
              historians read it, and the ceremony as the Sikh Rehat Maryada lays it down. Guru Nanak’s image of the
              mordant, <i>pāh</i>, which fixes dye to cloth, offers a way to hold the two senses together. The
              ceremony prepares the vessel; the colour is the Name. I argue that Gurbani keeps grace above both. The
              nectar is given, not taken.
            </p>
          </div>
          <div className="text-center order-first" role="img" aria-label="The word amrit, nectar, in Gurmukhi">
            <p className="gurmukhi !m-0 text-navy-900 text-[clamp(4.5rem,12vw,7.5rem)] leading-[1.15] font-medium" aria-hidden="true">
              <span className="text-kesari-700">ਅੰਮ੍ਰਿਤ</span>
            </p>
            <p className="!m-0 type-footnote text-ink-600" aria-hidden="true">
              amrit: the deathless nectar
            </p>
          </div>
        </div>

        <figure className="my-10 border-t-2 border-kesari-500">
          <figcaption className="mt-3 mb-4 type-subhead text-ink-600">
            Figure 1. Four senses of <i>amrit</i>, and where each is taught. Gurbani accepts the second and third,
            and sets the first aside. The fourth is the Khalsa’s rite.
          </figcaption>
          <div className="grid sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_11rem] border-t border-navy-800/12 text-[0.92rem] leading-snug">
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Sense</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">What it is</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900 bg-paper-200">Where taught</div>
            {senses.map((s, i) => (
              <Fragment key={s.name}>
                <div className="pt-4 sm:p-3 sm:border-b border-navy-800/12">
                  <span className="text-kesari-700 font-semibold mr-1">{i + 1}. {s.name}</span>{' '}
                  <b className="gurmukhi font-medium text-navy-900" lang="pa">{s.g}</b>
                </div>
                <div className="p-3 sm:border-b border-navy-800/12 text-ink-800">{s.t}</div>
                <div className="p-3 border-b border-navy-800/12 text-ink-800 bg-paper-200">{s.src}</div>
              </Fragment>
            ))}
          </div>
        </figure>

        <Contents items={contents} />

        <KeyTerms terms={terms} />

        <h2 id="intro">Introduction</h2>

        <p>
          Nearly every culture has a story about a drink that defeats death. In Mesopotamia Gilgamesh searches for
          a plant of life. The Greek gods drink nectar and eat ambrosia, and Persian poetry remembers the{' '}
          <i>āb-e ḥayāt</i>, the water of life that Alexander sought and never found. In India it is{' '}
          <K g="ਅੰਮ੍ਰਿਤ">amrit</K>, churned from the ocean by gods and demons together. Guru Amar Das names the
          old search in the <i>Anand</i>, and then says where it ends:
        </p>

        <Q
          gu={['ਸੁਰਿ ਨਰ ਮੁਨਿ ਜਨ ਅੰਮ੍ਰਿਤੁ ਖੋਜਦੇ ਸੁ ਅੰਮ੍ਰਿਤੁ ਗੁਰ ਤੇ ਪਾਇਆ ॥', 'ਪਾਇਆ ਅੰਮ੍ਰਿਤੁ ਗੁਰਿ ਕ੍ਰਿਪਾ ਕੀਨੀ ਸਚਾ ਮਨਿ ਵਸਾਇਆ ॥']}
          tl={['suri nar muni jan amrit khojade su amrit gur te pāiā', 'pāiā amrit guri kripā kīnī sachā mani vasāiā']}
          en="“Gods, people and silent sages search for amrit; that amrit is found from the Guru. Amrit is found when the Guru shows grace, and the True One comes to live in the mind.”"
          cite="Guru Amar Das Ji, Ramkali, Anand, Ang 918"
        />

        <p>
          The verse holds the whole argument of this essay in two lines. Everyone is looking. The thing they are
          looking for comes from the Guru. It comes by grace. And what it is, in the end, is the True One living
          in the mind. It is not a substance at all.
        </p>

        <p>
          Yet Sikhs also use the word for something you can see and drink: the sweetened water, stirred with a
          double-edged sword, that is given at the initiation ceremony called <i>amrit sanchār</i> or{' '}
          <K g="ਖੰਡੇ ਦੀ ਪਾਹੁਲ">khande dī pāhul</K>. How do the two senses fit? Is the ceremony the nectar, or a
          door to it, or a sign of it? Sikhs have answered in different ways, and the answers matter for how they
          treat one another.
        </p>

        <p>
          The essay is based on a lecture I gave on amrit. In preparing it for publication I checked every line of
          Gurbani against the Shabad OS database. I read the amrit chapter of <i>Katha Praman Sagar</i> (M. Singh,
          2010, pp. 72–79), the <i>Mahan Kosh</i> entries, the Sikh Rehat Maryada and the tract{' '}
          <i>Ammrit kee hain?</i>, and I looked up each academic source. Many Ang numbers in the lecture were
          wrong, and some lines were credited to the wrong Guru. Several historical claims went beyond what the
          sources say. Corrections are made silently in the text below; the full list is in the site’s
          verification log.
        </p>

        <h2 id="s1">I. The Word and the Myth</h2>

        <p>
          Bhai Kahn Singh Nabha’s <i>Mahan Kosh</i> (1930), the great Punjabi encyclopaedia, gives sixteen senses
          for <span className="gurmukhi" lang="pa">ਅਮ੍ਰਿਤ</span>. The first is the Sanskrit one: a drink “by whose
          effect death does not happen.” The second is the Sikh one: “the amrit-water bestowed by the Tenth Master,
          which is given at the time of becoming a Singh.” The rest are ordinary uses: water, ghee, milk, wealth,
          liberation, sweet food, medicine, and “the self” (Nabha, 1930, s.v. ਅਮ੍ਰਿਤ). The range is a warning. When
          Gurbani says amrit, we have to ask which sense is meant.
        </p>

        <p>
          Giani Mal Singh’s <i>Katha Praman Sagar</i>, a handbook of proofs for Sikh preachers, opens its amrit
          chapter with the old myth. Gods and demons churn the ocean; fourteen jewels come out, amrit among them;
          Vishnu, in the form of the enchantress Mohini, gives the amrit to the gods. A demon named Rāhu slips into
          the gods’ row and drinks. The sun and the moon tell Vishnu, who cuts off his head, and Rāhu and Ketu
          have chased the sun and moon ever since. Then Mal Singh stops and adds a sentence that matters more than
          the story: “This mythological episode is given here only for information; it has no connection with
          Gurmat” (M. Singh, 2010, p. 72).
        </p>

        <p>
          That sentence is faithful to Gurbani. The Gurus use the old word but not the old story. Guru Arjan, in{' '}
          <i>Sukhmani</i>, keeps the promise of the myth, that whoever drinks will not die, but moves the drink:
        </p>

        <Q
          gu={['ਇਹੁ ਹਰਿ ਰਸੁ ਪਾਵੈ ਜਨੁ ਕੋਇ ॥', 'ਅੰਮ੍ਰਿਤੁ ਪੀਵੈ ਅਮਰੁ ਸੋ ਹੋਇ ॥']}
          tl={['ihu hari ras pāvai jan koi', 'amrit pīvai amar so hoi']}
          en="“Rare is the one who finds this taste of the Lord. Whoever drinks this amrit becomes deathless.”"
          cite="Guru Arjan Dev Ji, Gauri Sukhmani, Ang 287"
        />

        <p>
          “This” amrit is the <i>hari ras</i>, the taste of the Lord. The drink that defeats death is not in a jar
          at the bottom of the sea. Mal Singh opens his chapter with exactly this verse, before he tells the myth
          and sets it aside (M. Singh, 2010, p. 72).
        </p>

        <h2 id="s2">II. One Nectar: the Word</h2>

        <p>
          If amrit is not the gods’ drink, what is it? Gurbani answers more than once, and plainly. Guru Amar Das,
          in Sorath:
        </p>

        <Q
          gu={['ਅੰਮ੍ਰਿਤੁ ਏਕੋ ਸਬਦੁ ਹੈ ਨਾਨਕ ਗੁਰਮੁਖਿ ਪਾਇਆ ॥੨॥']}
          tl={['amrit eko sabad hai nānak guramukhi pāiā']}
          en="“The one amrit is the Word, Nanak; the Guru-facing find it.”"
          cite="Guru Amar Das Ji, Sorath ki Var, Ang 644"
        />

        <p>
          Guru Angad says the same thing with a sharper edge. There is one amrit, and only one, and it is found in
          the mind:
        </p>

        <Q
          gu={['ਨਾਨਕ ਅੰਮ੍ਰਿਤੁ ਏਕੁ ਹੈ ਦੂਜਾ ਅੰਮ੍ਰਿਤੁ ਨਾਹਿ ॥', 'ਨਾਨਕ ਅੰਮ੍ਰਿਤੁ ਮਨੈ ਮਾਹਿ ਪਾਈਐ ਗੁਰ ਪਰਸਾਦਿ ॥']}
          tl={['nānak amrit ek hai dūjā amrit nāhi', 'nānak amrit manai māhi pāīai gur parasādi']}
          en="“Nanak, amrit is one; there is no second amrit. Nanak, amrit is found within the mind, by the Guru’s grace.”"
          cite="Guru Angad Dev Ji, Sarang ki Var, Ang 1238"
        />

        <p>
          The lecture credited these lines to Guru Ram Das, and the slip is a natural one, since they sit in a{' '}
          <i>vār</i> composed by Guru Ram Das. But the <i>salok</i> is headed “Mahalā 2,” Guru Angad, and{' '}
          <i>Katha Praman Sagar</i> labels it correctly (M. Singh, 2010, p. 74). “No second amrit” is a strong
          claim. Read with the line before it, the first amrit is the Name. Whatever else is called amrit, it is
          amrit only by sharing in that.
        </p>

        <p>
          Guru Ram Das then joins the Word, the Guru and the nectar in a single line, which may be the most quoted
          line in Sikh teaching about scripture:
        </p>

        <Q
          gu={['ਬਾਣੀ ਗੁਰੂ ਗੁਰੂ ਹੈ ਬਾਣੀ ਵਿਚਿ ਬਾਣੀ ਅੰਮ੍ਰਿਤੁ ਸਾਰੇ ॥', 'ਗੁਰੁ ਬਾਣੀ ਕਹੈ ਸੇਵਕੁ ਜਨੁ ਮਾਨੈ ਪਰਤਖਿ ਗੁਰੂ ਨਿਸਤਾਰੇ ॥੫॥']}
          tl={['bāṇī gurū gurū hai bāṇī vichi bāṇī amrit sāre', 'guru bāṇī kahai sevak jan mānai paratakhi gurū nisatāre']}
          en="“The Word is the Guru, and the Guru is the Word; all the amrit is within the Word. When the Guru speaks the Word and the servant accepts it, the Guru plainly carries him across.”"
          cite="Guru Ram Das Ji, Nat Narayan, Ang 982"
        />

        <p>
          The second line is easy to skip and should not be. The amrit is in the Word, but the Word does its work
          when the servant <i>accepts</i> it, <i>mānai</i>. Amrit is not a charm that acts on its own. It is
          received. Guru Ram Das says the same in Bihagara, where he calls the Name itself amrit: “The Name of the
          Lord, Har Har, is amrit, my soul; amrit is found through the Guru’s teaching” (Ang 538).
        </p>

        <h2 id="s3">III. The Nectar Inside the Vessel</h2>

        <p>
          If the nectar is the Word and the Name, where is it to be found? Here Gurbani makes its most surprising
          claim. The seeker does not have to go anywhere. Guru Nanak, in Sorath:
        </p>

        <Q
          gu={['ਬਾਹਰਿ ਢੂਢਤ ਬਹੁਤੁ ਦੁਖੁ ਪਾਵਹਿ ਘਰਿ ਅੰਮ੍ਰਿਤੁ ਘਟ ਮਾਹੀ ਜੀਉ ॥ ਰਹਾਉ ॥']}
          tl={['bāhari ḍhūḍhat bahut dukh pāvahi ghari amrit ghaṭ māhī jīu']}
          en="“Searching outside, you suffer greatly; the amrit is at home, within the vessel of the body.”"
          cite="Guru Nanak Dev Ji, Sorath, Ang 598"
        />

        <p>
          <i>Ghaṭ</i> is a pot or vessel; it is also the body. The image is of someone carrying water while dying
          of thirst. Guru Amar Das, in the <i>vār</i> of Ramkali, adds the giver to the picture:
        </p>

        <Q
          gu={['ਜਿਸ ਨੋ ਬਖਸੇ ਤਿਸੁ ਦੇਇ ਆਪਿ ਲਏ ਮਿਲਾਈਐ ॥', 'ਘਟ ਅੰਤਰਿ ਅੰਮ੍ਰਿਤੁ ਰਖਿਓਨੁ ਗੁਰਮੁਖਿ ਕਿਸੈ ਪਿਆਈ ॥੯॥']}
          tl={['jis no bakhase tisu dei āpi lae milāīai', 'ghaṭ antari amrit rakhion guramukhi kisai piāī']}
          en="“To whom the Lord forgives, the Lord gives, and unites with Himself. The Lord has placed amrit inside the vessel; through the Guru, the Lord gives it to some to drink.”"
          cite="Guru Amar Das Ji, Ramkali ki Var, Ang 951"
        />

        <p>
          Two things are true at once in this line. The amrit is already inside everyone; the Lord “has placed” it
          there. And not everyone drinks it; the Lord gives it to “some.” Possession is universal; tasting is not.
          The lecture cited this line as Ang 651, and several other lines a few hundred Angs from their place;
          the corrected references are given here.
        </p>

        <p>
          What separates having from tasting? Guru Amar Das answers in Sri Raag:
        </p>

        <Q
          gu={['ਗੁਰ ਕੇ ਭਾਣੇ ਵਿਚਿ ਅੰਮ੍ਰਿਤੁ ਹੈ ਸਹਜੇ ਪਾਵੈ ਕੋਇ ॥', 'ਜਿਨਾ ਪਰਾਪਤਿ ਤਿਨ ਪੀਆ ਹਉਮੈ ਵਿਚਹੁ ਖੋਇ ॥']}
          tl={['gur ke bhāṇe vichi amrit hai sahaje pāvai koi', 'jinā parāpati tin pīā haumai vichahu khoi']}
          en="“Amrit is in the Guru’s will; some find it with natural ease. Those to whom it is granted drink it, having lost their ego from within.”"
          cite="Guru Amar Das Ji, Sri Raag, Ang 31"
        />

        <p>
          The obstacle is <i>haumai</i>, the self that insists on itself. The nectar does not have to be brought
          in. The ego has to be taken out. Guru Arjan names the treasure in <i>Sukhmani</i>: “The nine treasures
          and amrit are the Name of God” (Ang 293).
        </p>

        <h2 id="s4">IV. Pāh: the Dyer’s Mordant</h2>

        <p>
          So far amrit has been inward: the Word, the Name, the taste inside the vessel. Where does a ceremony
          come in? The lecture answered with an image from Guru Nanak’s <i>Āsā kī Vār</i>, and it is worth
          reading slowly. The lines come at the end of a <i>salok</i> about seeds that will not sprout in a dark
          age:
        </p>

        <Q
          gu={['ਜੇ ਇਕੁ ਹੋਇ ਤ ਉਗਵੈ ਰੁਤੀ ਹੂ ਰੁਤਿ ਹੋਇ ॥', 'ਨਾਨਕ ਪਾਹੈ ਬਾਹਰਾ ਕੋਰੈ ਰੰਗੁ ਨ ਸੋਇ ॥', 'ਭੈ ਵਿਚਿ ਖੁੰਬਿ ਚੜਾਈਐ ਸਰਮੁ ਪਾਹੁ ਤਨਿ ਹੋਇ ॥']}
          tl={['je iku hoi ta ugavai rutī hū ruti hoi', 'nānak pāhai bāharā korai rangu na soi', 'bhai vichi khunbi chaṛāīai saramu pāhu tani hoi']}
          en="“If the seed is whole and the season is right, it sprouts. Nanak, without the mordant, raw cloth does not take the colour. Steep it in awe, and let modesty be the mordant on the body.”"
          cite="Guru Nanak Dev Ji, Asa ki Var, Ang 468"
        />

        <p>
          A dyer cannot simply drop raw cloth into colour. The colour runs out in the first wash. The cloth must
          first be treated with a <K g="ਪਾਹ">pāh</K>, a mordant such as alum, which binds the dye to the fibre.
          The <i>Mahan Kosh</i> gives exactly this sense and cites this line for it (Nabha, 1930, s.v. ਪਾਹ, sense
          3).
        </p>

        <p>
          Nabha then makes a connection the lecture also made. Under <K g="ਪਾਹੁਲ">pāhul</K> he writes that the
          word is <i>pāh-jal</i>, “water that puts a mordant on a person, prepared with a religious mantra,” and,
          in a second sense, “the amrit of the khanda” (Nabha, 1930, s.v. ਪਾਹੁਲ). On this reading the name of the
          Sikh initiation is itself a dyer’s word. The rite is the mordant; the Name is the colour.
        </p>

        <p>
          The image is powerful, and it fits the Gurbani of Section III well. The nectar is already inside, but
          the cloth has to be made ready to hold it. We should be honest, though, about what Guru Nanak’s own
          line says. In Āsā kī Vār the mordant is <i>sharam</i>, modesty or effort (Nabha gives both senses, s.v.
          ਸਰਮ), and the vat is <i>bhai</i>, awe. Guru Nanak is describing an inner discipline. He is not
          describing a ceremony, and the khanda rite did not yet exist. To read the verse as a teaching about{' '}
          <i>khande dī pāhul</i> is a later, interpretive use, supported by Nabha’s etymology but not by the verse
          itself. It is a good use, I think, as long as it is not mistaken for the verse’s plain meaning.
        </p>

        <h2 id="s5">V. From Charan Pāhul to Khande dī Pāhul</h2>

        <p>
          The Sikh rite of initiation did not begin in 1699. Bhai Gurdas, writing in the time of the fifth and
          sixth Gurus, describes how Guru Nanak first gathered disciples:
        </p>

        <Q
          gu={['ਚਰਨ ਧੋਇ ਰਹਰਾਸਿ ਕਰਿ ਚਰਣਾਮ੍ਰਿਤੁ ਸਿਖਾਂ ਪੀਲਾਇਆ ।']}
          tl={['charan dhoi raharāsi kari charaṇāmrit sikhāṅ pīlāiā']}
          en="“Washing his feet and offering prayer, he had the Sikhs drink the nectar of his feet.”"
          cite="Bhai Gurdas, Var 1, Pauri 23"
        />

        <p>
          This was <K g="ਚਰਣ ਪਾਹੁਲ">charan pāhul</K>, initiation by the water that had washed the Guru’s feet.
          The <i>Mahan Kosh</i> records that “in the time of the nine Gurus, charanāmrit was given to bring people
          into the Sikh faith,” and that it was also called <i>charan pāhul</i> and <i>pag pāhul</i> (Nabha, 1930,
          s.v. ਚਰਣਾਮ੍ਰਿਤ). The rite expressed a relation between a disciple and a single living master.
        </p>

        <p>
          At Vaisakhi 1699 Guru Gobind Singh replaced it. J. S. Grewal, the senior historian of the period, sums
          up what the day is associated with: “the removal of the Masands, fresh initiation through{' '}
          <i>khande ki pahul</i>, and new injunctions for a new way of life.” Those who took the new initiation
          “were to keep their hair unshorn, carry weapons, and use the epithet ‘Singh’ with their names” (Grewal,
          2020, abstract). The <i>masands</i> were the Guru’s regional agents, who had come to stand between the
          Guru and the Sikhs. With them gone, the Sikh now joined the Guru directly, through the Khalsa.
        </p>

        <p>
          A later <i>vār</i> printed with the Bhai Gurdas collection, by the poet Bhai Gurdas Singh, who is
          usually placed in the eighteenth century, already speaks of the new rite and of the Guru who is also the disciple:
        </p>

        <Q
          gu={['ਪੀਵਹੁ ਪਾਹੁਲ ਖੰਡੇਧਾਰ ਹੋਇ ਜਨਮ ਸੁਹੇਲਾ ।', 'ਗੁਰ ਸੰਗਤਿ ਕੀਨੀ ਖ਼ਾਲਸਾ ਮਨਮੁਖੀ ਦੁਹੇਲਾ ।', 'ਵਾਹ ਵਾਹ ਗੋਬਿੰਦ ਸਿੰਘ ਆਪੇ ਗੁਰੁ ਚੇਲਾ ।੧।']}
          tl={['pīvahu pāhul khanḍedhār hoi janam suhelā', 'gur sangati kīnī ḳhālasā manamukhī duhelā', 'vāh vāh gobind singh āpe guru chelā']}
          en="“Drink the pāhul of the double-edged sword, and your life will be made easy. The Guru made the congregation the Khalsa; for the self-willed it is hard. Wondrous, wondrous is Gobind Singh, himself the Guru and himself the disciple.”"
          cite="Bhai Gurdas Singh, Var 41, Pauri 1"
        />

        <p>
          How much do we actually know about the day itself? Less than the familiar story suggests. The famous
          details, the call for heads, the tent, the five volunteers, the Guru taking amrit from the five, come
          to us mainly through narratives written well after the event. <i>Katha Praman Sagar</i> draws them from
          Kavi Santokh Singh’s <i>Gur Pratāp Sūraj</i> (1843), Giani Gian Singh’s <i>Panth Prakāsh</i>, and
          Ratan Singh Bhangu’s <i>Prāchīn Panth Prakāsh</i> (M. Singh, 2010, pp. 75–79). These are works of
          tradition, written a century and more after 1699. They are precious as memory, but they are not
          eyewitness reports.
        </p>

        <p>
          The earliest narratives do not even agree with each other. Purnima Dhavan compares the two oldest
          surviving accounts of the Guru’s life, the <i>Bachitra Nāṭak</i> and the poet Sainapati’s{' '}
          <i>Gursobhā</i>, and finds that they “have conflicting ideas of Sikh dharam,” especially about caste
          (Dhavan, 2011, abstract). Louis Fenech, in a book-length study of the Cherished Five, notes “the meagre amount of scholarship that exists on this important organization” and
          re-examines the founding of the Khalsa in the light of recent work in Sikh, South Asian and Mughal
          history (Fenech, 2021, abstract). The ceremony is certain; many of its details are tradition.
        </p>

        <p>
          One detail of the story matters theologically whatever its exact history. In the tradition the Guru,
          having given amrit to the five, asks them to give it to him. The line from Bhai Gurdas Singh above,
          “himself the Guru and himself the disciple,” is the earliest form of this memory I have been able to
          check. Whoever takes amrit takes it from the Khalsa, and the Guru stood in that line too.
        </p>

        <h2 id="s6">VI. The Ceremony as the Panth Gives It</h2>

        <p>
          The authoritative account of the rite today is the Sikh Rehat Maryada, approved by the Shiromani
          Gurdwara Parbandhak Committee in 1945. I summarise its procedure from the text in the SikhLibrary
          corpus (SGPC, 1945, pp. 17–18):
        </p>

        <ul>
          <li>
            Amrit is prepared in an iron bowl, a <K g="ਬਾਟਾ">bāṭā</K> of <i>sarab-loh</i>, with clean water and{' '}
            <i>patāse</i>, sugar wafers.
          </li>
          <li>
            The five who prepare it sit in the <i>bīr āsan</i>, the warrior’s posture. Each keeps the left hand on
            the bowl and stirs with a khanda in the right while the banis are read.
          </li>
          <li>
            The five banis are <i>Japu</i>, <i>Jāpu</i>, the ten <i>savaiye</i> beginning ਸ੍ਰਾਵਗ ਸੁਧ, the{' '}
            <i>Benatī Chaupaī</i> from ਹਮਰੀ ਕਰੋ ਹਾਥ ਦੈ ਰੱਛਾ to ਦੁਸਟ ਦੋਖ ਤੇ ਲੇਹੁ ਬਚਾਈ, and <i>Anand Sāhib</i>.
          </li>
          <li>
            Each initiate receives five palmfuls to drink, five splashes to the eyes and five to the hair, each
            with the greeting “Vāhigurū jī kā Khālsā, Vāhigurū jī kī fateh.”
          </li>
          <li>
            The Mūl Mantar and the Name Vāhigurū are given. The initiates are told that their father is Guru
            Gobind Singh and their mother Mata Sahib Kaur, that their birthplace is Kesgarh Sahib and their home
            Anandpur Sahib.
          </li>
          <li>
            Four <i>kurahit</i>, grave breaches, are named: dishonouring the hair, eating <i>kuṭṭhā</i> meat,
            adultery, and tobacco.
          </li>
        </ul>

        <p>
          Three things stand out. The first is how much of the rite is Word: five banis, read while the water is
          stirred, and the Name given at the end. The water carries what is recited into it. The second is that
          the rite makes a family. The new Sikh receives parents, a birthplace and a home. Elsewhere the Rehat
          Maryada rejects caste and untouchability outright (SGPC, 1945, p. 10), and Grewal notes that “Sikhs with lower caste background became
          predominant within the new panth” (Grewal, 2020, abstract). The third is iron. The lecture spent some
          time on the <i>Sarabloh Granth</i>; the Rehat Maryada requires only the iron bowl, and the authorship
          of the <i>Sarabloh Granth</i> is disputed, so I have not built on it here.
        </p>

        <p>
          The <i>Benatī Chaupaī</i> opens with the prayer that gives the whole rite its tone:
        </p>

        <Q
          gu={['ਹਮਰੀ ਕਰੋ ਹਾਥ ਦੈ ਰੱਛਾ ॥', 'ਪੂਰਨ ਹੋਇ ਚਿਤ ਕੀ ਇੱਛਾ ॥']}
          tl={['hamarī karo hāth dai rachhā', 'pūran hoi chit kī ichhā']}
          en="“Give me your hand and protect me; let the wish of my heart be fulfilled.”"
          cite="Guru Gobind Singh Ji, Benati Chaupai, Dasam Granth (Shabad OS panna 1386)"
        />

        <h2 id="s7">VII. The Taste That Cannot Be Told</h2>

        <p>
          Gurbani speaks of amrit not only as Word but as taste, <K g="ਰਸ">ras</K>. Guru Arjan, in Majh, writes as
          someone who has compared:
        </p>

        <Q
          gu={['ਅਵਰਿ ਸਾਦ ਚਖਿ ਸਗਲੇ ਦੇਖੇ ਮਨ ਹਰਿ ਰਸੁ ਸਭ ਤੇ ਮੀਠਾ ਜੀਉ ॥੧॥']}
          tl={['avari sād chakhi sagale dekhe man hari rasu sabh te mīṭhā jīu']}
          en="“I have tasted all other flavours and tried them; O mind, the taste of the Lord is sweeter than all.”"
          cite="Guru Arjan Dev Ji, Majh, Ang 100"
        />

        <p>
          And Bhagat Namdev says why it cannot be put into words:
        </p>

        <Q
          gu={['ਗੂੰਗੈ ਮਹਾ ਅੰਮ੍ਰਿਤ ਰਸੁ ਚਾਖਿਆ ਪੂਛੇ ਕਹਨੁ ਨ ਜਾਈ ਹੋ ॥੩॥']}
          tl={['gūngai mahā amrit rasu chākhiā pūchhe kahanu na jāī ho']}
          en="“The mute has tasted the great taste of amrit; ask him, and he cannot say.”"
          cite="Bhagat Namdev Ji, Sorath, Ang 657"
        />

        <p>
          Guru Nanak adds, in Maru, that “only the one who trades in amrit knows its worth” (Ang 993), and Guru
          Amar Das names its effect: “the inside becomes cool and at peace; through the Name, there is joy” (Ang
          424). These are claims about experience, and like all such claims they can be tested only from inside.
        </p>

        <p>
          The twentieth-century Sikh writer who gave this taste the most attention was Bhai Randhir Singh. The
          tract <i>Ammrit kee hain?</i> (“What is Amrit?”) records his conversations in prison with Bhai Kartar
          Singh, a Ghadar revolutionary whose death sentence had been commuted to life imprisonment. The two met
          in Hazaribagh jail and were later together at Rajahmundry and Nagpur. Kartar Singh was an initiated
          Sikh who knew much bani by heart and recited it beautifully. Hearing him one day, Randhir Singh said:
        </p>

        <Q
          gu={['ਪ੍ਰੇਮ ਹੈ, ਵੈਰਾਗ ਹੈ, ਪਰ ਅਫ਼ਸੋਸ ਰਸ ਨਹੀਂ।']}
          tl={['prem hai, vairāg hai, par afsos ras nahīṅ']}
          en="“There is love, there is longing, but alas, no taste.”"
          cite="Kartar Singh, Ammrit kee hain?, SikhLibrary pp. 2–4"
        />

        <p>
          The diagnosis is precise. Devotion and longing are present; the taste is not yet. Trilochan Singh, in his
          introduction, explains that what Kartar Singh lacked was “the amrit-taste of bani,” and that the tract
          asks how that taste is reached after receiving it “in the form of khande dī pāhul” (Kartar Singh,
          1975, p. 2). On this view the ceremony is the beginning, not the end. I discuss the place of breath and
          practice in reaching the taste in a companion essay, <i>Breath by Breath</i>. Kristina Myrvold’s
          account of <i>nām simran</i> as the central meditative practice of the Sikh tradition gives the wider
          scholarly frame (Myrvold, 2016).
        </p>

        <h2 id="s8">VIII. Ceremony and Grace</h2>

        <p>
          We can now put the hard question. If the amrit of Gurbani is the Word and the Name, already placed in
          every vessel, then what does the khanda rite add, and can amrit be had without it?
        </p>

        <p>
          Sikhs have given strong answers. The first-edition notice of <i>Ammrit kee hain?</i>, dated 10 April
          1938, says the tract shows “why taking amrit is necessary, and that it cannot be obtained anywhere other
          than the Guru’s house,” and that there is no Guru except the ten Gurus and the Guru Granth Sahib
          (Kartar Singh, 1975, p. 2). That is a claim about the Guru, and it is fully in line with Gurbani: amrit
          comes “from the Guru” (Ang 918). Some readers go further and treat the ceremony as the only gate, so
          that no one who has not taken <i>khande dī pāhul</i> can taste the Name at all.
        </p>

        <p>
          Gurbani’s own emphasis is on the Giver. Guru Nanak, in the Ramkali <i>Dakhaṇī Oaṅkār</i>:
        </p>

        <Q
          gu={['ਗੁਰਿ ਸਚੁ ਕਹਿਆ ਅੰਮ੍ਰਿਤੁ ਲਹਿਆ ਮਨਿ ਤਨਿ ਸਾਚੁ ਸੁਖਾਇਆ ॥', 'ਆਪੇ ਗੁਰਮੁਖਿ ਆਪੇ ਦੇਵੈ ਆਪੇ ਅੰਮ੍ਰਿਤੁ ਪੀਆਇਆ ॥੪॥']}
          tl={['guri sach kahiā amrit lahiā mani tani sāch sukhāiā', 'āpe guramukhi āpe devai āpe amrit pīāiā']}
          en="“The Guru spoke the truth and the amrit was found; the True One became pleasing to mind and body. The One is the Guru-facing one, the One gives, the One makes us drink the amrit.”"
          cite="Guru Nanak Dev Ji, Ramkali, Ang 930"
        />

        <p>
          Every verb in the second line has the same subject. The Giver gives and the Giver makes us drink. Read
          this way, the ceremony is not a lever by which a person obtains grace. It is the form in which the Guru
          has chosen to give the colour to those who come forward, and a public promise to keep it. Guru Amar Das
          said it would be found <i>sahaje</i>, “with natural ease,” by “those to whom it is granted” (Ang 31).
          The rite and the grace are not rivals. The rite is the mordant; the grace is the dye.
        </p>

        <p>
          This answer does not settle every dispute about who may be called a Sikh, and it is not meant to. It
          does suggest a tone. Those who have taken amrit have reason for gratitude rather than pride, since by
          their own scripture they did not earn it. And those who have not have reason for hope, since the nectar
          is already in the vessel.
        </p>

        <h2 id="s9">IX. Conclusion</h2>

        <p>
          The word <i>amrit</i> came into Sikh language carrying a myth of gods and demons and a jar of immortal
          drink. The Gurus kept the word and its promise, deathlessness, and gave it a new content: the Word, the
          Name, the taste of the Lord, placed inside every body and tasted when the ego steps aside. The Khalsa
          rite of 1699 gave the same word a visible form: water, sugar, iron and steel, five banis and five Sikhs.
        </p>

        <p>
          Guru Nanak’s dyer shows how the two belong together. Raw cloth will not hold colour without a mordant,
          and a mordant without colour is only a stain. The ceremony prepares the vessel; awe and modesty keep it
          ready; the Name is the colour. And through it all, Gurbani insists, the One is the giver. Guru Amar Das
          sums it up in the line this essay began with: the nectar everyone seeks is found “when the Guru shows
          grace” (Ang 918).
        </p>

        <h2 id="refs">References</h2>

        <div className="refs">
          <p>
            Bhai Gurdas. (n.d.). <i>Vārāṅ</i>. Text verified against Shabad OS (2022).
          </p>
          <p>
            Bhai Gurdas Singh. (n.d.). <i>Vār</i> 41. In the Shabad OS edition of the <i>Vārāṅ</i> of Bhai
            Gurdas (2022).
          </p>
          <p>
            Dhavan, P. (2011). Early narratives of the last Guru and the creation of the Khalsa. In{' '}
            <i>When sparrows became hawks: The making of the Sikh warrior tradition, 1699–1799</i> (pp. 23–46).
            Oxford University Press.{' '}
            <a href="https://doi.org/10.1093/acprof:oso/9780199756551.003.0002">
              https://doi.org/10.1093/acprof:oso/9780199756551.003.0002
            </a>
          </p>
          <p>
            Fenech, L. E. (2021). Introduction. In <i>The Cherished Five in Sikh history</i> (pp. 1–32). Oxford
            University Press.{' '}
            <a href="https://doi.org/10.1093/oso/9780197532843.003.0001">
              https://doi.org/10.1093/oso/9780197532843.003.0001
            </a>
          </p>
          <p>
            Grewal, J. S. (2020). The Baisakhi of 1699. In <i>Guru Gobind Singh (1666–1708): Master of the white
            hawk</i> (pp. 127–150). Oxford University Press.{' '}
            <a href="https://doi.org/10.1093/oso/9780199494941.003.0007">
              https://doi.org/10.1093/oso/9780199494941.003.0007
            </a>
          </p>
          <p>
            Kartar Singh. (1975). <i>Ammrit kee hain?</i> (Balbir Singh, Ed.; introduction by Trilochan Singh;
            2nd ed.; 1st ed. 1938). Text consulted in the SikhLibrary corpus.{' '}
            <a href="https://huggingface.co/datasets/jsdosanj/SikhLibrary">
              https://huggingface.co/datasets/jsdosanj/SikhLibrary
            </a>
          </p>
          <p>
            Myrvold, K. (2016). Nām simran in the Sikh religion. In H. Eifring (Ed.), <i>Asian traditions of
            meditation</i> (pp. 103–121). University of Hawai‘i Press.{' '}
            <a href="https://doi.org/10.21313/hawaii/9780824855680.003.0006">
              https://doi.org/10.21313/hawaii/9780824855680.003.0006
            </a>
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
            Shiromani Gurdwara Parbandhak Committee. (1945). <i>Sikh rahit maryādā</i>. SGPC. Text consulted in
            the SikhLibrary corpus.
          </p>
          <p>
            Singh, M. (2010). <i>Katha praman sagar</i> [Ocean of proofs for katha]. Chattar Singh Jiwan Singh.
          </p>
          <p><i>Sri Dasam Granth</i>. (n.d.). Text verified against Shabad OS (2022).</p>
          <p><i>Sri Guru Granth Sahib</i>. (n.d.). Shiromani Gurdwara Parbandhak Committee.</p>
        </div>

        <p className="mt-10 type-footnote text-ink-600">
          © 2026 Jasvant Singh Dosanjh. Gurbani text follows the standard SGPC edition, verified against Shabad
          OS. Translations of Gurbani, <i>Katha Praman Sagar</i>, the <i>Mahan Kosh</i> and{' '}
          <i>Ammrit kee hain?</i> are the author’s own.
        </p>
      </EssayShell>
    </>
  );
}
