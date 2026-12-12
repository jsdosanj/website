import { Fragment } from 'react';
import EssayShell from '@/components/EssayShell';
import JsonLd from '@/components/JsonLd';
import { Contents, K, KeyTerms, Q } from '@/components/Scripture';
import { pageGraph, pageMetadata, postingGraph, type PageDescriptor } from '@/lib/site-metadata';
import { categoryById, essayBySlug } from '../essays';

const SLUG = 'the-form-of-the-formless';
const essay = essayBySlug(SLUG)!;

const page: PageDescriptor = {
  path: `/blog/${SLUG}`,
  ogSlug: `blog-${SLUG}`,
  title: `${essay.title}: Nirgun, Sargun and the Worship of the Guru Granth Sahib`,
  description:
    'What Gurbani means by God “without qualities” (nirgun) and “with qualities” (sargun), why it refuses to choose between them, and whether bowing to the Guru Granth Sahib is idolatry, read through Sukhmani, Bhai Gurdas, Katha Praman Sagar and Bhai Randhir Singh’s 1902 dialogue with an English doctor.',
  keywords: [
    'nirgun', 'sargun', 'nirguna', 'saguna', 'upāsanā', 'bhakti', 'darshan', 'idolatry', 'Guru Granth Sahib',
    'Sukhmani', 'Bhai Gurdas', 'Kabitt Savaiye', 'Bhai Randhir Singh', 'Katha Praman Sagar', 'Sikh theology',
    'Sikh studies',
  ],
};

const base = pageMetadata(page);
export const metadata = { ...base, openGraph: { ...base.openGraph, type: 'article' as const, publishedTime: essay.published, modifiedTime: essay.published, authors: ['Jasvant Singh Dosanjh'], section: 'Research', tags: page.keywords } };

/** Figure 1: places where Gurbani and Bhai Gurdas name the two together (all verified against Shabad OS). */
const pairs: { g: string; t: string; src: string }[] = [
  { g: 'ਨਿਰਗੁਨੁ ਆਪਿ ਸਰਗੁਨੁ ਭੀ ਓਹੀ ॥', t: 'He himself is without qualities; he is also with qualities.', src: 'Guru Arjan, Sukhmani, Ang 287' },
  { g: 'ਸਰਗੁਨ ਨਿਰਗੁਨ ਨਿਰੰਕਾਰ ਸੁੰਨ ਸਮਾਧੀ ਆਪਿ ॥', t: 'With qualities, without qualities, formless, in the stillness of the void: himself.', src: 'Guru Arjan, Sukhmani, Ang 290' },
  { g: 'ਨਿਰੰਕਾਰ ਆਕਾਰ ਆਪਿ ਨਿਰਗੁਨ ਸਰਗੁਨ ਏਕ ॥', t: 'Formless and with form, himself; without and with qualities, one.', src: 'Guru Arjan, Bavan Akhri, Ang 250' },
  { g: 'ਨਿਰਗੁਣੁ ਸਰਗੁਣੁ ਆਪੇ ਸੋਈ ॥', t: 'Without qualities and with qualities, he himself is that one.', src: 'Guru Amar Das, Majh, Ang 128' },
  { g: 'ਨਿਰਗੁਨ ਸਰਗੁਨ ਕੁਸਮਾਵਲੀ ਸੁਗੰਧਿ', t: 'Without and with qualities: a garland of flowers and its fragrance.', src: 'Bhai Gurdas, Kabitt 81' },
];

const contents: [string, string][] = [
  ['intro', 'Introduction'],
  ['s1', 'I. Two words and an old problem'],
  ['s2', 'II. Gurbani refuses to choose'],
  ['s3', 'III. Where the formless takes form'],
  ['s4', 'IV. Four ways of seeing'],
  ['s5', 'V. Is it idolatry? A dialogue from 1902'],
  ['s6', 'VI. From the tongue to the heart'],
  ['s7', 'VII. Conclusion'],
  ['refs', 'References'],
];

const terms: [string, string, React.ReactNode][] = [
  ['ਨਿਰਗੁਣ', 'niraguṇ', 'Without qualities: beyond the three qualities of māyā; in the Mahan Kosh, “pure Brahm.”'],
  ['ਸਰਗੁਣ', 'saraguṇ', 'With qualities: possessed of the three qualities; God as present in, and through, a world of form.'],
  ['ਗੁਣ', 'guṇ', 'Quality. Here, the three qualities of māyā: sat (clarity), raj (activity), tam (inertia).'],
  ['ਉਪਾਸਨਾ', 'upāsanā', 'Worship. The Mahan Kosh’s first gloss is “the act of sitting near.”'],
  ['ਦਰਸ਼ਨ', 'darashan', 'Sight; beholding the Guru or God. Katha Praman Sagar names four kinds.'],
  ['ਸਰੂਪ', 'sarūp', 'Form, embodiment: the shape in which something is present.'],
  ['ਸ਼ਬਦ', 'shabad', 'Word; the Guru’s utterance, and the Guru as word.'],
  ['ਬੁਤ ਪ੍ਰਸਤੀ', 'but parasatī', 'Idol worship (from Persian). Bhai Randhir Singh’s word for the charge he answers.'],
];

