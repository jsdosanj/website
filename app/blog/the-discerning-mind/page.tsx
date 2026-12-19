import { Fragment } from 'react';
import EssayShell from '@/components/EssayShell';
import JsonLd from '@/components/JsonLd';
import { Contents, K, KeyTerms, Q } from '@/components/Scripture';
import { pageGraph, pageMetadata, postingGraph, type PageDescriptor } from '@/lib/site-metadata';
import { categoryById, essayBySlug } from '../essays';

const SLUG = 'the-discerning-mind';
const essay = essayBySlug(SLUG)!;

const page: PageDescriptor = {
  path: `/blog/${SLUG}`,
  ogSlug: `blog-${SLUG}`,
  title: `${essay.title}: Bibek in Gurbani, the Rahitnamas and the Langar`,
  description:
    'What the Sikh tradition means by bibek, discernment: its senses in the Mahan Kosh and Gurbani, its reach over food, the senses and company, how the eighteenth-century rahitnamas made it a rule, how the Sikh Rehat Maryada shapes it, and why the tradition itself warns that discernment must never turn into pride.',
  keywords: [
    'bibek', 'vivek', 'discernment', 'sarbloh', 'rahitnama', 'tankhahnama', 'Chaupa Singh', 'Sikh Rehat Maryada',
    'langar', 'commensality', 'caste', 'kirat', 'saakat', 'nigura', 'Sikh ethics', 'Sikh studies',
  ],
};

const base = pageMetadata(page);
export const metadata = { ...base, openGraph: { ...base.openGraph, type: 'article' as const, publishedTime: essay.published, modifiedTime: essay.published, authors: ['Jasvant Singh Dosanjh'], section: 'Research', tags: page.keywords } };

/** Figure 1: three senses of bibek, each anchored in a source (verified against Shabad OS and the Mahan Kosh). */
const senses: { g: string; t: string; src: string }[] = [
  { g: 'ਕਬੀਰ ਰਾਮੈ ਰਾਮ ਕਹੁ ਕਹਿਬੇ ਮਾਹਿ ਬਿਬੇਕ ॥', t: 'Discernment as telling things apart: which “Ram” do you mean when you say the word?', src: 'Bhagat Kabir, Salok 191, Ang 1374' },
  { g: 'ਬਿਬੇਕ ਬੁਧੀ ਸੁਖਿ ਰੈਣਿ ਵਿਹਾਣੀ ਗੁਰਮਤਿ ਨਾਮਿ ਪ੍ਰਗਾਸਾ ॥', t: 'Discernment as a state of mind: the discerning intellect, in which the night of life passes in peace.', src: 'Guru Amar Das, Suhi, Ang 772' },
  { g: 'ਪਾਤ੍ਰ ਸਰਬ ਸੁਲੋਹ ਕੇ ਭੁਗਤੇ ਅਸਨ ਸੁਆਦਿ', t: 'Discernment as a rule of practice: eating from vessels that are all of iron.', src: 'Rahitnama attributed to Bhai Daya Singh' },
];

const contents: [string, string][] = [
  ['intro', 'Introduction'],
  ['s1', 'I. The word'],
  ['s2', 'II. Discernment of the senses'],
  ['s3', 'III. Food in Gurbani'],
  ['s4', 'IV. Company'],
  ['s5', 'V. The rahitnamas'],
  ['s6', 'VI. Langar and the Rehat Maryada'],
  ['s7', 'VII. Discernment without pride'],
  ['s8', 'VIII. Conclusion'],
  ['refs', 'References'],
];

const terms: [string, string, React.ReactNode][] = [
  ['ਬਿਬੇਕ', 'bibek', 'From Sanskrit viveka. Nabha gives three senses: settling the true nature of a thing; in Khalsa usage, firm keeping of the rules of the Sikh faith; a religious ruling.'],
  ['ਬਿਬੇਕੀ', 'bibekī', 'One who discerns; in Khalsa usage, one who keeps the rules firmly. Nabha adds that some also call one who cooks for oneself a bibekī.'],
  ['ਬੁਧਿ', 'budhi', 'Understanding, the discerning intellect.'],
  ['ਸਰਬਲੋਹ', 'sarabloh', 'Literally “all-iron.” Iron vessels; also a name of the Timeless, and the title of a granth.'],
  ['ਰਹਿਤ', 'rahit', 'The way of life and code of conduct of the Khalsa.'],
  ['ਰਹਿਤਨਾਮਾ', 'rahitnāmā', 'A manual of rahit. Most date from the eighteenth century and carry the name of a companion of Guru Gobind Singh.'],
  ['ਤਨਖਾਹੀਆ', 'tankhāhīā', 'One who has broken the rahit and is liable to a penance set by the sangat.'],
  ['ਸਾਕਤ', 'sākat', 'In Gurbani, one turned away from the Lord; the faithless.'],
  ['ਨਿਗੁਰਾ', 'nigurā', 'One without a Guru.'],
  ['ਕਿਰਤ', 'kirat', 'Honest work; the earning from which one eats.'],
  ['ਲੰਗਰ', 'langar', 'The Guru’s kitchen, where all sit and eat together.'],
];

