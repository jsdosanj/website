import { Fragment } from 'react';
import EssayShell from '@/components/EssayShell';
import JsonLd from '@/components/JsonLd';
import { Contents, K, KeyTerms, Q } from '@/components/Scripture';
import { pageGraph, pageMetadata, postingGraph, type PageDescriptor } from '@/lib/site-metadata';
import { categoryById, essayBySlug } from '../essays';

const SLUG = 'the-ocean-in-the-pot';
const essay = essayBySlug(SLUG)!;

const page: PageDescriptor = {
  path: `/blog/${SLUG}`,
  ogSlug: `blog-${SLUG}`,
  title: `${essay.title}: Grihast, Renunciation and the Householder in Gurbani`,
  description:
    'A close reading of the grihast (householder) chapter in Giani Mal Singh’s Katha Praman Sagar: how Gurbani answers the four stages of life, why it keeps renunciation but moves it inside the home, and what the Lāvāṅ ask of a marriage.',
  keywords: [
    'grihast', 'grihasth', 'householder', 'āśrama', 'renunciation', 'sannyās', 'udās', 'Lāvāṅ',
    'Anand Karaj', 'Katha Praman Sagar', 'Giani Mal Singh', 'Bhai Gurdas', 'Sikh ethics', 'Sikh studies',
  ],
};

const base = pageMetadata(page);
export const metadata = { ...base, openGraph: { ...base.openGraph, type: 'article' as const, publishedTime: essay.published, modifiedTime: essay.published, authors: ['Jasvant Singh Dosanjh'], section: 'Research', tags: page.keywords } };

/** Figure 1: the four stages as Katha Praman Sagar (pp. 294–295) states them, and the line it sets against each. */
const stages: { g: string; t: string; years: string; answer: React.ReactNode }[] = [
  { g: 'ਬ੍ਰਹਮਚਾਰੀ', t: 'student', years: 'to 25', answer: <>Remember God as Dhrū and Prahilād did, <i>both children</i> (Ang 337).</> },
  { g: 'ਗ੍ਰਿਹਸਤੀ', t: 'householder', years: '25–50', answer: <>Live as the lotus lives in water, detached in the midst of the home (Ang 949).</> },
  { g: 'ਬਾਨਪ੍ਰਸਤੀ', t: 'forest-dweller', years: '50–75', answer: <>Yoga is not in saffron robes; it is found <i>sitting at home</i> (Ang 1421).</> },
  { g: 'ਸੰਨਿਆਸੀ', t: 'renouncer', years: '75–100', answer: <>Renounce like this: take the house as the forest, and be detached <i>in the mind</i> (Dasam Granth 709).</> },
];

const contents: [string, string][] = [
  ['intro', 'Introduction'],
  ['s1', 'I. The source and the word'],
  ['s2', 'II. Four stages, one answer'],
  ['s3', 'III. Why the home'],
  ['s4', 'IV. Renunciation moved inside'],
  ['s5', 'V. The Lāvāṅ'],
  ['s6', 'VI. What the research adds'],
  ['s7', 'VII. Conclusion'],
  ['refs', 'References'],
];

const terms: [string, string, React.ReactNode][] = [
  ['ਗ੍ਰਿਹਸਤ', 'grihast', 'The householder, or the householder’s life; from Sanskrit gṛhastha, “one who stays in the house” (Nabha, 1930).'],
  ['ਆਸ਼ਰਮ', 'āshram', 'One of four classical Brahmanical modes or stages of life: student, householder, forest-dweller, renouncer.'],
  ['ਸੰਨਿਆਸ', 'sannyās', 'Renunciation; the fourth āśrama, leaving home, family and ritual behind.'],
  ['ਉਦਾਸ', 'udās', 'Detached, unattached, free of mohu (clinging); in Gurbani, a state of mind rather than a place.'],
  ['ਪਰਵਿਰਤਿ / ਨਿਰਵਿਰਤਿ', 'parvirti / nirvirti', 'Turning toward the world / turning away from it; Sanskrit pravṛtti and nivṛtti.'],
  ['ਸੰਜਮੁ', 'sanjam', 'Self-restraint, discipline; the householder’s form of austerity.'],
  ['ਲਾਂਵ', 'lāṅv', 'One of the four rounds of the Sikh wedding, each sung to a stanza of Guru Ram Das’s hymn in Rāg Sūhī.'],
  ['ਅਨੰਦ ਕਾਰਜ', 'anand kāraj', 'The Sikh wedding rite, literally “the ceremony of bliss.”'],
];

