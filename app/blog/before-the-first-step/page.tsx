import { Fragment } from 'react';
import EssayShell from '@/components/EssayShell';
import JsonLd from '@/components/JsonLd';
import { Contents, K, KeyTerms, Q } from '@/components/Scripture';
import { pageGraph, pageMetadata, postingGraph, type PageDescriptor } from '@/lib/site-metadata';
import { categoryById, essayBySlug } from '../essays';

const SLUG = 'before-the-first-step';
const essay = essayBySlug(SLUG)!;

const page: PageDescriptor = {
  path: `/blog/${SLUG}`,
  ogSlug: `blog-${SLUG}`,
  title: `${essay.title}: Kirpā, Effort and the Channels of Grace in Gurbani`,
  description:
    'A close reading of the kirpā (grace) chapter in Giani Mal Singh’s Katha Praman Sagar: four channels of grace, two grades of it, and how Gurbani holds divine initiative and human effort together.',
  keywords: [
    'kirpā', 'kirpa', 'grace', 'nadar', 'Katha Praman Sagar', 'Giani Mal Singh', 'udam', 'sangat',
    'Sikh theology', 'grace and effort', 'self-compassion', 'Gurbani', 'Sikh studies',
  ],
};

const base = pageMetadata(page);
export const metadata = { ...base, openGraph: { ...base.openGraph, type: 'article' as const, publishedTime: essay.published, modifiedTime: essay.published, authors: ['Jasvant Singh Dosanjh'], section: 'Research', tags: page.keywords } };

/** Figure 1: the four channels of grace in Katha Praman Sagar, p. 80, with corrected Angs. */
const channels: { g: string; t: string; line: React.ReactNode; gives: string }[] = [
  { g: 'ਪ੍ਰਭ ਕਿਰਪਾ', t: 'the Lord’s grace', line: <><i>prabh kirpā te nām dhiāīai</i>, Ang 180</>, gives: 'The turning itself: the wish to remember at all.' },
  { g: 'ਗੁਰ ਕਿਰਪਾ', t: 'the Guru’s grace', line: <><i>gur kirpā te nām vakhāṇ</i>, Ang 189</>, gives: 'A Name that can be spoken: words, teaching, a path.' },
  { g: 'ਸੰਤ ਕ੍ਰਿਪਾ', t: 'the saints’ grace', line: <><i>sant kirpā te japīai nām</i>, Ang 189</>, gives: 'A practice that is kept up, in company.' },
  { g: 'ਸਾਧ ਕ੍ਰਿਪਾ', t: 'the holy one’s grace', line: <><i>sādh kirpā te sūkā hariā</i>, Ang 102</>, gives: 'Revival: the dried branch turns green.' },
];

const contents: [string, string][] = [
  ['intro', 'Introduction'],
  ['s1', 'I. The source and the word'],
  ['s2', 'II. Four channels'],
  ['s3', 'III. Two grades of grace'],
  ['s4', 'IV. Grace and effort'],
  ['s5', 'V. Grace toward oneself'],
  ['s6', 'VI. The ship and the door'],
  ['s7', 'VII. Conclusion'],
  ['refs', 'References'],
];

const terms: [string, string, React.ReactNode][] = [
  ['ਕਿਰਪਾ', 'kirpā', 'Grace, kindness; from Sanskrit kṛpā. Mal Singh glosses it with five near-synonyms.'],
  ['ਨਦਰਿ', 'nadar', 'The gracious glance; from Persian nazar, “sight.” Gurbani’s most common word for grace.'],
  ['ਅਨੁਗ੍ਰਹ', 'anugrah', 'Favour shown by a superior; the formal Sanskrit term for grace (Nabha, 1930).'],
  ['ਉਦਮੁ', 'udam', 'Effort, exertion, getting up and doing; Gurbani’s word for the human side.'],
  ['ਸਾਧਾਰਣ ਕ੍ਰਿਪਾ', 'sādhāraṇ kirpā', 'Ordinary grace: present everywhere, to everyone, always.'],
  ['ਵਿਸ਼ਿਸ਼ਟ ਕ੍ਰਿਪਾ', 'vishishṭ kirpā', 'Particular grace: shown in the realm of grace, the “certificate” of a completed journey.'],
  ['ਸੰਗਤਿ', 'sangat', 'The congregation; the company in which practice is kept up.'],
  ['ਮੋਖ ਦੁਆਰੁ', 'mokh duār', 'The door of liberation, which Japji says is reached through nadar.'],
];