export default function Post() {
  const posting = postingGraph({
    path: page.path,
    ogSlug: `blog-${SLUG}`,
    title: `${essay.title}: Bibek in Gurbani, the Rahitnamas and the Langar`,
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
              In Sikh speech, <i>bibek</i> can mean two things that seem far apart. It can mean the inner power to
              tell the true from the false. It can also mean a strict outer discipline, especially about food:
              who cooks it, in what vessels, and from whose hands it is received. This essay asks how the second
              grew out of the first. I begin with the word in the <i>Mahan Kosh</i> and in the Guru Granth Sahib,
              where it is always a quality of the mind. I then follow it through the senses, through food and
              company, and into the eighteenth-century <i>rahitnamas</i>, where it becomes rule.
            </p>
            <p className="!mb-0">
              With the help of studies of shared eating and of caste, I argue that Sikh discernment has always
              carried two pressures: to keep the Khalsa distinct, and to break down the walls of purity that kept
              people from eating together. The langar answers the second. The tradition’s own warning, that
              discernment which breeds pride has failed, keeps the first honest.
            </p>
          </div>
          <div className="text-center order-first" role="img" aria-label="The word bibek, discernment, in Gurmukhi">
            <p className="gurmukhi !m-0 text-navy-900 text-[clamp(4.5rem,12vw,7.5rem)] leading-[1.15] font-medium" aria-hidden="true">
              <span className="text-kesari-700">ਬਿਬੇਕ</span>
            </p>
            <p className="!m-0 type-footnote text-ink-600" aria-hidden="true">
              bibek: telling the true from the false
            </p>
          </div>
        </div>

        <figure className="my-10 border-t-2 border-kesari-500">
          <figcaption className="mt-3 mb-4 type-subhead text-ink-600">
            Figure 1. Three senses of bibek, from the widest to the narrowest. The first two come from the Guru
            Granth Sahib; the third from a rahitnama. This essay is about how the three are related.
          </figcaption>
          <div className="grid sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_11rem] border-t border-navy-800/12 text-[0.92rem] leading-snug">
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Line</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900">Sense</div>
            <div className="hidden sm:block p-3 border-b border-navy-800/12 font-semibold text-navy-900 bg-paper-200">Source</div>
            {senses.map((s, i) => (
              <Fragment key={s.src}>
                <div className="pt-4 sm:p-3 sm:border-b border-navy-800/12">
                  <span className="text-kesari-700 font-semibold mr-1">{i + 1}</span>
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
          Most of us live by habit. We eat what is in front of us, scroll what is offered, repeat what we heard,
          and keep the company we happen to fall into. None of this feels like a choice, and that is the point:
          most of a life can pass without being chosen at all. The Sikh tradition has a word for the opposite of
          that unreflective life. The word is <K g="ਬਿਬੇਕ">bibek</K>, discernment.
        </p>

        <p>
          But ask a Sikh today what <i>bibek</i> means and you may get two very different answers. One person
          will say it is wisdom, the inner eye that sees what is true. Another will say it is a discipline about
          food: a <i>bibekī</i> Sikh eats only food cooked by initiated Sikhs, often from iron vessels. Both
          answers are right, and the relation between them is what this essay is about.
        </p>

        <p>
          The essay is based on a lecture I gave on <i>Gurmat bibek</i>. That lecture gave a number of
          references wrongly, attributed some quotations that I could not find in the sources named, and in two
          places read a line of Gurbani as saying something it does not say. I give the corrected references
          here, say where a quotation could not be verified, and keep a full list in the site’s verification log.
          Where the tradition itself disagrees, I set out the positions rather than choose between them.
        </p>

        <h2 id="s1">I. The Word</h2>

        <p>
          <i>Bibek</i> is the Punjabi form of the Sanskrit <i>viveka</i>, from a root meaning “to separate.” To
          discern is to separate one thing from another. Bhai Kahn Singh Nabha’s <i>Mahan Kosh</i> gives the
          word three senses (Nabha, 1930, s.v. ਬਿਬੇਕ). The first is “to settle the true nature of a thing,
          exactly as it is.” The second, which he marks as Khalsa usage, is “firm keeping of the rules of the
          Sikh faith.” The third is “a religious ruling.” For the related word <i>bibekī</i>, he adds a fourth
          note: some people call one who cooks their own food a <i>bibekī</i>.
        </p>

        <p>
          So the dictionary already holds the whole range, from an act of the mind to a rule about the kitchen.
          For the first sense Nabha quotes a salok of Bhagat Kabir, and it is worth reading with its neighbour:
        </p>

        <Q
          gu={[
            'ਸੋਈ ਰਾਮੁ ਸਭੈ ਕਹਹਿ ਸੋਈ ਕਉਤਕਹਾਰ ॥੧੯੦॥',
            'ਕਬੀਰ ਰਾਮੈ ਰਾਮ ਕਹੁ ਕਹਿਬੇ ਮਾਹਿ ਬਿਬੇਕ ॥',
            'ਏਕੁ ਅਨੇਕਹਿ ਮਿਲਿ ਗਇਆ ਏਕ ਸਮਾਨਾ ਏਕ ॥੧੯੧॥',
          ]}
          tl={[
            'soī rāmu sabhai kahahi soī kautakahār',
            'kabīr rāmai rām kahu kahibe māhi bibek',
            'eku anekahi mili gaiā ek samānā ek',
          ]}
          en="“All say ‘Ram’ for him and for the wonder-worker alike. (190) Kabir, say ‘Ram’ for Ram, but in the saying there must be discernment. The One is blended into the many; the other is contained in one. (191)”"
          cite="Bhagat Kabir, Saloks, Ang 1374"
        />

        <p>
          Kabir’s point is simple and sharp. The same word, “Ram,” can name the king of Ayodhya or the One who
          pervades all things. Saying the word is not enough; one must know which one is meant. Discernment here
          is not a rule about anything outward. It is the mind refusing to be fooled by a sound.
        </p>

        <p>
          The phrase <i>bibek budhi</i>, “the discerning intellect,” appears in a hymn of Guru Amar Das in Raag
          Suhi. My lecture called this line a “diagnosis of loss.” It is the opposite. The line describes what
          the Guru’s teaching gives:
        </p>

        <Q
          gu={[
            'ਪਾਪੀ ਮੁਕਤੁ ਕਰਾਏ ਆਪੁ ਗਵਾਏ ਨਿਜ ਘਰਿ ਪਾਇਆ ਵਾਸਾ ॥',
            'ਬਿਬੇਕ ਬੁਧੀ ਸੁਖਿ ਰੈਣਿ ਵਿਹਾਣੀ ਗੁਰਮਤਿ ਨਾਮਿ ਪ੍ਰਗਾਸਾ ॥',
          ]}
          tl={[
            'pāpī mukatu karāe āpu gavāe nij ghari pāiā vāsā',
            'bibek budhī sukhi raiṇi vihāṇī guramati nāmi pragāsā',
          ]}
          en="“He sets even sinners free; losing self, they find a dwelling in their own home. With discerning understanding the night passes in peace; through the Guru’s teaching the Name gives light.”"
          cite="Guru Amar Das Ji, Suhi, Ang 772"
        />

        <p>
          The order matters. The ego is lost first; then the person is “at home”; then discernment lets the
          night of life pass in peace. In Gurbani, <i>bibek</i> is the fruit of the Name, not a fence built in
          place of it. Everything that follows should be measured against this line.
        </p>

        <h2 id="s2">II. Discernment of the Senses</h2>

        <p>
          My lecture treated <i>bibek</i> as a system rather than a single rule, and walked through the body one
          sense at a time: eyes, ears, tongue, hands, feet and, beneath them all, the mind. That is a useful way
          to teach it, because each sense is a door, and discernment is the keeping of the doors.
        </p>

        <p>
          <b>The ears.</b> Japji gives a whole run of stanzas to <i>suṇiai</i>, “by listening.” Through listening,
          it says, ordinary people become adepts and teachers:
        </p>

        <Q
          gu={['ਸੁਣਿਐ ਸਿਧ ਪੀਰ ਸੁਰਿ ਨਾਥ ॥', 'ਸੁਣਿਐ ਧਰਤਿ ਧਵਲ ਆਕਾਸ ॥']}
          tl={['suṇiai sidh pīr suri nāth', 'suṇiai dharati dhaval ākās']}
          en="“By listening: the adepts, the spiritual guides, the heroes, the masters of yoga. By listening: the earth, its support, and the sky.”"
          cite="Guru Nanak Dev Ji, Japji, pauri 8, Ang 2"
        />

        <p>
          (My lecture gave this as the eleventh pauri; it is the eighth.) If listening to the Name can remake a
          person, then listening is not neutral. What we hear forms us. The discernment of the ears is the
          choosing of what we let in.
        </p>

        <p>
          <b>The eyes.</b> The same is true of what we look at, and here modern psychology has something
          concrete to say. In a well-known set of experiments, Ophir, Nass and Wagner (2009) compared people who
          habitually use many media streams at once with people who rarely do. The heavy multitaskers were more
          easily distracted by irrelevant things around them and in their memory, and did worse at switching
          between tasks, probably because they were less able to filter out what did not matter. The study shows
          an association, not a cause, and it says nothing about religion. But it does give empirical weight to
          an old claim: what we habitually take in through the eyes trains the very power to discern.
        </p>

        <p>
          <b>The tongue.</b> The tongue both takes in and gives out. On what it gives out, Guru Arjan describes
          the Beloved in Raag Suhi as one who is “sweet of speech,” who never speaks a bitter word (Ang 784; my
          lecture placed this on Ang 488). On what it must not give out, Guru Amar Das is plain:
        </p>

        <Q
          gu={['ਨਿੰਦਾ ਭਲੀ ਕਿਸੈ ਕੀ ਨਾਹੀ ਮਨਮੁਖ ਮੁਗਧ ਕਰੰਨਿ ॥']}
          tl={['nindā bhalī kisai kī nāhī manamukh mugadh karanni']}
          en="“To slander anyone is not good; yet the foolish, self-willed do it.”"
          cite="Guru Amar Das Ji, Suhi, Ang 755"
        />

        <p>
          <b>The hands.</b> Here Gurbani speaks most directly, and what it asks the hands to discern is how
          bread is earned:
        </p>

        <Q
          gu={['ਘਾਲਿ ਖਾਇ ਕਿਛੁ ਹਥਹੁ ਦੇਇ ॥', 'ਨਾਨਕ ਰਾਹੁ ਪਛਾਣਹਿ ਸੇਇ ॥੧॥']}
          tl={['ghāli khāi kichhu hathahu dei', 'nānak rāhu pachhāṇahi sei']}
          en="“One who eats what they have worked for, and gives something with their own hands: Nanak, such a person knows the way.”"
          cite="Guru Nanak Dev Ji, Salok in Sarang ki Var, Ang 1245"
        />

        <p>
          <b>The mind.</b> All of these are doors, and the one who keeps them is the mind. Japji puts the whole
          matter in half a line: <i>mani jītai jagu jītu</i>, “conquer the mind and you conquer the world”
          (Ang 6). I return to that line in Section VII, because it is also the tradition’s warning against a
          discernment that has forgotten what it is for.
        </p>

        <h2 id="s3">III. Food in Gurbani</h2>

        <p>
          Because <i>bibek</i> is so often spoken of as a rule about food, it is worth asking what the Guru
          Granth Sahib itself says about food. The answer is surprising. Its most famous “food” hymn is not
          about food at all:
        </p>

        <Q
          gu={[
            'ਸਭਿ ਰਸ ਮਿਠੇ ਮੰਨਿਐ ਸੁਣਿਐ ਸਾਲੋਣੇ ॥',
            'ਖਟ ਤੁਰਸੀ ਮੁਖਿ ਬੋਲਣਾ ਮਾਰਣ ਨਾਦ ਕੀਏ ॥',
            'ਛਤੀਹ ਅੰਮ੍ਰਿਤ ਭਾਉ ਏਕੁ ਜਾ ਕਉ ਨਦਰਿ ਕਰੇਇ ॥੧॥',
            'ਬਾਬਾ ਹੋਰੁ ਖਾਣਾ ਖੁਸੀ ਖੁਆਰੁ ॥',
            'ਜਿਤੁ ਖਾਧੈ ਤਨੁ ਪੀੜੀਐ ਮਨ ਮਹਿ ਚਲਹਿ ਵਿਕਾਰ ॥੧॥ ਰਹਾਉ ॥',
          ]}
          tl={[
            'sabhi ras miṭhe manniai suṇiai sāloṇe',
            'khaṭ turasī mukhi bolaṇā māraṇ nād kīe',
            'chhatīh aṃmrit bhāu eku jā kau nadari karei',
            'bābā horu khāṇā khusī khuāru',
            'jitu khādhai tanu pīṛīai man mahi chalahi vikār, rahāu',
          ]}
          en="“To believe is all the sweet flavours; to listen, the salty; to speak with the mouth, the sour and tart; the Sound is the spice. The thirty-six nectars are the love of the One, for whom he looks on with grace. (1) Baba, the joy of other food is ruin, eating which the body is pained and vices run in the mind. (Pause)”"
          cite="Guru Nanak Dev Ji, Sri Raag, Ang 16"
        />

        <p>
          My lecture used the “Pause” line as a rule about diet. Read with the verse before it, it cannot be.
          Guru Nanak has just turned every flavour into a spiritual act: believing is sweetness, listening is
          salt, speaking the Name is spice, and the thirty-six dishes of a royal feast are the love of the One.
          “Other food” is everything that is not this. The hymn goes on in the same way about clothing and
          riding. It is a teaching about what nourishes, not a menu.
        </p>

        <p>
          Where Gurbani does speak of real food, it speaks of where it came from. Guru Nanak compares taking what
          belongs to another with a Muslim eating pork or a Hindu eating beef, and adds that spices do not make
          forbidden food lawful:
        </p>

        <Q
          gu={[
            'ਹਕੁ ਪਰਾਇਆ ਨਾਨਕਾ ਉਸੁ ਸੂਅਰ ਉਸੁ ਗਾਇ ॥',
            'ਗੁਰੁ ਪੀਰੁ ਹਾਮਾ ਤਾ ਭਰੇ ਜਾ ਮੁਰਦਾਰੁ ਨ ਖਾਇ ॥',
          ]}
          tl={['haku parāiā nānakā usu sūar usu gāi', 'guru pīru hāmā tā bhare jā muradāru na khāi']}
          en="“Nanak, another’s right is pork to the one and beef to the other. The Guru and guide will stand surety only if one does not eat carrion.”"
          cite="Guru Nanak Dev Ji, Salok in Majh ki Var, Ang 141"
        />

        <p>
          The impurity this salok names is moral, not ritual. Food bought with stolen rights is “carrion,” however
          clean the kitchen. The first food discernment in Gurbani, then, is the discernment of the hands from the
          last section: eat from honest work, and share.
        </p>

        <p>
          The lecture told this teaching through the well-known story of Guru Nanak, the carpenter Bhai Lalo and
          the rich official Malik Bhago, in which the Guru prefers Lalo’s coarse bread to Bhago’s feast. The
          lecture said the story is recorded in Bhai Gurdas’s first Var, pauri 27. It is not. That pauri
          celebrates Guru Nanak’s appearance as the sun rising on a dark world and does not mention Lalo or
          Bhago. The story belongs to the later <i>janamsakhi</i> tradition. Toby Braden Johnson (2014) reminds us
          that such literature works less as a record than as a way for the community to meet “the living memory
          of the Sikh Gurus.” The story teaches the salok of Ang 141 well. It is not a separate proof of it.
        </p>

        <h2 id="s4">IV. Company</h2>

        <p>
          The other place where Gurbani speaks plainly is company. Two passages are especially clear:
        </p>

        <Q
          gu={[
            'ਸਾਕਤ ਸੰਗੁ ਨ ਕੀਜਈ ਪਿਆਰੇ ਜੇ ਕਾ ਪਾਰਿ ਵਸਾਇ ॥',
            'ਜਿਸੁ ਮਿਲਿਐ ਹਰਿ ਵਿਸਰੈ ਪਿਆਰੇ ਸੋੁ ਮੁਹਿ ਕਾਲੈ ਉਠਿ ਜਾਇ ॥',
          ]}
          tl={[
            'sākat saṅgu na kījaī piāre je kā pāri vasāi',
            'jisu miliai hari visarai piāre so muhi kālai uṭhi jāi',
          ]}
          en="“Do not keep company with the faithless, beloved, as far as it lies in your power: meeting them, the Lord is forgotten, and one rises and departs with a blackened face.”"
          cite="Guru Arjan Dev Ji, Sorath, Ang 641"
        />

        <Q
          gu={['ਕਬੀਰ ਸੰਗਤਿ ਕਰੀਐ ਸਾਧ ਕੀ ਅੰਤਿ ਕਰੈ ਨਿਰਬਾਹੁ ॥', 'ਸਾਕਤ ਸੰਗੁ ਨ ਕੀਜੀਐ ਜਾ ਤੇ ਹੋਇ ਬਿਨਾਹੁ ॥੯੩॥']}
          tl={['kabīr saṅgati karīai sādh kī aṅti karai nirabāhu', 'sākat saṅgu na kījīai jā te hoi bināhu']}
          en="“Kabir, keep the company of the holy, who will see you through to the end. Do not keep the company of the faithless, from whom comes ruin.”"
          cite="Bhagat Kabir, Saloks, Ang 1369"
        />

        <p>
          Two details deserve attention. First, the test in Ang 641 is an effect, not a label: avoid the company
          “meeting whom the Lord is forgotten.” Second, the word is <K g="ਸਾਕਤ">sākat</K>, and Gurbani defines
          the <i>sākat</i> by an inner state. In Sohila, Guru Ram Das says the <i>sākat</i> has never known the
          taste of the Lord, because “the thorn of ego” is lodged within (Ang 13). It is not a word for people
          outside a community.
        </p>

        <p>
          My lecture also called a line of Guru Amar Das’s <i>Patti</i> in Raag Asa “the most direct statement
          on eating from <i>nigure</i>.” The line reads: “Without the True Guru there is no Guru; the name of
          the one without a Guru is bad” (Ang 435). It says that being without a Guru is a poor state. It says
          nothing about food, and I do not use it as if it did. Gurbani’s weight on company falls, as the lecture
          itself said well, on seeking good company rather than fleeing bad. Guru Arjan’s verse puts it as a
          longing: “Say Nanak: God, fulfil my longing; I crave the dust of the saints” (Ang 724).
        </p>

        <h2 id="s5">V. The Rahitnamas</h2>

        <p>
          The move from <i>bibek</i> as discernment to <i>bibek</i> as rule happens in the <i>rahitnamas</i>,
          the manuals of Khalsa conduct, most of which date from the eighteenth century and carry the name of a
          companion of Guru Gobind Singh. Historians read them carefully. J. S. Grewal (2011b) treats the
          <i> Tankhahnama</i> attributed to Bhai Nand Lal as one of the earliest, written after 1699 because it
          already speaks of “Khalsa” and “Singh,” and notes that the longest are the <i>Prem Sumarag</i> and the
          rahitnama associated with Chaupa Singh. Dates and authorship are uncertain for nearly all of them, and
          lines were added and changed as they were copied. I quote them as witnesses to how eighteenth-century
          Sikhs understood the rahit, not as words of the Guru.
        </p>

        <p>
          I checked each quotation in my lecture against copies of these texts in the SikhLibrary corpus. Five
          of the six were found. I give them below, translated afresh.
        </p>

        <p>
          <b>Iron vessels.</b> The rahitnama attributed to Bhai Daya Singh, the first of the Panj Pyare,
          contains the instruction that is the root of <i>sarabloh bibek</i>:
        </p>

        <Q
          gu={['ਪਾਤ੍ਰ ਸਰਬ ਸੁਲੋਹ ਕੇ ਭੁਗਤੇ ਅਸਨ ਸੁਆਦਿ', 'ਲੋਹ ਪਾਤ੍ਰ ਮੈਂ ਛਕੈ ...']}
          tl={['pātr sarab suloh ke bhugate asan suādi', 'loh pātr maiṅ chhakai ...']}
          en="“Vessels all of iron: from them one eats food with relish ... let one eat from an iron vessel.”"
          cite="Rahitnama attributed to Bhai Daya Singh (SikhLibrary text)"
        />

        <p>
          <b>Distributing prasad.</b> The <i>Tankhahnama</i> attributed to Bhai Nand Lal is a list of faults
          that make a Sikh liable to penance. Two concern food that is shared:
        </p>

        <Q
          gu={['ਜੋ ਪ੍ਰਸਾਦ ਕੋ ਬਾਂਟ ਹੈ ਮਨ ਮਹਿ ਧਾਰਹਿ ਲੋਭ ॥', 'ਕਿਸੈ ਥੋੜਾ ਕਿਸੇ ਅਗਲਾ ਸਦਾ ਰਹਹਿ ਤਿਸ ਸੋਗ ॥੬॥']}
          tl={['jo prasād ko bāṅṭ hai man mahi dhārahi lobh', 'kisai thoṛā kise agalā sadā rahahi tis sog']}
          en="“Whoever distributes prasad with greed in the mind, giving one a little and another more, will always be in sorrow.” (6)"
          cite="Tankhahnama attributed to Bhai Nand Lal, v. 6"
        />

        <Q
          gu={['ਲਗੈ ਦੀਵਾਨ ਮੂਲ ਨਹਿ ਜਾਵਹਿ ॥ ਰਹਿਤ ਬਿਨਾ ਪ੍ਰਸਾਦ ਵਰਤਾਵਹਿ ॥', 'ਸੂਹਾ ਪਹਿਨ ਲਏ ਨਸਵਾਰ ॥ ਗੋਬਿੰਦ ਸਿੰਘ ਜਮ ਕਰੈ ਖੁਆਰ ॥੧੦॥']}
          tl={['lagai dīvān mūl nahi jāvahi, rahit binā prasād varatāvahi', 'sūhā pahin lae nasavār, gobiṅd siṅgh jam karai khuār']}
          en="“One who never goes when the congregation sits, who distributes prasad without keeping the rahit, who wears red and takes snuff: Gobind Singh says, Death will disgrace them.” (10)"
          cite="Tankhahnama attributed to Bhai Nand Lal, v. 10"
        />

        <p>
          The first of these is worth noticing. The fault it names is not impurity but unfairness: giving more
          to some and less to others. Even inside a rule about prasad, the concern is equality at the table.
        </p>

        <p>
          <b>Whose food.</b> The rahitnama attributed to Bhai Prahlad Singh is sharper. It calls a Sikh who eats
          without morning praise or evening prayer a “Sikh facing outward” (vv. 14–15), and it names the groups
          whose food a Sikh should not take:
        </p>

        <Q
          gu={['ਕੁੜੀਮਾਰ ਮੰਸਦ ਜੋ ਮੀਣੇ ਕਾ ਪ੍ਰਸਾਦਿ ॥', 'ਲਏ ਜੁ ਇਨ ਕੇ ਹਾਥ ਕਾ ਜਨਮ ਗਵਾਵਹਿ ਬਾਦ ॥੨੦॥']}
          tl={['kuṛīmār maṅsad jo mīṇe kā prasādi', 'lae ju in ke hāth kā janam gavāvahi bād']}
          en="“The killer of daughters, the masand, the Mina: whoever takes food from their hand wastes their life in vain.” (20)"
          cite="Rahitnama attributed to Bhai Prahlad Singh, v. 20"
        />

        <p>
          Look at who is named. Those who kill infant daughters; the <i>masands</i>, the Guru’s agents who had
          grown corrupt; and the Minas, followers of a rival claimant to the Guruship. These are not strangers or
          other religions. They are people inside the Sikh world who had betrayed it, by cruelty or by
          rebellion. The same text, a few verses later, turns the other way: “The Sikh who prepares prasad and
          puts it in a Sikh’s mouth: the Guru is a sacrifice to that Sikh” (v. 33). Feeding is praised as highly
          as bad food is condemned.
        </p>

        <p>
          <b>The kitchen.</b> The rahitnama associated with Chaupa Singh, the longest of them, makes the rule
          about the kitchen itself, and also about company:
        </p>

        <Q
          gu={[
            'ਗੁਰੂ ਕਾ ਸਿਖ ਸਰਦਾਰ ਹੋਵੈ ਸ਼ਾਹੂਕਾਰ ਹੋਵੇ ਮੁਸੱਦੀ ਹੋਵੈ ਆਪਣੇ ਲੰਗਰ ਰਸੋਈ ਵਿਚ ਸਿਖ ਰਖੇ ॥',
            'ਹੁਕਈ ਟੋਪੀਆ ਭਾਦਣੀ ਚੋਰ ਯਾਰ ਜੂਏਬਾਜ਼ ਕੁਰਹਿਤੀਆ ਨਾ ਰਖੈ ॥',
          ]}
          en="“Whether the Guru’s Sikh is a chief, a banker or a clerk, let them keep a Sikh in their kitchen. Let them not keep a smoker, a hat-wearer, one who has shaved, a thief, an adulterer, a gambler, or one who has broken the rahit.”"
          cite="Rahitnama associated with Chaupa Singh"
        />

        <Q
          gu={['ਜੋ ਨਿਗੁਰੇ ਅਣਪਾਹੁਲੀਏ ਨਾਲ ਵਰਤੇ ਸੋ ਭੀ ਤਨਖਾਹੀਆ ॥੩੭੮॥']}
          en="“Whoever has dealings with one without a Guru, one who has not taken pahul, is also liable to penance.” (378)"
          cite="Rahitnama associated with Chaupa Singh, §378"
        />

        <p>
          The verb here, <i>varatṇā</i>, means to have dealings with, and in this literature it often means to
          share food and marriage. This is the strictest line in the sources I checked. My lecture also quoted a
          couplet from this rahitnama, that eating from one with no rahit makes one forget the love of God. I
          could not find it in the text I consulted, so I leave it out.
        </p>

        <p>
          <b>A cautionary source.</b> The lecture rightly treated Kesar Singh Chhibber’s <i>Bansavalinama</i>,
          from the later eighteenth century, with care. Grewal (2011a) notes that scholars have judged the work
          with “extreme scepticism” on one side and something close to “credulity” on the other, and that
          Chhibber “has a positive view only for Brahman Sikhs,” one of the work’s many contradictions. A rule
          about whose food is pure can carry the very hierarchy the Gurus rejected. Chhibber shows how.
        </p>

        <p>
          <b>A verse about distinctness.</b> Finally, the lecture quoted the <i>Sarabloh Granth</i>, a text
          traditionally attributed to Guru Gobind Singh, though its authorship is disputed, as Nabha himself
          notes in his entry on it (Nabha, 1930, s.v. ਸਰਬਲੋਹ). Its “Khalsa Mahima” contains the most quoted
          lines on the Khalsa’s distinctness:
        </p>

        <Q
          gu={[
            'ਖ਼ਾਲਸਾ ਅਕਾਲ ਪੁਰਖ ਕੀ ਫ਼ੌਜ ॥',
            'ਪ੍ਰਗਟਿਓ ਖ਼ਾਲਸਾ ਪ੍ਰਮਾਤਮ ਕੀ ਮੌਜ ॥',
            'ਜਬ ਲਗ ਖ਼ਾਲਸਾ ਰਹੇ ਨਿਆਰਾ ॥',
            'ਤਬ ਲਗ ਤੇਜ ਕੀਉ ਮੈਂ ਸਾਰਾ ॥',
            'ਜਬ ਇਹ ਗਹੈ ਬਿਪਰਨ ਕੀ ਰੀਤ ॥',
            'ਮੈਂ ਨ ਕਰੋਂ ਇਨ ਕੀ ਪ੍ਰਤੀਤ ॥',
          ]}
          tl={[
            'khālsā akāl purakh kī fauj',
            'pragaṭio khālsā pramātam kī mauj',
            'jab lag khālsā rahe niārā',
            'tab lag tej kīu maiṅ sārā',
            'jab ih gahai biparan kī rīt',
            'maiṅ na karoṅ in kī pratīt',
          ]}
          en="“The Khalsa is the army of the Timeless One; the Khalsa appeared by the Supreme Self’s delight. As long as the Khalsa stays distinct, I give it all my radiance. When it takes up the ways of the Brahmins, I will not trust it.”"
          cite="Sarabloh Granth, Khalsa Mahima (text verified against Shabad OS, 2022)"
        />

        <p>
          These lines are usually quoted for their first half, distinctness. The second half says what the
          Khalsa is to be distinct from: <i>biparan kī rīt</i>, the ways of the Brahmins. In the context of
          food, the most obvious “Brahmin way” is the purity rule that decides whose hands may touch one’s food
          by birth. Read whole, the verse cuts against Chhibber as sharply as it supports the iron vessel.
        </p>

        <h2 id="s6">VI. Langar and the Rehat Maryada</h2>

        <p>
          Social scientists call eating together <i>commensality</i>. Claude Fischler (2011) points out that
          the founders of the social sciences saw it as a major issue but treated it mostly in a religious,
          sacrificial, ritual setting, and he shows that cultures still differ sharply in how much they value
          sharing a meal. In South Asia, the question of who may eat with whom has always been bound up with
          caste. Jon Keune’s (2021) study of the Varkari tradition of western India begins from B. R.
          Ambedkar’s judgment that the bhakti saints “promoted spiritual equality but did not transform
          society,” and shows that food and eating together were central to how that tradition worked out the
          relation between devotion and caste. Keune finds there “an ideology of inclusive difference,” not
          social equality in the modern sense.
        </p>

        <p>
          The Sikh answer to the same question was an institution: the langar. The current Sikh Rehat Maryada,
          approved by the Shiromani Gurdwara Parbandhak Committee in 1945, states its purpose in two clauses:
        </p>

        <Q
          gu={[
            'ੳ) ਗੁਰੂ ਕਾ ਲੰਗਰ- ਇਸ ਦੇ ਦੋ ਭਾਵ ਹਨ, ਇਕ ਸਿੱਖਾਂ ਨੂੰ ਸੇਵਾ ਸਿਖਾਉਣਾ, ਦੂਜਾ, ਊਚ-ਨੀਚ, ਛੂਤ-ਛਾਤ ਦਾ ਭਰਮ ਮਿਟਾਉਣਾ।',
            'ਅ) ਗੁਰੂ ਕੇ ਲੰਗਰ ਵਿਚ ਬੈਠ ਕੇ ਊਚ-ਨੀਚ, ਕਿਸੇ ਜ਼ਾਤ ਜਾਂ ਵਰਣ ਦਾ ਪ੍ਰਾਣੀ ਪ੍ਰਸ਼ਾਦ ਛਕ ਸਕਦਾ ਹੈ। ਪੰਗਤ ਵਿਚ ਬਿਠਾਣ ਲੱਗਿਆਂ ਕਿਸੇ ਦੇਸ਼, ਵਰਣ, ਜ਼ਾਤ ਜਾਂ ਮਜ੍ਹਬ ਦਾ ਵਿਤਕਰਾ ਨਹੀਂ ਕਰਨਾ। ਹਾਂ, ਇਕ ਥਾਲੀ ਵਿਚ ਕੇਵਲ ਅੰਮ੍ਰਿਤਧਾਰੀ ਸਿੱਖ ਹੀ ਛਕ ਸਕਦੇ ਹਨ।',
          ]}
          en="“(a) The Guru’s langar has two purposes: to teach Sikhs service, and to remove the delusion of high and low and of untouchability. (b) A person of any caste or varna, high or low, may sit and eat in the Guru’s langar. In seating people in the row, no distinction is to be made of country, varna, caste or religion. However, only Amritdhari Sikhs may eat from one plate.”"
          cite="Sikh Rehat Maryada (SGPC), section on seva"
        />

        <p>
          Here both pressures of <i>bibek</i> sit side by side in two sentences. The row, the <i>pangat</i>, is
          open to everyone, explicitly to remove untouchability. The shared plate is kept for the initiated.
          The line between them is not drawn by birth, which the first clause rejects, but by a vow that anyone
          may take. That is a very different kind of line from Chhibber’s.
        </p>

        <p>
          My lecture quoted a different clause, that anyone may give supplies for the langar but only a Sikh may
          cook it, and dated the Maryada to 1932. I could not find that clause in the Rehat Maryada texts I
          checked, and the Maryada records its own approval on 3 February 1945 (resolution 97), after drafting
          that began in the early 1930s. I have used the clauses above instead.
        </p>

        <p>
          The langar keeps changing, and discernment is still being worked out inside it. In a recent qualitative
          study, Daffu-O’Reilly and colleagues (2024) held focus groups with 28 gurdwara attendees in northern
          England about langar and health, in a population with high rates of heart disease and type 2
          diabetes. Participants described the meaning of langar, how it has changed, and what changing it to
          protect health would involve. The authors conclude that any change “needs to be gradual, respectful
          and widely supported.” That, too, is a kind of <i>bibek</i>: a community asking what nourishes, the
          question Guru Nanak asked on Ang 16.
        </p>

        <h2 id="s7">VII. Discernment Without Pride</h2>

        <p>
          My lecture set out three levels of practice: first <i>sodh</i>, an initial cleaning-up of habits; then
          general <i>bibek</i> across the senses and in food; then <i>sarabloh bibek</i>, the full discipline of
          iron vessels and food cooked only by initiated Sikhs. Within the tradition today, some hold the
          strictest level as the norm for every Amritdhari Sikh; many others, including the Rehat Maryada,
          require less. I do not try to settle that here. What the sources do settle is the spirit in which any
          level must be kept.
        </p>

        <Q
          gu={['ਆਈ ਪੰਥੀ ਸਗਲ ਜਮਾਤੀ ਮਨਿ ਜੀਤੈ ਜਗੁ ਜੀਤੁ ॥']}
          tl={['āī paṅthī sagal jamātī mani jītai jagu jītu']}
          en="“Make all people your order; conquer the mind and you conquer the world.”"
          cite="Guru Nanak Dev Ji, Japji, pauri 28, Ang 6"
        />

        <p>
          The line speaks to yogis who prided themselves on belonging to a superior sect, and tells them that
          the highest sect is all humanity. Discernment that makes a person look down on others has reversed the
          order of Ang 772. There, the ego is lost first and discernment follows. Here, discernment would be
          feeding the ego it was meant to dissolve. Gurbani’s word for that inner state, as we saw on Ang 13, is
          the “thorn of ego.” A Sikh who keeps the strictest rule and carries that thorn has not kept
          <i> bibek</i> in its first sense at all.
        </p>

        <p>
          The rahitnamas themselves, read carefully, point the same way. The Tankhahnama’s fault of giving some
          more prasad and others less; Prahlad Singh’s praise of the one who feeds another; the Sarabloh’s
          warning against “the ways of the Brahmins”: each of these sets a limit on discernment from inside the
          rule. Chhibber is the cautionary case, a source in which a rule of purity slid back into the
          hierarchy of birth.
        </p>

        <h2 id="s8">VIII. Conclusion</h2>

        <p>
          <i>Bibek</i> begins in Gurbani as an act of the mind: Kabir telling one “Ram” from another, Guru Amar
          Das’s discerning intellect in which life’s night passes in peace. It reaches outward through the
          senses, to what we hear, see, say and earn. In Gurbani its plainest outward rules are about honest
          earning and the company that makes us forget God. In the eighteenth-century rahitnamas it becomes a
          rule about kitchens, vessels and whose hands prepare food, often aimed at those who had betrayed the
          Panth from within. In the Rehat Maryada it takes the form of a row open to all and a plate kept for the
          initiated.
        </p>

        <p>
          Across all of these, two pressures stay in tension: to keep the Khalsa <i>niārā</i>, distinct, and to
          tear down the walls of purity that kept people apart at the table. The tradition holds the two
          together with one test, which the Guru Granth Sahib gives in the line with which this essay began.
          Discernment that is real comes after the ego is lost, and it brings peace:
        </p>

        <Q
          gu={['ਬਿਬੇਕ ਬੁਧੀ ਸੁਖਿ ਰੈਣਿ ਵਿਹਾਣੀ ਗੁਰਮਤਿ ਨਾਮਿ ਪ੍ਰਗਾਸਾ ॥']}
          tl={['bibek budhī sukhi raiṇi vihāṇī guramati nāmi pragāsā']}
          en="“With discerning understanding the night passes in peace; through the Guru’s teaching the Name gives light.”"
          cite="Guru Amar Das Ji, Suhi, Ang 772"
        />

        <h2 id="refs">References</h2>

        <div className="refs">
          <p>
            Bhai Gurdas. (n.d.). <i>Vārāṅ Bhāī Gurdās</i>. Text verified against Shabad OS (2022).
          </p>
          <p>
            Daffu-O’Reilly, A., Bharj, K. K., Horne, M., O’Connor, D. B., Conner, M. T., &amp; Astin, F. (2024).
            Exploring the religious practice of langar as a route to health promotion in the Sikh community in
            Northern England: A qualitative study. <i>Journal of Religion and Health</i>, <i>65</i>(5),
            4576–4598.{' '}
            <a href="https://doi.org/10.1007/s10943-024-02077-6">https://doi.org/10.1007/s10943-024-02077-6</a>
          </p>
          <p>
            Fischler, C. (2011). Commensality, society and culture. <i>Social Science Information</i>,{' '}
            <i>50</i>(3–4), 528–548.{' '}
            <a href="https://doi.org/10.1177/0539018411413963">https://doi.org/10.1177/0539018411413963</a>
          </p>
          <p>
            Grewal, J. S. (2011a). The Sikh faith and the Khalsa Panth. In <i>History, literature, and identity:
            Four centuries of Sikh tradition</i> (pp. 227–250). Oxford University Press.{' '}
            <a href="https://doi.org/10.1093/acprof:oso/9780198070740.003.0013">
              https://doi.org/10.1093/acprof:oso/9780198070740.003.0013
            </a>
          </p>
          <p>
            Grewal, J. S. (2011b). The Singh way of life. In <i>History, literature, and identity: Four centuries
            of Sikh tradition</i> (pp. 206–221). Oxford University Press.{' '}
            <a href="https://doi.org/10.1093/acprof:oso/9780198070740.003.0012">
              https://doi.org/10.1093/acprof:oso/9780198070740.003.0012
            </a>
          </p>
          <p>
            Johnson, T. B. (2014). Pre-colonial Sikh literature. In <i>The Oxford handbook of Sikh studies</i>.
            Oxford University Press.{' '}
            <a href="https://doi.org/10.1093/oxfordhb/9780199699308.013.044">
              https://doi.org/10.1093/oxfordhb/9780199699308.013.044
            </a>
          </p>
          <p>
            Keune, J. (2021). <i>Shared devotion, shared food: Equality and the bhakti-caste question in western
            India</i>. Oxford University Press.{' '}
            <a href="https://doi.org/10.1093/oso/9780197574836.001.0001">
              https://doi.org/10.1093/oso/9780197574836.001.0001
            </a>
          </p>
          <p>
            Nabha, K. S. (1930). <i>Gurushabad ratanakar mahan kosh</i>. Digital edition.{' '}
            <a href="https://sikhi.io/dictionary">https://sikhi.io/dictionary</a>
          </p>
          <p>
            Ophir, E., Nass, C., &amp; Wagner, A. D. (2009). Cognitive control in media multitaskers.{' '}
            <i>Proceedings of the National Academy of Sciences</i>, <i>106</i>(37), 15583–15587.{' '}
            <a href="https://doi.org/10.1073/pnas.0903620106">https://doi.org/10.1073/pnas.0903620106</a>
          </p>
          <p>
            <i>Rahitnāme</i> attributed to Bhai Daya Singh, Bhai Nand Lal (<i>Tankhāhnāmā</i>), Bhai Prahlad Singh
            and Chaupa Singh. (18th c.). Texts consulted in the SikhLibrary corpus.{' '}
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
          <p>
            Shiromani Gurdwara Parbandhak Committee. (1945). <i>Sikh rahit maryādā</i>. SGPC.
          </p>
          <p><i>Sri Guru Granth Sahib</i>. (n.d.). Shiromani Gurdwara Parbandhak Committee.</p>
        </div>

        <p className="mt-10 type-footnote text-ink-600">
          © 2026 Jasvant Singh Dosanjh. Gurbani text follows the standard SGPC edition, verified against Shabad
          OS; rahitnama and Rehat Maryada text follows the editions in the SikhLibrary corpus. Translations are
          the author’s own.
        </p>
      </EssayShell>
    </>
  );
}
