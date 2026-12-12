import { Fragment } from 'react';
import EssayShell from '@/components/EssayShell';
import JsonLd from '@/components/JsonLd';
import { Contents, K, KeyTerms, Q } from '@/components/Scripture';
import { pageGraph, pageMetadata, postingGraph, type PageDescriptor } from '@/lib/site-metadata';
import { categoryById, essayBySlug } from '../essays';

const SLUG = 'ghee-and-sugar';
const essay = essayBySlug(SLUG)!;

const page: PageDescriptor = {
  path: `/blog/${SLUG}`,
  ogSlug: `blog-${SLUG}`,
  title: `${essay.title}: Bhagti, Knowledge and the Nine Forms of Devotion in Gurbani`,
  description:
    'A close reading of the bhagti (devotion) chapter in Giani Mal Singh’s Katha Praman Sagar: why devotion is required of everyone, Guru Hargobind’s parable of ghee and sugar on knowledge and devotion, and how the nine forms of devotion are re-read through Gurbani.',
  keywords: [
    'bhagti', 'bhakti', 'devotion', 'gyān', 'knowledge', 'navadhā bhakti', 'nine forms of devotion',
    'Katha Praman Sagar', 'Giani Mal Singh', 'Suraj Granth', 'Bhai Gurdas', 'intellectual humility',
    'Sikh theology', 'Sikh studies',
  ],
};

const base = pageMetadata(page);
export const metadata = { ...base, openGraph: { ...base.openGraph, type: 'article' as const, publishedTime: essay.published, modifiedTime: essay.published, authors: ['Jasvant Singh Dosanjh'], section: 'Research', tags: page.keywords } };

/** Figure 1: the nine forms as Katha Praman Sagar gives them (pp. 88–89), with exemplar and corrected proof-text. */
const nine: { g: string; t: string; who: string; line: React.ReactNode }[] = [
  { g: 'ਸ੍ਰਵਣ', t: 'listening', who: 'Kāk Bhusuṇḍ', line: <>“Give me millions of ears,” Ang 781</> },
  { g: 'ਸਿਮਰਨ', t: 'remembering', who: 'Shesh Nāg', line: <>“Never forget Hari from the mind,” Ang 210</> },
  { g: 'ਕੀਰਤਨ', t: 'singing praise', who: 'Nārad', line: <>“Give me a hundred thousand tongues,” Ang 780</> },
  { g: 'ਪਾਦ ਸੇਵ', t: 'serving the feet', who: 'Lakshmī', line: <>“The honey of the lotus feet,” Ang 13</> },
  { g: 'ਅਰਚਨ', t: 'worship', who: 'Kubijā and Sudāmā', line: <>“Your Name my sandalwood,” Ang 489</> },
  { g: 'ਦਾਸਾ', t: 'servanthood', who: 'Hanūmān', line: <>“I am Your bought servant,” Ang 739</> },
  { g: 'ਸਖਪਨ', t: 'friendship', who: 'Arjun', line: <>“You are my companion, my friend,” Ang 181</> },
  { g: 'ਬੰਦਨਾ', t: 'bowing', who: 'Prithū; Akrūr', line: <>“I bow, prostrate, salute,” Ang 820</> },
  { g: 'ਸਰਬ ਨਿਵੇਦਨ', t: 'offering all', who: 'Bali', line: <>“Soul and body are all Yours,” Ang 383</> },
];

const contents: [string, string][] = [
  ['intro', 'Introduction'],
  ['s1', 'I. The source and the word'],
  ['s2', 'II. Why everyone'],
  ['s3', 'III. Ghee and sugar'],
  ['s4', 'IV. Nine forms'],
  ['s5', 'V. Nine into one'],
  ['s6', 'VI. Conclusion'],
  ['refs', 'References'],
];

const terms: [string, string, React.ReactNode][] = [
  ['ਭਗਤਿ', 'bhagti', 'Devotion; Sanskrit bhakti. The Mahan Kosh gives its first sense as “share, portion,” then service, worship and faith.'],
  ['ਗਿਆਨ', 'gyān', 'Knowledge, especially knowledge of ultimate reality; Sanskrit jñāna.'],
  ['ਪ੍ਰੇਮ ਭਗਤਿ', 'prem bhagti', 'Loving devotion; in Bhai Gurdas, the single devotion into which the nine forms resolve.'],
  ['ਨਵਧਾ ਭਗਤੀ', 'navadhā bhagtī', 'Ninefold devotion; a list inherited from the Bhāgavata Purāṇa.'],
  ['ਕੈਵਲ', 'kaival', 'Liberation as “aloneness”; the goal that, some said, knowledge alone secures.'],
  ['ਘ੍ਰਿਤ', 'ghrit', 'Ghee, clarified butter; in the parable, knowledge.'],
  ['ਮਿਸਰੀ', 'misrī', 'Crystallised sugar; in the parable, devotion.'],
  ['ਨਿਜ ਘਰਿ', 'nij ghar', 'One’s own home; the inner dwelling where the seeker comes to rest.'],
];