export default function Post() {
  const posting = postingGraph({
    path: page.path,
    ogSlug: `blog-${SLUG}`,
    title: `${essay.title}: Grihast, Renunciation and the Householder in Giani Mal Singh’s Katha Praman Sagar`,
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
              Many religious traditions hold that the highest spiritual life is lived away from home, by monks, nuns,
              hermits and wandering renouncers. Sikh tradition is often called a “householder’s religion” because it
              says otherwise. This essay reads the chapter on <i>grihast</i> (the householder’s life) in Giani Mal
              Singh’s <i>Katha Praman Sagar</i>, corrects its references against the text, and follows its
              proof-texts from the Guru Granth Sahib, the Dasam Granth and Bhai Gurdas.
            </p>
            <p className="!mb-0">
              I argue that Gurbani does not abolish renunciation. It relocates it. The forest becomes the house, the
              ash becomes the Name, and the renouncer’s detachment becomes a discipline of the mind practised among
              children, work and a spouse. I then read the four wedding rounds (<i>Lāvāṅ</i>) as the liturgical form
              of that argument, and set Gurbani’s own test of a marriage, “one light in two bodies,” beside research
              showing that it is the quality of a relationship, not the bare fact of it, that tracks well-being.
            </p>
          </div>
          <div className="text-center order-first" role="img" aria-label="The word grihast, the householder, in Gurmukhi">
            <p className="gurmukhi !m-0 text-navy-900 text-[clamp(4.5rem,12vw,7.5rem)] leading-[1.15] font-medium" aria-hidden="true">
              <span className="text-kesari-700">ਗ੍ਰਿਹਸਤ</span>
            </p>
            <p className="!m-0 type-footnote text-ink-600" aria-hidden="true">
              grihast, the householder: an ocean held in a pot
            </p>
          </div>
        </div>

        <figure className="my-10 border-t-2 border-kesari-500">
          <figcaption className="mt-3 mb-4 type-subhead text-ink-600">
            Figure 1. The four stages of life as <i>Katha Praman Sagar</i> states them (M. Singh, 2010, p. 294),
            and the line Mal Singh sets against each (pp. 294–295, Angs corrected).
          </figcaption>
          <div className="grid sm:grid-cols-[10rem_5rem_minmax(0,1fr)] border-t border-navy-800/12 text-[0.92rem] leading-snug">
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Stage</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Years</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900 bg-paper-200">Gurmat’s answer</div>
            {stages.map((s, i) => (
              <Fragment key={s.t}>
                <div className="pt-4 sm:p-3 sm:border-b border-navy-800/12">
                  <span className="text-kesari-700 font-semibold mr-1">{i + 1}</span>
                  <b className="gurmukhi font-medium text-navy-900" lang="pa">{s.g}</b>{' '}
                  <span className="text-ink-600">{s.t}</span>
                </div>
                <div className="p-3 sm:border-b border-navy-800/12 text-ink-800">{s.years}</div>
                <div className="p-3 border-b border-navy-800/12 text-ink-800 bg-paper-200">{s.answer}</div>
              </Fragment>
            ))}
          </div>
        </figure>

        <Contents items={contents} />

        <KeyTerms terms={terms} />

        <h2 id="intro">Introduction</h2>

        <p>
          Suppose you wanted to give your whole life to God. Where would you go? For much of human history the
          answer has seemed obvious: away. Away from the market and its haggling, away from the kitchen and its
          noise, away from the tug of a spouse and the needs of children. The Christian desert fathers went to
          Egypt’s wilderness; the Buddhist monk shaves his head and leaves home; the Hindu <i>sannyāsī</i> performs
          his own funeral rites and walks out of the village. In each case the logic is the same. The world
          distracts; therefore the serious seeker leaves it.
        </p>

        <p>
          The Sikh Gurus answered differently, and the answer is visible in their lives before it is visible in
          their words. Guru Nanak married and had two sons, and spent his last years farming at Kartarpur. All of
          the Gurus who lived to adulthood married. The scholar Robin Rinehart, reviewing a study of Guru Nanak’s
          dialogue with the Nāth yogis, notes that “Sikhism is frequently described as a ‘householder’s
          religion’” and that its view of renunciation is best understood against the high value Indian traditions
          have placed on leaving the world (Rinehart, 2008, p. 1491).
        </p>

        <p>
          This essay asks what that description means. It follows one compendium of the Sikh katha tradition,
          Giani Mal Singh’s <i>Katha Praman Sagar</i>, through its chapter on <K g="ਗ੍ਰਿਹਸਤ">grihast</K>, and argues
          a thesis that is slightly different from the slogan. Gurbani does not say “stay home instead of
          renouncing.” It says “renounce, but do it at home.” The difference matters, because it means the
          householder is not let off the renouncer’s discipline. He or she is asked to carry it into the place
          where it is hardest to keep.
        </p>

        <p>
          The essay is based on my own lecture on the chapter. Where the lecture or the chapter misplaces a
          verse, I give the corrected reference, and two lines that the lecture quoted could not be found in
          Gurbani at all; I have removed them. A full list is kept in the site’s verification log.
        </p>

        <h2 id="s1">I. The Source and the Word</h2>

        <p>
          <i>Katha Praman Sagar</i> is a storehouse of proofs for preachers, arranged by theme (M. Singh, 2010).
          Its compiler, Giani Mal Singh, served as a granthi at Sri Harmandir Sahib and wrote from within the Giani
          school with which katha is now most closely associated (Mandair, 2026). The chapter titled “Grihast
          Āshram” runs from page 294 to page 307. Roughly a third of it concerns the householder’s life itself; the
          rest surveys marriage customs in Hindu, Islamic and Sikh practice, reproduces the Sikh code’s rules for
          the wedding rite, and discusses the Anand Marriage Act. This essay concentrates on the first part and on
          the chapter’s reading of the <i>Lāvāṅ</i>.
        </p>

        <p>The chapter opens with a play on the word itself:</p>

        <Q
          gu={['‘ਗ੍ਰਿਹਸਤ’ ਸ਼ਬਦ ‘ਗ੍ਰਿਹ’+‘ਸਤ’ ਦੋ ਸ਼ਬਦਾਂ ਦਾ ਸੁਮੇਲ ਹੈ। ਵੇਖਣ ਵਿਚ ਭਾਵੇਂ ਇਹ ਚਾਰ ਅੱਖਰਾਂ ਦਾ ਜੋੜ ਹੈ, ਪਰ ਅਸਲੋਂ ਇਹ ਇਕ ਘੜੇ ਵਿਚ ਬੰਦ ਸਮੁੰਦਰ ਵਾਂਗ ਹੈ।']}
          en="“The word grihast is a union of two words, grih + sat. To look at it is a joining of four letters, but in truth it is like an ocean shut inside a pot.”"
          cite="(M. Singh, 2010, p. 294)"
        />

        <p>
          <i>Grih</i>, Mal Singh explains, means house or family. <i>Sat</i> he glosses with a long list of
          meanings he attributes to the <i>Mahan Kosh</i>: truth, purity, life, dharma, honour, worship, the
          manifest, nature, merit, the Transcendent, Waheguru. A household, on this reading, is a house that holds
          <i> sat</i>: a small container with an infinite content. That is the “ocean in a pot” of this essay’s
          title, and it is a beautiful image.
        </p>

        <p>
          It is, however, a preacher’s etymology rather than a philologist’s, and the reader deserves to know the
          difference. The <i>Mahan Kosh</i> itself, under the headword <span className="gurmukhi" lang="pa">ਗ੍ਰਿਸਤ</span>,
          derives the word from Sanskrit <i>gṛhastha</i>, which it defines as “a man who lives in the house,” one
          who has joined himself to a spouse and stays at home (Nabha, 1930, s.v. ਗ੍ਰਿਸਤ). The second element is
          not <i>sat</i>, “truth,” but <i>stha</i>, “standing, staying.” Readings like Mal Singh’s belong to an
          old homiletic habit, found across Indian commentary, of drawing meaning from the sound of a word rather
          than its history. They should be presented as what they are: a teaching device.
        </p>

        <p>
          And yet the true etymology says something just as useful. A <i>gṛhastha</i> is one who <i>stays</i>.
          The renouncer is defined by leaving; the householder by remaining. Gurbani’s own spellings point the
          same way. It writes the word <i>girah</i>, <i>girho</i> and <i>grisat</i>, and the clearest line on the
          subject, which the <i>Mahan Kosh</i> cites under this headword, puts staying and detachment in one
          breath:
        </p>

        <Q
          gu={['ਭਗਤ ਜਨਾ ਕਉ ਸਰਧਾ ਆਪਿ ਹਰਿ ਲਾਈ ॥', 'ਵਿਚੇ ਗ੍ਰਿਸਤ ਉਦਾਸ ਰਹਾਈ ॥੨॥']}
          tl={['bhagat janā kau sardhā āp har lāī', 'viche grisat udās rahāī']}
          en="“In His devotees the Lord Himself has planted faith; in the very midst of the household He keeps them detached.”"
          cite="Guru Ram Das Ji, Rāg Gūjarī (GGS, n.d., Ang 494)"
        />

        <p>
          Note who does the keeping: <i>rahāī</i>, “He keeps [them].” Detachment in the home is not presented as
          a feat of willpower alone but as something given with faith. We will return to this.
        </p>

        <h2 id="s2">II. Four Stages, One Answer</h2>

        <p>
          To see what the Gurus were answering, Mal Singh sets out the classical Brahmanical scheme of four{' '}
          <K g="ਆਸ਼ਰਮ">āshrams</K>. He presents it in its popular form, as a ladder of four twenty-five-year rungs
          on a life of a hundred years: student to 25, householder to 50, forest-dweller to 75, renouncer to 100
          (M. Singh, 2010, p. 294). This tidy version is how the system is usually taught, but specialists warn
          that it simplifies a complicated history. Patrick Olivelle’s standard study, as its publisher summarises it, treats
          the āśramas as “four distinct and legitimate ways of leading a religious life” and argues that the
          system is “primarily a theological construct,” to be distinguished from the social institutions it
          tried to organise (Olivelle, 1993). Whatever its history, the scheme expressed a widely shared conviction: the home is a
          stage to pass through, and the summit of religious life lies beyond it.
        </p>

        <p>
          Mal Singh’s reply is a set of four quotations, one for each stage (Figure 1). Read in order, they make a
          compact argument. For the student he quotes Bhagat Kabir: “Meditate on the Lord, O my soul, just as
          Dhrū and Prahilād meditated” (GGS, n.d., Ang 337). Both were children in the stories Kabir has in mind,
          so the line quietly makes the point that devotion has no minimum age and does not require a celibate
          studentship first. For the householder he quotes Guru Amar Das’s image of the lotus, which grows in
          water and is not wetted by it:
        </p>

        <Q
          gu={['ਜਿਉ ਜਲ ਮਹਿ ਕਮਲੁ ਅਲਿਪਤੋ ਵਰਤੈ ਤਿਉ ਵਿਚੇ ਗਿਰਹ ਉਦਾਸੁ ॥']}
          tl={['jiu jal mahi kamal alipto vartai tiu viche girah udās']}
          en="“As the lotus moves in the water untouched, so, in the very midst of the household, [the Gurmukh] is detached.”"
          cite="Guru Amar Das Ji, Rāmkalī kī Vār (GGS, n.d., Ang 949)"
        />

        <p>
          For the forest-dweller he quotes a couplet from the <i>Saloks</i> of Guru Amar Das that rejects the
          renouncer’s costume outright:
        </p>

        <Q
          gu={['ਜੋਗੁ ਨ ਭਗਵੀ ਕਪੜੀ ਜੋਗੁ ਨ ਮੈਲੇ ਵੇਸਿ ॥', 'ਨਾਨਕ ਘਰਿ ਬੈਠਿਆ ਜੋਗੁ ਪਾਈਐ ਸਤਿਗੁਰ ਕੈ ਉਪਦੇਸਿ ॥੬੪॥']}
          tl={['jog na bhagvī kapṛī jog na maile ves', 'nānak ghar baiṭhiā jog pāīai satigur kai updes']}
          en="“Union is not in saffron robes; union is not in soiled garb. Nanak, union is found sitting at home, through the True Guru’s teaching.”"
          cite="Guru Amar Das Ji, Saloks beyond the Vārs (GGS, n.d., Ang 1421)"
        />

        <p>
          And for the renouncer, the fourth and highest stage, he quotes not a rejection but a redefinition, from
          the <i>Shabad Hazāre</i> of Guru Gobind Singh. This hymn is the key to the whole chapter, so it is worth
          reading in full:
        </p>

        <Q
          gu={[
            'ਰੇ ਮਨ ਐਸੋ ਕਰ ਸੰਨਿਆਸਾ ॥',
            'ਬਨ ਸੇ ਸਦਨ ਸਬੈ ਕਰ ਸਮਝਹੁ ਮਨ ਹੀ ਮਾਹਿ ਉਦਾਸਾ ॥੧॥ ਰਹਾਉ ॥',
            'ਜਤ ਕੀ ਜਟਾ ਜੋਗ ਕੋ ਮਜਨੁ ਨੇਮ ਕੇ ਨਖਨ ਬਢਾਓ ॥',
            'ਗਿਆਨ ਗੁਰੂ ਆਤਮ ਉਪਦੇਸਹੁ ਨਾਮ ਬਿਭੂਤ ਲਗਾਓ ॥੧॥',
            'ਅਲਪ ਅਹਾਰ ਸੁਲਪ ਸੀ ਨਿੰਦ੍ਰਾ ਦਯਾ ਛਿਮਾ ਤਨ ਪ੍ਰੀਤਿ ॥',
            'ਸੀਲ ਸੰਤੋਖ ਸਦਾ ਨਿਰਬਾਹਿਬੋ ਹ੍ਵੈਬੋ ਤ੍ਰਿਗੁਣ ਅਤੀਤਿ ॥੨॥',
            'ਕਾਮ ਕ੍ਰੋਧ ਹੰਕਾਰ ਲੋਭ ਹਠ ਮੋਹ ਨ ਮਨ ਸਿਉ ਲ੍ਯਾਵੈ ॥',
            'ਤਬ ਹੀ ਆਤਮ ਤਤ ਕੋ ਦਰਸੇ ਪਰਮ ਪੁਰਖ ਕਹ ਪਾਵੈ ॥੩॥੧॥',
          ]}
          en={
            <>
              “O mind, practise renunciation like this: take every house to be the forest, and stay detached within
              the mind. (Pause.) Let continence be your matted hair, union [with God] your bathing, and daily
              discipline your long nails. Let knowledge be the guru who instructs the self, and smear on the Name
              as your ash. Eat little, sleep little, cherish mercy and forgiveness; keep always to gentleness and
              contentment, and rise beyond the three qualities. Do not let lust, anger, pride, greed, obstinacy or
              attachment near the mind. Then you will behold the essence of the self and reach the Supreme
              Person.”
            </>
          }
          cite="Guru Gobind Singh Ji, Shabad Hazāre, Rāmkalī Pātshāhī 10 (Dasam Granth, n.d., p. 709)"
        />

        <p>
          Every item of the renouncer’s kit is kept, and every item is translated. The matted hair becomes
          continence; the ritual bath becomes union; the long, uncut nails that marked a yogi’s indifference to
          the body become daily discipline; the ash smeared on the skin becomes the Name. Nothing is thrown away.
          The hymn even keeps the renouncer’s diet, “eat little, sleep little.” What changes is location. The
          forest is no longer a place one walks to. It is a way of seeing the place where one already lives.
        </p>

        <p>
          This is why I said the Gurus relocate renunciation rather than abolish it. Guru Nanak’s{' '}
          <i>Sidh Goshṭ</i>, his dialogue with the Nāth yogis, makes the same move in a single line, when it says
          that the Gurmukh “recognises both <i>parvirti</i> and <i>narvirti</i>,” turning toward the world and
          turning away from it (GGS, n.d., Ang 941). Kamala Elizabeth Nayar and Jaswinder Singh Sandhu built a
          book on that dialogue around a phrase that captures the result: the Sikh ideal is the “socially
          involved renunciate.” As Rinehart summarises their reading, “the true yogī does not withdraw from the
          world, but instead lives within the world, effacing ego and concentrating on the divine name”
          (Rinehart, 2008, p. 1491).
        </p>

        <h2 id="s3">III. Why the Home</h2>

        <p>
          Why should the Gurus have insisted on this? <i>Katha Praman Sagar</i> gathers three kinds of argument,
          and they are worth separating, because they are not equally strong.
        </p>

        <h3>The argument from dependence</h3>

        <p>
          The first is practical, almost sociological. Renouncers do not stop eating. Someone feeds them, and that
          someone is a householder. Mal Singh puts it bluntly: “It is only at the householders’ that the
          brahmachārī, the forest-dweller and the renouncing holy men fill their stomachs” (M. Singh, 2010, p. 306).
          Bhai Gurdas makes the same point with a sharper edge in his account of Guru Nanak’s debate with the
          yogis at Achal Baṭālā. The yogi Bhangar Nāth accuses the Guru of having taken off the renouncer’s garb
          and adopted a worldly way of life; the Guru answers:
        </p>

        <Q
          gu={[
            'ਨਾਨਕ ਆਖੇ ਭੰਗਰਿਨਾਥ ਤੇਰੀ ਮਾਉ ਕੁਚਜੀ ਆਹੀ ।',
            'ਭਾਂਡਾ ਧੋਇ ਨ ਜਾਤਿਓਨਿ ਭਾਇ ਕੁਚਜੇ ਫੁਲੁ ਸੜਾਈ ।',
            'ਹੋਇ ਅਤੀਤੁ ਗ੍ਰਿਹਸਤਿ ਤਜਿ ਫਿਰਿ ਉਨਹੁ ਕੇ ਘਰਿ ਮੰਗਣਿ ਜਾਈ ।',
            'ਬਿਨੁ ਦਿਤੇ ਕਛੁ ਹਥਿ ਨ ਆਈ ।੪੦।',
          ]}
          en="“Nanak said: Bhangar Nāth, your mother was unskilled. She did not know how to wash the pot, and in her clumsiness she burnt the flower. You became a renouncer, gave up the household, and then go back to those same households to beg. Without their giving, nothing comes into your hand.”"
          cite="Bhai Gurdas Ji, Vārāṅ, Vār 1, Pauṛī 40 (as cited in M. Singh, 2010, pp. 295, 306)"
        />

        <p>
          The yogi had begun with a kitchen image: why, he asked, had the Guru poured sour gruel into milk, so
          that the pail curdled and no butter would come from churning (Vār 1, Pauṛī 40)? The Guru answers in
          the same kitchen, with an unskilled cook who never learned to wash the pot and spoiled what was in it.
          The fault, on this reading, lies in the yogi’s own vessel: it is the renouncer’s practice that is
          spoiled, because it depends on the very households it claims to have transcended. Guru Amar Das draws the conclusion in so many words:
        </p>

        <Q
          gu={['ਇਸੁ ਭੇਖੈ ਥਾਵਹੁ ਗਿਰਹੋ ਭਲਾ ਜਿਥਹੁ ਕੋ ਵਰਸਾਇ ॥']}
          tl={['is bhekhai thāvhu girho bhalā jithhu ko varsāi']}
          en="“Better than this garb is the householder, from whom something rains down [on others].”"
          cite="Guru Amar Das Ji, Vaḍahaṃs kī Vār (GGS, n.d., Ang 587)"
        />

        <p>
          The verb <i>varsāi</i>, “to rain,” is the important word. The householder is compared to a cloud: he
          produces, and what he produces falls on others. Mal Singh adds a <i>kabitt</i> of Bhai Gurdas in which
          those who flee the house are like birds who leave the tree at dawn and return at dusk, or a sulking boy
          who runs away from home until he is hungry; so the renouncer, “fleeing the house, goes to live in a
          lonely place, and then looks again to the householder for support” (Bhai Gurdas, Kabitt 548, as cited in
          M. Singh, 2010, p. 295).
        </p>

        <p>
          This argument is strong as a critique of hypocrisy. It is weaker as a general proof. A monastic
          community that grows its own food, or a renouncer who begs openly and honestly, is not obviously a
          parasite, and fairness requires saying so. Gurbani itself makes a more careful point than “all
          renouncers are dependants.”
        </p>

        <h3>The argument from integrity</h3>

        <p>
          That more careful point is made by Bhagat Kabir, in a couplet Mal Singh quotes on page 306:
        </p>

        <Q
          gu={['ਕਬੀਰ ਜਉ ਗ੍ਰਿਹੁ ਕਰਹਿ ਤ ਧਰਮੁ ਕਰੁ ਨਾਹੀ ਤ ਕਰੁ ਬੈਰਾਗੁ ॥', 'ਬੈਰਾਗੀ ਬੰਧਨੁ ਕਰੈ ਤਾ ਕੋ ਬਡੋ ਅਭਾਗੁ ॥੨੪੩॥']}
          tl={['kabīr jau grihu karahi ta dharam kar nāhī ta kar bairāg', 'bairāgī bandhan karai tā ko baḍo abhāg']}
          en="“Kabir: if you keep a household, then practise dharma; if not, then practise detachment. If the detached one takes on bonds, great is his misfortune.”"
          cite="Bhagat Kabir Ji, Saloks (GGS, n.d., Ang 1377)"
        />

        <p>
          Notice what this couplet does <i>not</i> say. It does not rank the two lives. It says: whichever you
          choose, be what you claim to be. The householder must actually practise righteousness; the renouncer
          must actually be free. The failure Kabir condemns is the mixture, the renouncer in name who is bound in
          fact. Guru Amar Das, in Rāg Gūjarī, names the same failure: “The yogis, the wandering ascetics and the
          sannyāsīs have gone astray; their ego and pride have grown great” (GGS, n.d., Ang 513). The lecture
          behind this essay attributed a similar line, “yogis, wanderers and renouncers do not recognise the One
          Imperishable,” to Ang 1162. That line does not occur in the Guru Granth Sahib; Ang 513 is the nearest
          genuine parallel, and I have used it instead.
        </p>

        <h3>The argument from priority</h3>

        <p>
          The third argument is the boldest, and it comes from Bhai Gurdas’s <i>Kabitt Savaiye</i>. In two
          consecutive stanzas he first calls the householder’s life the root of every other way of life, and then
          the foremost of them:
        </p>

        <Q
          gu={[
            'ਜੈਸੇ ਮਛ ਕਛ ਬਗ ਹੰਸ ਮੁਕਤਾ ਪਾਖਾਨ ਅੰਮ੍ਰਿਤ ਬਿਖੈ ਪ੍ਰਗਾਸ ਉਦਧਿ ਸੈ ਜਾਨੀਐ ।',
            'ਭਾਂਜਨ ਬਿਬਿਧਿ ਜੈਸੇ ਹੋਤ ਏਕ ਮਿਰਤਕਾ ਸੈ …',
            'ਤੈਸੇ ਦਰਸਨ ਬਹੁ ਬਰਨ ਆਸ੍ਰਮ ਧ੍ਰਮ ਸਕਲ ਗ੍ਰਿਹਸਤੁ ਕੀ ਸਾਖਾ ਉਨਮਾਨੀਐ ।੩੭੫।',
          ]}
          en="“As fish and tortoise, heron and swan, pearl and stone, nectar and poison are all known to come forth from the ocean; as vessels of every kind are made from one clay … so the many schools, castes, stages of life and religious duties should all be reckoned branches of the householder’s life.”"
          cite="Bhai Gurdas Ji, Kabitt Savaiye, Kabitt 375 (as cited in M. Singh, 2010, pp. 305–306)"
        />

        <Q
          gu={[
            'ਜੈਸੇ ਸਰਿ ਸਰਿਤਾ ਸਕਲ ਮੈ ਸਮੁੰਦ੍ਰ ਬਡੋ ਮੇਰ ਮੈ ਸੁਮੇਰ ਬਡੋ ਜਗਤੁ ਬਖਾਨ ਹੈ ।',
            '…',
            'ਗਿਆਨਨ ਮੈ ਗਿਆਨੁ ਅਰੁ ਧਿਆਨਨ ਮੈ ਧਿਆਨ ਗੁਰ ਸਕਲ ਧਰਮ ਮੈ ਗ੍ਰਿਹਸਤੁ ਪ੍ਰਧਾਨ ਹੈ ।੩੭੬।',
          ]}
          en="“As among all lakes and rivers the ocean is greatest, and among mountains the world calls Sumeru greatest … so among all knowledge the Guru’s knowledge, among all meditation meditation on the Guru, and among all ways of life the householder’s is foremost.”"
          cite="Bhai Gurdas Ji, Kabitt Savaiye, Kabitt 376 (as cited in M. Singh, 2010, pp. 304–305)"
        />

        <p>
          The first stanza makes a claim about origins: every way of life, including the renouncer’s, grows out
          of a household, as every renouncer was once somebody’s child. The second makes a claim about rank, and
          its placement is telling. The householder’s life is named in the same breath as the Guru’s knowledge and
          meditation on the Guru. Its primacy is not that of comfort but of a discipline. (The printed{' '}
          <i>Katha Praman Sagar</i> numbers this stanza 316 and the previous one 37; the Shabad OS text numbers
          them 376 and 375, which the lecture gave correctly for the first.)
        </p>

        <p>
          Mal Singh then adds a third <i>kabitt</i> that, to my mind, is the subtlest image in the chapter:
        </p>

        <Q
          gu={[
            'ਤੁਸ ਮੈ ਤੰਦੁਲ ਬੋਇ ਨਿਪਜੈ ਸਹੰਸ੍ਰ ਗੁਨੋ ਦੇਹ ਧਾਰਿ ਕਰਤ ਹੈ ਪਰਉਪਕਾਰ ਜੀ ।',
            'ਤੁਸ ਮੈ ਤੰਦੁਲ ਨਿਰਬਿਘਨ ਲਾਗੈ ਨ ਘੁਨੁ ਰਾਖੇ ਰਹੈ ਚਿਰੰਕਾਲ ਹੋਤ ਨ ਬਿਕਾਰ ਜੀ ।',
            'ਤੁਖ ਸੈ ਨਿਕਸਿ ਹੋਇ ਭਗਨ ਮਲੀਨ ਰੂਪ ਸ੍ਵਾਦ ਕਰਵਾਇ ਰਾਧੇ ਰਹੈ ਨ ਸੰਸਾਰ ਜੀ ।',
            'ਗੁਰ ਉਪਦੇਸ ਗੁਰਸਿਖ ਗ੍ਰਿਹ ਮੈ ਬੈਰਾਗੀ ਗ੍ਰਿਹ ਤਜਿ ਬਨ ਖੰਡ ਹੋਤ ਨ ਉਧਾਰ ਜੀ ।੧੨੧।',
          ]}
          en="“Rice sown in its husk yields a thousandfold, and takes bodily form to do good to others. Rice kept in its husk stays whole, no weevil touches it, and it keeps for a long time without spoiling. Taken out of the husk it breaks, turns dull, tastes bitter, and does not keep in this world. So, by the Guru’s teaching, the Sikh is detached within the house; leaving the house for the forest does not bring deliverance.”"
          cite="Bhai Gurdas Ji, Kabitt Savaiye, Kabitt 121 (as cited in M. Singh, 2010, p. 305)"
        />

        <p>
          The household is the husk. It looks like a covering to be thrown away, but it is what keeps the grain
          alive. Stripped of it the grain does not become purer; it becomes brittle. That is a claim about the
          spiritual function of ordinary responsibility. The demands of a family are not merely tolerated as the
          price of being human. They protect.
        </p>

        <h2 id="s4">IV. Renunciation Moved Inside</h2>

        <p>
          If the forest is now the house, what does the renouncer’s discipline look like there? The lecture
          answered with three practices, and Gurbani supplies a line for each.
        </p>

        <p>
          The first is <K g="ਸੰਜਮੁ">sanjam</K>, restraint. The Shabad Hazāre hymn already prescribed it: little
          food, little sleep. Guru Amar Das adds that “the Gurmukh practises true restraint, the essence of
          wisdom” (GGS, n.d., Ang 559; the lecture gave Ang 116). Restraint here is not starvation. It is
          moderation where plenty is available, which is harder than abstinence where nothing is.
        </p>

        <p>
          The second is honest work and sharing. Guru Nanak’s couplet is the classic statement:
        </p>

        <Q
          gu={['ਘਾਲਿ ਖਾਇ ਕਿਛੁ ਹਥਹੁ ਦੇਇ ॥', 'ਨਾਨਕ ਰਾਹੁ ਪਛਾਣਹਿ ਸੇਇ ॥੧॥']}
          tl={['ghāl khāi kichh hathhu dei', 'nānak rāhu pachhāṇahi sei']}
          en="“One who eats what he has worked for and gives something from his own hand: Nanak, such people recognise the way.”"
          cite="Guru Nanak Dev Ji, Sāraṅg kī Vār (GGS, n.d., Ang 1245)"
        />

        <p>
          The third is service done in the world rather than outside it: “in the midst of the world, do seva;
          then a seat is found in the court [of God]” (<i>vich duniā sev kamāīai</i>, GGS, n.d., Ang 26).
        </p>

        <p>
          These three could be read as a list of ethical duties. But Gurbani makes a stronger claim: that
          liberation itself, not only good conduct, is available inside ordinary family life. Mal Singh quotes two
          lines that say so with unusual directness (M. Singh, 2010, p. 307):
        </p>

        <Q
          gu={['ਸਤਿਗੁਰ ਕੀ ਐਸੀ ਵਡਿਆਈ ॥', 'ਪੁਤ੍ਰ ਕਲਤ੍ਰ ਵਿਚੇ ਗਤਿ ਪਾਈ ॥੨॥']}
          tl={['satigur kī aisī vaḍiāī', 'putr kalatr viche gat pāī']}
          en="“Such is the greatness of the True Guru: in the very midst of children and wife, liberation is found.”"
          cite="Guru Nanak Dev Ji, Rāg Dhanāsarī (GGS, n.d., Ang 661)"
        />

        <Q
          gu={['ਨਾਨਕ ਸਤਿਗੁਰਿ ਭੇਟਿਐ ਪੂਰੀ ਹੋਵੈ ਜੁਗਤਿ ॥', 'ਹਸੰਦਿਆ ਖੇਲੰਦਿਆ ਪੈਨੰਦਿਆ ਖਾਵੰਦਿਆ ਵਿਚੇ ਹੋਵੈ ਮੁਕਤਿ ॥੨॥']}
          tl={['nānak satigur bheṭiai pūrī hovai jugat', 'hasandiā khelandiā painandiā khāvandiā viche hovai mukat']}
          en="“Nanak, meeting the True Guru, the way becomes complete: while laughing, playing, dressing and eating, liberation comes in their very midst.”"
          cite="Guru Arjan Dev Ji, Gūjarī kī Vār (GGS, n.d., Ang 522)"
        />

        <p>
          The repeated word is <i>viche</i>, “in the very midst.” It appeared in the lotus line (Ang 949) and in
          the line from Rāg Gūjarī (Ang 494). Gurbani does not promise liberation <i>despite</i> laughing and
          eating, or <i>after</i> the children are grown. It promises it in the middle of them. But each of these
          lines also has a condition, and the condition is the same: <i>satigur</i>, the True Guru. Liberation in
          the home is not a property of homes. It is what the Guru’s teaching makes possible there. The household
          is the field; it is not the seed.
        </p>

        <p>
          One more line from the lecture needs care. It quoted <i>ghar hī mahi amrit bharpūr hai</i>, “within the
          home is nectar in abundance,” as proof that God is found in family life (the lecture gave Ang 1156; the
          line is at Ang 644). In context, <i>ghar</i> here almost certainly means the inner home, the self:
          “within one’s own house is nectar in abundance, but the self-willed do not taste it.” The line supports
          the theme of this essay by analogy, not directly. What is true of the inner house is what the
          householder hopes to make true of the outer one.
        </p>

        <h2 id="s5">V. The Lāvāṅ</h2>

        <p>
          If grihast is the field, the wedding is where it is formally entered. The Sikh rite, the{' '}
          <K g="ਅਨੰਦ ਕਾਰਜ">anand kāraj</K>, centres on a four-stanza hymn by Guru Ram Das in Rāg Sūhī (GGS, n.d.,
          Angs 773–774). As each stanza is sung, the couple walk once around the Guru Granth Sahib; each round is
          a <K g="ਲਾਂਵ">lāṅv</K>.
        </p>

        <p>
          Two of the lecture’s claims about the word need correction. The lecture said <i>lāṅv</i> comes from a
          Sanskrit root meaning “to circle.” <i>Katha Praman Sagar</i> says something else: that in Punjabi{' '}
          <i>lāṅv</i> means a rope, and that the word comes from the root <i>lū</i>, “to cut,” as a flower is
          cut, because at marriage a daughter is cut from her parents’ home and joined to her husband’s
          (M. Singh, 2010, p. 303). I have not been able to verify either derivation independently, and record
          both only as claims. Second, the lecture attributed to Subedar Baghel Singh’s <i>Anand Kāraj Vidhī</i>{' '}
          the sentence that a lāṅv is a vow (<i>praṇ</i>) made in the presence of the Guru and the congregation to
          stay together in sorrow and joy. That sentence is in <i>Katha Praman Sagar</i> (p. 303); I have not been
          able to consult Baghel Singh’s text and do not cite it.
        </p>

        <p>
          The hymn itself is addressed first of all to the soul as bride and God as bridegroom. Its refrain is{' '}
          <i>bal rām jīu</i>, “I am a sacrifice, beloved Lord.” Read that way, the four rounds are four stages of
          the soul’s marriage to God, and the human wedding is a picture of it. Mal Singh reads it in both
          directions at once, as a teaching for the couple about their life together and about their shared
          Husband (pp. 303–304). The first round sets out the foundation:
        </p>

        <Q
          gu={[
            'ਹਰਿ ਪਹਿਲੜੀ ਲਾਵ ਪਰਵਿਰਤੀ ਕਰਮ ਦ੍ਰਿੜਾਇਆ ਬਲਿ ਰਾਮ ਜੀਉ ॥',
            'ਬਾਣੀ ਬ੍ਰਹਮਾ ਵੇਦੁ ਧਰਮੁ ਦ੍ਰਿੜਹੁ ਪਾਪ ਤਜਾਇਆ ਬਲਿ ਰਾਮ ਜੀਉ ॥',
          ]}
          tl={['har pahilṛī lāv parvirtī karam driṛāiā bal rām jīu', 'bāṇī brahmā ved dharam driṛahu pāp tajāiā bal rām jīu']}
          en="“In the first round the Lord has made firm the work of the active life. The Bani is the Veda of Brahmā: hold fast to dharma, and sin is left behind.”"
          cite="Guru Ram Das Ji, Rāg Sūhī, Chhant (GGS, n.d., Ang 773)"
        />

        <p>
          The first word of substance is <i>parvirtī</i>, the same <i>pravṛtti</i> that the Sidh Goshṭ paired
          with its opposite. Marriage begins by turning toward the world. The second round (Ang 774) speaks of
          meeting the True Guru, of fear of God that makes one fearless, and of ego’s filth being washed away. The
          third speaks of a longing that is also detachment: “the mind is filled with yearning, detached”
          (<i>man chāu bhaiā bairāgīā</i>). The fourth arrives at <i>sahaj</i>, unforced poise, and ends:
        </p>

        <Q
          gu={['ਜਨੁ ਨਾਨਕੁ ਬੋਲੇ ਚਉਥੀ ਲਾਵੈ ਹਰਿ ਪਾਇਆ ਪ੍ਰਭੁ ਅਵਿਨਾਸੀ ॥੪॥੨॥']}
          tl={['jan nānak bole chauthī lāvai har pāiā prabh avināsī']}
          en="“Servant Nanak says: in the fourth round, the Lord, the imperishable God, is found.”"
          cite="Guru Ram Das Ji, Rāg Sūhī, Chhant (GGS, n.d., Ang 774)"
        />

        <p>
          (The lecture quoted a further couplet for the fourth round, beginning <i>har pāiā prabh āpṇā man sukh
          vasāiā</i>. It is not part of the hymn and has been removed.)
        </p>

        <p>
          Placed beside the Shabad Hazāre hymn, the structure is striking. The rounds begin with{' '}
          <i>parvirtī</i>, engagement, and pass through <i>bairāg</i>, detachment, on the way to the goal. The
          wedding liturgy does not choose between the householder and the renouncer. It walks the couple through
          both. A Sikh marriage is, on this reading, a renunciation undertaken by two people together.
        </p>

        <p>
          Gurbani also gives a test for whether a marriage has become what the Lāvāṅ describe. Mal Singh quotes it
          (p. 304):
        </p>

        <Q
          gu={['ਧਨ ਪਿਰੁ ਏਹਿ ਨ ਆਖੀਅਨਿ ਬਹਨਿ ਇਕਠੇ ਹੋਇ ॥', 'ਏਕ ਜੋਤਿ ਦੁਇ ਮੂਰਤੀ ਧਨ ਪਿਰੁ ਕਹੀਐ ਸੋਇ ॥੩॥']}
          tl={['dhan pir ehi na ākhīan bahan ikaṭhe hoi', 'ek jot dui mūrtī dhan pir kahīai soi']}
          en="“They are not called wife and husband who merely sit together. They are called wife and husband who are one light in two bodies.”"
          cite="Guru Amar Das Ji, Sūhī kī Vār (GGS, n.d., Ang 788)"
        />

        <h2 id="s6">VI. What the Research Adds</h2>

        <p>
          The couplet from Ang 788 makes a claim that can, in a limited way, be compared with modern research.
          It says that living together is not the same as being married; the inner unity is what counts. Social
          science has spent fifty years asking a version of the same question: is it marriage that is good for
          people, or good marriages?
        </p>

        <p>
          The answer from the largest studies leans clearly toward the second. A meta-analysis of 93 studies
          found that marital <i>quality</i> was associated with personal well-being, with an average effect size
          of <i>r</i> = .37 in cross-sectional data and .25 in longitudinal data (Proulx et al., 2007). A later
          meta-analysis of 126 studies covering more than 72,000 people found that greater marital quality was
          related to better physical health, including lower risk of death, though the effects were small, “similar
          in magnitude” to the links between health behaviours such as diet and health outcomes (Robles et al.,
          2014). More broadly, a review of 148 studies found that people with stronger social relationships had a
          50% greater likelihood of survival over the study periods, an effect comparable to well-established risk
          factors (Holt-Lunstad et al., 2010).
        </p>

        <p>
          Two cautions are needed. These are associations, and most of the studies cannot show what causes what.
          And none of them measures what Gurbani means by “one light”: they measure satisfaction, conflict and
          support, not shared devotion. But the direction of the finding fits the couplet well. It is not the
          bare fact of sitting together that matters, but what passes between the two.
        </p>

        <p>
          There is a philosophical point here too. Keshav Singh’s recent study of Sikh ethics frames the Sikh
          moral ideal as truthful living, life lived in accordance with the Oneness that Gurbani affirms (K. Singh,
          2026). On that framing the household is not a neutral container for ethics. It is the place where
          Oneness is either lived or not, many times a day, with the people closest to us. That is why Gurbani can
          speak of a marriage in the same terms it uses for the soul and God.
        </p>

        <h2 id="s7">VII. Conclusion</h2>

        <p>
          The slogan says that Sikhism is a householder’s religion. This essay has tried to show that the slogan
          is true but incomplete. Gurbani does not choose the house over the forest. It folds the forest into the
          house. The renouncer’s matted hair, ash, bath and fasting are all kept, translated into continence, the
          Name, union and restraint. The four stages of life are not simply rejected; each is answered with a line
          that moves its goal into the present and into the home. And the wedding hymn walks a couple from
          engagement through detachment to poise, so that marriage itself becomes a shared renunciation.
        </p>

        <p>
          Mal Singh’s etymology of <i>grihast</i> as “house + truth” is not good philology. But his image is good
          theology. A pot is small, ordinary, breakable and full of daily use. Gurbani’s claim is that the ocean
          can be found in it: not by breaking the pot, but by living in it with a mind that is <i>udās</i>,
          detached and awake. Guru Arjan describes where such a life ends:
        </p>

        <Q
          gu={['ਇਹ ਲੋਕ ਸੁਖੀਏ ਪਰਲੋਕ ਸੁਹੇਲੇ ॥', 'ਨਾਨਕ ਹਰਿ ਪ੍ਰਭਿ ਆਪਹਿ ਮੇਲੇ ॥੪॥']}
          tl={['ih lok sukhīe parlok suhele', 'nānak har prabh āpah mele']}
          en="“At peace in this world, at ease in the next: Nanak, the Lord God unites them with Himself.”"
          cite="Guru Arjan Dev Ji, Sukhmanī (GGS, n.d., Ang 292)"
        />

        <h2 id="refs">References</h2>
        <div className="refs">
          <p>
            Bhai Gurdas. (n.d.). <i>Kabitt savaiye</i> and <i>Vārāṅ</i>. Text verified against Shabad OS (2022).
          </p>
          <p>
            <i>Dasam Granth</i>. (n.d.). Text and page numbers verified against Shabad OS (2022).
          </p>
          <p>
            Holt-Lunstad, J., Smith, T. B., &amp; Layton, J. B. (2010). Social relationships and mortality risk: A
            meta-analytic review. <i>PLoS Medicine</i>, <i>7</i>(7), e1000316.{' '}
            <a href="https://doi.org/10.1371/journal.pmed.1000316">https://doi.org/10.1371/journal.pmed.1000316</a>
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
            Olivelle, P. (1993). <i>The āśrama system: The history and hermeneutics of a religious institution</i>.
            Oxford University Press.{' '}
            <a href="https://doi.org/10.1093/oso/9780195083279.001.0001">https://doi.org/10.1093/oso/9780195083279.001.0001</a>
          </p>
          <p>
            Proulx, C. M., Helms, H. M., &amp; Buehler, C. (2007). Marital quality and personal well-being: A
            meta-analysis. <i>Journal of Marriage and Family</i>, <i>69</i>(3), 576–593.{' '}
            <a href="https://doi.org/10.1111/j.1741-3737.2007.00393.x">https://doi.org/10.1111/j.1741-3737.2007.00393.x</a>
          </p>
          <p>
            Rinehart, R. (2008). [Review of the book <i>The socially involved renunciate: Guru Nānak’s discourse to
            the Nāth yogis</i>, by K. E. Nayar &amp; J. S. Sandhu]. <i>The Journal of Asian Studies</i>,{' '}
            <i>67</i>(4), 1491–1492.{' '}
            <a href="https://doi.org/10.1017/s0021911808002258">https://doi.org/10.1017/s0021911808002258</a>
          </p>
          <p>
            Robles, T. F., Slatcher, R. B., Trombello, J. M., &amp; McGinn, M. M. (2014). Marital quality and
            health: A meta-analytic review. <i>Psychological Bulletin</i>, <i>140</i>(1), 140–187.{' '}
            <a href="https://doi.org/10.1037/a0031859">https://doi.org/10.1037/a0031859</a>
          </p>
          <p>
            Shabad OS. (2022). <i>Shabad OS database</i> (Version 4.8.7) [Data set].{' '}
            <a href="https://github.com/shabados/database">https://github.com/shabados/database</a>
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
          © 2026 Jasvant Singh Dosanjh. Gurbani text follows the standard SGPC edition; the Dasam Granth and Bhai
          Gurdas follow the Shabad OS text. Translations of Gurbani and of <i>Katha Praman Sagar</i> are the
          author’s own.
        </p>
      </EssayShell>
    </>
  );
}
