import { Fragment } from 'react';
import EssayShell from '@/components/EssayShell';
import JsonLd from '@/components/JsonLd';
import { Contents, K, KeyTerms, Q } from '@/components/Scripture';
import { pageGraph, pageMetadata, postingGraph, type PageDescriptor } from '@/lib/site-metadata';
import { categoryById, essayBySlug } from '../essays';

const SLUG = 'breath-by-breath';
const essay = essayBySlug(SLUG)!;

const page: PageDescriptor = {
  path: `/blog/${SLUG}`,
  ogSlug: `blog-${SLUG}`,
  title: `${essay.title}: Naam Simran in Gurbani and in Practice`,
  description:
    'Naam simran, the remembrance of the Name, read through the Guru Granth Sahib, Bhai Gurdas, the Mahan Kosh and Bhai Randhir Singh’s Anhad Shabad Dasam Duar: the Name that names itself, Vahiguru as Gurmantar, breath and the four levels of speech, kundalini and the fourth state, and what research on slow breathing, mantra and binaural beats can and cannot show.',
  keywords: [
    'naam simran', 'simran', 'swas swas', 'Waheguru', 'gurmantar', 'Bhai Gurdas', 'para pashyanti madhyama vaikhari',
    'Bhartrhari', 'kundalini', 'dasam duar', 'turiya', 'Bhai Randhir Singh', 'slow breathing', 'binaural beats', 'Sikh studies',
  ],
};

const base = pageMetadata(page);
export const metadata = { ...base, openGraph: { ...base.openGraph, type: 'article' as const, publishedTime: essay.published, modifiedTime: essay.published, authors: ['Jasvant Singh Dosanjh'], section: 'Research', tags: page.keywords } };

/** Figure 1: the four levels of speech, with the seats Nabha (1930, s.v. ਚਾਰ ਬਾਣੀਆ) gives them. */
const levels: { name: string; g: string; t: string; seat: string }[] = [
  { name: 'Parā', g: 'ਪਰਾ', t: 'Speech at its root, before it has any form. The “supreme” level.', seat: 'Mūlādhāra, the base of the spine' },
  { name: 'Pashyantī', g: 'ਪਸ਼ਯੰਤੀ', t: 'Speech that has begun to rise and can be “seen” inwardly, but has no words yet.', seat: 'The heart' },
  { name: 'Madhyamā', g: 'ਮਧਯਮਾ', t: 'The “middle” speech: words formed in the mind, not yet spoken.', seat: 'The throat' },
  { name: 'Vaikharī', g: 'ਵੈਖਰੀ', t: 'Speech spoken aloud and heard by others.', seat: 'The mouth' },
];

const contents: [string, string][] = [
  ['intro', 'Introduction'],
  ['s1', 'I. A Name the Named gave itself'],
  ['s2', 'II. Vāhigurū as Gurmantar'],
  ['s3', 'III. Breath by breath'],
  ['s4', 'IV. The four levels of speech'],
  ['s5', 'V. The map of the body'],
  ['s6', 'VI. The fourth state'],
  ['s7', 'VII. The tasteless stone and the taste'],
  ['s8', 'VIII. What the instruments can measure'],
  ['s9', 'IX. Conclusion'],
  ['refs', 'References'],
];

const terms: [string, string, React.ReactNode][] = [
  ['ਸਿਮਰਨ', 'simran', 'Remembrance (Sanskrit smaraṇa). In Sikh use, holding the Name in mind, aloud or silently.'],
  ['ਨਾਮ', 'nām', 'The Name: the presence of the One, remembered and lived.'],
  ['ਸਾਸਿ ਸਾਸਿ', 'sāsi sāsi', '“Breath by breath”: with every breath.'],
  ['ਗੁਰਮੰਤ੍ਰ', 'gurmantar', 'The mantra given by the Guru at initiation. Nabha names it as “Satinām Vāhigurū.”'],
  ['ਸੁਰਤਿ', 'surati', 'Attention, awareness: the listening faculty that holds the Word.'],
  ['ਅਭਿਆਸ', 'abhiās', 'Practice: effort repeated again and again until the work is done.'],
  ['ਅਨਹਦ', 'anahad', 'Unstruck: the inner sound that has no outer source.'],
  ['ਦਸਮ ਦੁਆਰ', 'dasam duār', 'The Tenth Door: the inner opening beyond the nine doors of the body.'],
  ['ਤੁਰੀਆ', 'turīā', 'The fourth state, beyond waking, dreaming and deep sleep.'],
  ['ਰਸ', 'ras', 'Taste, juice, savour: the felt sweetness of the Name.'],
];