export default function Post() {
  const posting = postingGraph({
    path: page.path,
    ogSlug: `blog-${SLUG}`,
    title: `${essay.title}: Bhagti, Knowledge and the Nine Forms of Devotion in Giani Mal Singh’s Katha Praman Sagar`,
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
              Indian religious thought has long debated whether liberation comes through knowledge or through
              devotion. This essay reads the short chapter on <i>bhagti</i> in Giani Mal Singh’s{' '}
              <i>Katha Praman Sagar</i>, which answers in three moves: a claim from Gurbani that devotion is required
              of every human being; a parable, attributed to Guru Hargobind in Kavi Santokh Singh’s{' '}
              <i>Suraj Granth</i>, in which knowledge is ghee and devotion is sugar; and the classical list of nine
              forms of devotion, each paired with a line of Gurbani. I correct the chapter’s and the lecture’s
              references against the text.
            </p>
            <p className="!mb-0">
              I argue that the chapter does something subtler than adopt the inherited list. Each Puranic form is
              matched to a line of Gurbani that turns it inward, and Bhai Gurdas, quoted at the chapter’s close,
              folds all nine into one: <i>prem bhagti</i>, loving devotion. The ghee-and-sugar parable makes the
              same point about knowledge. It is not rejected but made digestible, and I set it beside research on
              intellectual humility.
            </p>
          </div>
          <div className="text-center order-first" role="img" aria-label="The word bhagti, devotion, in Gurmukhi">
            <p className="gurmukhi !m-0 text-navy-900 text-[clamp(4.5rem,12vw,7.5rem)] leading-[1.15] font-medium" aria-hidden="true">
              <span className="text-kesari-700">ਭਗਤਿ</span>
            </p>
            <p className="!m-0 type-footnote text-ink-600" aria-hidden="true">
              bhagti, devotion: the sugar that makes knowledge digestible
            </p>
          </div>
        </div>

        <figure className="my-10 border-t-2 border-kesari-500">
          <figcaption className="mt-3 mb-4 type-subhead text-ink-600">
            Figure 1. The nine forms of devotion in <i>Katha Praman Sagar</i> (M. Singh, 2010, pp. 88–89): the
            exemplar Mal Singh names for each, and the line of Gurbani he pairs with it (Angs corrected).
          </figcaption>
          <div className="grid sm:grid-cols-[11rem_9rem_minmax(0,1fr)] border-t border-navy-800/12 text-[0.92rem] leading-snug">
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Form</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Exemplar</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900 bg-paper-200">Gurbani</div>
            {nine.map((n, i) => (
              <Fragment key={n.t}>
                <div className="pt-4 sm:p-3 sm:border-b border-navy-800/12">
                  <span className="text-kesari-700 font-semibold mr-1">{i + 1}</span>
                  <b className="gurmukhi font-medium text-navy-900" lang="pa">{n.g}</b>{' '}
                  <span className="text-ink-600">{n.t}</span>
                </div>
                <div className="p-3 sm:border-b border-navy-800/12 text-ink-800">{n.who}</div>
                <div className="p-3 border-b border-navy-800/12 text-ink-800 bg-paper-200">{n.line}</div>
              </Fragment>
            ))}
          </div>
        </figure>

        <Contents items={contents} />

        <KeyTerms terms={terms} />

        <h2 id="intro">Introduction</h2>

        <p>
          There are, roughly speaking, two kinds of religious person. One wants to understand. She reads, asks
          hard questions, compares traditions and wants to know what is true. The other wants to love. He sings,
          serves, bows and wants to be near God. Most of us are some mixture, but the two temperaments pull in
          different directions, and every tradition has had arguments about which one matters more.
        </p>

        <p>
          In India the argument has a name: <K g="ਗਿਆਨ">gyān</K> (Sanskrit <i>jñāna</i>, knowledge) against{' '}
          <K g="ਭਗਤਿ">bhagti</K> (<i>bhakti</i>, devotion). One influential answer held that knowledge is enough:
          to know truly that the self and the Absolute are one is already to be free. Others answered that love is
          the higher way, and some of the most important Indian thinkers spent their careers trying to show how
          the two could be one. The philosopher Chakravarthi Ram-Prasad, for example, reads the eleventh-century
          theologian Rāmānuja as pointing to “a single state of consciousness” that is at once the cognition of
          nonduality and the experience of happiness, so that devotion and the self’s realisation are not two
          different things (Ram-Prasad, 2022).
        </p>

        <p>
          This essay follows how the Sikh katha tradition handles the question, through the chapter on bhagti in
          Giani Mal Singh’s <i>Katha Praman Sagar</i>. The chapter is short, and most of it is quotation. But the
          quotations are arranged with care, and they add up to an answer: knowledge is real nourishment, but it
          cannot be eaten alone; and the many forms of devotion are, in the end, one.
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
          Giani school with which katha is now most closely associated (Mandair, 2026). The chapter on bhagti runs
          from page 87 to page 90. It has three parts: three lines of Gurbani on why devotion is necessary and
          hard; a passage from the <i>Suraj Granth</i> on knowledge and devotion; and a list of nine forms of
          devotion, closed by a stanza of Bhai Gurdas.
        </p>

        <p>
          The word itself repays attention. The lecture said that <i>bhakti</i> comes from the Sanskrit root{' '}
          <i>bhaj</i>, “to share, to participate.” The <i>Mahan Kosh</i> supports this in an interesting way. Its
          first gloss for <span className="gurmukhi" lang="pa">ਭਗਤਿ</span> is not “devotion” at all but{' '}
          <i>vibhāg</i>, <i>bāṇṭ</i>, “division, share, portion”; only then come service, worship and faith (Nabha,
          1930, s.v. ਭਗਤਿ). A <i>bhagat</i>, on this account, is one who has a share in God, and in whom God has a
          share. The definition Nabha then quotes from Guru Amar Das is simpler still:
        </p>

        <Q
          gu={['ਹਰਿ ਭਗਤਿ ਹਰਿ ਕਾ ਪਿਆਰੁ ਹੈ ਜੇ ਗੁਰਮੁਖਿ ਕਰੇ ਬੀਚਾਰੁ ॥']}
          tl={['har bhagat har kā piār hai je gurmukh kare bīchār']}
          en="“Devotion to Hari is love of Hari, if the Gurmukh reflects on it.”"
          cite="Guru Amar Das Ji, Sirī Rāg (GGS, n.d., Ang 28)"
        />

        <p>
          Note the condition at the end. Devotion is love, but love that has been thought about: <i>je gurmukh
          kare bīchār</i>. The whole chapter will turn on that pairing.
        </p>

        <h2 id="s2">II. Why Everyone</h2>

        <p>
          Mal Singh opens with a strong claim: “Bhagti is necessary for every human being” (M. Singh, 2010,
          p. 87). It is not a specialism for the pious. He supports it with two lines. The first is from the{' '}
          <i>Sukhmanī</i> of Guru Arjan:
        </p>

        <Q
          gu={['ਭਗਤਿ ਭਾਇ ਤਰੀਐ ਸੰਸਾਰੁ ॥', 'ਬਿਨੁ ਭਗਤੀ ਤਨੁ ਹੋਸੀ ਛਾਰੁ ॥']}
          tl={['bhagat bhāi tarīai sansār', 'bin bhagtī tan hosī chhār']}
          en="“Through loving devotion the world-ocean is crossed. Without devotion the body will be ash.”"
          cite="Guru Arjan Dev Ji, Sukhmanī (GGS, n.d., Ang 290)"
        />

        <p>
          (The printed chapter gives Ang 980 and the lecture Ang 240; the line is on Ang 290.) Every body becomes
          ash; that is not the threat. The point is the contrast with the line before. With devotion, a life
          crosses over to something. Without it, the body’s end is the whole story. The second line is from Guru
          Amar Das, and it is a question:
        </p>

        <Q
          gu={['ਭਾਈ ਰੇ ਭਗਤਿਹੀਣੁ ਕਾਹੇ ਜਗਿ ਆਇਆ ॥', 'ਪੂਰੇ ਗੁਰ ਕੀ ਸੇਵ ਨ ਕੀਨੀ ਬਿਰਥਾ ਜਨਮੁ ਗਵਾਇਆ ॥੧॥ ਰਹਾਉ ॥']}
          tl={['bhāī re bhagatihīṇ kāhe jag āiā', 'pūre gur kī sev na kīnī birthā janam gavāiā']}
          en="“Brother, why did the one without devotion come into the world at all? He did not serve the perfect Guru, and wasted his birth in vain.”"
          cite="Guru Amar Das Ji, Sirī Rāg (GGS, n.d., Ang 32)"
        />

        <p>
          The address is <i>bhāī re</i>, “brother.” It is a question asked by someone who still hopes for an
          answer. Guru Tegh Bahadur, in a line the lecture added, makes the hope explicit: “Even now nothing is
          lost, if one sings God’s praises” (<i>ajahū kachh bigrio nahī</i>, GGS, n.d., Ang 726).
        </p>

        <p>
          Then comes the qualification that keeps the claim honest. If devotion is required of everyone, is it
          easy? Mal Singh says no, and quotes the Anand of Guru Amar Das:
        </p>

        <Q
          gu={['ਭਗਤਿ ਭਾਵ ਇਹੁ ਮਾਰਗੁ ਬਿਖੜਾ ਗੁਰ ਦੁਆਰੈ ਕੋ ਪਾਵਏ ॥', 'ਕਹੈ ਨਾਨਕੁ ਜਿਸੁ ਕਰੇ ਕਿਰਪਾ ਸੋ ਹਰਿ ਭਗਤੀ ਚਿਤੁ ਲਾਵਏ ॥']}
          tl={['bhagat bhāv ih mārag bikhṛā gur duārai ko pāvae', 'kahai nānak jis kare kirpā so har bhagtī chit lāvae']}
          en="“This path of loving devotion is arduous; some rare one finds it through the Guru’s door. Says Nanak: the one on whom He shows grace fixes the mind on devotion to Hari.”"
          cite="Guru Amar Das Ji, Rāmkalī, Anand (GGS, n.d., Ang 440)"
        />

        <p>
          So the chapter begins with a paradox it does not try to dissolve. Devotion is required of all, and it is
          given to few. Elsewhere in the Anand the path is “sharper than a double-edged sword, finer than a hair”
          (GGS, n.d., Ang 918; the lecture gave Ang 917). The resolution, here as in the chapter on grace, is that
          the door is the Guru’s, and grace is what opens it.
        </p>

        <h2 id="s3">III. Ghee and Sugar</h2>

        <p>
          The heart of the chapter is a story. Mal Singh tells it in a sentence and then quotes the verse:
          “Once Bhai Jaitā Seṭh asked Guru Hargobind: some say that when knowledge comes, <i>kaival</i>
          [liberation] is attained; then what need is there for devotion?” (M. Singh, 2010, p. 87). The answer
          comes from Kavi Santokh Singh’s <i>Sri Gur Pratap Suraj Granth</i> (1843), the great nineteenth-century
          verse history of the Gurus. Mal Singh cites it as Rās 5, Aṃsū 46. I have checked the wording against a
          digitised copy of the <i>Suraj Granth</i>: the passage is in Rās 5, in an episode of Guru Hargobind’s
          court whose surrounding lines name a “Jait Seṭh” among the Sikhs present. The extracted text is too
          disordered to confirm the aṃsū number.
        </p>

        <Q
          gu={[
            'ਸ਼੍ਰੀ ਮੁਖ ਤੇ ਸ਼ੁਭ ਪੰਥ ਬਤਾਵੈਂ। ਬਿਨਾ ਭਗਤਿ ਨਹਿਂ ਗ੍ਯਾਨ ਸੁਹਾਵੈ।',
            'ਜਥਾ ਘ੍ਰਿਤਿ ਹੈ ਅਤਿ ਬਲਿਵਾਨ। ਭੋਜਨ ਮਿਲਹਿ ਜਿ ਸ੍ਵਾਦ ਮਹਾਨ॥',
            'ਕਫੀ ਜਿ ਘ੍ਰਿਤਿ ਪਾਨ ਕੋ ਕਰੈ। ਛਾਤੀ ਬੋਝ ਰੋਗ ਸੋ ਧਰੈ।',
            'ਫੀਕਾ ਬਦਨ ਰਹੇ ਦਿਨ ਰਾਤਿ। ਖਾਂਸੀ ਹੋਤਿ, ਅਹਾਰ ਨ ਖਾਤਿ॥',
            'ਜੇ ਸੁਭਾਉ ਤਨ ਪੇਤੀ ਹੋਇ। ਪੀਵਹਿ ਨਿਰੋ ਘ੍ਰਿਤਿ ਜੇ ਸੋਇ।',
            'ਤਿਨ ਕੋ ਲਗਹਿਂ ਅਧਿਕ ਅਤਿਸਾਰ। ਉਪਜਹਿ ਤਨ ਮਹਿਂ ਰੋਗ ਬਿਕਾਰ॥',
            'ਜੇ ਮਿਲਾਇ ਮਿਸਰੀ ਸੋ ਖਾਇ। ਦੁਹੂੰਅਨਿ ਕੇ ਤਨ ਸੁਖ ਉਪਜਾਇ।',
          ]}
          en={
            <>
              “From his own mouth he told the good path: without devotion, knowledge does not become one. As ghee
              is very strengthening, and mixed into food gives a great taste; but if a person drinks ghee [by
              itself] when his constitution is phlegmatic [<i>kaphī</i>], it lays a weight and sickness on the
              chest; the face stays pale day and night, a cough comes and he cannot eat. If his constitution is
              bilious [<i>pittī</i>] and he drinks ghee neat, he gets severe diarrhoea and disorders arise in the
              body. But if one mixes in sugar-candy and eats it, for both the body is made well.”
            </>
          }
          cite="Kavi Santokh Singh, Sri Gur Pratap Suraj Granth, Rās 5 (as cited in M. Singh, 2010, pp. 87–88)"
        />

        <p>
          The images come from ordinary Punjabi kitchen medicine, and they are exact. <K g="ਘ੍ਰਿਤ">Ghee</K> is
          the richest food in the house. Nobody in the story says it is bad. It is <i>ati balivān</i>, “very
          strengthening,” and it gives food its best taste. The problem is ghee <i>by itself</i>: drunk neat, it
          sits on the chest, dulls the face, kills the appetite. The verse even uses the vocabulary of Indian
          medicine: the harm differs with the drinker’s constitution, phlegmatic (<i>kaphī</i>) or bilious
          (<i>pittī</i>). Add <K g="ਮਿਸਰੀ">misrī</K>, crystallised sugar, and the same ghee is wholesome “for
          both.” The remedy does not depend on temperament.
        </p>

        <p>
          Read as theology, the parable makes three claims. First, knowledge is genuinely good. Guru Hargobind
          does not side with the anti-intellectual. Second, knowledge alone harms the knower, and the harms are
          specific: heaviness, a dull face, loss of appetite. A person who knows a great deal about God and loves
          nothing tends to become exactly this: weighed down by his learning, joyless, no longer hungry for what
          the learning was about. Third, the cure is not less ghee but sugar. Devotion does not replace knowledge;
          it makes knowledge digestible. The first line says it plainly: <i>binā bhagat nahi gyān suhāvai</i>,
          “without devotion knowledge does not become one,” does not suit or adorn its owner.
        </p>

        <p>
          The lecture behind this essay suggested what the “disease” of knowledge-alone is: <i>haumai</i>, the
          ego that says “I am the one who knows.” This is an interpretation, not something the verse states, but
          it is well grounded in Gurbani’s constant warnings against the learned pandit. And it can be compared,
          carefully, with recent research. Philosophers have defined <i>intellectual humility</i> as “owning our
          limitations” (Whitcomb et al., 2015), and a review in <i>Nature Reviews Psychology</i> gathered the
          growing evidence on what predicts this trait and what follows from it (Porter et al., 2022). The
          research does not, of course, test a theological claim. But it supports the parable’s premise that how
          a person holds knowledge is as important as how much they hold, and that the same knowledge can
          nourish or harden depending on what it is mixed with.
        </p>

        <p>
          There is one more thing worth noticing. In the parable the remedy is a <i>mixture</i>. The two are
          eaten together, and the mixture is good “for both” kinds of constitution. This is close to Ram-Prasad’s
          reading of Rāmānuja, for whom the highest state is a single consciousness that is both cognitive and
          affective (Ram-Prasad, 2022). The Sikh text reaches a similar conclusion by a homelier road.
        </p>

        <h2 id="s4">IV. Nine Forms</h2>

        <p>
          Having said that devotion is necessary, Mal Singh asks what it looks like. He answers with a list he
          calls <K g="ਨਵਧਾ ਭਗਤੀ">navadhā bhagtī</K>, “ninefold devotion,” given in a Hindi couplet:
        </p>

        <Q
          gu={['ਸ੍ਰਵਣ, ਸਿਮਰਨ, ਕੀਰਤਨ, ਪਾਦਸੇਵ, ਅਰਚਨ॥', 'ਦਾਸਾ, ਸਖਪਨ, ਬੰਦਨਾ, ਸਰਬ ਨਿਵੇਦਨ ਜਾਨ॥']}
          en="“Listening, remembering, singing praise, serving the feet, worship; servanthood, friendship, bowing, and offering all: know these.”"
          cite="(M. Singh, 2010, p. 88)"
        />

        <p>
          The list is not from Gurbani. It is the classical Vaiṣṇava list, put in the mouth of the boy-devotee
          Prahlād in the <i>Bhāgavata Purāṇa</i> (7.5.23): <i>śravaṇa</i>, <i>kīrtana</i>, <i>smaraṇa</i>,{' '}
          <i>pādasevana</i>, <i>arcana</i>, <i>vandana</i>, <i>dāsya</i>, <i>sakhya</i>, <i>ātmanivedana</i>.
          Mal Singh’s order differs slightly, and so do his exemplars, which he takes from the commentary on the
          Guru Granth Sahib of the Damdami Taksal (p. 89). He names a figure from Puranic and epic story for
          each form: the crow-sage Kāk Bhusuṇḍ for listening; the cosmic serpent Shesh Nāg, who “takes a thousand
          new names of God each day,” for remembering; the sage Nārad for singing; the goddess Lakshmī for
          serving the feet; Kubijā and Sudāmā, who brought humble offerings to Krishna, for worship; Hanūmān for
          servanthood; Arjun, Krishna’s friend, for friendship; King Prithū and Krishna’s kinsman Akrūr for
          bowing; and King Bali, who gave everything to the dwarf Vāman, for offering all (Figure 1).
        </p>

        <p>
          A modern reader might ask what Puranic heroes are doing in a Sikh preacher’s handbook. The answer lies
          in the history of Sikh commentary. Christopher Shackle has described a long shift from an older,
          inclusive style of exegesis, which drew freely on the wider Indian tradition, to a more
          boundary-conscious modern style (Shackle, 2008). Mal Singh stands in the older line. He uses the
          familiar list and its familiar heroes because his listeners know them. But he does not leave them as
          he found them. Each form is paired with a line of Gurbani, and the lines change the meaning.
        </p>

        <p>
          Take worship, <i>archan</i>, which Mal Singh defines as “worship with sandalwood, flowers and fragrant
          things.” The line he pairs with it is Guru Nanak’s:
        </p>

        <Q
          gu={[
            'ਤੇਰਾ ਨਾਮੁ ਕਰੀ ਚਨਣਾਠੀਆ ਜੇ ਮਨੁ ਉਰਸਾ ਹੋਇ ॥',
            'ਕਰਣੀ ਕੁੰਗੂ ਜੇ ਰਲੈ ਘਟ ਅੰਤਰਿ ਪੂਜਾ ਹੋਇ ॥੧॥',
            'ਪੂਜਾ ਕੀਚੈ ਨਾਮੁ ਧਿਆਈਐ ਬਿਨੁ ਨਾਵੈ ਪੂਜ ਨ ਹੋਇ ॥੧॥ ਰਹਾਉ ॥',
          ]}
          tl={[
            'terā nām karī chanṇāṭhīā je man ursā hoi',
            'karṇī kuṅgū je ralai ghaṭ antar pūjā hoi',
            'pūjā kīchai nām dhiāīai bin nāvai pūj na hoi',
          ]}
          en="“Let Your Name be my sandalwood, if my mind is the stone it is ground on; let good deeds be the saffron mixed in: then worship happens within. Worship by meditating on the Name; without the Name there is no worship.”"
          cite="Guru Nanak Dev Ji, Rāg Gūjarī (GGS, n.d., Ang 489; the printed chapter is correct, the lecture gave Ang 468)"
        />

        <p>
          The sandalwood is kept, and so is the grinding stone and the saffron. But all of them are moved inside.
          The refrain then states the principle outright: “without the Name there is no worship.” The same thing
          happens with Lakshmī. The exemplar of serving the feet is the goddess of wealth, and the proof-text Mal
          Singh adds is from Bhagat Kabir: <i>pās baiṭhī bībī kavlā dāsī</i>, “the lady Lakshmī sits beside
          [Him] as a servant” (GGS, n.d., Ang 479). The line before it says that Nārad and Shārdā, too, “do
          service.” In Kabir’s hymn the gods are not objects of devotion. They are fellow devotees, servants of
          the One.
        </p>

        <p>
          Read this way, the nine pairings make a quiet argument. The inherited forms are not rejected; they are
          redirected. Listening is to “the praises of the Imperishable” (Ang 781). Singing asks for “a hundred
          thousand tongues” to worship with (Ang 780). Friendship is with the Lord himself: “You are my companion,
          You alone my friend” (Ang 181). And the ninth, offering all, is a prayer of Guru Arjan:
        </p>

        <Q
          gu={['ਤੁਧੁ ਆਗੈ ਅਰਦਾਸਿ ਹਮਾਰੀ ਜੀਉ ਪਿੰਡੁ ਸਭੁ ਤੇਰਾ ॥']}
          tl={['tudh āgai ardās hamārī jīu piṇḍ sabh terā']}
          en="“Before You is my prayer: soul and body, all of it is Yours.”"
          cite="Guru Arjan Dev Ji, Rāg Āsā (GGS, n.d., Ang 383)"
        />

        <p>
          Several of the lecture’s Angs for these lines were wrong, though the printed chapter mostly had them
          right: the “millions of ears” line is on Ang 781 (lecture: 261), “a hundred thousand tongues” on
          Ang 780 (lecture: 210), Kabir’s line on Ang 479 (lecture: 469), “I am Your bought servant” on Ang 739
          (lecture: 138), and “You are my companion” on Ang 181 (lecture: 161).
        </p>

        <h2 id="s5">V. Nine into One</h2>

        <p>
          The chapter ends with a stanza from Bhai Gurdas’s seventh <i>vār</i>, a poem that moves through the
          numbers one by one and gives each a spiritual meaning. Its ninth stanza is about nine. (Mal Singh cites
          it as Vār 1, Pauṛī 9, and the lecture as Vār 2, Pauṛī 6; it is Vār 7, Pauṛī 9.)
        </p>

        <Q
          gu={[
            'ਨਥਿ ਚਲਾਏ ਨਵੈ ਨਾਥਿ ਨਾਥਾ ਨਾਥੁ ਅਨਾਥ ਸਹਾਈ ।',
            'ਨਉ ਨਿਧਾਨ ਫੁਰਮਾਨ ਵਿਚਿ ਪਰਮ ਨਿਧਾਨ ਗਿਆਨ ਗੁਰਭਾਈ ।',
            'ਨਉ ਭਗਤੀ ਨਉ ਭਗਤਿ ਕਰਿ ਗੁਰਮੁਖਿ ਪ੍ਰੇਮ ਭਗਤਿ ਲਿਵ ਲਾਈ ।',
            'ਨਉ ਗ੍ਰਿਹ ਸਾਧ ਗ੍ਰਿਹਸਤ ਵਿਚਿ ਪੂਰੇ ਸਤਿਗੁਰ ਦੀ ਵਡਿਆਈ ।',
            'ਨਉਖੰਡ ਸਾਧ ਅਖੰਡ ਹੋਇ ਨਉ ਦੁਆਰਿ ਲੰਘਿ ਨਿਜ ਘਰਿ ਜਾਈ ।',
            'ਨਉ ਅੰਗ ਨੀਲ ਅਨੀਲ ਹੋਇ ਨਉ ਕੁਲ ਨਿਗ੍ਰਹ ਸਹਜਿ ਸਮਾਈ ।',
            'ਗੁਰਮੁਖਿ ਸੁਖ ਫਲੁ ਅਲਖੁ ਲਖਾਈ ।੯।',
          ]}
          en={
            <>
              “He has bridled the nine Nāths and leads them; He is Lord of lords and helper of the helpless. The
              nine treasures stand under His command, but the supreme treasure is the knowledge the Guru gives.
              The nine kinds of devotees practise the nine devotions; the Gurmukh fixes the mind in loving
              devotion. The nine planets are mastered within the householder’s life: such is the greatness of the
              perfect True Guru. Mastering the nine regions, one becomes whole; passing the nine doors, one goes
              to one’s own home. … The Gurmukh’s fruit of joy is to see the Unseen.”
            </>
          }
          cite="Bhai Gurdas Ji, Vārāṅ, Vār 7, Pauṛī 9 (as cited in M. Singh, 2010, p. 90)"
        />

        <p>
          (I have left the sixth line untranslated: its terms are disputed and I cannot render them with
          confidence. The lecture translated the opening as “the nine gates are transcended”; the verb is{' '}
          <i>nath</i>, to put a nose-ring in an ox, to bridle, and the object is the nine <i>Nāths</i>, the yogi
          masters.)
        </p>

        <p>
          Two lines of this stanza answer the whole chapter. The second line returns to the debate of Section III.
          The nine treasures are under God’s command, but “the supreme treasure is <i>gyān</i>,” knowledge, given
          by the Guru. Knowledge is not demoted. And the third line answers Section IV. There are nine
          devotions and nine kinds of devotee, but the Gurmukh, practising them, fixes the mind in{' '}
          <K g="ਪ੍ਰੇਮ ਭਗਤਿ">prem bhagti</K>, loving devotion: one thing, not nine. The list is a ladder, and Bhai
          Gurdas tells us where it leads.
        </p>

        <p>
          The fifth line gives the destination a name. Having passed the body’s nine doors, the outward-flowing
          senses, the Gurmukh “goes to one’s own home,” <K g="ਨਿਜ ਘਰਿ">nij ghar</K>. Devotion, for all its many
          outward forms, ends in an inward rest. That is where ghee and sugar, knowledge and love, finally meet.
        </p>

        <h2 id="s6">VI. Conclusion</h2>

        <p>
          The bhagti chapter of <i>Katha Praman Sagar</i> could easily be read as a list of quotations. Read
          slowly, it is an argument in three steps. Devotion is required of everyone, and given by grace. Knowledge
          is good food, but taken alone it makes the knower heavy, pale and joyless, and devotion is what makes it
          nourishing. And the many inherited forms of devotion, each with its Puranic hero, are redirected by
          Gurbani toward the Name and gathered by Bhai Gurdas into one: loving devotion, which leads home.
        </p>

        <p>
          For a reader who is mostly one of the two temperaments in the introduction, the parable is a useful
          mirror. The one who loves to understand is told: keep the ghee, but do not drink it neat. The one who
          loves to sing and serve might hear the complement in Guru Amar Das’s definition: devotion is love of
          Hari, <i>je gurmukh kare bīchār</i>, “if the Gurmukh reflects on it.” Sugar, too, is better with
          something to sweeten.
        </p>

        <h2 id="refs">References</h2>
        <div className="refs">
          <p>
            <i>Bhāgavata Purāṇa</i>. (n.d.). Book 7, chapter 5, verse 23.
          </p>
          <p>
            Bhai Gurdas. (n.d.). <i>Vārāṅ</i>. Text verified against Shabad OS (2022).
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
            Porter, T., Elnakouri, A., Meyers, E. A., Shibayama, T., Jayawickreme, E., &amp; Grossmann, I. (2022).
            Predictors and consequences of intellectual humility. <i>Nature Reviews Psychology</i>, <i>1</i>(9),
            524–536.{' '}
            <a href="https://doi.org/10.1038/s44159-022-00081-9">https://doi.org/10.1038/s44159-022-00081-9</a>
          </p>
          <p>
            Ram-Prasad, C. (2022). The happiness that qualifies nonduality: Jñāna, bhakti, and sukha in Rāmānuja’s
            Vedārthasaṃgraha. <i>International Journal of Hindu Studies</i>, <i>27</i>(2), 237–252.{' '}
            <a href="https://doi.org/10.1007/s11407-022-09328-9">https://doi.org/10.1007/s11407-022-09328-9</a>
          </p>
          <p>
            Santokh Singh, Kavi. (1843). <i>Sri gur pratap suraj granth</i>. Digitised text in the SikhLibrary
            dataset.{' '}
            <a href="https://huggingface.co/datasets/jsdosanj/SikhLibrary">https://huggingface.co/datasets/jsdosanj/SikhLibrary</a>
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
            Singh, M. (2010). <i>Katha praman sagar</i> [Ocean of proofs for katha]. Chattar Singh Jiwan Singh.
          </p>
          <p><i>Sri Guru Granth Sahib</i>. (n.d.). Shiromani Gurdwara Parbandhak Committee.</p>
          <p>
            Whitcomb, D., Battaly, H., Baehr, J., &amp; Howard-Snyder, D. (2015). Intellectual humility: Owning our
            limitations. <i>Philosophy and Phenomenological Research</i>, <i>94</i>(3), 509–539.{' '}
            <a href="https://doi.org/10.1111/phpr.12228">https://doi.org/10.1111/phpr.12228</a>
          </p>
        </div>

        <p className="mt-10 type-footnote text-ink-600">
          © 2026 Jasvant Singh Dosanjh. Gurbani text follows the standard SGPC edition; Bhai Gurdas follows the
          Shabad OS text; the <i>Suraj Granth</i> follows the digitised text, compared with the passage as printed
          in <i>Katha Praman Sagar</i>. Translations are the author’s own.
        </p>
      </EssayShell>
    </>
  );
}