export default function Post() {
  const posting = postingGraph({
    path: page.path,
    ogSlug: `blog-${SLUG}`,
    title: `${essay.title}: Nirgun, Sargun and the Worship of the Guru Granth Sahib`,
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
              Indian religious thought has long spoken of God in two ways: <i>nirgun</i>, “without qualities,” and{' '}
              <i>sargun</i>, “with qualities.” Scholars of Hindu devotion describe these as two kinds of deity and
              two kinds of devotion, and note the puzzle that loving a God without qualities seems to make devotion
              disappear. This essay shows that Gurbani does not take a side. In line after line it names the two
              together and says they are one.
            </p>
            <p className="!mb-0">
              I then follow the idea into practice: Bhai Gurdas’s image of a garland and its fragrance; the four
              kinds of <i>darshan</i> in Giani Mal Singh’s <i>Katha Praman Sagar</i>; and Bhai Randhir Singh’s
              answer, first given to an English plague doctor in 1902, to the charge that bowing to the Guru Granth
              Sahib is idolatry. I argue that Gurbani itself supplies the test that separates reverence from
              idolatry. Seeing the Guru does not free anyone “as long as one does not reflect on the Word.”
            </p>
          </div>
          <div className="text-center order-first" role="img" aria-label="The words nirgun and sargun in Gurmukhi">
            <p className="gurmukhi !m-0 text-navy-900 text-[clamp(3.5rem,10vw,6rem)] leading-[1.15] font-medium" aria-hidden="true">
              <span className="text-kesari-700">ਨਿਰਗੁਣ</span> · <span>ਸਰਗੁਣ</span>
            </p>
            <p className="!m-0 type-footnote text-ink-600" aria-hidden="true">
              niraguṇ, saraguṇ: without qualities, with qualities, and one
            </p>
          </div>
        </div>

        <figure className="my-10 border-t-2 border-kesari-500">
          <figcaption className="mt-3 mb-4 type-subhead text-ink-600">
            Figure 1. Five places where the Gurus and Bhai Gurdas name the two together. Not one of them sets them
            against each other.
          </figcaption>
          <div className="grid sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_12rem] border-t border-navy-800/12 text-[0.92rem] leading-snug">
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Line</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Meaning</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900 bg-paper-200">Source</div>
            {pairs.map((p, i) => (
              <Fragment key={p.src}>
                <div className="pt-4 sm:p-3 sm:border-b border-navy-800/12">
                  <span className="text-kesari-700 font-semibold mr-1">{i + 1}</span>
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
          Picture a gurdwara on an ordinary Sunday. The Guru Granth Sahib rests on a raised seat under a canopy,
          wrapped in fine cloth. Someone waves a whisk over it. People walk in, kneel, and touch their foreheads to
          the floor in front of it. A friend you have brought along leans over and whispers: “Isn’t this idol
          worship? You’re bowing to a book.”
        </p>

        <p>
          The question deserves a better answer than “No, it isn’t.” It touches the oldest problem in the theology
          of the Indian traditions. Is God beyond every form, or does God take form? If God is beyond form, why
          bow to anything? If God takes form, which forms, and what stops the bow from stopping at the form?
        </p>

        <p>
          Sikh writers answer these questions with two words, <K g="ਨਿਰਗੁਣ">niraguṇ</K> and{' '}
          <K g="ਸਰਗੁਣ">saraguṇ</K>. This essay asks what the words mean, how Gurbani uses them, and what follows
          for the bow in the gurdwara. I draw on the hymns, on Bhai Gurdas, on the chapter on <i>darshan</i> in
          Giani Mal Singh’s <i>Katha Praman Sagar</i>, and on a short book by Bhai Randhir Singh that began as an
          argument with an English doctor.
        </p>

        <p>
          The essay is based on my own lecture on this subject. That lecture misplaces several references and
          relies on some sources I could not verify; I give the corrected references, set the unverified material
          aside, and keep a full list in the site’s verification log.
        </p>

        <h2 id="s1">I. Two Words and an Old Problem</h2>

        <p>
          Both words are built on <K g="ਗੁਣ">guṇ</K>, “quality.” In Indian philosophy the material world is woven
          from three qualities: <i>sat</i> (clarity, goodness), <i>raj</i> (activity, passion) and <i>tam</i>{' '}
          (inertia, darkness). Everything you can see or touch, including your own moods, is some mixture of the
          three. Bhai Kahn Singh Nabha’s <i>Mahan Kosh</i> defines the pair exactly this way. <i>Niraguṇ</i> means
          “free of the sat, raj and tam qualities of māyā,” and its second sense is “pure Brahm.”{' '}
          <i>Saraguṇ</i> means “with qualities: possessing the three qualities of māyā, sat, raj and tam” (Nabha,
          1930, s.v. ਨਿਰਗੁਣ, ਸਰਗੁਣ).
        </p>

        <p>
          Notice what this means. In Gurbani, <i>saraguṇ</i> does not first of all mean “in the shape of a statue.”
          It means “in the world of qualities”: God as present in everything that has colour, size, motion and
          mood. Keep this in mind. It will matter when we come back to the gurdwara.
        </p>

        <p>
          In Hindu devotion the two words became the names of two paths. Antoinette DeNapoli, who studied Hindu
          renouncers in North India, describes <i>nirguṇa bhakti</i> as devotion to a divinity “without … the
          worldly characteristics and attributes of sex and gender, name and form, race and ethnicity, class and
          caste.” Devotion to a deity with attributes, <i>saguṇa bhakti</i>, is the more common path. The nirguṇa
          kind is “considered to be difficult to realize in human birth” (DeNapoli, 2018).
        </p>

        <p>
          Wendy Doniger points to the puzzle at the centre of this. Devotion, <i>bhakti</i>, needs two: a devotee
          and a beloved. But if the goal is to merge with a God who has no qualities, then in the end there is no
          one left to love and no one to be loved. Merging with a nirguṇa God, she writes, “would result in the
          disappearance of bhakti.” She adds, following Charlotte Vaudeville, that the North Indian Sants “not only
          wavered between nirguna and saguna images of the deity, but deliberately challenged the very distinction
          between these categories” (Doniger, 2014).
        </p>

        <p>
          That last remark is the door into Gurbani. The Gurus share a language with the Sants, and several Sants,
          Kabir and Ravidas among them, are in the Guru Granth Sahib. The question is what the Gurus do with the
          distinction.
        </p>

        <h2 id="s2">II. Gurbani Refuses to Choose</h2>

        <p>
          The clearest answer is in <i>Sukhmani</i>, Guru Arjan’s long hymn of peace. My lecture gave the passage
          as Ang 894. It is on Ang 287:
        </p>

        <Q
          gu={[
            'ਨਿਰਗੁਨੁ ਆਪਿ ਸਰਗੁਨੁ ਭੀ ਓਹੀ ॥',
            'ਕਲਾ ਧਾਰਿ ਜਿਨਿ ਸਗਲੀ ਮੋਹੀ ॥',
            'ਅਪਨੇ ਚਰਿਤ ਪ੍ਰਭਿ ਆਪਿ ਬਨਾਏ ॥',
            'ਅਪੁਨੀ ਕੀਮਤਿ ਆਪੇ ਪਾਏ ॥',
            'ਹਰਿ ਬਿਨੁ ਦੂਜਾ ਨਾਹੀ ਕੋਇ ॥',
            'ਸਰਬ ਨਿਰੰਤਰਿ ਏਕੋ ਸੋਇ ॥',
            'ਓਤਿ ਪੋਤਿ ਰਵਿਆ ਰੂਪ ਰੰਗ ॥',
          ]}
          tl={[
            'niragun āpi saragun bhī ohī',
            'kalā dhāri jini sagalī mohī',
            'apane charit prabhi āpi banāe',
            'apunī kīmati āpe pāe',
            'hari binu dūjā nāhī koi',
            'sarab niraṅtari eko soi',
            'oti poti raviā rūp raṅg',
          ]}
          en="“He himself is without qualities; he is also with qualities. Taking on power, he has charmed the whole world. God himself made his own plays; he alone knows his own worth. There is no other besides the Lord; the One is within all, without a gap. Like warp and weft, he runs through every form and colour.”"
          cite="Guru Arjan Dev Ji, Gauri Sukhmani, Ang 287"
        />

        <p>
          The first line does the work. It does not say that God has two forms, or that the formless God
          sometimes sends a formed one. It says the same “he” is both. The last line gives the image: the One runs
          through every form and colour “like warp and weft,” the threads that make a cloth. Take away the threads
          and there is no cloth. In this picture the world of qualities is not a mask over God. It is God woven
          into a pattern.
        </p>

        <p>
          A few pages later, Sukhmani says it again in a single couplet. My lecture gave this as Ang 441; it opens
          the twenty-first section of Sukhmani, on Ang 290:
        </p>

        <Q
          gu={['ਸਰਗੁਨ ਨਿਰਗੁਨ ਨਿਰੰਕਾਰ ਸੁੰਨ ਸਮਾਧੀ ਆਪਿ ॥', 'ਆਪਨ ਕੀਆ ਨਾਨਕਾ ਆਪੇ ਹੀ ਫਿਰਿ ਜਾਪਿ ॥੧॥']}
          tl={['saragun niragun niraṅkār suṅn samādhī āpi', 'āpan kīā nānakā āpe hī phiri jāpi']}
          en="“With qualities and without, formless, absorbed in the stillness of the void: he himself. Nanak, he made it all himself, and he himself, in turn, remembers it.”"
          cite="Guru Arjan Dev Ji, Gauri Sukhmani, Ang 290"
        />

        <p>
          The second line is easy to miss. God made the world, and God “in turn remembers it.” The word is{' '}
          <i>jāpi</i>, the same root as <i>jap</i>, repetition of the Name. When a person sits in remembrance, on
          this reading, it is not a creature reaching up to a distant God. It is the One remembering itself through
          one of its own forms.
        </p>

        <p>
          Guru Amar Das draws the practical lesson. Knowing that the two are one, he says, is what makes a person
          truly learned:
        </p>

        <Q
          gu={['ਨਿਰਗੁਣੁ ਸਰਗੁਣੁ ਆਪੇ ਸੋਈ ॥', 'ਤਤੁ ਪਛਾਣੈ ਸੋ ਪੰਡਿਤੁ ਹੋਈ ॥']}
          tl={['niragun saragun āpe soī', 'tatu pachhāṇai so paṅḍitu hoī']}
          en="“Without qualities and with qualities, he himself is that one. Whoever recognises this essence becomes a pandit.”"
          cite="Guru Amar Das Ji, Majh, Ang 128"
        />

        <p>
          None of this makes God less transcendent. The same Sukhmani that says God is woven through every colour
          also says, at Ang 283, <span className="gurmukhi" lang="pa">ਰੂਪੁ ਨ ਰੇਖ ਨ ਰੰਗੁ ਕਿਛੁ ਤ੍ਰਿਹੁ ਗੁਣ ਤੇ ਪ੍ਰਭ ਭਿੰਨ ॥</span>{' '}
          “No form, no outline, no colour at all: God is apart from the three qualities.” Guru Gobind Singh’s{' '}
          <i>Jāp Sāhib</i> opens in the same key, with the One “who has no mark or sign, no colour, caste or
          lineage,” whose “form, colour, outline and dress no one can describe” (Dasam Granth, p. 1). Gurbani holds
          both statements at full strength. God is beyond every quality, and God fills every quality. That is
          exactly the move Doniger finds in the Sants: not wavering between the two, but refusing the choice.
        </p>

        <p>
          It also answers her puzzle. If the formless God were only formless, love would end in disappearance. But
          the God of Sukhmani is also the God who “made his own plays.” There is someone to love, and the beloved
          is the same as the depth one hopes to reach.
        </p>

        <h2 id="s3">III. Where the Formless Takes Form</h2>

        <p>
          If God is in every form, the next question is where a seeker should look. Here the tradition becomes
          specific. Its answer is: in the Guru.
        </p>

        <p>
          <i>Katha Praman Sagar</i> opens its chapter on darshan, “sight,” with the two forms. “Of that Timeless
          Being, the perfect Supreme Self, two forms are accepted: nirgun and sargun,” Mal Singh writes, and quotes
          Sukhmani (M. Singh, 2010, p. 83). He then says that the formless “appeared in the world in the sargun form
          of Guru Nanak to save the beings of the world,” and quotes a savaiya of the bhatts:
        </p>

        <Q
          gu={[
            'ਆਪਿ ਨਰਾਇਣੁ ਕਲਾ ਧਾਰਿ ਜਗ ਮਹਿ ਪਰਵਰਿਯਉ ॥',
            'ਨਿਰੰਕਾਰਿ ਆਕਾਰੁ ਜੋਤਿ ਜਗ ਮੰਡਲਿ ਕਰਿਯਉ ॥',
            'ਜਹ ਕਹ ਤਹ ਭਰਪੂਰੁ ਸਬਦੁ ਦੀਪਕਿ ਦੀਪਾਯਉ ॥',
          ]}
          tl={[
            'āpi narāiṇu kalā dhāri jag mahi paravariyau',
            'niraṅkāri ākāru joti jag maṅḍali kariyau',
            'jah kah tah bharapūru sabadu dīpaki dīpāyau',
          ]}
          en="“The Lord himself, taking on power, came into the world. The Formless took a form and made his light shine in the circle of the world. Everywhere, he is full; the Word was lit, a lamp from a lamp.”"
          cite="Bhatt Kirat, Savaiye in praise of the Third Guru, Ang 1395 (as cited in M. Singh, 2010, p. 83)"
        />

        <p>
          One correction is needed. The stanza is not about Guru Nanak alone. It belongs to the savaiye in praise
          of Guru Amar Das, and it goes on to trace the light from Nanak’s line through Angad to Amar Das (Ang 1395).
          The correction strengthens Mal Singh’s point. The sargun form is not one body at one time. It is the
          light of the Guru, passed on.
        </p>

        <p>
          The third line names what is passed: <i>sabadu</i>, the Word. In the next generation Guru Ram Das would
          say so outright: <span className="gurmukhi" lang="pa">ਬਾਣੀ ਗੁਰੂ ਗੁਰੂ ਹੈ ਬਾਣੀ</span>, “The Bani is the Guru
          and the Guru is the Bani” (Ang 982). Bhai Gurdas puts the whole relation into a single image. Mal Singh
          quotes the stanza in the same chapter:
        </p>

        <Q
          gu={[
            'ਸਤਿਗੁਰ ਦਰਸਨ ਸਬਦ ਅਗਾਧਿ ਬੋਧ ਅਬਿਗਤਿ ਗਤਿ ਨੇਤ ਨੇਤ ਨਮੋ ਨਮੋ ਹੈ ।',
            'ਦਰਸ ਧਿਆਨ ਅਰੁ ਸਬਦ ਗਿਆਨ ਲਿਵ ਗੁਪਤ ਪ੍ਰਗਟ ਠਟ ਪੂਰਨ ਬ੍ਰਹਮ ਹੈ ।',
            'ਨਿਰਗੁਨ ਸਰਗੁਨ ਕੁਸਮਾਵਲੀ ਸੁਗੰਧਿ ਏਕ ਅਉ ਅਨੇਕ ਰੂਪ ਗਮਿਤਾ ਅਗਮ ਹੈ ।',
            'ਪਰਮਦਭੁਤ ਅਚਰਜੈ ਅਸਚਰਜ ਮੈ ਅਕਥ ਕਥਾ ਅਲਖ ਬਿਸਮੈ ਬਿਸਮ ਹੈ ।੮੧।',
          ]}
          tl={[
            'satigur darasan sabad agādhi bodh abigati gati net net namo namo hai',
            'daras dhiān aru sabad giān liv gupat pragaṭ ṭhaṭ pūran braham hai',
            'niragun saragun kusamāvalī sugaṅdhi ek au anek rūp gamitā agam hai',
            'paramadabhut acharajai asacharaj mai akath kathā alakh bisamai bisam hai',
          ]}
          en="“The True Guru’s sight and the Word: an understanding too deep to fathom, a state beyond knowing, ‘not this, not this.’ I bow, and bow again. Attention fixed in meditation on that sight and in knowledge of that Word reveals the perfect Brahm, hidden and shown at once. Without qualities and with qualities, like a garland of flowers and its fragrance: one and many-formed, within reach and beyond it. Supremely wondrous, wonder within wonder; a story that cannot be told, unseen, amazement upon amazement.”"
          cite="Bhai Gurdas Ji, Kabitt Savaiye, Kabitt 81 (as cited in M. Singh, 2010, p. 85)"
        />

        <p>
          The garland is the sargun: flowers you can see, touch and count. The fragrance is the nirgun: one,
          invisible, impossible to hold, and everywhere the garland is. You cannot have the fragrance without the
          flowers, and nobody wears a garland for the petals alone. Notice also that Bhai Gurdas pairs the Guru’s{' '}
          <i>darshan</i> with the Guru’s <i>Word</i>. Sight and Word together reveal the hidden and the shown. That
          pairing will turn out to be the key.
        </p>

        <p>
          Later in his book, in the chapter on the Guru Granth Sahib’s guruship, Mal Singh quotes a rahitnama
          attributed to Bhai Nand Lal. Its date and authorship, like those of most rahitnamas, are uncertain, so I
          treat it as a witness to how the tradition came to think, not as the Guru’s own words. In it the Guru
          speaks:
        </p>

        <Q
          gu={[
            'ਤੀਨ ਰੂਪ ਹੈ ਮੋਹਿ ਕੇ ਸੁਨਹੁ ਨੰਦ ਚਿਤ ਲਾਇ ।',
            'ਨਿਰਗੁਣ, ਸਰਗੁਣ, ਗੁਰ ਸ਼ਬਦ ਕਹੁ ਤੌਹਿ ਸਮਝਾਇ ।੬।',
            '…',
            'ਦੂਸਰ ਰੂਪ ਗ੍ਰੰਥ ਜੀ ਜਾਨਹੁ । ਆਪਨ ਅੰਗ ਮੇਰੇ ਕਹਿ ਮਾਨਹੁ ।',
            '…',
            'ਤੀਸਰ ਰੂਪ ਸਿਖ ਹੈ ਮੇਰਾ । ਗੁਰਬਾਣੀ ਰਤਿ ਜਿਹ ਨਿਸ ਭੇਰਾ ।',
          ]}
          tl={[
            'tīn rūp hai mohi ke sunahu naṅd chit lāi',
            'niragun, saragun, gur shabad kahu tauhi samajhāi',
            '…',
            'dūsar rūp graṅth jī jānahu, āpan aṅg mere kahi mānahu',
            '…',
            'tīsar rūp sikh hai merā, gurabāṇī rati jih nis bherā',
          ]}
          en="“I have three forms; listen, Nand, with attention: the nirgun, the sargun, and the Guru’s Word. I will explain them to you. … Know the Granth as my second form; take it as my own limbs. … My third form is the Sikh, who is steeped in Gurbani night and day.”"
          cite="Rahitnama attributed to Bhai Nand Lal, vv. 6, 8, 12 (as cited in M. Singh, 2010, pp. 346–347)"
        />

        <p>
          The first form is the one “beyond the three qualities … pervading every heart.” The second is the Granth.
          The third is the Sikh who lives the Bani. (The opening couplet lists “nirgun, sargun, the Guru’s Word,”
          while the explanation gives “formless, Granth, Sikh”; the order does not match exactly, but the idea is
          clear.) On this view the formless God has two homes in the world of form, a book and a community. The
          Granth is the Guru’s body made of words. The Sikh is the Guru’s body made of people.
        </p>

        <h2 id="s4">IV. Four Ways of Seeing</h2>

        <p>
          If the Guru has a visible form, people will want to see it. <i>Katha Praman Sagar</i> sorts the ways of
          seeing into four. Mal Singh says they are found in older “granths of the learned” but does not name them
          (M. Singh, 2010, pp. 83–85).
        </p>

        <ol>
          <li>
            <b>Hearing-sight</b> (<i>sravaṇ darashan</i>): hearing about the beloved’s qualities until the longing
            to meet them grows. His example is Raja Shivnabh, who longed to see Guru Nanak after hearing of him
            from the merchant Mansukh.
          </li>
          <li>
            <b>Picture-sight</b> (<i>chitr darashan</i>): seeing a painting or photograph. Here Mal Singh is
            blunt: “In Gurmat, picture-sight has no special greatness; it is sight, and nothing more.”
          </li>
          <li>
            <b>Dream-sight</b> (<i>supan darashan</i>): seeing the beloved in a dream. He quotes{' '}
            <span className="gurmukhi" lang="pa">ਸੁਣਿ ਸਖੀਏ ਮੇਰੀ ਨੀਦ ਭਲੀ ਮੈ ਆਪਨੜਾ ਪਿਰੁ ਮਿਲਿਆ</span>, “Listen, friend:
            my sleep was blessed, for I met my own beloved” (Ang 249).
          </li>
          <li>
            <b>Direct sight</b> (<i>pratakh darashan</i>): beholding the beloved face to face. Today, he says, this
            is the darshan Sikhs have of the Guru Granth Sahib, “every day, in every place.”
          </li>
        </ol>

        <p>
          The second item is worth pausing on. Paintings of the Gurus hang in many Sikh homes and gurdwaras, and
          they have a long history. Atushi Ikeda, who studied portraits of the Gurus made before 1849, found that
          early images often showed Guru Nanak face-on. The face-on view, he notes, has been read as the pose used
          for an image that is worshipped, though he presents this as one theory among several (Ikeda, 2019). Mal
          Singh’s ranking settles the practical question for a Sikh. A picture can stir love, but it is not where
          the Guru is.
        </p>

        <p>
          Then comes the warning that holds the chapter together. Even direct sight is not enough on its own. Mal
          Singh quotes Guru Amar Das:
        </p>

        <Q
          gu={[
            'ਸਤਿਗੁਰ ਨੋ ਸਭੁ ਕੋ ਵੇਖਦਾ ਜੇਤਾ ਜਗਤੁ ਸੰਸਾਰੁ ॥',
            'ਡਿਠੈ ਮੁਕਤਿ ਨ ਹੋਵਈ ਜਿਚਰੁ ਸਬਦਿ ਨ ਕਰੇ ਵੀਚਾਰੁ ॥',
            'ਹਉਮੈ ਮੈਲੁ ਨ ਚੁਕਈ ਨਾਮਿ ਨ ਲਗੈ ਪਿਆਰੁ ॥',
          ]}
          tl={[
            'satigur no sabhu ko vekhadā jetā jagatu saṃsāru',
            'ḍiṭhai mukati na hovaī jicharu sabadi na kare vīchāru',
            'haumai mailu na chukaī nāmi na lagai piāru',
          ]}
          en="“The whole world, everyone in it, sees the True Guru. But seeing does not bring liberation as long as one does not reflect on the Word. The filth of ego does not leave, and love for the Name does not take hold.”"
          cite="Guru Amar Das Ji, Vadhans, Ang 594 (as cited in M. Singh, 2010, p. 85)"
        />

        <p>
          These three lines are, I think, the most important text for the question this essay began with. They
          grant that the Guru has a visible form. Everyone can see it. They deny that seeing the form does anything
          by itself. The form becomes a door only when it is joined to <i>vīchāru</i>, reflection on the Word. This
          is the same pairing as in Bhai Gurdas’s stanza: darshan and shabad, sight and Word.
        </p>

        <h2 id="s5">V. Is It Idolatry? A Dialogue from 1902</h2>

        <p>
          In the spring of 1902 plague swept through the Punjab, and the British government brought doctors from
          England to run vaccination campaigns. Because the doctors spoke no Punjabi, each was given a local
          assistant. One of them was a young Sikh official named Randhir Singh, posted to a doctor in Ludhiana
          district. On a tour of villages the two rode past a place where a Sikh had installed the Guru Granth
          Sahib. Randhir Singh stopped, dismounted and bowed. The doctor, following his assistant, bowed too. Back
          on the road, he asked what he had just bowed to. The conversation that followed became Bhai Randhir
          Singh’s first book (R. Singh, 1910/2004, pp. 5–11).
        </p>

        <p>
          The preface to the 1940 edition says the book was first printed in 1910, with the author’s name hidden
          until the second edition of 1923; a footnote elsewhere in the same printing says it appeared in 1903 (R.
          Singh, 1910/2004, pp. 6, 9). I give the 1910 date, which the publisher’s list of editions also gives, and
          note the conflict.
        </p>

        <p>
          The doctor puts the charge plainly. Idol worship, he says, is worshipping stones or bricks shaped by human
          hands as if they were God. Then he widens it: “in my view, the worship and excessive veneration of
          anything which is not God is also idolatry.” Randhir Singh accepts both definitions and turns them
          around:
        </p>

        <Q
          gu={[
            '‘ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ’ ਨਾ ਤਾਂ ਕੋਈ ਜੜ੍ਹ ਵਸਤੂ ਹਨ ਅਤੇ ਨਾ ਹੀ ਪਰਮੇਸ਼ਰ ਤੋਂ ‘ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ’ ਦਾ ਭਿੰਨ-ਭੇਦ ਹੈ।',
          ]}
          en="“Sri Guru Granth Sahib Ji is neither an inert object, nor is there any separation or difference between Sri Guru Granth Sahib Ji and God.”"
          cite="(R. Singh, 1910/2004, p. 12)"
        />

        <p>
          The argument has two steps, and the book’s preface states them as its two theses (p. 6). First, a
          quality cannot be separated from the one who has it: <span className="gurmukhi" lang="pa">ਗੁਣੀ ਤੇ ਗੁਣ ਅਭੇਦ ਹੁੰਦੇ ਹਨ</span>.
          Gurbani consists of the qualities of the Timeless One, so the Granth that gathers Gurbani is not other
          than the Timeless One. Second, Gurbani is not a <i>description</i> of those qualities but the qualities
          themselves. The Punjabi text uses the English word “description” to make the contrast.
        </p>

        <p>
          Near the end of the book an objector presses the second step. Surely, he says, calling water cold is a
          description of its coldness; saying “cold” does not cool you. Randhir Singh grants that no illustration
          fits perfectly and answers:
        </p>

        <Q
          gu={[
            'ਪਾਣੀ ਦੇ ਠੰਡ ਹੋਣ ਦੇ ਗੁਣ ਪਾਣੀ ਵਿਚ ਹਨ, ਪਾਣੀ ਦੇ ਠੰਡਾ-ਠੰਡਾ ਆਖਣ ਦੇ ਵਿਚ ਨਹੀਂ ਪਰੰਤੂ ਅਕਾਲ ਪੁਰਖ ਦੇ ਗੁਣਾਂ ਨੂੰ ਅਰਥਾਤ ਗੁਰਬਾਣੀ ਦੇ ਆਖਣ, ਭਾਖਣ, ਰਟਣ ਮਾਤਰ ਵਿਚ ਹੀ ਸੱਚੀ ਸ਼ੀਤਲਤਾ (ਠੰਡਕ) ਹੈ।',
          ]}
          en="“The coldness of water is in the water, not in saying ‘cold, cold.’ But in the qualities of the Timeless One, that is, in the very saying, speaking and repeating of Gurbani, there is true coolness.”"
          cite="(R. Singh, 1910/2004, p. 74)"
        />

        <p>
          This is a bold claim, and it is worth seeing how it fits the scholarly picture. Pashaura Singh writes
          that the scripture is called “Guru Granth Sahib” because “it is believed to be the actual embodiment of
          the eternal Guru,” and that it has functioned as “a supratextual source of authority” in Sikh life,
          shaping “personal piety, liturgy, ceremonies, and communal solidarity” (P. Singh, 2003). Sikhs are not
          alone in treating a book as more than its words. Amy Holmes-Tagchungdarpa describes Buddhist villages in
          Sikkim where the volumes of the canon are wrapped in scarves and carried in procession around homes and
          fields. There the books “are not just objects, but are generative, active agents” in the life of the
          community (Holmes-Tagchungdarpa, 2021).
        </p>

        <p>
          What sets Randhir Singh’s argument apart is its ground. He does not say the book is holy because it is
          old, or because the community treats it as holy. He says it is holy because of what its words are. That
          is why his book opens with Guru Arjan’s hymn in Raag Gond (R. Singh, 1910/2004, p. 8):
        </p>

        <Q
          gu={[
            'ਗੁਰੁ ਮੇਰੀ ਪੂਜਾ ਗੁਰੁ ਗੋਬਿੰਦੁ ॥',
            'ਗੁਰੁ ਮੇਰਾ ਪਾਰਬ੍ਰਹਮੁ ਗੁਰੁ ਭਗਵੰਤੁ ॥',
            'ਗੁਰੁ ਮੇਰਾ ਦੇਉ ਅਲਖ ਅਭੇਉ ॥',
            'ਸਰਬ ਪੂਜ ਚਰਨ ਗੁਰ ਸੇਉ ॥੧॥',
          ]}
          tl={[
            'guru merī pūjā guru gobiṅdu',
            'guru merā pārabrahamu guru bhagavaṅtu',
            'guru merā deu alakh abheu',
            'sarab pūj charan gur seu',
          ]}
          en="“The Guru is my worship; the Guru is the Lord of the world. The Guru is my Supreme Brahm; the Guru is God. My Guru is divine, unseen, beyond knowing. I serve the Guru’s feet, which all worship.”"
          cite="Guru Arjan Dev Ji, Gond, Ang 864"
        />

        <p>
          My lecture quoted this hymn under the heading “ਗੋਬਿੰਦੁ ਗੁਰ ਉਪਾਸਨਾ” with two further lines about the
          wish-fulfilling gem and the service of the Guru. I could not find those lines in the hymn, and I have
          left them out. The <i>Mahan Kosh</i> adds a useful note on the word for worship the lecture used.{' '}
          <K g="ਉਪਾਸਨਾ">Upāsanā</K>, Nabha writes, means first of all “the act of sitting near,” then “service,”
          “devotion” and “worship” (Nabha, 1930, s.v. ਉਪਾਸਨਾ). To worship, in this old sense, is to sit close.
        </p>

        <p>
          So is the bow idolatry? By the doctor’s own definitions, Randhir Singh’s answer holds only if the Granth
          really is not “other than God.” A reader who does not share that belief will not be convinced. But
          the Sikh sources give a second answer, and it does not depend on persuading the outsider. It is the
          test of Ang 594. The bow is not idolatry when it leads to <i>vīchāru</i>, reflection on the Word. It
          becomes something like idolatry exactly when it stops at the cloth and the canopy, when one sees and
          does not reflect. The danger the doctor named is real. Gurbani names it first, and names the remedy.
        </p>

        <h2 id="s6">VI. From the Tongue to the Heart</h2>

        <p>
          What does this look like in a life? My lecture described it as three stages, which it called listening,
          accepting and embodying. These are the three steps of Vedanta: <i>śravaṇa</i> (hearing), <i>manana</i>{' '}
          (reflecting) and <i>nididhyāsana</i> (deep meditation). The lecture’s spelling of the third term was
          wrong, and the lecture attributed the scheme to a set of English notes I could not trace to a historical
          source. I do not rely on those notes here. The idea does not need them. <i>Japjī Sāhib</i> gives its own
          version in a single line:
        </p>

        <Q
          gu={['ਗਾਵੀਐ ਸੁਣੀਐ ਮਨਿ ਰਖੀਐ ਭਾਉ ॥', 'ਦੁਖੁ ਪਰਹਰਿ ਸੁਖੁ ਘਰਿ ਲੈ ਜਾਇ ॥']}
          tl={['gāvīai suṇīai mani rakhīai bhāu', 'dukhu parahari sukhu ghari lai jāi']}
          en="“Sing, and listen, and keep love in the mind. Pain is sent away, and peace is taken home.”"
          cite="Guru Nanak Dev Ji, Japji Sahib, pauri 5, Ang 2"
        />

        <p>
          Singing and listening happen in the world of form. They use a throat, ears, instruments, a hall full of
          people. Keeping love in the mind happens where no one can see. The line does not rank them. It joins
          them with a simple “and.” The sargun practice and the nirgun state belong to one movement.
        </p>

        <p>
          The same holds for service. My lecture quoted the line{' '}
          <span className="gurmukhi" lang="pa">ਵਿਚਿ ਦੁਨੀਆ ਸੇਵ ਕਮਾਈਐ</span>, “In the midst of the world, do
          service,” as Bhai Gurdas. It is Guru Nanak’s, in Sri Raag (Ang 26). The hands that wash pots in the langar
          are working in the world of qualities. What the work is meant to do, wearing down the ego, happens beyond
          them.
        </p>

        <p>
          My lecture also included a survey of the ten Gurus. It used some traditional details, such as the length
          of Guru Angad’s service, Guru Har Rai’s dispensary, and Guru Har Krishan’s care for the sick in Delhi,
          which I have not checked against historical sources. I leave them out of this paper. The argument does
          not need them, and they deserve their own careful study.
        </p>

        <h2 id="s7">VII. Conclusion</h2>

        <p>
          The friend in the gurdwara asked whether bowing to a book is idol worship. We can now give a fuller
          answer.
        </p>

        <p>
          Gurbani does not believe in a formless God who stays away from form, nor in a God shut up inside one
          form. It believes in one God who is “without qualities, and also with qualities,” woven through the world
          like threads through cloth. Among all the forms that God fills, the Gurus pointed to one where the light
          is meant to be found: the Word, first in the Gurus’ bodies, then in the Granth and the community. When a
          Sikh bows, the bow is meant for the fragrance and not the petals.
        </p>

        <p>
          But the tradition does not let the bow excuse itself. “Everyone sees the True Guru,” says Guru Amar Das,
          and seeing alone frees no one. The test of a Sikh’s reverence is not how low the forehead goes. It is
          whether, after rising, the person reads, listens and reflects. That is how the form leads back to the
          formless. Guru Amar Das names the end of the journey in Raag Asa:
        </p>

        <Q
          gu={['ਮਨ ਤੂੰ ਜੋਤਿ ਸਰੂਪੁ ਹੈ ਆਪਣਾ ਮੂਲੁ ਪਛਾਣੁ ॥', 'ਮਨ ਹਰਿ ਜੀ ਤੇਰੈ ਨਾਲਿ ਹੈ ਗੁਰਮਤੀ ਰੰਗੁ ਮਾਣੁ ॥']}
          tl={['man tūṅ joti sarūpu hai āpaṇā mūlu pachhāṇu', 'man hari jī terai nāli hai guramatī raṅgu māṇu']}
          en="“O mind, you are the form of light: recognise your own root. O mind, the Lord is with you; through the Guru’s teaching, enjoy his love.”"
          cite="Guru Amar Das Ji, Asa, Ang 441"
        />

        <p>
          Note the word <i>sarūpu</i>, form. Even the human mind, on this reading, is a form of the formless light.
          The garland is not only on the palki. It is also the person bowing in front of it.
        </p>

        <h2 id="refs">References</h2>

        <div className="refs">
          <p>
            Bhai Gurdas. (n.d.). <i>Kabitt savaiye</i>. Text verified against Shabad OS (2022).
          </p>
          <p>
            <i>Dasam Granth</i>. (n.d.). Text and page numbers verified against Shabad OS (2022).
          </p>
          <p>
            DeNapoli, A. E. (2018). Earning God through the “one-hundred rupee note”: Nirguṇa bhakti and religious
            experience among Hindu renouncers in North India. <i>Religions</i>, <i>9</i>(12), 408.{' '}
            <a href="https://doi.org/10.3390/rel9120408">https://doi.org/10.3390/rel9120408</a>
          </p>
          <p>
            Doniger, W. (2014). Saguna and nirguna images of the deity. In <i>On Hinduism</i> (pp. 150–156).
            Oxford University Press.{' '}
            <a href="https://doi.org/10.1093/acprof:oso/9780199360079.003.0012">https://doi.org/10.1093/acprof:oso/9780199360079.003.0012</a>
          </p>
          <p>
            Holmes-Tagchungdarpa, A. (2021). The book as a generative agent: The Buddhist canon as a community
            member in book procession rituals of the Himalayas. <i>MAVCOR Journal</i>, <i>5</i>(2).{' '}
            <a href="https://doi.org/10.22332/mav.ess.2021.5">https://doi.org/10.22332/mav.ess.2021.5</a>
          </p>
          <p>
            Ikeda, A. (2019). Cultural negotiation in early Sikh imagery: Portraiture of the Sikh Gurus to 1849.{' '}
            <i>Sikh Research Journal</i>, <i>4</i>(1), 21–44.{' '}
            <a href="https://doi.org/10.62307/srj.v4i1.113">https://doi.org/10.62307/srj.v4i1.113</a>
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
            Singh, M. (2010). <i>Katha praman sagar</i> [Ocean of proofs for katha]. Chattar Singh Jiwan Singh.
          </p>
          <p>
            Singh, P. (2003). The Guru Granth Sahib: The place of scripture in the Sikh tradition. In{' '}
            <i>The Guru Granth Sahib: Canon, meaning and authority</i> (pp. 265–281). Oxford University Press.{' '}
            <a href="https://doi.org/10.1093/acprof:oso/9780195663341.003.0009">https://doi.org/10.1093/acprof:oso/9780195663341.003.0009</a>
          </p>
          <p>
            Singh, R. (2004). <i>Kī srī gurū granth sāhib jī dī pūjā butaparasatī hai?</i> [Is the worship of Sri
            Guru Granth Sahib idolatry?] (12th ed.). Bhai Sahib Randhir Singh Trust. (Original work published 1910)
          </p>
          <p><i>Sri Guru Granth Sahib</i>. (n.d.). Shiromani Gurdwara Parbandhak Committee.</p>
        </div>

        <p className="mt-10 type-footnote text-ink-600">
          © 2026 Jasvant Singh Dosanjh. Gurbani text follows the standard SGPC edition; Bhai Gurdas and the Dasam
          Granth follow the Shabad OS text; prose from <i>Katha Praman Sagar</i> and from Bhai Randhir Singh is
          quoted from the printed editions. Translations are the author’s own.
        </p>
      </EssayShell>
    </>
  );
}