export default function Post() {
  const posting = postingGraph({
    path: page.path,
    ogSlug: `blog-${SLUG}`,
    title: `${essay.title}: Naam Simran in Gurbani and in Practice`,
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
              <i>Nām simran</i>, the remembrance of the Name, is the centre of Sikh devotional practice. Guru
              Arjan’s instruction is that it be done “breath by breath.” This essay asks what that instruction
              means, using four kinds of source. The first is Gurbani itself. The second is the{' '}
              <i>Vārāṅ</i> of Bhai Gurdas, which name Vāhigurū as the Gurmantar. The third is Bhai Kahn Singh
              Nabha’s <i>Mahan Kosh</i>, for the technical vocabulary. The fourth is the account of practice in
              Bhai Randhir Singh’s <i>Anhad Shabad Dasam Duar</i>.
            </p>
            <p className="!mb-0">
              I then set the claims usually made about simran beside the evidence. These include the four levels
              of speech, the chakras and kundalini, the four states of consciousness, and the effects of breathing
              on the body. Some claims hold up well. Slow breathing does change the body, and repeating a word does
              quiet parts of the brain. Others are later additions that are taught as if they were Gurbani. I argue
              that Gurbani is more sparing than the lectures built on it. It asks for one thing, remembrance with
              every breath, and leaves the map of the inner journey mostly undrawn.
            </p>
          </div>
          <div className="text-center order-first" role="img" aria-label="The word simran, remembrance, in Gurmukhi">
            <p className="gurmukhi !m-0 text-navy-900 text-[clamp(4.5rem,12vw,7.5rem)] leading-[1.15] font-medium" aria-hidden="true">
              <span className="text-kesari-700">ਸਿਮਰਨ</span>
            </p>
            <p className="!m-0 type-footnote text-ink-600" aria-hidden="true">
              simran: remembrance
            </p>
          </div>
        </div>

        <figure className="my-10 border-t-2 border-kesari-500">
          <figcaption className="mt-3 mb-4 type-subhead text-ink-600">
            Figure 1. The four levels of speech, with the seat in the body that Nabha (1930, s.v. ਚਾਰ ਬਾਣੀਆ)
            gives each. The scheme comes from Sanskrit philosophy of language, not from Gurbani (see Section IV).
          </figcaption>
          <div className="grid sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_11rem] border-t border-navy-800/12 text-[0.92rem] leading-snug">
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Level</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">What it is</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900 bg-paper-200">Seat (Nabha)</div>
            {levels.map((l, i) => (
              <Fragment key={l.name}>
                <div className="pt-4 sm:p-3 sm:border-b border-navy-800/12">
                  <span className="text-kesari-700 font-semibold mr-1">{i + 1}. {l.name}</span>{' '}
                  <b className="gurmukhi font-medium text-navy-900" lang="pa">{l.g}</b>
                </div>
                <div className="p-3 sm:border-b border-navy-800/12 text-ink-800">{l.t}</div>
                <div className="p-3 border-b border-navy-800/12 text-ink-800 bg-paper-200">{l.seat}</div>
              </Fragment>
            ))}
          </div>
        </figure>

        <Contents items={contents} />

        <KeyTerms terms={terms} />

        <h2 id="intro">Introduction</h2>

        <p>
          Almost every religion has a practice of repeating a holy word. Christians have the Jesus Prayer, Sufis
          have <i>dhikr</i>, Hindus have <i>japa</i>, and Buddhists have the <i>nembutsu</i>. The Sikh form is{' '}
          <K g="ਸਿਮਰਨ">simran</K>, remembrance, and Guru Arjan gives its rule in <i>Sukhmani</i> in five words:
        </p>

        <Q
          gu={['ਸਾਸਿ ਸਾਸਿ ਸਿਮਰਹੁ ਗੋਬਿੰਦ ॥', 'ਮਨ ਅੰਤਰ ਕੀ ਉਤਰੈ ਚਿੰਦ ॥']}
          tl={['sāsi sāsi simarahu gobind', 'man antar kī utarai chind']}
          en="“With every breath remember the Lord of the world, and the anxiety inside the mind will lift.”"
          cite="Guru Arjan Dev Ji, Gauri Sukhmani, Ang 295"
        />

        <p>
          The verse makes two claims. One is a method: remember with every breath. The other is a result: the
          worry inside the mind will lift. This essay takes both seriously. It asks what Gurbani and the Sikh
          tradition say the method is, and what we can say, with evidence, about the result.
        </p>

        <p>
          The essay is based on a lecture I gave on <i>sāsi sāsi simran</i>. The lecture drew on Bhai Randhir
          Singh, Giani Sant Singh Maskeen and Baba Darshan Singh, and on a handful of scientific studies. In
          preparing it for publication I checked every line of Gurbani against the Shabad OS database. I also
          read Bhai Randhir Singh’s books in the SikhLibrary corpus and looked up each scientific paper.
        </p>

        <p>
          Three kinds of correction were needed. Several Ang and <i>Vār</i> numbers were wrong. Some
          translations said more than the Gurmukhi does. And some claims about the body and the brain go beyond
          the studies cited for them. Where I could not find a source for a quotation (Maskeen’s and Baba
          Darshan Singh’s spoken words, for instance, survive only in informal transcripts), I have left it out.
          A full list is in the site’s verification log.
        </p>

        <h2 id="s1">I. A Name the Named Gave Itself</h2>

        <p>
          If simran is remembering a Name, the first question is whose name, and given by whom. Guru Nanak’s
          answer, in the opening <i>pauṛī</i> of <i>Āsā kī Vār</i>, is that the One named itself:
        </p>

        <Q
          gu={['ਆਪੀਨੑੈ ਆਪੁ ਸਾਜਿਓ ਆਪੀਨੑੈ ਰਚਿਓ ਨਾਉ ॥']}
          tl={['āpīnhai āpu sājio āpīnhai rachio nāu']}
          en="“By itself it fashioned itself; by itself it made its Name.”"
          cite="Guru Nanak Dev Ji, Asa ki Var, Ang 463"
        />

        <p>
          The next line says that creation came “second” (<i>duyī kudarati</i>). So the Name comes before the
          world, not after it. It is not a label that people invented once they had seen the world. Guru Arjan
          makes the same distinction in <i>Mārū</i>:
        </p>

        <Q
          gu={['ਕਿਰਤਮ ਨਾਮ ਕਥੇ ਤੇਰੇ ਜਿਹਬਾ ॥', 'ਸਤਿ ਨਾਮੁ ਤੇਰਾ ਪਰਾ ਪੂਰਬਲਾ ॥']}
          tl={['kiratam nām kathe tere jihabā', 'sati nāmu terā parā pūrabalā']}
          en="“The tongue speaks your names that were made; Sat Nām is your name from before, from the very first.”"
          cite="Guru Arjan Dev Ji, Maru, Ang 1083"
        />

        <p>
          <i>Kiratam</i> is Sanskrit <i>kṛtrima</i>. Nabha glosses it as “artificial,” “imagined” and “made,”
          and cites this very line (Nabha, 1930, s.v. ਕਿਰਤਮ). These are the names devotees have given God for
          what they have seen God do. They are not dismissed; the line says the tongue speaks them. But behind
          them stands a name that is <i>parā pūrabalā</i>, before all making. The word <i>parā</i> will
          return in Section IV.
        </p>

        <p>
          The practical consequence follows from the claim. If the Name came first and the world second, then
          the Name holds the world up, rather than the world giving the Name its meaning. Guru Arjan says it
          directly:
        </p>

        <Q
          gu={['ਨਾਮ ਕੇ ਧਾਰੇ ਸਗਲੇ ਜੰਤ ॥', 'ਨਾਮ ਕੇ ਧਾਰੇ ਖੰਡ ਬ੍ਰਹਮੰਡ ॥']}
          tl={['nām ke dhāre sagale jant', 'nām ke dhāre khanḍ brahamanḍ']}
          en="“All creatures are held up by the Name; the worlds and the universes are held up by the Name.”"
          cite="Guru Arjan Dev Ji, Gauri Sukhmani, Ang 284"
        />

        <p>
          Remembering the Name, on this view, is not adding something to life. It is noticing what is already
          holding it up.
        </p>

        <h2 id="s2">II. Vāhigurū as Gurmantar</h2>

        <p>
          A <K g="ਗੁਰਮੰਤ੍ਰ">gurmantar</K> is the word a teacher gives at initiation. Nabha’s definition is
          plain: “the mantra of a religion, which is taught at the time of accepting it … According to Sikh
          dharma, <i>Satinām Vāhigurū</i>” (Nabha, 1930, s.v. ਗੁਰਮੰਤ੍ਰ). The earliest Sikh writer to name the
          Gurmantar is Bhai Gurdas, the scribe of the first copy of the Guru Granth Sahib:
        </p>

        <Q
          gu={['ਸਬਦ ਸੁਰਤਿ ਕਰਿ ਕੀਰਤਨੁ ਸਤਿਸੰਗਿ ਵਿਲੋਈ ।', 'ਵਾਹਿਗੁਰੂ ਗੁਰ ਮੰਤ੍ਰ ਹੈ ਜਪਿ ਹਉਮੈ ਖੋਈ ।']}
          tl={['sabad surati kari kīratanu satisangi viloī', 'vāhigurū gur mantr hai japi haumai khoī']}
          en="“Joining word and attention, singing, churning in the true company: Vāhigurū is the Guru’s mantra, and by repeating it the ego is lost.”"
          cite="Bhai Gurdas, Var 13, pauri 2"
        />

        <p>
          He says the same in two other places. The true Guru, “becoming kind, recited the true mantra
          Vāhigurū” (<i>Vār</i> 11, <i>pauṛī</i> 3). And Vāhigurū is a word “beyond the reach of the Vedas and
          the Semitic books” (<i>Vār</i> 12, <i>pauṛī</i> 17). The last stanza of his first <i>Vār</i> gives
          the best-known account of what the word contains. Each of the four ages had its own Name, and each
          Name gave one letter. Vasudev gave <i>v</i>, Hari gave <i>h</i>, Ram gave <i>r</i> and Gobind gave{' '}
          <i>g</i>:
        </p>

        <Q
          gu={['ਚਾਰੋ ਅਛਰ ਇਕੁ ਕਰਿ ਵਾਹਿਗੁਰੂ ਜਪੁ ਮੰਤ੍ਰੁ ਜਪਾਵੈ ।', 'ਜਹਾ ਤੇ ਉਪਜਿਆ ਫਿਰਿ ਤਹਾ ਸਮਾਵੈ ।']}
          tl={['chāro achhar iku kari vāhigurū japu mantru japāvai', 'jahā te upajiā phiri tahā samāvai']}
          en="“Making the four letters one, he has us repeat the mantra Vāhigurū: it merges back into the place it came from.”"
          cite="Bhai Gurdas, Var 1, pauri 49"
        />

        <p>
          This is the scheme the lecture found in the <i>Sarabloh Granth</i>, where the same four-age
          argument is made in verse (“<i>sār mantr chāro kā chār, vāhigurū mantr niradhār</i>,” the essence of
          the four, Vāhigurū, is fixed as the mantra). The <i>Sarabloh</i> is traditionally attributed to Guru
          Gobind Singh, but its authorship is disputed, so I treat it as a later witness to the same teaching
          as Bhai Gurdas, not an independent source.
        </p>

        <p>
          Two cautions are needed. First, the word <i>vāhigurū</i> occurs in the Guru Granth Sahib itself only
          in the <i>savaiye</i> of Bhatt Gayand, thirteen times on Angs 1402–1403. A typical line is{' '}
          <span className="gurmukhi" lang="pa">ਵਾਹਿਗੁਰੂ ਵਾਹਿਗੁਰੂ ਵਾਹਿਗੁਰੂ ਵਾਹਿ ਜੀਉ ॥</span> The Gurus’ own
          verses use the exclamation <i>vāhu</i> (“wonderful!”) often, but not the compound. Its standing as the
          Gurmantar rests on Bhai Gurdas and on the practice of the Panth, and that is a strong footing. It does
          not need the further claim, made in the lecture, that the word appears in no earlier text anywhere,
          which I cannot verify.
        </p>

        <p>
          Second, the lecture gave a syllable-by-syllable meaning from Pandit Ishar Singh Kanshi’s{' '}
          <i>Vāhigurū Mantrārath Granth</i>: <i>gu</i> for darkness, <i>rū</i> for light. I have not been
          able to consult that book, so I do not reproduce its analysis. The darkness-and-light reading of
          “guru” is a traditional teaching device. It is not the only one: Nabha derives the word from a root
          meaning “to swallow” and “to make understood,” so that the guru is the one who swallows ignorance
          and makes the truth understood (Nabha, 1930, s.v. ਗੁਰ). Gurbani, for its part, asks only that the
          mantra be kept in the heart:
        </p>

        <Q
          gu={['ਚਲਤ ਬੈਸਤ ਸੋਵਤ ਜਾਗਤ ਗੁਰ ਮੰਤ੍ਰੁ ਰਿਦੈ ਚਿਤਾਰਿ ॥']}
          tl={['chalat baisat sovat jāgat gur mantru ridai chitāri']}
          en="“Walking, sitting, sleeping, waking, keep the Guru’s mantra in mind within your heart.”"
          cite="Guru Arjan Dev Ji, Maru, Ang 1006"
        />

        <h2 id="s3">III. Breath by Breath</h2>

        <p>
          How do you keep a word in mind while walking, sitting, sleeping and waking? The oldest answer, found
          in many traditions, is to tie the word to the breath, which never stops. The anthropologist Kristina
          Myrvold, writing on contemporary Sikh practice, finds no single required technique, because “the
          devotional emphasis precludes the regulation of strict techniques.” But she notes that technical
          elements are common: cross-legged posture, regulated breathing, and fitting the recitation to the
          heartbeat (Myrvold, 2016).
        </p>

        <p>
          The fullest Sikh account of breath and Name is Bhai Randhir Singh’s <i>Anhad Shabad Dasam Duar</i>.
          It is worth reading him directly, because his account is both more specific and more cautious than
          the summaries. He distinguishes his practice sharply from yogic breath control. In the English
          edition, he writes that through Naam practice “the control of inhaling, holding, and exhaling the
          breath comes naturally,” whereas hatha yogis “face great difficulties in controlling their breath”
          (Randhir Singh, 2004, SikhLibrary p. 111). He calls the Sikh practice <i>prāṇjap</i>, repeating the
          Name with the life-breath, and says the practitioner need not “endure the heat of Pranayama. The mind
          does not die through futile Pranayama” (p. 116). And he ends a long technical passage with a
          condition: “all the above methods are only successful if one receives the Gurmantra-Diksha”, that
          is, initiation, “according to the complete Gur-Reeti” (p. 137).
        </p>

        <p>
          Two points about the lecture need correcting here. The lecture taught a particular breathing pattern:
          “Vā” as the breath enters, “hi” at the diaphragm, “gurū” on a long out-breath. It gave the reason that
          a long exhalation clears carbon dioxide. I did not find this syllable pattern in{' '}
          <i>Anhad Shabad</i>. Bhai Randhir Singh describes the breath being held, “pressed within the navel,”
          while the Name is churned (pp. 25, 113, 120). That is a different instruction. The syllable pattern is
          a common teaching today, and it may be useful, but it should not be credited to him.
        </p>

        <p>
          Can the body’s side of this be measured? Partly. A systematic review by Andrea Zaccaro and colleagues
          (2018) gathered fifteen studies of breathing slower than ten breaths a minute in healthy adults. Slow
          breathing raised heart-rate variability, a sign of the calming (parasympathetic) branch of the
          nervous system. It also raised alpha waves in the brain. People reported more comfort, relaxation and
          alertness, and less anxiety, anger and confusion. The lecture said the review also showed lower
          cortisol, the stress hormone. It does not report that.
        </p>

        <p>
          Guru Arjan’s promise that “the anxiety inside the mind will lift” is therefore in line with what slow
          breathing is known to do. But the evidence is about breathing. It says nothing about the Name, and the
          tradition would not want it to. Bhai Randhir Singh’s whole argument is that breath without the Name
          is only gymnastics.
        </p>

        <p>
          The same care is needed with the hour. Gurbani names the time before dawn as the time for the Name:
        </p>

        <Q
          gu={['ਅੰਮ੍ਰਿਤ ਵੇਲਾ ਸਚੁ ਨਾਉ ਵਡਿਆਈ ਵੀਚਾਰੁ ॥']}
          tl={['amrit velā sachu nāu vaḍiāī vīchāru']}
          en="“In the ambrosial hour, the true Name, and reflection on [the Lord’s] greatness.”"
          cite="Guru Nanak Dev Ji, Japji, Ang 2"
        />

        <Q
          gu={['ਚਉਥੈ ਪਹਰਿ ਸਬਾਹ ਕੈ ਸੁਰਤਿਆ ਉਪਜੈ ਚਾਉ ॥', 'ਤਿਨਾ ਦਰੀਆਵਾ ਸਿਉ ਦੋਸਤੀ ਮਨਿ ਮੁਖਿ ਸਚਾ ਨਾਉ ॥']}
          tl={['chauthai pahari sabāh kai suratiā upajai chāu', 'tinā darīāvā siu dosatī mani mukhi sachā nāu']}
          en="“In the fourth watch, towards dawn, longing wells up in those who are awake; they keep company with the rivers, the true Name in mind and mouth.”"
          cite="Guru Angad Dev Ji, salok in Majh ki Var, Ang 146"
        />

        <p>
          The lecture placed the second verse in <i>Anand Sahib</i> (Ang 917). It is a salok of Guru Angad in{' '}
          <i>Mājh kī Vār</i>. The lecture also explained the hour physiologically: cortisol starts rising about
          ninety minutes before waking, so practice before then meets a nervous system still at rest. The lecture
          gave no source for that figure, and I could not find one. The best-studied cortisol pattern is the
          “cortisol awakening response,” a rise that <i>follows</i> waking, and measuring even that properly is
          hard enough that researchers have needed expert guidelines (Stalder et al., 2016). The physiological
          argument for <i>amrit velā</i> is not established. The Gurus’ argument does not depend on it.
        </p>

        <h2 id="s4">IV. The Four Levels of Speech</h2>

        <p>
          The lecture’s central model came from Giani Sant Singh Maskeen. Speech, he taught, passes through four
          stages on its way out of the body, and simran is the art of taking it back in. The model is old. Nabha
          gives it under the heading <i>chār bāṇīāṅ</i>, the four speeches (Figure 1). Speech that rests at the
          base of the spine is <i>parā</i>. Speech that rises from there to the heart is <i>pashyantī</i>. From
          the heart to the throat it is <i>madhyamā</i>, and spoken from the mouth it is <i>vaikharī</i> (Nabha,
          1930, s.v. ਚਾਰ ਬਾਣੀਆ). Nabha cites a line of Guru Nanak that mentions “the four sources of life and the
          kinds of speech”:
        </p>

        <Q
          gu={['ਖਾਣੀ ਚਾਰੇ ਬਾਣੀ ਭੇਦਾ ॥']}
          tl={['khāṇī chāre bāṇī bhedā']}
          en="“[He made] the four sources of life, and the kinds of speech.”"
          cite="Guru Nanak Dev Ji, Bilaval Thiti, Ang 839"
        />

        <p>
          The verse lists speech among the things God created. It does not describe four levels, and nowhere
          does Gurbani set out the scheme. Nabha’s other witness is more telling. He quotes a <i>janamsākhī</i>{' '}
          in which Guru Nanak says: “There are four speeches: first <i>parā</i>, second <i>pasantī</i>, third{' '}
          <i>madhamā</i>, fourth <i>baikharī</i>; but that speech is special by which one remembers the Creator
          with a single heart.” Even in the tradition’s own telling, the Guru names the scheme only to set it
          aside.
        </p>

        <p>
          Where does the scheme come from? Its classic source is the grammarian-philosopher Bhartṛhari (fifth
          century CE), for whom language is the very fabric of consciousness. Marco Ferrante (2019) argues that
          Bhartṛhari’s view is “rationally defensible and philosophically refined,” close to some modern
          theories of consciousness. But Evgeniya Desnitskaya (2024) shows something the lecture missed.
          Bhartṛhari had only <i>three</i> levels: <i>vaikharī</i>, <i>madhyamā</i> and <i>pashyantī</i>.
          The fourth, <i>parā</i>, was added later by the Kashmiri Pratyabhijñā philosophers. So the four-level
          ladder that the lecture treated as one timeless map is in fact a theory that grew over several
          centuries.
        </p>

        <p>
          The lecture also placed <i>parā</i> at the navel. Nabha puts it at the <i>mūlādhāra</i>, the base of
          the spine. The difference matters little in practice, but it shows how freely the details move from
          teacher to teacher.
        </p>

        <p>
          What survives this history is the direction of the practice: from saying the Name to hearing it, and
          from hearing it to holding it without the tongue. That direction is in Gurbani. Guru Tegh Bahadur
          pairs ear and tongue:
        </p>

        <Q
          gu={['ਰੇ ਮਨ ਰਾਮ ਸਿਉ ਕਰਿ ਪ੍ਰੀਤਿ ॥', 'ਸ੍ਰਵਨ ਗੋਬਿੰਦ ਗੁਨੁ ਸੁਨਉ ਅਰੁ ਗਾਉ ਰਸਨਾ ਗੀਤਿ ॥੧॥ ਰਹਾਉ ॥']}
          tl={['re man rām siu kari prīti', 'sravan gobind gunu sunau aru gāu rasanā gīti']}
          en="“O mind, love the Lord. With your ears hear the praise of Gobind, and with your tongue sing his song.” (1, Pause)"
          cite="Guru Tegh Bahadur Ji, Sorath, Ang 631"
        />

        <p>And Guru Nanak points past both, to a remembrance with no tongue at all:</p>

        <Q
          gu={['ਬਿਨੁ ਜਿਹਵਾ ਜੋ ਜਪੈ ਹਿਆਇ ॥', 'ਕੋਈ ਜਾਣੈ ਕੈਸਾ ਨਾਉ ॥੨॥']}
          tl={['binu jihavā jo japai hiāi', 'koī jāṇai kaisā nāu']}
          en="“One who repeats it in the heart, without a tongue: who knows what kind of Name that is?” (2)"
          cite="Guru Nanak Dev Ji, Malar, Ang 1256"
        />

        <p>
          There is a neat piece of modern evidence about the first step on this path. Aviva Berkovich-Ohana and
          colleagues (2015) scanned the brains of 23 people who had never meditated while they silently repeated
          a single word. The repetition alone produced a widespread drop in activity, centred on the brain’s
          “default mode network,” the system most linked to self-referential thought: the inner monologue about
          oneself. Unusually, nothing else in the brain switched on to replace it. The authors call it a
          possible “mantra effect.” In the language of Bhai Gurdas, it is a measurable trace of{' '}
          <i>japi haumai khoī</i>, “by repeating it the ego is lost,” although a scanner can see only the
          quieting, not what the quiet is filled with.
        </p>

        <h2 id="s5">V. The Map of the Body</h2>

        <p>
          The lecture’s longest section mapped simran onto six chakras, from the base of the spine to the point
          between the eyebrows. For each chakra it said what “opens” there: freedom from fear at the second,
          stillness of thought at the third, the inner sound at the fourth. The map was credited to Maskeen. Its
          support in Gurbani was a line by Bhatt Gayand:
        </p>

        <Q
          gu={['ਕੁੰਡਲਨੀ ਸੁਰਝੀ ਸਤਸੰਗਤਿ ਪਰਮਾਨੰਦ ਗੁਰੂ ਮੁਖਿ ਮਚਾ ॥']}
          tl={['kunḍalanī surajhī satasangati paramānand gurū mukhi machā']}
          en="“In the true company the coiled knot is untangled; through the Guru’s word they revel in supreme bliss.”"
          cite="Bhatt Gayand, Savaiye in praise of Guru Ram Das, Ang 1402"
        />

        <p>
          The usual English rendering says the kundalini “rises.” But <i>surajhī</i> is from <i>surajhanā</i>,
          which Nabha defines as “to be disentangled, to become free of bondage” (Nabha, 1930, s.v. ਸੁਰਝਨਾ). The
          verse does use the yogic word. But what it says happens to the coil is that it is untied, not that it
          climbs. And it says this happens in the <i>satsangat</i>, the company of the holy, not through a
          technique.
        </p>

        <p>
          The other proof text was Kabir’s:
        </p>

        <Q
          gu={['ਉਲਟੀ ਗੰਗਾ ਜਮੁਨ ਮਿਲਾਵਉ ॥', 'ਬਿਨੁ ਜਲ ਸੰਗਮ ਮਨ ਮਹਿ ਨੑਾਵਉ ॥']}
          tl={['ulaṭī gangā jamun milāvau', 'binu jal sangam man mahi nhāvau']}
          en="“I turn the Ganga back and join it to the Jamuna; at the meeting place, without water, I bathe within my mind.”"
          cite="Bhagat Kabir Ji, Gauri, Ang 327"
        />

        <p>
          Many translations add “the central channel of the <i>sushumnā</i>” to the first line. That is an
          interpretation: the Ganga and Jamuna were long read as the two side channels of yoga. The second line
          shows what Kabir is doing with the image. Prayag, where the two rivers meet, was the great place of
          pilgrimage, and Kabir moves it inside the mind and does without the water. Nabha’s comment on the{' '}
          <i>sushumnā</i> is worth noting. He calls it “a channel <i>imagined</i> by the yogis” (Nabha, 1930,
          s.v. ਸੁਖਮਨਾ).
        </p>

        <p>
          The chakra table itself is not in Gurbani. The lecture supported its second chakra, “freedom from fear
          of death,” with Kabir’s line <i>āpi na ḍarau na avar ḍarāvau</i>, “I fear no one and frighten no one”
          (Ang 327). That line is about a life without fear, and it says nothing about a chakra. Most strikingly,
          Bhai Randhir Singh, the lecture’s chief authority for the practice, plays the map down. The
          practitioner, he writes, has “no need to get stuck in the six chakras’ six melodies”. The Name
          “pierces and penetrates these six chakras” on its way to the Tenth Door, and “they do not have to fall
          into the six chakras and six melodies of Hatha Yoga” (Randhir Singh, 2004, SikhLibrary p. 116).
        </p>

        <p>
          So the honest position is this. Gurbani does speak of a <K g="ਦਸਮ ਦੁਆਰ">dasam duār</K>, a Tenth Door
          beyond the body’s nine. It also speaks of an <K g="ਅਨਹਦ">anahad</K> sound, unstruck, heard within.
          These are Gurbani’s own words, and Bhai Randhir Singh’s book is a long testimony to them. The
          six-chakra ladder, and the claims about what opens at each rung, are a yogic framework that some Sikh
          teachers have found useful. They should be taught as that, not as Gurbani.
        </p>

        <h2 id="s6">VI. The Fourth State</h2>

        <p>
          Indian philosophy names three states of a person: waking, dreaming and dreamless sleep. The{' '}
          <i>Māṇḍūkya Upaniṣad</i> adds an elusive fourth, <i>turīya</i>, which it links to the sacred
          syllable Om (Williams, 2008). Gurbani knows the scheme and uses it, always with the same turn:
        </p>

        <Q
          gu={['ਤੀਨਿ ਅਵਸਥਾ ਕਹਹਿ ਵਖਿਆਨੁ ॥', 'ਤੁਰੀਆਵਸਥਾ ਸਤਿਗੁਰ ਤੇ ਹਰਿ ਜਾਨੁ ॥੧॥']}
          tl={['tīni avasathā kahahi vakhiānu', 'turīāvasathā satigur te hari jānu']}
          en="“They explain the three states; know that the fourth state, the Lord, comes from the true Guru.” (1)"
          cite="Guru Nanak Dev Ji, Gauri, Ang 154"
        />

        <Q
          gu={['ਤੁਰੀਆਵਸਥਾ ਗੁਰਮੁਖਿ ਪਾਈਐ ਸੰਤ ਸਭਾ ਕੀ ਓਟ ਲਹੀ ॥੪॥']}
          tl={['turīāvasathā guramukhi pāīai sant sabhā kī oṭ lahī']}
          en="“The fourth state is reached as a Gurmukh, taking the shelter of the gathering of saints.” (4)"
          cite="Guru Nanak Dev Ji, Asa, Ang 356"
        />

        <p>
          Bhai Gurdas puts it the same way in a <i>kabitt</i>: through waking, dreaming and deep sleep,{' '}
          <span className="gurmukhi" lang="pa">ਤੁਰੀਆ ਪ੍ਰਗਾਸ ਗੁਰ ਗਿਆਨ ਉਪਕਾਰ ਹੈ</span>, “the light of the fourth is
          the kindness of the Guru’s knowledge” (<i>Kabitt</i> 159). Each time, the fourth state is not achieved
          by working through the first three. It is given, by the Guru and in the company of the holy.
        </p>

        <p>
          The lecture used Guru Nanak’s line <i>jagu supanā bājī banī</i>, “the world is a play staged in a
          dream” (Ang 18), to argue that waking life is itself a kind of dream. That reading is fair to the
          verse’s point, which is about how quickly the play ends. But the verse does not make the technical
          claim that waking and dreaming are the same state. Gurbani’s use of the dream image is moral and
          urgent: wake up while there is time.
        </p>

        <h2 id="s7">VII. The Tasteless Stone and the Taste</h2>

        <p>
          Anyone who has tried simran knows the first experience is usually nothing at all. The lecture found
          this in a line of Bhai Gurdas:
        </p>

        <Q
          gu={['ਗੁਰ ਸਿਖੀ ਬਾਰੀਕ ਹੈ ਸਿਲ ਚਟਣੁ ਫਿਕੀ ।', 'ਤ੍ਰਿਖੀ ਖੰਡੇ ਧਾਰ ਹੈ ਉਹੁ ਵਾਲਹੁ ਨਿਕੀ ।']}
          tl={['gur sikhī bārīk hai sil chaṭaṇu phikī', 'trikhī khanḍe dhār hai uhu vālahu nikī']}
          en="“The Guru’s Sikhi is subtle, like licking a tasteless stone; it is sharper than the edge of the double-edged sword, finer than a hair.”"
          cite="Bhai Gurdas, Var 9, pauri 2"
        />

        <p>
          The lecture cited this as <i>Vār</i> 1; it is <i>Vār</i> 9. In context, Bhai Gurdas is describing
          the whole path as demanding, not only its beginning. But the image of the tasteless stone fits the
          beginner well. Repetition, at first, gives back nothing.
        </p>

        <p>
          What is supposed to change is captured by the word <K g="ਰਸ">ras</K>, taste or juice. The fullest
          discussion is in <i>Ammrit Kee Hain</i>, a record of conversations with Bhai Randhir Singh in the
          Rajahmundry jail, written down by his fellow prisoner Bhai Kartar Singh Canadian. It opens with a
          scene that the lecture quoted correctly. One morning, after hearing Kartar Singh recite Gurbani, Bhai
          Randhir Singh said:
        </p>

        <Q
          gu={['ਪ੍ਰੇਮ ਹੈ, ਵੈਰਾਗ ਹੈ, ਪਰ ਅਫ਼ਸੋਸ ਰਸ ਨਹੀਂ ।']}
          tl={['prem hai, vairāg hai, par afsos ras nahīṅ']}
          en="“There is love, there is detachment, but alas, there is no taste.”"
          cite="Ammrit Kee Hain (Kartar Singh, 1975, SikhLibrary pp. 2–4)"
        />

        <p>
          Kartar Singh had taken <i>amrit</i>, recited Gurbani all day and, by his own count, practised for
          sixteen years. The words, he writes, “pierced my heart.” The rest of the book is his attempt to find
          out what he lacked. Its answer is that <i>ras</i> is not a metaphor. Bhai Randhir Singh compares it to
          the sweetness of sugarcane and honey, and describes its qualities as sweetness, coolness, fragrance
          and light. He insists that it is perceived in waking awareness, not in a trance (SikhLibrary pp. 18,
          22). Gurbani locates the treasure in the body itself:
        </p>

        <Q
          gu={['ਨਉ ਨਿਧਿ ਅੰਮ੍ਰਿਤੁ ਪ੍ਰਭ ਕਾ ਨਾਮੁ ॥', 'ਦੇਹੀ ਮਹਿ ਇਸ ਕਾ ਬਿਸ੍ਰਾਮੁ ॥']}
          tl={['nau nidhi amritu prabh kā nāmu', 'dehī mahi is kā bisrāmu']}
          en="“The nine treasures and the nectar are God’s Name; its resting place is within the body.”"
          cite="Guru Arjan Dev Ji, Gauri Sukhmani, Ang 293"
        />

        <p>
          Here a researcher has to be honest about the limits of the method. Reports of inner sweetness and
          light cannot be checked from outside, and I do not try to. What can be said is that they are reported
          consistently, in a tradition that sets strict conditions on them. Bhai Randhir Singh ties them to
          initiation and discipline, and to company. They are not offered as a reward for technique.
        </p>

        <h2 id="s8">VIII. What the Instruments Can Measure</h2>

        <p>
          The lecture ended its argument by comparing simran with two modern techniques: binaural beats, and
          the breath exercises of yoga. A binaural beat plays two slightly different tones, one to each ear. The
          brain hears a third, pulsing tone at the difference, and the claim is that brainwaves fall into step
          with it. The lecture accepted that this works and argued that simran goes further.
        </p>

        <p>
          The first half of that argument is weaker than the lecture allowed. The study it cited, by Nantawachara
          Jirakittayakorn and Yodchanan Wongsawat (2017), did find increased theta activity in 28 people after a
          6-Hz beat. Its authors note that “the brain responses to binaural beats remain controversial.” A later
          systematic review by Ruth Ingendoh and colleagues (2023) gathered fourteen studies. Five supported the
          idea that brainwaves fall into step with the beat. Eight contradicted it, and one was mixed: “an
          overall inconsistency of empirical outcomes.” The case against treating binaural beats as equivalent
          to simran does not need a contrast with a strong effect. The effect itself is not established.
        </p>

        <p>
          Breath exercises are on firmer ground, as Section III showed. But here Gurbani’s own position is
          clear and does not depend on the data. Guru Amar Das writes:
        </p>

        <Q
          gu={['ਜੋਗੁ ਨ ਭਗਵੀ ਕਪੜੀ ਜੋਗੁ ਨ ਮੈਲੇ ਵੇਸਿ ॥', 'ਨਾਨਕ ਘਰਿ ਬੈਠਿਆ ਜੋਗੁ ਪਾਈਐ ਸਤਿਗੁਰ ਕੈ ਉਪਦੇਸਿ ॥੬੪॥']}
          tl={['jogu na bhagavī kapaṛī jogu na maile vesi', 'nānak ghari baiṭhiā jogu pāīai satigur kai upadesi']}
          en="“Yoga is not in saffron clothes, nor in dirty robes. Nanak, yoga is found sitting at home, through the true Guru’s teaching.” (64)"
          cite="Guru Amar Das Ji, Salok Varan te Vadhik, Ang 1421"
        />

        <p>
          The point is not that the body is irrelevant. The union yoga seeks is found through the Guru’s
          teaching, and it is found in ordinary life, “at home.” Science can tell us, with growing precision,
          what slow breathing and quiet repetition do to the nervous system. It cannot tell us whether the word
          repeated matters, and Gurbani’s whole claim is that it does.
        </p>

        <h2 id="s9">IX. Conclusion</h2>

        <p>
          Lectures on simran tend to grow maps: four levels of speech, six chakras, four states, seven stages.
          The maps are attractive, and some of them are old and philosophically serious. But when each claim is
          traced to its source, a pattern appears. The four levels of speech come from Bhartṛhari and his
          Kashmiri successors. The chakras come from hatha yoga, and the syllable-by-breath pattern from modern
          teaching. The physiology is half right and half overstated.
        </p>

        <p>
          Gurbani itself is much more sparing. It names the Name, says that it came first, and asks that it be
          remembered with every breath. It speaks of an unstruck sound, a Tenth Door and a fourth state. Each
          time it says that these are given, by the Guru and in the company of the holy, rather than reached by
          a technique. Even the line that uses the yogic word says the coil is untangled in company.
        </p>

        <p>
          Here is what modern research adds, honestly stated. Breathing slowly calms the body. Repeating a word
          quiets the brain’s self-talk. The binaural shortcut is unproven. None of this is the taste that Bhai
          Kartar Singh missed after sixteen years. But it does suggest that the first half of Guru Arjan’s
          promise has a body behind it. The worry inside the mind can lift, breath by breath. The second half
          is the remembrance itself, and on that the instruments are silent. As Kabir puts it at the end of the
          path:
        </p>

        <Q
          gu={['ਰਾਮ ਕਬੀਰਾ ਏਕ ਭਏ ਹੈ ਕੋਇ ਨ ਸਕੈ ਪਛਾਨੀ ॥੬॥੩॥']}
          tl={['rām kabīrā ek bhae hai koi na sakai pachhānī']}
          en="“Ram and Kabir have become one; no one can tell them apart.” (6.3)"
          cite="Bhagat Kabir Ji, Ramkali, Ang 969"
        />

        <h2 id="refs">References</h2>

        <div className="refs">
          <p>
            Berkovich-Ohana, A., Wilf, M., Kahana, R., Arieli, A., &amp; Malach, R. (2015). Repetitive speech
            elicits widespread deactivation in the human cortex: The “Mantra” effect? <i>Brain and Behavior</i>,{' '}
            <i>5</i>(7), e00346.{' '}
            <a href="https://doi.org/10.1002/brb3.346">https://doi.org/10.1002/brb3.346</a>
          </p>
          <p>
            Bhai Gurdas. (n.d.). <i>Kabitt savaiye</i> and <i>Vārāṅ</i>. Text verified against Shabad OS (2022).
          </p>
          <p>
            Desnitskaya, E. (2024). Somānanda’s critique of Bhartṛhari’s doctrine of the levels of speech.{' '}
            <i>Written Monuments of the Orient</i>, <i>21</i>(1), 36–48.{' '}
            <a href="https://doi.org/10.55512/wmo625853">https://doi.org/10.55512/wmo625853</a>
          </p>
          <p>
            Ferrante, M. (2019). Studies on Bhartṛhari and the Pratyabhijñā: Language, knowledge and
            consciousness. <i>Journal of Indian Philosophy</i>, <i>48</i>(2), 147–159.{' '}
            <a href="https://doi.org/10.1007/s10781-019-09412-2">https://doi.org/10.1007/s10781-019-09412-2</a>
          </p>
          <p>
            Ingendoh, R. M., Posny, E. S., &amp; Heine, A. (2023). Binaural beats to entrain the brain? A
            systematic review of the effects of binaural beat stimulation on brain oscillatory activity, and the
            implications for psychological research and intervention. <i>PLoS ONE</i>, <i>18</i>(5), e0286023.{' '}
            <a href="https://doi.org/10.1371/journal.pone.0286023">https://doi.org/10.1371/journal.pone.0286023</a>
          </p>
          <p>
            Jirakittayakorn, N., &amp; Wongsawat, Y. (2017). Brain responses to a 6-Hz binaural beat: Effects on
            general theta rhythm and frontal midline theta activity. <i>Frontiers in Neuroscience</i>,{' '}
            <i>11</i>, 365.{' '}
            <a href="https://doi.org/10.3389/fnins.2017.00365">https://doi.org/10.3389/fnins.2017.00365</a>
          </p>
          <p>
            Kartar Singh. (1975). <i>Ammrit kee hain?</i> (Balbir Singh, Ed.; introduction by Trilochan Singh).
            Text consulted in the SikhLibrary corpus.{' '}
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
            Randhir Singh. (2004). <i>Anhad shabad dasam duar</i> (9th ed., English translation). Bhai Sahib
            Randhir Singh Trust. Text consulted in the SikhLibrary corpus; page numbers are those of the
            corpus.{' '}
            <a href="https://huggingface.co/datasets/jsdosanj/SikhLibrary">
              https://huggingface.co/datasets/jsdosanj/SikhLibrary
            </a>
          </p>
          <p>
            <i>Sarabloh Granth</i>. (n.d.). Text verified against Shabad OS (2022).
          </p>
          <p>
            Shabad OS. (2022). <i>Shabad OS database</i> (Version 4.8.7) [Data set].{' '}
            <a href="https://github.com/shabados/database">https://github.com/shabados/database</a>
          </p>
          <p><i>Sri Guru Granth Sahib</i>. (n.d.). Shiromani Gurdwara Parbandhak Committee.</p>
          <p>
            Stalder, T., Kirschbaum, C., Kudielka, B. M., Adam, E. K., Pruessner, J. C., Wüst, S., Dockray, S.,
            Smyth, N., Evans, P., Hellhammer, D. H., Miller, R., Wetherell, M. A., Lupien, S. J., &amp; Clow, A.
            (2016). Assessment of the cortisol awakening response: Expert consensus guidelines.{' '}
            <i>Psychoneuroendocrinology</i>, <i>63</i>, 414–432.{' '}
            <a href="https://doi.org/10.1016/j.psyneuen.2015.10.010">https://doi.org/10.1016/j.psyneuen.2015.10.010</a>
          </p>
          <p>
            Williams, K. L. (2008). Understanding Om (Aum), Turīya, and the three states of consciousness in the
            Māṇḍūkya Upaniṣad. <i>Psychological Perspectives</i>, <i>51</i>(2), 287–315.{' '}
            <a href="https://doi.org/10.1080/00332920802457760">https://doi.org/10.1080/00332920802457760</a>
          </p>
          <p>
            Zaccaro, A., Piarulli, A., Laurino, M., Garbella, E., Menicucci, D., Neri, B., &amp; Gemignani, A.
            (2018). How breath-control can change your life: A systematic review on psycho-physiological
            correlates of slow breathing. <i>Frontiers in Human Neuroscience</i>, <i>12</i>, 353.{' '}
            <a href="https://doi.org/10.3389/fnhum.2018.00353">https://doi.org/10.3389/fnhum.2018.00353</a>
          </p>
        </div>

        <p className="mt-10 type-footnote text-ink-600">
          © 2026 Jasvant Singh Dosanjh. Gurbani text follows the standard SGPC edition, verified against Shabad
          OS. Translations are the author’s own, except quotations from the English edition of{' '}
          <i>Anhad Shabad Dasam Duar</i>.
        </p>
      </EssayShell>
    </>
  );
}