export default function Post() {
  const posting = postingGraph({
    path: page.path,
    ogSlug: `blog-${SLUG}`,
    title: `${essay.title}: Kirpā, Effort and the Channels of Grace in Giani Mal Singh’s Katha Praman Sagar`,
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
              Every theistic tradition must explain how a finite person comes into contact with the Infinite, and
              most answer with some idea of grace. This essay reads the short chapter on <i>kirpā</i> (grace) in
              Giani Mal Singh’s <i>Katha Praman Sagar</i>, which names four channels through which grace reaches
              a person and two grades in which it is given. I correct the chapter’s references against the text of
              the Guru Granth Sahib and follow each proof-text into its context.
            </p>
            <p className="!mb-0">
              I argue that Gurbani refuses the old choice between grace and effort. It places the two side by side,
              sometimes in neighbouring hymns on the same page, and resolves the tension by prayer rather than by
              theory: “O God, have me make that effort.” I then examine a proposal from the lecture behind this
              essay, that a seeker can show grace toward herself, and set it beside psychological research on
              self-compassion.
            </p>
          </div>
          <div className="text-center order-first" role="img" aria-label="The word kirpā, grace, in Gurmukhi">
            <p className="gurmukhi !m-0 text-navy-900 text-[clamp(4.5rem,12vw,7.5rem)] leading-[1.15] font-medium" aria-hidden="true">
              <span className="text-kesari-700">ਕਿਰਪਾ</span>
            </p>
            <p className="!m-0 type-footnote text-ink-600" aria-hidden="true">
              kirpā, grace: the turning of the Infinite toward the finite
            </p>
          </div>
        </div>

        <figure className="my-10 border-t-2 border-kesari-500">
          <figcaption className="mt-3 mb-4 type-subhead text-ink-600">
            Figure 1. The four channels of grace in <i>Katha Praman Sagar</i> (M. Singh, 2010, p. 80), with the
            proof-text for each (Angs corrected) and what, read in context, each one gives.
          </figcaption>
          <div className="grid sm:grid-cols-[10rem_repeat(2,minmax(0,1fr))] border-t border-navy-800/12 text-[0.92rem] leading-snug">
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Channel</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Proof-text</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900 bg-paper-200">What it gives</div>
            {channels.map((c, i) => (
              <Fragment key={c.t}>
                <div className="pt-4 sm:p-3 sm:border-b border-navy-800/12">
                  <span className="text-kesari-700 font-semibold mr-1">{i + 1}</span>
                  <b className="gurmukhi font-medium text-navy-900" lang="pa">{c.g}</b>{' '}
                  <span className="text-ink-600">{c.t}</span>
                </div>
                <div className="p-3 sm:border-b border-navy-800/12 text-ink-800">{c.line}</div>
                <div className="p-3 border-b border-navy-800/12 text-ink-800 bg-paper-200">{c.gives}</div>
              </Fragment>
            ))}
          </div>
        </figure>

        <Contents items={contents} />

        <KeyTerms terms={terms} />

        <h2 id="intro">Introduction</h2>

        <p>
          Imagine trying to call someone whose number you do not have, in a language you do not speak, across a
          distance you cannot measure. That is roughly the problem every religion that believes in an infinite
          God has to solve. If God is limitless and we are not, how does contact ever happen? Who closes the gap?
        </p>

        <p>
          Most traditions give the same first answer: the gap is closed from the other side. Christian theology
          calls this <i>grace</i>. Hindu devotional traditions speak of <i>kṛpā</i> and <i>prasād</i>. The Guru
          Granth Sahib uses both these words and a third, borrowed from Persian, that is perhaps its favourite:{' '}
          <K g="ਨਦਰਿ">nadar</K>, the glance. In the fourth stanza of Japji, Guru Nanak sets the whole of human
          life between two gifts:
        </p>

        <Q
          gu={['ਕਰਮੀ ਆਵੈ ਕਪੜਾ ਨਦਰੀ ਮੋਖੁ ਦੁਆਰੁ ॥']}
          tl={['karmī āvai kapṛā nadrī mokh duār']}
          en="“By karam (deeds, or His favour) comes the robe [of this body]; by His glance, the door of liberation.”"
          cite="Guru Nanak Dev Ji, Japjī (GGS, n.d., Ang 2)"
        />

        <p>
          But an answer that says “it all depends on God” raises an obvious second question. If grace does
          everything, what is left for us to do? And if we must do something, in what sense is it grace? This
          essay follows how one compendium of the Sikh katha tradition, Giani Mal Singh’s{' '}
          <i>Katha Praman Sagar</i>, handles these questions, and argues that its answer, drawn from Gurbani, is
          neither “grace alone” nor “effort alone” but something more interesting: effort that asks for itself as
          a gift.
        </p>

        <p>
          The essay is based on my own lecture on the chapter. Where the lecture or the chapter misplaces a
          verse, I give the corrected reference; a full list is kept in the site’s verification log. Where the
          lecture goes beyond its source, as it does in proposing a fifth kind of grace, I say so.
        </p>

        <h2 id="s1">I. The Source and the Word</h2>

        <p>
          <i>Katha Praman Sagar</i> is a storehouse of proofs for preachers, arranged by theme (M. Singh, 2010).
          Its compiler, Giani Mal Singh, served for many years as a granthi at Sri Harmandir Sahib and later as
          Jathedar of Takht Sri Kesgarh Sahib, and wrote from within the Giani school with which katha is now most
          closely associated (Mandair, 2026). The chapter on kirpā is one of the book’s shortest, about two and a
          half pages (pp. 80–82). It opens with a definition:
        </p>

        <Q
          gu={['“ਕਿਰਪਾ” ਤੋਂ ਭਾਵ ਹੈ ਮੇਹਰ, ਦਇਆ, ਤਰਸ, ਤੁੱਠਣਾ, ਅਨੁਗ੍ਰਹ। ਕਿਰਪਾ ਕਿੰਨੇ ਤਰ੍ਹਾਂ ਦੀ ਹੈ? ਇਸ ਦੀ ਸਮੱਗਰ ਗਿਣਤੀ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕਦੀ।']}
          en="“By kirpā is meant mehar, daiā, taras, tuṭhṭhṇā, anugrah. Of how many kinds is kirpā? A complete count of it cannot be made.”"
          cite="(M. Singh, 2010, p. 80)"
        />

        <p>
          The five synonyms are worth slowing down for, because each comes from a different corner of
          Punjabi and each shows a different face of the same thing. <i>Mehar</i> (Persian) is kindness, the
          warmth of a superior toward those in his care. <i>Daiā</i> (Sanskrit <i>dayā</i>) is compassion,
          feeling that moves toward suffering. <i>Taras</i> is pity for weakness. <i>Tuṭhṭhṇā</i>, a plain
          Punjabi verb, means “to be pleased,” and it carries an image of a person whose face softens and who then
          gives. And <K g="ਅਨੁਗ੍ਰਹ">anugrah</K> is the formal Sanskrit term for favour; Bhai Kahn Singh Nabha’s{' '}
          <i>Mahan Kosh</i> glosses it with <i>kirpā</i>, <i>dayā</i> and <i>miharbānī</i> and cites a line of
          Guru Arjan, <i>bhaio anugrah prasād santan kai</i>, “grace came, through the kindness of the saints”
          (Nabha, 1930, s.v. <span className="gurmukhi" lang="pa">ਅਨੁਗ੍ਰਹ</span>; GGS, n.d., Ang 612).
        </p>

        <p>
          The point of five words is not that there are five graces. It is that one word is not enough. And the
          sentence that follows makes a stronger claim: grace cannot be fully counted. This is not a confession
          of ignorance. It follows from what grace is. If grace is the activity of a limitless Giver, a complete
          list of its forms would be a limit on the limitless. What can be done, Mal Singh says, is to name the
          forms that Gurbani itself names. He names four.
        </p>

        <h2 id="s2">II. Four Channels</h2>

        <p>
          Mal Singh lists four lines from Guru Arjan, each pairing a source of grace with what it makes possible
          (p. 80). His printed Angs are partly garbled (he gives 190 and 199 for lines on Angs 180 and 189); the
          corrected references are in Figure 1. Read together, the four lines describe a sequence, and the lecture
          behind this essay rightly called them “one grace moving through four stages.”
        </p>

        <h3>1. The Lord’s grace: the turning</h3>

        <Q
          gu={['ਤਉ ਕਿਰਪਾ ਤੇ ਮਾਰਗੁ ਪਾਈਐ ॥', 'ਪ੍ਰਭ ਕਿਰਪਾ ਤੇ ਨਾਮੁ ਧਿਆਈਐ ॥', 'ਪ੍ਰਭ ਕਿਰਪਾ ਤੇ ਬੰਧਨ ਛੁਟੈ ॥', 'ਤਉ ਕਿਰਪਾ ਤੇ ਹਉਮੈ ਤੁਟੈ ॥੧॥']}
          tl={['tau kirpā te mārag pāīai', 'prabh kirpā te nām dhiāīai', 'prabh kirpā te bandhan chhuṭai', 'tau kirpā te haumai tuṭai']}
          en="“By Your grace the path is found; by the Lord’s grace the Name is meditated upon; by the Lord’s grace bonds are loosed; by Your grace ego is broken.”"
          cite="Guru Arjan Dev Ji, Rāg Gauṛī (GGS, n.d., Ang 180; as cited in M. Singh, 2010, p. 80)"
        />

        <p>
          Four outcomes, each traced to grace: finding the path, remembering the Name, being freed, losing the
          ego. The next line of the hymn adds a fifth that matters for everything that follows: <i>tum lāvahu tau
          lāgah sev</i>, “when You attach us, then we take up Your service” (Ang 180). Even the service a person
          offers begins with being attached to it. This is the ground floor of the Sikh account: the very wish to
          seek God is already a sign that God has turned toward you.
        </p>

        <h3>2. The Guru’s grace: words</h3>

        <Q
          gu={['ਹਰਿ ਕੀ ਭਗਤਿ ਜਨਮੁ ਪਰਵਾਣੁ ॥', 'ਗੁਰ ਕਿਰਪਾ ਤੇ ਨਾਮੁ ਵਖਾਣੁ ॥੩॥']}
          tl={['har kī bhagat janam parvāṇ', 'gur kirpā te nām vakhāṇ']}
          en="“Through devotion to the Lord, a life is approved. By the Guru’s grace, speak the Name.”"
          cite="Guru Arjan Dev Ji, Rāg Gauṛī (GGS, n.d., Ang 189)"
        />

        <p>
          <i>Vakhāṇ</i> means to speak out, to declare, to expound. A person may feel drawn toward God and still
          have no words for what they feel. The Guru supplies the words. This is not a small thing. Much of what
          we know, we can only know once we have a language for it, and the Guru’s first gift, in the Sikh account,
          is precisely a language: the Shabad.
        </p>

        <h3>3. The saints’ grace: practice in company</h3>

        <Q
          gu={['ਸੰਤ ਕਾ ਦਰਸੁ ਪੂਰਨ ਇਸਨਾਨੁ ॥', 'ਸੰਤ ਕ੍ਰਿਪਾ ਤੇ ਜਪੀਐ ਨਾਮੁ ॥੧॥ ਰਹਾਉ ॥']}
          tl={['sant kā daras pūran isnān', 'sant kirpā te japīai nām']}
          en="“The sight of the saints is the perfect bathing. By the saints’ grace, the Name is repeated.”"
          cite="Guru Arjan Dev Ji, Rāg Gauṛī (GGS, n.d., Ang 189; as cited in M. Singh, 2010, p. 80)"
        />

        <p>
          The verb changes from <i>vakhāṇ</i>, to speak out, to <i>japīai</i>, to repeat. Knowing the words is one
          thing; saying them every day is another, and the hymn locates the second in the company of the saints.
          The same hymn continues: “In the company of the saints, ego is erased, and the One is seen everywhere”
          (Ang 189). The lecture made the point well: you can understand a musical scale without being able to
          play it, and the congregation is where the playing happens.
        </p>

        <p>
          Here a modern finding offers an interesting parallel. In three large American cohorts followed over
          many years, people who attended religious services at least weekly had lower risks of death, heavy
          drinking and smoking, less depression, anxiety and loneliness, and more purpose in life than those who
          never attended, even after adjusting for their earlier health (Chen et al., 2020). Dunbar (2020), using
          survey data, found that attendance at services, unlike private prayer, was associated with a larger
          circle of close friends and a stronger bond to fellow congregants. These studies say nothing about
          grace. But they confirm a claim the hymn takes for granted: what a person sustains in company differs
          from what they can sustain alone.
        </p>

        <h3>4. The holy one’s grace: revival</h3>

        <Q
          gu={['ਜਨਮ ਜਨਮ ਕਾ ਵਿਛੁੜਿਆ ਮਿਲਿਆ ॥', 'ਸਾਧ ਕ੍ਰਿਪਾ ਤੇ ਸੂਕਾ ਹਰਿਆ ॥', 'ਸੁਮਤਿ ਪਾਏ ਨਾਮੁ ਧਿਆਏ ਗੁਰਮੁਖਿ ਹੋਏ ਮੇਲਾ ਜੀਉ ॥੩॥']}
          tl={['janam janam kā vichhuṛiā miliā', 'sādh kirpā te sūkā hariā', 'sumat pāe nām dhiāe gurmukh hoe melā jīu']}
          en="“Parted for lifetimes, I am reunited; by the holy one’s grace the withered has turned green. I have found good understanding and meditate on the Name; as the Guru’s follower, I have met Him.”"
          cite="Guru Arjan Dev Ji, Rāg Mājh (GGS, n.d., Ang 102; as cited in M. Singh, 2010, p. 80)"
        />

        <p>
          The last image is the most vivid: <i>sūkā hariā</i>, the dried-up turns green. Anyone who has kept up a
          spiritual practice knows the dry season, when prayer is recited but not felt and the gurdwara is
          attended but not entered. The fourth grace is the one that answers that state. It does not add a new
          practice; it brings an old one back to life.
        </p>

        <p>
          Laid side by side, the four lines form a sequence: the turning (the Lord), the words (the Guru), the
          practice (the saints), and the revival (the holy one). It would be a mistake to read these as four
          different Givers. The tradition holds that the Guru, the saint and the holy one are channels of the one
          Giver. But the sequence is a useful diagnosis, as the lecture suggested. A person who has lost the wish
          to practise needs the first grace; one who practises without understanding needs the second; one who
          understands but cannot keep it up needs the third; one who keeps it up but feels nothing needs the
          fourth.
        </p>

        <h2 id="s3">III. Two Grades of Grace</h2>

        <p>Mal Singh then adds a distinction that he attributes to “wise scholars”:</p>

        <Q
          gu={['੧. ਇਕ ਸਾਧਾਰਣ ਕ੍ਰਿਪਾ, ਜੋ ਸਰਬ ਵਿਆਪੀ ਮੰਨੀ ਹੈ। ਹਰ ਇਕ ਥਾਂ ਸਭ ਨੂੰ ਹਮੇਸ਼ਾ ਪ੍ਰਾਪਤ ਹੁੰਦੀ ਹੈ।', '੨. ਦੂਜੀ ਵਿਸ਼ਿਸ਼ਟ ਕ੍ਰਿਪਾ ਜੋ ਕਰਮ-ਖੰਡ ਦੁਆਰਾ ਅਭਿਵਿਅਕਤ ਹੋਈ ਹੈ। ਇਹ ਵਿਸ਼ਿਸ਼ਟ ਕ੍ਰਿਪਾ ਅਧਿਆਤਮਿਕ ਯਾਤਰਾ ਦੀ ਕਾਮਯਾਬੀ ਦਾ ਪ੍ਰਮਾਣ ਪੱਤਰ ਹੈ।']}
          en="“1. One is ordinary grace, which is held to be all-pervading. It is received by everyone, everywhere, always. 2. The second is particular grace, which is made manifest through the Realm of Grace. This particular grace is the certificate of success of the spiritual journey.”"
          cite="(M. Singh, 2010, p. 81)"
        />

        <p>
          <K g="ਸਾਧਾਰਣ ਕ੍ਰਿਪਾ">Sādhāraṇ kirpā</K>, ordinary grace, is the grace of existence itself: the air, the
          breath, the human body. Guru Arjan, quoted on the same page, thanks God for it: <i>tumrī kirpā te
          mānukh deh pāī hai</i>, “by Your grace I obtained this human body” (Ang 207). Nobody earns it, and nobody
          is left out of it.
        </p>

        <p>
          <K g="ਵਿਸ਼ਿਸ਼ਟ ਕ੍ਰਿਪਾ">Vishishṭ kirpā</K>, particular grace, is different, and Mal Singh is precise
          about where it is shown: in <i>karam khaṇḍ</i>, the “Realm of Grace,” the fourth of the five realms of
          spiritual ascent described at the end of Japji. (The lecture described it as grace “earned by
          proximity”; the chapter says no such thing, and the idea of earning it sits uneasily with the word
          itself.) Of that realm Japji says: <i>karam khaṇḍ kī bāṇī jor</i>, “in the Realm of Grace, the Word is
          power,” and no one dwells there but spiritual heroes filled with the Lord (Ang 8). Particular grace, then,
          is not a better grade of gift handed to favourites. It is the same grace recognised at the far end of a
          journey, as a certificate is the same education recognised at the end of a course.
        </p>

        <p>
          The distinction is close to one that Christian and Hindu theologians have long debated: how can grace
          be freely given by God and also available to all? In a study comparing the Catholic theologian Karl
          Rahner with South Indian Śrīvaiṣṇava thinkers, Barua (2010) shows how both traditions tried to affirm at
          once the divine freedom and the divine accessibility to all human beings, and notes that Rahner denied
          that grace is offered only to a chosen few. Mal Singh’s two grades give the Sikh version of the same
          double claim. Ordinary grace is universal; particular grace is free. Neither is purchased.
        </p>

        <p>
          Mal Singh then says which grade the Name belongs to: the Name remembered “through His grace,” in the
          proof-texts he has quoted, means particular grace (p. 81). His proofs make the point that remembering is
          itself a gift:
        </p>

        <Q
          gu={['ਨਦਰਿ ਕਰੇ ਤਾ ਸਿਮਰਿਆ ਜਾਇ ॥', 'ਆਤਮਾ ਦ੍ਰਵੈ ਰਹੈ ਲਿਵ ਲਾਇ ॥', 'ਆਤਮਾ ਪਰਾਤਮਾ ਏਕੋ ਕਰੈ ॥', 'ਅੰਤਰ ਕੀ ਦੁਬਿਧਾ ਅੰਤਰਿ ਮਰੈ ॥੧॥']}
          tl={['nadar kare tā simriā jāi', 'ātmā dravai rahai liv lāi', 'ātmā parātmā eko karai', 'antar kī dubidhā antar marai']}
          en="“When He casts His glance, then He is remembered. The soul melts, and stays absorbed in love. The soul and the Supreme Soul become one; the duality within dies within.”"
          cite="Guru Nanak Dev Ji, Rāg Dhanāsarī (GGS, n.d., Ang 661; as cited in M. Singh, 2010, p. 82)"
        />

        <p>
          The verb <i>dravai</i> is striking. It is used of things that melt, like wax or butter near a flame. The
          soul does not climb toward God under its own power. It softens under God’s glance, and the softening is
          what makes it able to remember.
        </p>

        <h2 id="s4">IV. Grace and Effort</h2>

        <p>
          All of this raises the question the lecture put sharply: if grace must come first, even before the wish
          for grace, what is left for us? Are we really doing anything?
        </p>

        <p>
          Gurbani’s first answer is that we must act, and it uses a word for it: <K g="ਉਦਮੁ">udam</K>, effort,
          exertion, getting up and doing. A salok of Guru Arjan reads almost like a coach’s instruction:
        </p>

        <Q
          gu={['ਉਦਮੁ ਕਰੇਦਿਆ ਜੀਉ ਤੂੰ ਕਮਾਵਦਿਆ ਸੁਖ ਭੁੰਚੁ ॥', 'ਧਿਆਇਦਿਆ ਤੂੰ ਪ੍ਰਭੂ ਮਿਲੁ ਨਾਨਕ ਉਤਰੀ ਚਿੰਤ ॥੧॥']}
          tl={['udam karediā jīu tūṅ kamāvdiā sukh bhuñch', 'dhiāidiā tūṅ prabhū mil nānak utarī chint']}
          en="“Making effort, live; earning, enjoy peace. Meditating, meet God, O Nanak, and your anxiety is gone.”"
          cite="Guru Arjan Dev Ji, salok in Gūjrī kī Vār (GGS, n.d., Ang 522)"
        />

        <p>
          Elsewhere the same Guru reports the result: <i>udam karat man nirmal hoā</i>, “making the effort, my mind
          became pure; walking on the Lord’s path, all my doubt was lost” (Ang 99). And Guru Amar Das scolds the
          mind for not making it: “O brother, explain this to your mind: O mind, why are you lazy? As the Guru’s
          follower, meditate on the Name” (Ang 28).
        </p>

        <p>
          But Gurbani does not leave effort standing on its own. Two hymns of Guru Arjan in Sirī Rāg sit next to
          each other on Ang 48, and they read like the two halves of an argument. One ends by saying that
          everything is in God’s hands:
        </p>

        <Q
          gu={['ਕਰੇ ਕਰਾਏ ਆਪਿ ਪ੍ਰਭੁ ਸਭੁ ਕਿਛੁ ਤਿਸ ਹੀ ਹਾਥਿ ॥']}
          tl={['kare karāe āp prabh sabh kichh tis hī hāth']}
          en="“God Himself does and causes to be done; everything is in His hands.”"
          cite="Guru Arjan Dev Ji, Sirī Rāg (GGS, n.d., Ang 48)"
        />

        <p>And the very next hymn but one opens with a command:</p>

        <Q
          gu={['ਉਦਮੁ ਕਰਿ ਹਰਿ ਜਾਪਣਾ ਵਡਭਾਗੀ ਧਨੁ ਖਾਟਿ ॥', 'ਸੰਤਸੰਗਿ ਹਰਿ ਸਿਮਰਣਾ ਮਲੁ ਜਨਮ ਜਨਮ ਕੀ ਕਾਟਿ ॥੧॥']}
          tl={['udam kar har jāpṇā vaḍbhāgī dhan khāṭ', 'santsang har simarṇā mal janam janam kī kāṭ']}
          en="“Make the effort and meditate on the Lord; O fortunate one, earn this wealth. In the company of the saints, remember the Lord, and cut away the filth of many lifetimes.”"
          cite="Guru Arjan Dev Ji, Sirī Rāg (GGS, n.d., Ang 48)"
        />

        <p>
          Japji puts the first half at its most extreme. In its thirty-third stanza, Guru Nanak lists everything
          a person has no power over (speaking, keeping silent, asking, giving, living, dying, understanding,
          escaping the world) and ends: <i>jis hath jor kar vekhai soi</i>, “He in whose hand the power is, does
          and watches” (Ang 7). Yet earlier in the same composition Guru Nanak gives instructions about what to do in
          the hours before dawn (Ang 2).
        </p>

        <p>
          How do the two fit together? Philosophers have tried to fit them together by theory, and the attempts
          are famous: Augustine against Pelagius, or the Śrīvaiṣṇava debate over whether the soul is carried like
          a kitten in its mother’s mouth or clings like a baby monkey to its mother. Gurbani’s answer is not a
          theory. It is a prayer. On Ang 137, Guru Arjan writes:
        </p>

        <Q
          gu={['ਕਰਿ ਕਿਰਪਾ ਪ੍ਰਭ ਆਪਣੀ ਜਨ ਧੂੜੀ ਸੰਗਿ ਸਮਾਉ ॥', 'ਜਿਉ ਤੂੰ ਰਾਖਹਿ ਤਿਉ ਰਹਾ ਤੇਰਾ ਦਿਤਾ ਪੈਨਾ ਖਾਉ ॥', 'ਉਦਮੁ ਸੋਈ ਕਰਾਇ ਪ੍ਰਭ ਮਿਲਿ ਸਾਧੂ ਗੁਣ ਗਾਉ ॥']}
          tl={['kar kirpā prabh āpṇī jan dhūṛī sang samāu', 'jiu tūṅ rākhahi tiu rahā terā ditā painā khāu', 'udam soī karāi prabh mil sādhū guṇ gāu']}
          en="“Show Your grace, God, that I may merge with the dust of Your servants. As You keep me, so I live; I wear and eat what You give. O God, have me make that very effort: to meet the holy and sing Your praises.”"
          cite="Guru Arjan Dev Ji, Din Raiṇ, Rāg Mājh (GGS, n.d., Ang 137)"
        />

        <p>
          <i>Udam soī karāi prabh</i>: “God, cause me to make that effort.” Here the two halves meet in a single
          sentence. The effort is real; it is the seeker who will meet the holy and sing. But the seeker asks for
          the effort itself as a gift. This is, I think, the deepest answer the tradition gives to the puzzle. You
          will not know, while you are making an effort, whether it is “really yours” or grace working through you,
          and Gurbani suggests that the question does not need an answer. Your task is to move and to ask to be
          moved. The accounting belongs to God.
        </p>

        <h2 id="s5">V. Grace Toward Oneself</h2>

        <p>
          The lecture behind this essay went one step further than its source. Having laid out four channels of
          grace, all of them coming from outside the seeker, it proposed a fifth, which it called{' '}
          <i>ātam kirpā</i>, “grace toward oneself”: the seeker’s refusal to abandon her own withered state, shown
          in getting up for prayer when she feels nothing, going to the congregation when she feels disconnected,
          and looking honestly at where she stands. This term does not appear in <i>Katha Praman Sagar</i>, and I
          want to be clear that it is a proposal, not a received doctrine. But it is worth testing, both against
          Gurbani and against what we know about people.
        </p>

        <p>
          Gurbani does address the self as an agent. Its most common audience is the mind: <i>man mere</i>, “O my
          mind.” And it describes inner acts that a person performs on herself. Guru Amar Das writes, “Whoever
          recognised their own self obtained the treasure of the Name” (<i>āpṇā āp pachhāṇiā nām nidhān pāiā</i>,
          Ang 1088), and Guru Nanak, “When the self departed, peace was found, as water merges with water” (<i>āp
          gaiā sukh pāiā mil salalai salal samāi</i>, Ang 22). Recognising oneself honestly and letting go of
          oneself are both things a seeker does to herself.
        </p>

        <p>
          What Gurbani does not do is call these acts grace, and that difference matters. In the hymns, the
          seeker’s acts toward herself are always responses to a grace already given: the mind is instructed, but
          the instruction comes from the Guru. If “grace toward oneself” is understood that way, as a way of
          receiving rather than a rival source, it fits the tradition well.
        </p>

        <p>
          It also fits a well-studied finding in psychology. Neff (2003) defined <i>self-compassion</i> as being
          kind and understanding toward oneself in pain or failure rather than harshly self-critical, seeing one’s
          failures as part of the common human experience, and holding painful feelings in balanced awareness.
          One might expect self-compassion to make people complacent. Breines and Chen (2012) tested exactly that
          in four experiments and found the opposite: people prompted to treat a recent failure with
          self-compassion were more motivated to repair moral mistakes, spent longer studying after failing a
          difficult test, and were more motivated to change a personal weakness. As the authors put it, taking an
          accepting approach to personal failure may, paradoxically, make people more motivated to improve.
        </p>

        <p>
          This is close to what the lecture meant. The seeker who scolds herself for being dry often stops
          practising altogether. The seeker who is patient with her own dryness, and turns up anyway, gives grace
          a place to land. Psychology cannot tell us where grace comes from. It can tell us that harshness toward
          oneself is not the condition in which effort grows.
        </p>

        <h2 id="s6">VI. The Ship and the Door</h2>

        <p>
          Mal Singh ends the chapter with the longest quotation in it, a <i>savaiyā</i> of the bard Bhaṭṭ Gayand
          from the end of the Guru Granth Sahib. It places grace in history:
        </p>

        <Q
          gu={['ਗੁਰੁ ਜਹਾਜੁ ਖੇਵਟੁ ਗੁਰੂ ਗੁਰ ਬਿਨੁ ਤਰਿਆ ਨ ਕੋਇ ॥', 'ਗੁਰ ਪ੍ਰਸਾਦਿ ਪ੍ਰਭੁ ਪਾਈਐ ਗੁਰ ਬਿਨੁ ਮੁਕਤਿ ਨ ਹੋਇ ॥', 'ਗੁਰੁ ਨਾਨਕੁ ਨਿਕਟਿ ਬਸੈ ਬਨਵਾਰੀ ॥', 'ਤਿਨਿ ਲਹਣਾ ਥਾਪਿ ਜੋਤਿ ਜਗਿ ਧਾਰੀ ॥']}
          tl={['gur jahāj khevaṭ gurū gur bin tariā na koi', 'gur prasād prabh pāīai gur bin mukat na hoi', 'gur nānak nikaṭ basai banvārī', 'tin lahṇā thāp jot jag dhārī']}
          en="“The Guru is the ship, the Guru the boatman; without the Guru no one crosses. By the Guru’s grace God is found; without the Guru there is no liberation. Guru Nanak dwells close to the Lord; he established Lahiṇā and set the Light in the world.”"
          cite="Bhaṭṭ Gayand, Savaiye in praise of the fourth Guru (GGS, n.d., Ang 1401; as cited in M. Singh, 2010, p. 81)"
        />

        <p>
          The savaiyā goes on to trace the Light from Guru Nanak to Guru Angad, to Guru Amar Das and to Guru Ram
          Das, and then makes a promise: “Those who bow at His feet and take refuge find peace; they are called the
          Guru’s followers of supreme bliss” (Ang 1401). Grace here is not a private feeling between a soul and
          God. It has an address. It comes through a line of teachers, and the seeker does not build her own boat.
          She boards one that has been sailing since Guru Nanak.
        </p>

        <p>
          The lecture paired this with a verse of Guru Amar Das that the chapter also quotes, though it misplaces
          it: <i>kirpā karahu gur melahu har jīu pāvau mokh duār</i>, “Show grace, dear Lord, and unite me with the
          Guru, that I may find the door of liberation” (Ang 1276). The prayer asks for three things in a single
          breath (grace, the Guru, liberation), and they are really one request at three levels: grace is the
          means, the Guru is the channel, liberation is the end. It is the same door that Japji named in the
          verse with which this essay began: <i>nadrī mokh duār</i>.
        </p>

        <p>
          The lecture closed with a line from the <i>Sarabloh Granth</i>, a text traditionally attributed to
          Guru Gobind Singh, which describes the Khalsa in terms of inner taste rather than outward form:
        </p>

        <Q
          gu={['ਆਤਮ ਰਸ ਜਿਹ ਜਾਨਹੀ ਸੋ ਹੈ ਖ਼ਾਲਸ ਦੇਵ ॥', 'ਪ੍ਰਭ ਮਹਿ ਮੋ ਮਹਿ ਤਾਸ ਮਹਿ ਰੰਚਕ ਨਾਹਨ ਭੇਦ ॥']}
          tl={['ātam ras jih jānhī so hai khālas dev', 'prabh mahi mo mahi tās mahi rañchak nāhan bhed']}
          en="“One who knows the taste of the self is the divine Khalsa. Between God, me and that one there is not the slightest difference.”"
          cite="Sarabloh Granth, Khālsā Mahimā (text verified against Shabad OS, 2022)"
        />

        <p>
          The verse makes the end of the journey a matter of knowledge by taste, <i>ātam ras</i>. Read with the
          rest of the chapter, it describes particular grace from the inside: the certificate, received.
        </p>

        <h2 id="s7">VII. Conclusion</h2>

        <p>
          Mal Singh’s chapter on kirpā is short, and its argument can be stated in a few sentences. Grace cannot
          be counted, but Gurbani names four channels through which it reaches a person: the Lord’s, which turns
          her toward God; the Guru’s, which gives her words; the saints’, which keeps her practising; and the holy
          one’s, which revives her when she has dried up. Grace is given in two grades, the ordinary grace that
          surrounds everyone and the particular grace recognised at the end of the journey, and neither is
          bought.
        </p>

        <p>
          Gurbani does not let this become an excuse for doing nothing. It commands effort and praises it, and it
          refuses to explain how effort and grace fit together in theory. Instead it prays: <i>udam soī karāi
          prabh</i>, “God, have me make that effort.” That prayer is perhaps the most useful thing a student can
          take from the chapter. It asks you to do everything you can, and to hold even your best effort as a gift.
          And if the lecture’s idea of “grace toward oneself” is right, it adds one more instruction: when you find
          yourself dry, be patient with yourself, and turn up anyway. That is where the green comes back.
        </p>

        <h2 id="refs">References</h2>
        <div className="refs">
          <p>
            Barua, A. (2010). A world filled with grace: Conceptualizing the divine in Hindu devotionalism and Karl
            Rahner. <i>Journal of Hindu-Christian Studies</i>, <i>23</i>(1).{' '}
            <a href="https://doi.org/10.7825/2164-6279.1462">https://doi.org/10.7825/2164-6279.1462</a>
          </p>
          <p>
            Breines, J. G., &amp; Chen, S. (2012). Self-compassion increases self-improvement motivation.{' '}
            <i>Personality and Social Psychology Bulletin</i>, <i>38</i>(9), 1133–1143.{' '}
            <a href="https://doi.org/10.1177/0146167212445599">https://doi.org/10.1177/0146167212445599</a>
          </p>
          <p>
            Chen, Y., Kim, E. S., &amp; VanderWeele, T. J. (2020). Religious-service attendance and subsequent health
            and well-being throughout adulthood: Evidence from three prospective cohorts.{' '}
            <i>International Journal of Epidemiology</i>, <i>49</i>(6), 2030–2040.{' '}
            <a href="https://doi.org/10.1093/ije/dyaa120">https://doi.org/10.1093/ije/dyaa120</a>
          </p>
          <p>
            Dunbar, R. I. M. (2020). Religiosity and religious attendance as factors in wellbeing and social
            engagement. <i>Religion, Brain &amp; Behavior</i>, <i>11</i>(1), 17–26.{' '}
            <a href="https://doi.org/10.1080/2153599X.2020.1712618">https://doi.org/10.1080/2153599X.2020.1712618</a>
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
            Neff, K. D. (2003). Self-compassion: An alternative conceptualization of a healthy attitude toward
            oneself. <i>Self and Identity</i>, <i>2</i>(2), 85–101.{' '}
            <a href="https://doi.org/10.1080/15298860309032">https://doi.org/10.1080/15298860309032</a>
          </p>
          <p>
            <i>Sarabloh Granth</i>. (n.d.). Text verified against Shabad OS (2022).
          </p>
          <p>
            Shabad OS. (2022). <i>Shabad OS database</i> (Version 4.8.7) [Data set].{' '}
            <a href="https://github.com/shabados/database">https://github.com/shabados/database</a>
          </p>
          <p>
            Singh, M. (2010). <i>Katha praman sagar</i> [Ocean of proofs for katha]. Chattar Singh Jiwan Singh.
          </p>
          <p><i>Sri Guru Granth Sahib</i>. (n.d.). Shiromani Gurdwara Parbandhak Committee.</p>
        </div>

        <p className="mt-10 type-footnote text-ink-600">
          © 2026 Jasvant Singh Dosanjh. Gurbani text follows the standard SGPC edition; the Sarabloh Granth
          follows the Shabad OS text. Translations of Gurbani and of <i>Katha Praman Sagar</i> are the author’s
          own.
        </p>
      </EssayShell>
    </>
  );
}
