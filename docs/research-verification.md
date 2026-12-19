# Research papers: source verification log

Every research paper on the site starts from one of my parchar lectures. Before
a paper is published, each quotation and reference in it is checked. This log
records what was checked and what was corrected, so a reader can see where a
paper departs from the lecture it came from.

## How sources are checked

- **Gurbani and Bhai Gurdas.** Every line is matched character by character
  against the Shabad OS database (v4.8.7,
  https://github.com/shabados/database), converted to Unicode. This gives the
  Ang (SGGS), Vār and Pauṛī (Vārāṅ Bhai Gurdas), or Kabitt number (Kabitt
  Savaiye). Each line is also read with its neighbouring lines, so that it is
  translated in context.
- **Katha Praman Sagar.** Page citations are checked against the page text of
  Giani Mal Singh's *Katha Praman Sagar* in the SikhLibrary dataset.
- **Mahan Kosh.** Definitions are checked against the Gurmukhi entry text of
  Bhai Kahn Singh Nabha's *Mahan Kosh* (1930), Rara Sahib digital edition.
- **Academic sources.** Each one is confirmed through Crossref or OpenAlex
  (title, authors, journal, volume, pages, DOI). A paper attributes to a source
  only claims supported by that source's abstract or text. Sources without a
  DOI or a stable URL are limited to standard printed books.
- **Unverifiable material.** Verses that cannot be traced to a primary text are
  cited only as "as cited in" their secondary source, or paraphrased.

## The Double Search (khoj): `app/blog/the-double-search`

Source lecture: "The Dual Inquiry: Reconciling Scientific Discovery with the
Spiritual ਖੋਜ of the Shabad". Its source chapter is *Katha Praman Sagar*,
pp. 248–251 (confirmed).

| Lecture said | Verified | Note |
|---|---|---|
| ਖੋਜੀ ਉਪਜੈ ਬਾਦੀ ਬਿਨਸੈ: Ang 1254, and elsewhere Bhai Gurdas Vār 17 Pauṛī 11 | **SGGS Ang 1255**, Guru Nanak, Rāg Malār | Not in Bhai Gurdas. |
| ਮਿਲਿ ਸਤਸੰਗਤਿ ਖੋਜੁ ਦਸਾਈ: Ang 84 | **Ang 94**, Guru Ram Das, Mājh | KPS itself gives 94. |
| ਸਾਗਰੁ ਤਰਿਓ ਬਾਛਰ ਖੋਜ: Ang 888 (KPS: 999) | **Ang 899**, Guru Arjan, Rāmkalī | The lecture's reading was "crossed by following the calf's footprints". The verse actually means the world-ocean was crossed as if it were a calf's hoofprint, an image of smallness. |
| ਹਮਰੈ ਖੋਜਿ ਪਰਹੁ ਮਤਿ ਕੋਈ: "the liberated soul moves beyond tracking" | Ang 324 ✓, Kabir, Gauṛī | In context the line is ironic: Kabir has "lost his honour" by worldly standards, so no one should follow his trail. |
| ਨਦੀ ਤਰੰਦੜੀ…: Ang 420, "the river flows to the ocean" | **Ang 520**, Guru Arjan, salok in Gūjrī kī Vār | It actually means "crossing the stream, my foot does not sink; within me is Your love". Text corrected (ਮੈਡਾ, ਖੁੰਭੈ). |
| ਖੋਜੀ ਖੋਜਨਿ… "eight directions" | Vār 21 Pauṛī 11 ✓ | It says ਦਹਿ ਦਿਸਿ, *ten* directions. ਲਉਬਾਲੀ means "carefree, beholden to none" (Mahan Kosh), not "shameless". |
| ਪਾਰਸੁ ਪਥਰੁ ਆਖੀਐ…: Vār 19 Pauṛī 8, "does not hide" | **Vār 16 Pauṛī 9** | ਲੁਕਿਆ ਰਹੈ means it *stays hidden*, the reverse of the lecture's reading. |
| Kabitt ਜੈਸੇ ਥ੍ਰਿਸ਼ਾਵੰਤ…: Kabitt 453 (KPS: 58) | **Kabitt 587** | Text is ਬ੍ਰਿਥਾਵੰਤ (afflicted), not ਥ੍ਰਿਸ਼ਾਵੰਤ. |
| ਸੁਰਿ ਨਰ ਮੁਨਿ ਜਨ ਅੰਮ੍ਰਿਤੁ ਖੋਜਦੇ: Ang 917 | **Ang 918** (Anand Sahib) | KPS gives 918. |
| ਖੋਜਤ ਖੋਜਤ ਅੰਮ੍ਰਿਤੁ ਪੀਆ: Ang 931 (KPS also 931) | **Ang 932** | The second half is ਖਿਮਾ ਗਹੀ ਮਨੁ ਸਤਗੁਰਿ ਦੀਆ: "gave my mind to the True Guru". |
| ਘਰ ਹੀ ਮਹਿ ਅੰਮ੍ਰਿਤੁ ਭਰਪੂਰੁ ਹੈ: Ang 644 | Ang 644 ✓ | The next line (the musk deer) is added in the paper. |
| ਨਾਉ ਨਿਧਿ ਅੰਮ੍ਰਿਤੁ… | Ang 293 ✓ | Text is ਨਉ ਨਿਧਿ ("nine treasures"). |
| ਬੰਦੇ ਖੋਜੁ ਦਿਲ ਹਰ ਰੋਜ | Ang 727 ✓ | |
| Sanskrit root of ਖੋਜ: "to find" | KPS p. 248 gives ਖੁਜ = ਚੁਰਾਨਾ, "to steal" | The paper reports KPS's gloss without extending it. |
| Urdu couplet "ਮੁਬੀ ਏ— ਜੌਹਰ…" | KPS p. 251 reads ਖੂਬੀ ਏ ਜੌਹਰ… | Paraphrased only. |
| Alexander verse | KPS p. 249, unattributed | Cited only as quoted by Mal Singh. |
| Sant Waryam Singh sources (Works Cited 16–18) | Not verified | Not used in the paper. |

Academic sources used, all confirmed through Crossref or OpenAlex:
- Leary et al. 2017, doi 10.1177/0146167217697695
- Porter et al. 2022, doi 10.1038/s44159-022-00081-9
- Khoury et al. 2015, doi 10.1016/j.jpsychores.2015.03.009
- Crumbaugh & Maholick 1964, doi 10.1002/1097-4679(196404)20:2<200::AID-JCLP2270200203>3.0.CO;2-U
- McGrath 2021, doi 10.1111/zygo.12733
- K. Singh 2026, doi 10.1017/9781009452311
- Shackle 2008, JSTOR 40378770

## Before the First Step (kirpā): `app/blog/before-the-first-step`

Source lecture: "The Sovereign Act: Deconstructing the Layers of ਕਿਰਪਾ (Grace)
in Gurbani". Its source chapter is *Katha Praman Sagar*, pp. 80–82 (confirmed).
Where KPS prints an Ang that differs from the standard text, it is noted below.

| Lecture said | Verified | Note |
|---|---|---|
| ਪ੍ਰਭ ਕਿਰਪਾ ਤੇ ਨਾਮੁ ਧਿਆਈਐ: Ang 180 (KPS: 190) | Ang 180 ✓, Guru Arjan, Gauṛī | |
| ਗੁਰ ਕਿਰਪਾ ਤੇ ਨਾਮੁ ਵਖਾਣੁ: Ang 189 (KPS: 199) | Ang 189 ✓ | |
| Pillar 3 quoted as ਸੰਤ ਸਹਾਈ… / ਕਰਿ ਕਿਰਪਾ ਸੰਤਨ ਸਚੁ ਕਹਿਆ, Ang 188 | KPS's proof-text is **ਸੰਤ ਕ੍ਰਿਪਾ ਤੇ ਜਪੀਐ ਨਾਮੁ, Ang 189** | The lecture's two lines are Ang 136 and Ang 179. The paper uses the KPS line. |
| ਸਾਧ ਕ੍ਰਿਪਾ ਤੇ ਸੂਕਾ ਹਰਿਆ | Ang 102 ✓ | |
| ਤੁਮਰੀ ਕ੍ਰਿਪਾ ਤੇ ਮਾਨੁਖ ਦੇਹ ਪਾਈ ਹੈ (KPS: 201) | **Ang 207** | |
| ਉਦਮੁ ਕਰਿ ਹਰਿ ਜਾਪਣਾ: Ang 522 | **Ang 48**, Sirī Rāg M5 | Ang 522 is a different line: ਉਦਮੁ ਕਰੇਦਿਆ ਜੀਉ ਤੂੰ…, which the paper also quotes. |
| ਉਦਮੁ ਕਰਤ ਮਨੁ ਨਿਰਮਲੁ ਹੋਆ: Ang 1059 | **Ang 99**, Mājh M5 | |
| ਆਪਣਾ ਆਪੁ ਪਛਾਣਿਆ ਨਾਮੁ ਨਿਧਾਨੁ ਪਾਇਆ: Ang 1128 | **Ang 1088**, Guru Amar Das, Mārū | |
| ਆਪੁ ਗਇਆ ਸੁਖੁ ਪਾਇਆ: Ang 241 | **Ang 22**, Guru Nanak, Sirī Rāg | |
| ਤਨੁ ਮਨੁ ਅਰਪਿ ਕਰਉ ਜਨ ਸੇਵਾ: Ang 1003 | **Ang 533**, Devgandhārī M5 | Not used in the paper. |
| ਜਿਸੁ ਹਥਿ ਜੋਰੁ ਕਰਿ ਵੇਖੈ ਸੋਇ (no Ang given) | Ang 7, Japjī Pauṛī 33 | |
| ਭਾਈ ਰੇ ਇਸੁ ਮਨ ਕਉ ਸਮਝਾਇ: Ang 287 | **Ang 28**, Guru Amar Das, Sirī Rāg | |
| ਉਦਮੁ ਸੋਈ ਕਰਾਇ ਪ੍ਰਭ: Ang 523 | **Ang 137**, *Din Raiṇ*, Mājh M5 | It is a prayer: "have me make that effort". |
| ਕ੍ਰਿਪਾ ਕਰਹੁ ਗੁਰੁ ਮੇਲਹੁ…ਮੋਖ ਦੁਆਰੁ: Ang 1279 (KPS: 1216) | **Ang 1276**, Guru Amar Das, Malār | |
| ਸਰਣਿ ਪਏ ਪ੍ਰਭ ਆਪਣੇ: Ang 520 | **Ang 48** | Not used in the paper. |
| ਗੁਰੁ ਜਹਾਜੁ… / ਗੁਰੁ ਨਾਨਕੁ ਨਿਕਟਿ… / ਬੰਦਹਿ ਜੋ ਚਰਣ… | Ang 1401 ✓ | By Bhaṭṭ Gayand, not a Guru. |
| ਨਦਰਿ ਕਰੇ ਤਾ ਸਿਮਰਿਆ ਜਾਇ | Ang 661 ✓, Guru Nanak, Dhanāsarī | |
| ਕ੍ਰਿਪਾ ਕਰੇ ਜਿਸੁ ਪ੍ਰਾਨਪਤਿ ਦਾਤਾ | Ang 628 ✓ | |
| ਕਰਿ ਕਿਰਪਾ ਗੁਰ ਪਾਰਬ੍ਰਹਮ ਪੂਰੇ | Ang 543 ✓ | |
| ਆਤਮ ਰਸ ਜਿਹ ਜਾਨਹੀ ਸੋ ਹੈ ਖ਼ਾਲਸ ਦੇਵ | Sarabloh Granth, Khālsā Mahimā ✓ | ਖ਼ਾਲਸਾ ਮੇਰੋ ਰੂਪ ਹੈ ਖ਼ਾਸ is in the same section. |
| Vishishṭ kirpā is "earned-by-proximity" | KPS p. 81 says it is made manifest "through karam khaṇḍ" and is the "certificate of success" of the journey | Corrected in the paper. |
| ਆਤਮ ਕਿਰਪਾ as a fifth pillar | Not in KPS | Presented in the paper as the lecture's own proposal. |

Academic sources used, all confirmed through Crossref or OpenAlex:
- Neff 2003, doi 10.1080/15298860309032
- Breines & Chen 2012, doi 10.1177/0146167212445599
- Chen, Kim & VanderWeele 2020, doi 10.1093/ije/dyaa120
- Dunbar 2020, doi 10.1080/2153599X.2020.1712618
- Barua 2010, doi 10.7825/2164-6279.1462

## The Ocean in the Pot (grihast): `app/blog/the-ocean-in-the-pot`

Source lecture: "Sacred Living: The Metaphysics of ਗ੍ਰਿਹਸਤ (Grihst) in a Modern
World". Its source chapter is *Katha Praman Sagar*, "ਗ੍ਰਿਹਸਤ ਆਸ਼ਰਮ", pp. 294–307
(confirmed).

| Lecture said | Verified | Note |
|---|---|---|
| ਗ੍ਰਿਹਸਤ = ਗ੍ਰਿਹਾ + ਸਤ, per Mahan Kosh | KPS p. 294 gives ਗ੍ਰਿਹ + ਸਤ and attributes the meanings of ਸਤ to Mahan Kosh. Mahan Kosh s.v. ਗ੍ਰਿਸਤ derives the word from Sanskrit ਗ੍ਰਿਹਸ੍‍ਥ, "one who lives in the house" | The paper presents ਗ੍ਰਿਹ+ਸਤ as Mal Singh's homiletic reading and gives the Sanskrit gṛha + stha. |
| "Ocean in a pot" quote attributed to KPS ("ਜਿਸ ਤਰ੍ਹਾਂ ਸਮੁੰਦਰ ਦੀ ਵਿਸ਼ਾਲਤਾ ਇਕ ਘੜੇ ਵਿਚ…") | Not in KPS pp. 294–307 | KPS's actual sentence (p. 294) says the *word* is "like an ocean shut inside a pot". The paper quotes that. |
| "ਗ੍ਰਿਹਸਤ ਧਰਮ ਸਭ ਤੋਂ ਉੱਚਾ ਇਸ ਕਰਕੇ ਹੈ ਕਿ…ਸਹਾਰਾ ਦਿੰਦਾ ਹੈ" attributed to KPS | Not in KPS | The nearest is p. 306: renouncers "fill their stomachs" only at householders'. The paper quotes that. |
| ਸਤੁ ਪੁਰਖੁ ਜਿਨਿ ਜਾਣਿਆ…: Ang 286 | Ang 286 ✓, but the text is ਸਤਿ ਪੁਰਖੁ ਜਿਨਿ ਜਾਨਿਆ | Not used in the paper. |
| Mahan Kosh quote on the stages ("ਪੰਜਾਬੀ ਵਿਚ ਵਿਆਹ…") | This is KPS p. 296, on the word ਵਿਆਹ, not Mahan Kosh on the āśramas | Not used. |
| ਵਿਚਿ ਦੁਨੀਆ ਸੇਵ ਕਮਾਈਐ: Ang 26 | Ang 26 ✓ | |
| ਘਾਲਿ ਖਾਇ ਕਿਛੁ ਹਥਹੁ ਦੇਇ: Ang 1245 | Ang 1245 ✓ | |
| Bhai Gurdas ਸਕਲ ਧਰਮ ਮੈ ਗ੍ਰਿਹਸਤੁ ਪ੍ਰਧਾਨ ਹੈ: Kabitt 376 | Kabitt 376 ✓ (KPS prints ੩੧੬) | |
| ਜੋਗੀ ਜੰਗਮ ਸੰਨਿਆਸੀ॥ ਏਕੁ ਨ ਚੀਨਹਿ ਅਬਿਨਾਸੀ॥: Ang 1162 | **Not found in Gurbani** | Nearest genuine line: ਜੋਗੀ ਜੰਗਮ ਸੰਨਿਆਸੀ ਭੁਲੇ…, Ang 513 (Gūjarī kī Vār M3). The paper uses that and says so. |
| ਸਗਲ ਬਨਸਪਤਿ ਮਹਿ ਬੈਸੰਤਰੁ: Ang 617 | Ang 617 ✓ | Not used. |
| ਬਨ ਸੇ ਸਦਨ…ਮਨ ਹੀ ਮਾਹਿ ਉਦਾਸਾ: Dasam 709 | Dasam Granth p. 709 ✓, Shabad Hazāre (KPS prints "੧੦੯") | |
| ਗੁਰਮੁਖਿ ਸਚੁ ਸੰਜਮੁ ਤਤੁ ਗਿਆਨੁ: Ang 116 | **Ang 559**, Guru Amar Das, Vaḍahaṃs | |
| ਪਵਣੁ ਗੁਰੂ ਪਾਣੀ ਪਿਤਾ: Ang 8 | Ang 8 ✓ (Japjī salok) | Not used. |
| ਜਿਨਿ ਸੇਵਿਆ ਤਿਨਿ ਪਾਇਆ ਮਾਨੁ: Ang 2 | Ang 2 ✓ | Not used. |
| Second lāv: Ang 773 | **Ang 774** | First lāv is Ang 773. |
| ਧਰਮ ਦ੍ਰਿੜਹੁ…ਧ੍ਰਿੜਾਇਆ, ਜੀਓ | Text is ਧਰਮੁ ਦ੍ਰਿੜਹੁ…ਦ੍ਰਿੜਾਇਆ, ਜੀਉ | Spelling. |
| Fourth lāv couplet ਹਰਿ ਪਾਇਆ ਪ੍ਰਭੁ ਆਪਣਾ ਮਨਿ ਸੁਖੁ ਵਸਾਇਆ / …ਵਡਭਾਗੀਆ | **Not in the hymn** | The hymn's last line is ਜਨੁ ਨਾਨਕੁ ਬੋਲੇ ਚਉਥੀ ਲਾਵੈ ਹਰਿ ਪਾਇਆ ਪ੍ਰਭੁ ਅਵਿਨਾਸੀ ॥੪॥੨॥ (Ang 774). Removed. |
| ਲਾਂਵ from a Sanskrit root meaning "to circle" | Unverified | KPS p. 303 says ਲਾਂਵ = rope, from root ਲੂ "to cut". The paper reports both as unverified claims. |
| Lāv = ਪ੍ਰਣ "in ਦੁੱਖ-ਸੁੱਖ", attributed to Subedar Baghel Singh's *Anand Karaj Vidhi* | Found in KPS p. 303 | Baghel Singh's text was not consulted; the paper cites KPS only. |
| ਘਰ ਹੀ ਮਹਿ ਅੰਮ੍ਰਿਤੁ ਭਰਪੂਰੁ ਹੈ: Ang 1156 | **Ang 644**, Guru Amar Das, Soraṭh | In context ਘਰ is the inner self; the paper says so. |
| ਸਬਦੁ ਗੁਰੂ ਸੁਰਤਿ ਧੁਨਿ ਚੇਲਾ: Ang 943 | Ang 943 ✓ | Not used. |
| ਇਹ ਲੋਕ ਸੁਖੀਏ ਪਰਲੋਕ ਸੁਹੇਲੇ: Ang 292 | Ang 292 ✓ (Sukhmanī) | |
| KPS: ਜਿਉ ਜਲ ਮਹਿ ਕਮਲੁ ਅਲਿਪਤੋ…: ੯੮੯ | **Ang 949** (Rāmkalī kī Vār M3); text ਵਿਚੇ ਗਿਰਹ ਉਦਾਸੁ | |
| KPS: ਰਾਮ ਜਪਹੁ ਜੀਅ ਐਸੇ ਐਸੇ: ੩੩੭ | Ang 337 ✓; text ਰਾਮ ਜਪਉ ਜੀਅ… | |
| KPS: ਜੋਗੁ ਨ ਭਗਵੀ ਕਪੜੀ…: ੧੪੨੧ | Ang 1421 ✓ | |
| KPS: ਹੋਇ ਅਤੀਤੁ ਗ੍ਰਿਹਸਤਿ ਤਜਿ…: Vār 1.40 | ✓ (Achal Baṭālā) | |
| KPS: ਜੈਸੇ ਪ੍ਰਾਤ ਸਮੈ ਖਗ…: ੫੪੮ | Kabitt 548 ✓ | |
| KPS: ਤੁਸ ਮੈ ਤੰਦੁਲ…: ੧੨੧ | Kabitt 121 ✓ | |
| KPS: ਜੈਸੇ ਮਛ ਕਛ…: ੩੭ | **Kabitt 375** | |
| KPS: ਧਨ ਪਿਰੁ ਏਹਿ ਨ ਆਖੀਅਨਿ: ੭੮੮ | Ang 788 ✓ | |
| KPS: ਇਸੁ ਭੇਖੈ ਥਾਵਹੁ ਗਿਰਹੋ ਭਲਾ: ੫੮੭ | Ang 587 ✓ | |
| KPS: ਕਬੀਰ ਜਉ ਗ੍ਰਿਹੁ ਕਰਹਿ…: ੧੩੭੭ | Ang 1377 ✓ | |
| KPS: ਸਤਿਗੁਰ ਕੀ ਐਸੀ ਵਡਿਆਈ…: ੬੬੧ | Ang 661 ✓ | |
| KPS: ਹਸੰਦਿਆ ਖੇਲੰਦਿਆ…: ੫੨੨ | Ang 522 ✓ | |
| Mahan Kosh s.v. ਗ੍ਰਿਸਤ cites ਵਿਚੇ ਗ੍ਰਿਸਤ ਉਦਾਸ ਰਹਾਈ | Ang 494 ✓, Guru Ram Das, Gūjarī | Added in the paper. |
| (added) ਗੁਰਮੁਖਿ ਪਰਵਿਰਤਿ ਨਰਵਿਰਤਿ ਪਛਾਣੈ | Ang 941 ✓, Sidh Goshṭ | Mahan Kosh s.v. ਪਰਵਿਰਤੀ cites it. |
| Conceptual references (Madanjit Kaur 1983; Bhai Vir Singh 1944; Jodh Singh 1998) | Not verified | Not used. |

Academic sources used, all confirmed through Crossref or OpenAlex (claims
limited to what each abstract or summary states):
- Olivelle 1993, doi 10.1093/oso/9780195083279.001.0001 (quotes are from the publisher's summary)
- Rinehart 2008 (review of Nayar & Sandhu 2007), doi 10.1017/s0021911808002258
- Proulx, Helms & Buehler 2007, doi 10.1111/j.1741-3737.2007.00393.x
- Robles et al. 2014, doi 10.1037/a0031859
- Holt-Lunstad, Smith & Layton 2010, doi 10.1371/journal.pmed.1000316
- K. Singh 2026, doi 10.1017/9781009452311; Mandair 2026 (SEP)

## Ghee and Sugar (bhagti): `app/blog/ghee-and-sugar`

Source lecture: "The Alchemy of the Heart: Analyzing ਭਗਤੀ as a Framework for
Existential Completion". Its source chapter is *Katha Praman Sagar*, "ਭਗਤੀ",
pp. 87–90 (confirmed).

| Lecture said | Verified | Note |
|---|---|---|
| ਬਿਨੁ ਭਗਤੀ ਤਨੁ ਹੋਸੀ ਛਾਰੁ: Ang 240 (KPS: ੯੮੦) | **Ang 290**, Sukhmanī | |
| ਭਾਈ ਰੇ ਭਗਤਿਹੀਣੁ ਕਾਹੇ ਜਗਿ ਆਇਆ: Ang 32 (KPS: ੬੪) | Ang 32 ✓ | |
| ਅਜਹੂ ਕਛੁ ਬਿਗਰਿਓ ਨਹੀ: Ang 726 | Ang 726 ✓, Guru Tegh Bahadur | |
| ਭਗਤਿ ਭਾਵ ਇਹੁ ਮਾਰਗੁ ਬਿਖੜਾ: Ang 440 | Ang 440 ✓ (Anand) | |
| Ghee/misrī passage, Suraj Prakash Rās 5, Aṃsū 46, vv. 34–36 | Found in the SikhLibrary *Suraj Granth* text, Rās 5, Guru Hargobind episode | Aṃsū number could not be confirmed (scrambled extraction). Line 3 reads **ਕਫੀ** (phlegmatic constitution), not "ਕਭੀ"; the last line is ਦੁਹੂੰਅਨਿ ਕੇ ਤਨ ਸੁਖ ਉਪਜਾਇ. |
| Questioner "ਭਾਈ ਜੈਤਾ ਸੇਠ" | Named by KPS p. 87; the Suraj Granth's surrounding lines name "ਜੈਤ ਸੇਠ" among Sikhs present | Reported as KPS's attribution. |
| ਨਵਧਾ ਭਗਤੀ "appears in SGGS (Ang 244)" | **Not in SGGS.** KPS cites the Damdami Taksal *steek* (commentary), Ang 244, for the exemplars | The list is from *Bhāgavata Purāṇa* 7.5.23. The paper says so. |
| ਕੋਟਿ ਕਰਨ ਦੀਜਹਿ: Ang 261 | **Ang 781** (KPS correct) | |
| ਹਰਿ ਹਰਿ ਕਬਹੂ ਨ ਮਨਹੁ ਬਿਸਾਰੇ: Ang 210 | Ang 210 ✓ | Next line begins ਈਹਾ ਊਹਾ. |
| ਲਾਖ ਜਿਹਵਾ ਦੇਹੁ: Ang 210 | **Ang 780** (KPS correct) | |
| ਹਰਿ ਚਰਣ ਕਵਲ ਮਕਰੰਦ: Ang 13 | Ang 13 ✓ | |
| ਪਾਸਿ ਬੈਠੀ ਬੀਬੀ ਕਵਲਾ ਦਾਸੀ: Ang 469 | **Ang 479**, Kabir, Āsā (KPS correct) | |
| ਤੇਰਾ ਨਾਮੁ ਕਰੀ ਚਨਣਾਠੀਆ: Ang 468 | **Ang 489**, Guru Nanak, Gūjarī (KPS correct) | |
| ਹੈ ਖਰੀਦੁ ਹਉ ਦਾਸਰੇ ਤੇਰਾ: Ang 138 | **ਬੈ ਖਰੀਦੁ ਹਉ ਦਾਸਰੋ ਤੇਰਾ, Ang 739** (KPS correct) | |
| ਤੂ ਮੇਰਾ ਸਖਾ ਤੂਹੀ ਮੇਰਾ ਮੀਤੁ: Ang 161 | **Ang 181** (KPS correct) | |
| ਨਮਸਕਾਰ ਬੰਦਉਤਿ ਬੰਦਨਾ: Ang 820 | Ang 820 ✓; text is **ਡੰਡਉਤਿ** | |
| ਤੁਧੁ ਆਗੈ ਅਰਦਾਸਿ ਹਮਾਰੀ: Ang 383 | Ang 383 ✓ | |
| Bhai Gurdas ਨਿਭ ਚਲਾਵੇ ਨਵੈ ਨਾਭਿ…: Vār 2, Pauṛī 6 (KPS: Vār 1, Pauṛī 9) | **Vār 7, Pauṛī 9** | First line is ਨਥਿ ਚਲਾਏ ਨਵੈ ਨਾਥਿ ("bridled the nine Nāths"), not "nine gates transcended". Line 6 left untranslated in the paper. |
| ਖੰਨਿਅਹੁ ਤਿਖੀ ਵਾਲਹੁ ਨਿਕੀ: Ang 917 | **Ang 918** (Anand) | |
| *bhakti* from *bhaj*, "to share" | Mahan Kosh s.v. ਭਗਤਿ: first sense ਵਿਭਾਗ, ਬਾਂਟ | Supported. |
| (added) ਹਰਿ ਭਗਤਿ ਹਰਿ ਕਾ ਪਿਆਰੁ ਹੈ | Ang 28 ✓ (cited by Mahan Kosh) | |

Academic sources used, all confirmed through Crossref or OpenAlex:
- Ram-Prasad 2022, doi 10.1007/s11407-022-09328-9
- Whitcomb et al. 2015, doi 10.1111/phpr.12228
- Porter et al. 2022, doi 10.1038/s44159-022-00081-9
- Shackle 2008, JSTOR 40378770; Mandair 2026 (SEP)

## Priceless Hands (sevā): `app/blog/priceless-hands`

Source chapter: *Katha Praman Sagar* (M. Singh, 2010), "ਸੇਵਾ ਨੌਂ ਤਰ੍ਹਾਂ ਦੀ", pp. 281–285 (lecture said 281–285 ✓).

| Lecture said | Verified | Note |
|---|---|---|
| ਚਿਰੰਕਾਲ ਮਾਨਸ ਜਨਮ…: Kabitt 91 | **Kabitt 17** (KPS correct) | Shabad OS reads ਹਸਨ in line 4; KPS and the sense read ਹਸਤ (hands). Paper prints ਹਸਤ. |
| ਗੁਰ ਸੇਵਾ ਤੇ ਸੁਖੁ ਊਪਜੈ ਫਿਰਿ ਦੁਖੁ ਨ ਲਗੈ ਆਇ: Ang 651 (KPS: ੫੧) | Ang 651 ✓, Guru Amar Das, Soraṭh kī Vār | |
| ਸਤਿਗੁਰ ਕੀ ਸੇਵਾ ਸਫਲੁ ਹੈ: Ang 648 (KPS: ੪੪) | **Ang 644** | |
| ਹਰਿ ਕੀ ਤੁਮ ਸੇਵਾ ਕਰਹੁ: Ang 490 | Ang 490 ✓, Guru Amar Das, Gūjarī | |
| Two-boats image: "Bhai Gurdas, Vārāṅ" | **Kabitt Savaiye, Kabitt 467** (KPS prints ੪੯੭) | Paper quotes lines 1 and 4 only; lines 2–3 paraphrased. |
| ਪ੍ਰਭ ਇਹੈ ਮਨੋਰਥੁ ਮੇਰਾ: Ang 533 | Ang 533 ✓, Guru Arjan, Devagandhārī | |
| ਸਾਧ ਨਾਮ ਨਿਰਮਲ ਤਾ ਕੇ ਕਰਮ: Ang 268 (KPS: ੨੬੬) | **Ang 296**, Sukhmanī | |
| ਚਾਰਿ ਪਦਾਰਥ ਜੇ ਕੋ ਮਾਗੈ: Ang 266 | Ang 266 ✓, Sukhmanī | |
| ਸਾਧ ਵਹੀ ਜਗ ਜਾਨੀਐ…: "ਸਾਰਕੁਤਾਵਲੀ", Pandit Haridayal | **Not located.** KPS p. 284 is the only source found | Reported as KPS gives it. Mahan Kosh ਹਰਿਦਯਾਲ lists only Guru Nanak's family priest. |
| ਪੰਚ ਬਾਰ ਗੰਗ ਜਾਇ…: Kabitt 613 | **Kabitt 673** (KPS correct) | Lecture translated ਨਵਾਏ as "bowing"; it means "bathing (another)". Shabad OS reads ਸਤ ਮੰਦਰ ("seven temples"); KPS reads ਸਭ. |
| ਵਿਚਿ ਦੁਨੀਆ ਸੇਵ ਕਮਾਈਐ: Ang 26 | Ang 26 ✓, Guru Nanak, Sirī Rāg, shabad 33 (Angs 25–26) | The whole hymn is the "lamp" hymn (ਬਿਨੁ ਤੇਲ ਦੀਵਾ ਕਿਉ ਜਲੈ). |
| ਸੇਵ ਕਰੀ ਇਨਹੀ ਕੀ ਭਾਵਤ: "Dasam Granth" (no page) | **Dasam Granth p. 716, Khālsā Mahimā, Savaiyā 3** | KPS gives three lines; paper gives all four from Shabad OS. Lecture's translation omitted line 4. |
| ਜਿ ਸਤਿਗੁਰੁ ਸੇਵੇ ਆਪਣਾ ਤਿਸ ਨੋ ਪੂਜੇ ਸਭੁ ਕੋਇ: Ang 491 | **Ang 511** (KPS correct) | |
| (KPS) ਜਿਨੀ ਸਤਿਗੁਰੁ ਪੁਰਖੁ ਮਨਾਇਆ ਤਿਨ ਪੂਜੇ ਸਭੁ ਕੋਈ: Ang 451 | Ang 451 ✓, Guru Ram Das | |
| ਹਉਮੈ ਦੀਰਘ ਰੋਗੁ ਹੈ: Ang 466 | Ang 466 ✓, Guru Angad, Āsā kī Vār | Paper adds the following pauṛī (Angs 466–467), ਸੇਵ ਕੀਤੀ ਸੰਤੋਖੀਈਂ. |
| ਹਉਮੈ ਬੂਝੈ ਤਾ ਦਰੁ ਸੂਝੈ: Ang 466 | Ang 466 ✓ | Not used in paper. |
| ਆਤਮਾ ਪਰਮਾਤਮਾ ਏਕੋ ਕਰੈ: Ang 661 | Ang 661 ✓; text reads **ਪਰਾਤਮਾ** | Hymn's own route is grace and remembrance, not sevā; paper says so. |
| ਆਪਿ ਕਰੇ ਸਚੁ ਅਲਖ ਅਪਾਰੁ: Ang 711 | **Ang 356**, Guru Nanak, Āsā | Not used in paper. |
| Guru Amar Das served 12 years | KPS p. 282 | Reported as KPS's account. |
| "Mian Daulat's wells" | KPS p. 284 OCR reads ਮੀਆਂ ਵੌਲਾ; not identifiable | Omitted; Chheharta well kept. |
| (added) ਸੇਵਾ ਕਰਤ ਹੋਇ ਨਿਹਕਾਮੀ | Ang 286 ✓, Sukhmanī | |
| (added) ਵਿਣੁ ਸੇਵਾ ਧ੍ਰਿਗੁ ਹਥ ਪੈਰ | Bhai Gurdas, Vār 27, Pauṛī 10 ✓ | |
| Mahan Kosh ਸੇਵਾ, ਸਾਧੁ, ਉਪਾਧਿ, ਕਾਰ, ਲੰਗਰ | Checked | ਕਾਰ sense 9 (Arabic: silt of well or tank) is given as a separate word; paper says it does not claim an etymology. |

Academic sources used, all confirmed through Crossref or OpenAlex. Claims are limited to what each abstract states:
- Ram 2026, doi 10.1080/17448727.2026.2694169 (title only cited)
- P. Singh 2024, doi 10.1093/oxfordhb/9780192894328.013.10
- N. Singh 2022, doi 10.1080/17448727.2022.2084946
- Okun, Yeung & Brown 2013, doi 10.1037/a0031519
- Jenkinson et al. 2013, doi 10.1186/1471-2458-13-773
- Dunn, Aknin & Norton 2008, doi 10.1126/science.1150952
- Aknin et al. 2020, doi 10.1037/pspa0000191
- Mandair 2026 (SEP)

## A Lamp Lit from a Lamp (Satguru and guruship): `app/blog/a-lamp-lit-from-a-lamp`

No *Katha Praman Sagar* chapter; the lecture works from Gurbani directly. Gurbani gave no Ang numbers in the lecture; all were located in Shabad OS.

| Lecture said | Verified | Note |
|---|---|---|
| ਸਤਿਗੁਰੁ ਮੇਰਾ ਸਦਾ ਸਦਾ ਨਾ ਆਵੈ ਨ ਜਾਇ | Ang 759, Guru Ram Das, Sūhī; text reads ਨਾ ਆਵੈ **ਨਾ** ਜਾਇ | |
| ਸਭ ਤੇ ਵਡਾ ਸਤਿਗੁਰੁ ਨਾਨਕੁ | Ang 750, Guru Arjan, Sūhī ✓ | |
| ਇਕ ਮਨਿ ਪੁਰਖੁ ਧਿਆਇ ਬਰਦਾਤਾ… | Ang 1389, Bhatt Kalh ✓ | Lecture read ਤਾਸੁ ਚਰਨ as Guru Nanak's feet; grammatically ਤਾਸੁ points back to ਪੁਰਖੁ. Paper notes both readings. |
| ਗੁਰ ਮੂਰਤਿ ਗੁਰ ਸਬਦੁ ਹੈ | Bhai Gurdas, **Vār 24, Pauṛī 11** | Lecture gave no reference. |
| ਗੁਰ ਅੰਮ੍ਰਿਤ ਭਿੰਨੀ ਦੇਹੁਰੀ | Ang 449, Guru Ram Das, Āsā ✓ | |
| ਜੋਤਿ ਰੂਪਿ ਹਰਿ ਆਪਿ ਗੁਰੂ ਨਾਨਕੁ ਕਹਾਯਉ… | Ang 1408, Bhatt Mathura ✓ | |
| ਪਿਤਾ ਕਾ ਜਨਮੁ ਕਿ ਜਾਨੈ ਪੂਤੁ | Ang 284, Sukhmanī ✓ | |
| ਆਪੀਨ੍ਹੈ ਆਪੁ ਸਾਜਿਓ… | Ang 463, Āsā kī Vār ✓ | |
| ਕਿਲਵਿਖ ਸਭਿ ਦੋਖ ਬਿਨਾਸਨੁ… ਗੁਰ ਮੰਤਨ ਕੈ | Ang 925, Guru Arjan, Rāmkalī ✓ | |
| ਸਾਧ ਰੂਪ ਅਪਨਾ ਤਨੁ ਧਾਰਿਆ | Ang 1005, Guru Arjan, Mārū ✓ | |
| ਪੂਰਬ ਕਰਮ ਅੰਕੁਰ ਜਬ ਪ੍ਰਗਟੇ | Ang 204 ✓ | Not used in paper. |
| Guru Arjan "ਗੁਰ ਅਵਤਾਰ ਧਾਰਿਆ" (Bhatt Savaiye) | **Not found as quoted.** Closest: Bhatt Mathura, Ang 1409, ਅਵਤਾਰੁ ਉਜਾਗਰੁ ਆਨਿ ਕੀਅਉ and ਜਗ ਤਾਰਨ ਕਉ ਅਵਤਾਰੁ ਬਨਾਯਉ | Paper cites Ang 1409 for "placed the Guru's light in Arjan" (ਗੁਰ ਜੋਤਿ ਅਰਜੁਨ ਮਾਹਿ ਧਰੀ). |
| ਸੰਤਾ ਕੇ ਕਾਰਜਿ ਆਪਿ ਖਲੋਇਆ, "first hukamnama" | Ang 783, Guru Arjan, Sūhī chhant ✓ | The hymn celebrates the completed pool; "first hukam" reported as tradition. |
| ਬਾਬਾ ਪੈਧਾ ਸਚਿ ਖੰਡਿ…, "at the Bein river" | Bhai Gurdas, **Vār 1, Pauṛī 24** ✓ | Bhai Gurdas names no river. The Veīṅ episode is from the janamsākhīs; Mahan Kosh s.v. ਵੇਈਂ confirms only that Guru Nanak bathed there at Sultanpur. |
| ਅਪਰੰਪਰ ਪਾਰਬ੍ਰਹਮੁ ਪਰਮੇਸਰੁ ਨਾਨਕ ਗੁਰੁ ਮਿਲਿਆ ਸੋਈ, given as the answer to the Siddhs' "who is your Guru?" | Ang 599, Guru Nanak, Soraṭh ✓, **but not a Siddh dialogue** | The Siddhs' question is in Siddh Goshṭ, **Ang 942** (ਤੇਰਾ ਕਵਣੁ ਗੁਰੂ ਜਿਸ ਕਾ ਤੂ ਚੇਲਾ); the answer is **Ang 943** (ਸਬਦੁ ਗੁਰੂ ਸੁਰਤਿ ਧੁਨਿ ਚੇਲਾ). |
| ਮੋਹਰੀ ਪੁਤੁ ਸਨਮੁਖੁ ਹੋਇਆ, Ramkali Sadd | Ang 924, Baba Sundar ✓ | Lecture said Guru Amar Das's sons did not accept Guru Ram Das and that the Guru stopped accepting obeisance; the Sadd says neither. It says the Guru set all Sikhs, kin and sons at Ram Das's feet (Ang 923) and that Mohri bowed. Paper reports what the Sadd says. |
| Guru Nanak lived on after installing Guru Angad | Satta and Balvand, Ang 966: ਗੁਰਿ ਚੇਲੇ ਰਹਰਾਸਿ ਕੀਈ ਨਾਨਕਿ ਸਲਾਮਤਿ ਥੀਵਦੈ ✓ | Added. |
| Guru Tegh Bahadur "watches two other Guruships" | He lived through three: Guru Hargobind (his father), Guru Har Rai, Guru Har Krishan | Paper says three. |
| Khande di pahul "made under the leadership of Guru Granth Sahib"; changed "because the Guru would no longer have a body" | **Not verified** in any source consulted | First claim omitted; second reported as the lecture's suggestion only. |
| Bhai Randhir Singh, *Sachkhand Darshan* | Not checked against the text | Omitted. |
| (added) ਬਾਣੀ ਗੁਰੂ ਗੁਰੂ ਹੈ ਬਾਣੀ | Ang 982 ✓ | |
| (added) ਗੁਰੁ ਪਰਮੇਸਰੁ ਏਕੋ ਜਾਣੁ | Ang 864 ✓ | |
| (added) Sarabloh: ਗੁਰੂ ਅਪਨਪੌ ਖਾਲਸੇ ਦੀਨਾ, ਦੁਤਿਯ ਰੂਪ ਸਤਿਗੁਰੁ ਗੁਰੁਗ੍ਰੰਥਾ | Quoted from Mahan Kosh s.v. ਸਰਬਲੋਹ | Nabha doubts the attribution to Guru Gobind Singh (mentions Rūpdīp, Samvat 1776); paper says so. Same entry gives the Guru's death as Samvat 1765. |
| (added) Mahan Kosh s.v. ਗੁਰੁ: four kinds of guru, "ਦੀਪਕ ਗੁਰੁ" | Checked | Attributed by Nabha to Guru Hargobind. |

Academic sources used, all confirmed through Crossref or OpenAlex. Claims are limited to what each abstract states:
- Mann 2001, doi 10.1093/0195130243.001.0001
- Deol 2001, doi 10.1017/s0041977x01000039
- Hegarty 2010, doi 10.1558/rosa.v3i2.183
- Copeman & Ikegame 2012, doi 10.4324/9780203116258-1 (dictionary definition quoted in their introduction)

## The Form of the Formless (Nirgun/Sargun): `app/blog/the-form-of-the-formless`

| Lecture claim / citation | Verified as | Notes |
|---|---|---|
| ਨਿਰਗੁਣੁ ਆਪਿ ਸਰਗੁਣੁ ਭੀ ਓਹੀ…, "Ang 894" | **Ang 287**, Sukhmani; SGGS spelling ਨਿਰਗੁਨੁ / ਸਰਗੁਨੁ | |
| ਸਰਗੁਣ ਨਿਰਗੁਣ ਨਿਰੰਕਾਰ ਸੁੰਨ ਸਮਾਧੀ ਆਪਿ, "Ang 441" | **Ang 290**, Sukhmani, salok opening the 21st aṣṭapadī | |
| ਗੋਬਿੰਦੁ ਗੁਰ ਉਪਾਸਨਾ / ਗੁਰੁ ਜਗਤ ਕਾ ਚਿੰਤਾਮਣਿ… / ਗੁਰ ਕੀ ਟਹਲ ਸਭ ਮਹਿ ਊਚੀ…, "Ang 864 (verify tuk)" | **Not found as quoted.** The Ang 864 hymn is Gond M5, ਗੁਰੁ ਮੇਰੀ ਪੂਜਾ ਗੁਰੁ ਗੋਬਿੰਦੁ | Paper quotes the real opening lines; the other two lines are omitted. |
| ਗਾਵੀਐ ਸੁਣੀਐ ਮਨਿ ਰਖੀਐ ਭਾਉ | Ang 2, Japji pauṛī 5 ✓ | |
| ਵਿਚਿ ਦੁਨੀਆ ਸੇਵ ਕਮਾਈਐ, attributed to Bhai Gurdas | **Guru Nanak**, Sri Raag, Ang 26 | |
| ਮਨ ਤੂ ਜੋਤਿ ਸਰੂਪ ਹੈ, Ang 441 | Ang 441 ✓, **Guru Amar Das**, Āsā; text reads ਮਨ ਤੂੰ ਜੋਤਿ ਸਰੂਪੁ ਹੈ | |
| KPS p. 83: ਆਪਿ ਨਰਾਇਣੁ ਕਲਾ ਧਾਰਿ… applied to Guru Nanak | Ang 1395, Bhatt Kirat ✓ | The stanza is in the savaiye in praise of **Guru Amar Das**; it traces the light through Nanak and Angad to Amar Das. |
| KPS p. 85: Kabitt 81 ਨਿਰਗੁਨ ਸਰਗੁਨ ਕੁਸਮਾਵਲੀ ਸੁਗੰਧਿ | Kabitt 81 ✓ | Paper uses the Shabad OS text (KPS has small spelling differences). |
| KPS p. 85: ਸਤਿਗੁਰ ਨੋ ਸਭੁ ਕੋ ਵੇਖਦਾ… | Ang 594, Guru Amar Das, Vaḍhans ✓ | |
| KPS p. 84: ਸੁਣਿ ਸਖੀਏ ਮੇਰੀ ਨੀਦ ਭਲੀ… | Ang 249, Guru Arjan, Gauṛī ✓ | |
| (added) ਰੂਪੁ ਨ ਰੇਖ ਨ ਰੰਗੁ ਕਿਛੁ… | Ang 283 ✓ | KPS p. 83 gives it as "Sukhmani" without an Ang. |
| (added) ਨਿਰੰਕਾਰ ਆਕਾਰ ਆਪਿ ਨਿਰਗੁਨ ਸਰਗੁਨ ਏਕ | Ang 250, Bavan Akhri ✓ | |
| (added) ਨਿਰਗੁਣੁ ਸਰਗੁਣੁ ਆਪੇ ਸੋਈ / ਤਤੁ ਪਛਾਣੈ ਸੋ ਪੰਡਿਤੁ ਹੋਈ | Ang 128, Guru Amar Das, Mājh ✓ | |
| (added) ਬਾਣੀ ਗੁਰੂ ਗੁਰੂ ਹੈ ਬਾਣੀ | Ang 982 ✓ | |
| (added) Jāp Sāhib, ਚੱਕ੍ਰ ਚਿਹਨ ਅਰੁ ਬਰਨ ਜਾਤਿ… | Dasam Granth p. 1 ✓ | Paraphrased only. |
| Rahitnama attributed to Bhai Nand Lal, "ਤੀਨ ਰੂਪ ਹੈ ਮੋਹਿ ਕੇ" | Quoted from KPS pp. 346–347; not in Shabad OS | Paper flags authorship and date as uncertain and notes that the couplet's order (nirgun, sargun, gur shabad) differs from the explanation's order (formless, Granth, Sikh). |
| Bhai Randhir Singh, "Is the worship of SGGS idolatry?", quotes on ਜੜ੍ਹ ਵਸਤੂ, two theses, water and coolness | **Verified** in SikhLibrary HF dataset (12th ed., Bhai Sahib Randhir Singh Trust, 2004), pp. 6, 8, 12, 74 | The lecture's "1903 original" conflicts with the preface (first printed 1910, name revealed in the 2nd ed., 1923). The book's own p. 9 footnote says 1903. Paper gives 1910 and notes the conflict. Lecture said "English doctor"; the book names Doctors Daub and Fisher (p. 5). |
| Pyara Bhai Daya Singh, *Bibek Updesh* (all quotes) | Found in SikhLibrary as **modern English katha notes**, not a historical text | Not used. The three-stage scheme is identified as Vedantic (śravaṇa, manana, nididhyāsana); the lecture's spelling "ਨਿਧਾਸਨ" corrected. |
| Mandair 2009, p. 327: SGGS as "the living presence of the guru" | **Not verified** (book not accessible) | Omitted. |
| Ten Gurus survey: Guru Angad's 6–7 years of service, Guru Angad "developed" Gurmukhi, Guru Har Rai's hospital, Guru Har Krishan and smallpox | Not checked against historical sources | Omitted from the paper, which says so. |
| Mahan Kosh ਨਿਰਗੁਣ, ਸਰਗੁਣ, ਉਪਾਸਨਾ | Checked | ਉਪਾਸਨਾ: first sense "the act of sitting near." |

Academic sources used, all confirmed through Crossref or OpenAlex. Claims are limited to what each abstract states:
- Doniger 2014, doi 10.1093/acprof:oso/9780199360079.003.0012
- DeNapoli 2018, doi 10.3390/rel9120408
- P. Singh 2003, doi 10.1093/acprof:oso/9780195663341.003.0009
- Ikeda 2019, doi 10.62307/srj.v4i1.113
- Holmes-Tagchungdarpa 2021, doi 10.22332/mav.ess.2021.5

## The Hidden Jewel (Sorath M4, Angs 607–608): `app/blog/the-hidden-jewel`

| Lecture claim / citation | Verified as | Notes |
|---|---|---|
| Full hymn "Ang 607" | **Angs 607–608**; lines 4.2 onward are on Ang 608 ✓ | |
| ਰਤਨੁ ਲੁਕਾਇਆ **ਲੁਕੈ ਨ ਲਾਗੈ** (opening and Section 4) | Text reads ਰਤਨੁ ਲੁਕਾਇਆ **ਲੂਕੈ ਨਾਹੀ** ਜੇ ਕੋ ਰਖੈ ਲੁਕਾਈ (Ang 608) | Appendix had it right; paper uses the text and notes the misquote. |
| ਅਚਰੁ ਚਰੈ = "eating what the world calls uneatable", i.e. discipline / taking Amrit | Mahan Kosh s.v. ਅਚਰ, sense 4 = ਅਵਿਦ੍ਯਾ (ignorance), citing this line; parallel Ang 159 (Gauri M3) uses ਅਚਰੁ ਚਰੈ of mastering the untamed mind | Paper gives the plain sense first and marks the lecture's reading as a homiletic application. |
| ਘਰ ਹੀ ਮਹਿ ਅੰਮ੍ਰਿਤੁ ਭਰਪੂਰੁ ਹੈ, "Ang 1156" | **Ang 644**, Guru Amar Das, salok in Sorath ki Var | |
| ਜੋ ਜੈਸੀ ਸੰਗਤਿ ਮਿਲੈ… ॥੮੬॥ | Ang 1369, Kabir salok 86 ✓ | |
| ਦੇਵਣ ਵਾਲੇ ਕੈ ਹਥਿ ਦਾਤਿ ਹੈ ਗੁਰੂ ਦੁਆਰੈ ਪਾਇ | Ang 33, Guru Amar Das, Sri Raag ✓ | Lecture gave no reference. |
| ਹਰਿ ਨਾਮੁ ਸਖਾਈ ਮਿਤ੍ਰੁ ਹਮਾਰਾ | Ang 592, Guru Ram Das, Vadhans ki Var ✓ | |
| ਬਚਨੀ ਤੋਰ ਮੋਰ ਮਨੁ ਮਾਨੈ ਜਨ ਕਉ ਪੂਰਨੁ ਦੀਜੈ (used for Amrit) | Ang 694, **Bhagat Ravidas**, Dhanasari | Not used in paper. |
| ਏਕੁ ਚੀਜੁ ਮੁਝੈ ਦੇਹਿ ਅਵਰ ਜਹਰ ਚੀਜ ਨ ਭਾਇਆ | Ang 1291, Guru Nanak, Malar ✓ | Not used in paper. |
| ਏਕੁ ਤੂੰ ਤਾ ਸਭੁ ਕਿਛੁ ਹੈ… / ਬਾਬਾ ਬਿਖੁ ਦੇਖਿਆ ਸੰਸਾਰੁ | Ang 382, Guru Arjan, Asa ✓ | |
| (added) Mute-and-sweet parallels | Ang 334 Kabir; Ang 657 Namdev; Ang 635 Guru Nanak; Ang 311 Guru Ram Das ✓ | Figure 1. |
| (added) ਸਾਧੂ ਕੈ ਸੰਗਿ ਅਜਰੁ ਸਹੈ | Ang 271, Sukhmani ✓ | Quoted via Mahan Kosh s.v. ਅਜਰ. |
| (added) ਪ੍ਰਗਟ ਭਈ ਸਗਲੇ ਜੁਗ ਅੰਤਰਿ ਗੁਰ ਨਾਨਕ ਕੀ ਵਡਿਆਈ | Ang 611, Guru Arjan, Sorath ✓ | Quoted via Mahan Kosh s.v. ਵਡਿਆਈ. |
| Mahan Kosh ਬਿਬੇਕ, ਰਤਨ, ਅਜਰ, ਵਡਿਆਈ | Checked | |
| Names of retreat organisers and speakers | Private individuals | Omitted from the paper. |

Academic and historical sources used, all confirmed through Crossref or OpenAlex. Claims are limited to what each abstract states, plus the standard content of James 1902 and Jackson 1986:
- James 1902, doi 10.1037/10004-000 (historical). Quote from Lecture XVI. The OpenAlex abstract for this DOI is mismatched; Crossref metadata is correct.
- Jackson 1986, doi 10.2307/2026143 (Mary thought experiment)
- Duncan 2021, doi 10.1111/phc3.12727
- Braud 2002, doi 10.1207/s15327582ijpr1203_02
- Yaden et al. 2016, doi 10.1037/rel0000043 (author list checked against Crossref)
- Sosis & Bressler 2003, doi 10.1177/1069397103037002003
- Grewal 2011, doi 10.1093/acprof:oso/9780198070740.003.0003 (container "History, Literature, and Identity")

## The Discerning Mind (Gurmat Bibek): `app/blog/the-discerning-mind`

| Lecture claim / citation | Verified as | Notes |
|---|---|---|
| ਬਿਬੇਕ ਬੁਧੀ ਸੁਖਿ ਰੈਣਿ ਵਿਹਾਣੀ, called a "diagnosis of loss" | Ang 772, Guru Amar Das, Suhi ✓; the line is **positive** (what the Guru's teaching gives) | Paper corrects the reading. |
| ਬਾਬਾ ਹੋਰੁ ਖਾਣਾ ਖੁਸੀ ਖੁਆਰੁ as a dietary rule | Ang 16, Guru Nanak, Sri Raag ✓; the preceding verse makes all "flavours" spiritual (believing, listening, speaking) | Paper reads it as a teaching about what nourishes, not a diet. |
| ਘਾਲਿ ਖਾਇ ਕਿਛੁ ਹਥਹੁ ਦੇਇ | Ang 1245, Guru Nanak, salok in Sarang ki Var ✓ | |
| ਹਕੁ ਪਰਾਇਆ ਨਾਨਕਾ | Ang 141, Guru Nanak, salok in Majh ki Var ✓ | |
| ਸਾਕਤ ਹਰਿ ਰਸ ਸਾਦੁ ਨ ਜਾਣਿਆ, "Ang 171" | **Ang 13**, Guru Ram Das, Sohila | |
| ਨਿੰਦਾ ਭਲੀ ਕਿਸੈ ਕੀ ਨਾਹੀ | Ang 755 ✓, **Guru Amar Das**, Suhi | |
| ਸੁਣਿਐ ਸਿਧ ਪੀਰ ਸੁਰਿ ਨਾਥ, "pauri 11" | Ang 2, Japji **pauri 8** | |
| ਮਿਠ ਬੋਲੜਾ ਜੀ ਹਰਿ ਸਜਣੁ, "Ang 488" | **Ang 784**, Guru Arjan, Suhi | |
| ਝਾਲਾਘੇ ਉਠਿ ਨਾਮੁ ਜਪਿ, "Ang 305" | **Ang 255**, Guru Arjan, Gauri Bavan Akhri salok | Not quoted in paper. |
| ਸਾਕਤ ਸੰਗੁ ਨ ਕੀਜਈ ਪਿਆਰੇ, "Ang 680" | **Ang 641**, Guru Arjan, Sorath | |
| "Ang 480 on saakat sangat" | No ਸਾਕਤ line on Ang 480 | Paper uses Ang 641 and Kabir's salok 93 (Ang 1369). |
| ਸਤਿਗੁਰ ਬਾਝਹੁ ਗੁਰੁ ਨਹੀ ਕੋਈ ਨਿਗੁਰੇ ਕਾ ਹੈ ਨਾਉ ਬੁਰਾ, "Ang 434", called "the most direct statement on eating from nigure" | **Ang 435**, Guru Amar Das, Asa Patti; says nothing about food | Paper says so. |
| ਜਿਨਿ ਜਪਿਆ ਤਿਸ ਕਉ ਬਲਿਹਾਰ, "Ang 723" | **Ang 724**, Guru Arjan, Tilang | |
| "Ang 15 ਮਨ ਤੂੰ ਜੋਤਿ ਸਰੂਪੁ" applied to nigure | Line is on Ang 441 and is not about nigure | Not used. |
| ਆਈ ਪੰਥੀ ਸਗਲ ਜਮਾਤੀ | Ang 6, Japji pauri 28 ✓ | |
| ਚੋਰਾ ਜਾਰਾ… (Ang 790); Ang 394 | ✓ | Not quoted in paper. |
| Lalo and Malik Bhago "referenced in Bhai Gurdas, Vaar 1, Pauri 27" | Vaar 1.27 celebrates Guru Nanak's appearance; **no mention of Lalo or Bhago** | Paper attributes the story to the janamsakhi tradition. |
| Daya Singh rahitnama: ਪਾਤ੍ਰ ਸਰਬ ਸੁ ਲੋਹ ਕੇ… ਲੋਹ ਪਾਤ੍ਰ ਮੈਂ ਛਕੈ (Padam p. 75) | Found in SikhLibrary `rehatnamabhaidayasingh` (p. 9) as ਪਾਤ੍ਰ ਸਰਬ ਸੁਲੋਹ ਕੇ, ਭੁਗਤੇ ਅਸਨ ਸੁਆਦਿ / ਲੋਹ ਪਾਤ੍ਰ ਮੈਂ ਛਕੈ | Padam page number not checked against print. |
| Nand Lal Tankhahnama: ਜੋ ਪ੍ਰਸਾਦ ਕੋ ਬਾਂਟ ਹੈ… (v. 6) and ਰਹਿਤ ਬਿਨਾ ਪ੍ਰਸਾਦ ਵਰਤਾਵਹਿ… (v. 10) | Found in `khajana-rehatnama-bhai-nandlal-ji` ✓ | v. 10 also lists not attending the diwan, wearing red and taking snuff; paper gives the full verse. |
| Nand Lal: ਨੜੀ ਮਾਰ, ਸਿਰ ਗੁੰਮ, ਕੁੜੀ-ਮਾਰ ਨਾਲ ਰੋਟੀ ਬੇਟੀ ਦਾ ਨਾਤਾ ਨਹੀਂ ਰੱਖਣਾ | **Not found** in the Nand Lal texts; it is a modern Punjabi paraphrase (similar wording is in the SRM and in commentary) | Not used. |
| Prahlad Singh vv. 14–15, 20, 33 | Found in `rehatnama-prahlad-singh` ✓; v. 14 reads ਸਭ **ਬਰਤਨ** ਮਿਥਿਆ ਤਿਸ ਮਾਨੋ; v. 20 reads ਕੁੜੀਮਾਰ **ਮੰਸਦ** | Paper quotes v. 20 and paraphrases 14–15 and 33. |
| Chaupa Singh: ਗੁਰੂ ਕਾ ਸਿਖ, ਸਰਦਾਰ ਹੋਵੈ… ਕੁਰਹਿਤੀਆ ਨਾ ਰਖੈ | Found in `rehatnama-bhai-chaupa-singh` (orig. p. 67) ✓ | The dataset's English gloss is unreliable; paper gives a fresh translation. |
| Chaupa Singh: ਜੋ ਨਿਗੁਰੇ, ਅਣਪਾਹੁਲੀਏ ਨਾਲ ਵਰਤੇ, ਸੋ ਭੀ ਤਨਖਾਹੀਆ | Found, §378 ✓ | |
| Chaupa Singh: ਜਾਕੀ ਰਹਤਿ ਨ ਜਾਣੀਐ ਗੁਰਮੰਤ੍ਰ ਨਹੀ ਚੀਤ… | **Not found** in the text consulted | Omitted; the paper says so. |
| Sarabloh: ਖ਼ਾਲਸਾ ਮੇਰੋ ਰੂਪ ਹੈ ਖ਼ਾਸ; ਜਬ ਲਗ ਖ਼ਾਲਸਾ ਰਹੇ ਨਿਆਰਾ; ਖ਼ਾਲਸਾ ਅਕਾਲ ਪੁਰਖ ਕੀ ਫ਼ੌਜ | Shabad OS source 11, Khalsa Mahima ✓ | Paper quotes the full passage, including ਜਬ ਇਹ ਗਹੈ ਬਿਪਰਨ ਕੀ ਰੀਤ, and notes the disputed authorship. |
| Sarabloh: ਸਾਰ ਮੰਤ੍ਰ ਚਾਰੋਂ ਕਾ ਚਾਰ | Shabad OS source 11, Furmaan Dasmesh ✓ | Not quoted in paper. |
| SRM (dated "1932"): "(ੲ) … ਲੰਗਰ ਪਕਾਣ ਦੀ ਸੇਵਾ ਕੇਵਲ ਸਿਖ ਹੀ ਕਰ ਸਕਦਾ ਹੈ" | **Not found** in three SRM texts checked; the SRM records SGPC approval on **3-2-1945, resolution 97** | Paper quotes the actual langar clauses (ੳ, ਅ), including the one-plate rule. |
| Chhibber favours "Brahman Sikhs" | Supported by Grewal 2011a abstract ✓ | |
| Malik Bhago / Uch da Pir / Guru Arjan food stories | Tradition, not checked | Not used, except Lalo (marked as janamsakhi). |
| Modern sources (Health Pothi, Sant Waryam Singh, Darshan Singh, Kapur Singh, Dilgeer) | Not verified | Not used. |
| Mahan Kosh ਬਿਬੇਕ, ਬਿਬੇਕੀ, ਸਰਬਲੋਹ | Checked | ਬਿਬੇਕ has three senses; ਬਿਬੇਕੀ sense 3 = ਸ੍ਵਯੰਪਾਕੀ. |

Academic sources used, all confirmed through Crossref or OpenAlex. Claims are limited to what each abstract states:
- Grewal 2011a, "The Sikh faith and the Khalsa Panth", doi 10.1093/acprof:oso/9780198070740.003.0013 (Chhibber)
- Grewal 2011b, "The Singh way of life", doi 10.1093/acprof:oso/9780198070740.003.0012 (rahitnamas)
- Johnson 2014, doi 10.1093/oxfordhb/9780199699308.013.044
- Fischler 2011, doi 10.1177/0539018411413963
- Keune 2021, doi 10.1093/oso/9780197574836.001.0001
- Daffu-O'Reilly et al. 2024, doi 10.1007/s10943-024-02077-6
- Ophir, Nass & Wagner 2009, doi 10.1073/pnas.0903620106

Historical sources: the rahitnamas (Daya Singh, Nand Lal, Prahlad Singh, Chaupa Singh) as given in the SikhLibrary corpus; the Sarabloh Granth and Bhai Gurdas via Shabad OS; the 1945 SRM.

## The Eight Treasures (Chaar Padarath): `app/blog/the-eight-treasures`

Most of the lecture's Ang errors are not in its source: Mal Singh's *Katha Praman Sagar* (pp. 133–141) gives most references correctly.

| Lecture claim / citation | Verified as | Notes |
|---|---|---|
| ਚਾਰਿ ਪਦਾਰਥ ਜੇ ਕੋ ਮਾਗੈ; ਸਰਬ ਧਰਮ ਮਹਿ ਸ੍ਰੇਸਟ ਧਰਮੁ | Ang 266, Guru Arjan, Sukhmani ✓ | |
| ਸੰਤ ਕਾ ਮਾਰਗੁ ਧਰਮ ਕੀ ਪਉੜੀ | Ang 622 ✓ | |
| ਨਾਮ ਕੇ ਧਾਰੇ ਸਗਲੇ ਜੰਤ | Ang 284 ✓ | |
| ਉਦਮੁ ਕਰੇਦਿਆ ਜੀਉ ਤੂੰ | Ang 522 ✓, Guru Arjan, salok in Gujri ki Var | |
| "ਰੇ ਮਨ ਐਸੇ ਕਰਿ **ਸੀਂਤਿਆਸਾ**" | ਰੇ ਮਨ ਐਸੋ ਕਰ **ਸੰਨਿਆਸਾ**, Dasam Granth p. 709, Ramkali P10 (Shabad Hazare) | |
| ਧਰਮ ਅਰਥ ਅਰੁ ਕਾਮ ਮੋਖ ਦੇਤੇ ਨਹੀ ਬਾਰ, "Ang 826" | **Ang 816**, Guru Arjan, Bilaval (KPS has 816) | The subject is the Lord, not "the Guru". |
| Ang 451 stanza, "Ang 453" | **Ang 451**, Guru Ram Das, Asa ✓ (KPS has 451) | The four-levels-of-desire mapping is Mal Singh's reading (KPS pp. 137–138); the paper says so. |
| ਇਛਾ ਪੂਰਕੁ ਸਰਬ ਸੁਖਦਾਤਾ | Ang 669 ✓ | |
| ਕਈ ਜਨਮ ਭਏ ਕੀਟ ਪਤੰਗਾ | Ang 176 ✓ | |
| ਭਈ ਪਰਾਪਤਿ ਮਾਨੁਖ ਦੇਹੁਰੀਆ | Ang 12 ✓ | |
| ਜੋ ਮੰਗਹਿ ਸੋ ਲੇਵਹਿ, "Ang 628", used for moksha | **Ang 626**; context is the recovery of (Guru) Hargobind from illness (KPS has 686) | Not used in paper. |
| ਅੰਤਰਿ ਰਤਨੁ ਪਦਾਰਥੁ ਮੇਰੈ, "Ang 364" | **Ang 764**, Guru Nanak, Suhi (KPS has 764) | Not quoted. |
| ਗਿਆਨ ਪਦਾਰਥੁ… (Ang 60 ×2; Ang 520) | ✓; Ang 520 reads ਪਾਇਐ | |
| ਪ੍ਰੇਮ ਪਦਾਰਥੁ ਪਾਈਐ ਗੁਰ ਭਗਤੀ, "Ang 428" | **Ang 429**, Guru Amar Das | |
| ਪ੍ਰੇਮ ਪਦਾਰਥੁ ਨਾਮੁ ਹੈ ਭਾਈ | Ang 640 ✓, Guru Arjan | |
| ਪ੍ਰੇਮ ਪਦਾਰਥੁ ਪਾਈਐ ਭਾਈ ਸਚੁ ਨਾਮੁ ਆਧਾਰੁ | Ang 638 ✓, Guru Amar Das | |
| ਪਿਰਮ ਪਦਾਰਥੁ ਮੰਨਿ ਲੈ, "Ang 1088" | **Ang 1089**, Guru Amar Das | |
| ਨਾਮੁ ਪਦਾਰਥੁ ਅਮਰੁ ਹੈ, "Ang 1072" | **Ang 1011**, Guru Nanak, Maru (KPS has 1012) | |
| ਨਾਮੁ ਪਦਾਰਥੁ ਸਹਜੇ ਪਾਇਆ, "Ang 1264" | **Ang 1265**, Guru Ram Das, Malar (KPS has 1295) | |
| ਨਾਮੁ ਪਦਾਰਥੁ ਗੁਰ ਤੇ ਪਾਇਆ ਅਖੁਟ, "Ang 611" | **Ang 911**, Guru Amar Das, Ramkali (KPS also has 611) | |
| ਪਰਮ ਪਦਾਰਥੁ ਪਾਵੈ ਸੋਈ | Ang 232 ✓ | Not quoted. |
| ਜਨਮੁ ਪਦਾਰਥੁ ਗੁਰਮੁਖਿ ਜੀਤਿਆ, "Ang 1228" | **Ang 1226** (KPS has 1226) | |
| ਜਨਮੁ ਪਦਾਰਥੁ ਜਿਣਿ ਚਲਿਆ, "Ang 1003" | **Ang 1007** (KPS has 1007) | |
| ਜਨਮੁ ਪਦਾਰਥੁ ਸਫਲੁ ਹੋਇ, "Ang 863" | **Ang 963** (KPS has 963) | |
| ਅਰਥ ਧਰਮ ਕਾਮ ਮੋਖ ਕਾ ਦਾਤਾ, "Ang 804" | **Angs 805–806**, Guru Arjan, Bilaval | Mahan Kosh s.v. ਚਾਰ ਪਦਾਰਥ labels it ਮਃ ੪ (slip); s.v. ਅਰਥ, ਮਃ ੫. |
| ਪੀਊ ਦਾਦੇ ਕਾ ਖੋਲਿ ਡਿਠਾ ਖਜਾਨਾ, "Ang 185" | **Ang 186** | |
| ਪਦਾਰਥ from "Bhai Vir Singh's SGGS Kosh" | KPS p. 133 cites "ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਕੋਸ਼ ਡਾ: ਵੀਰ ਸਿੰਘ" | Not checked directly; paper cites via Mal Singh and uses the Mahan Kosh. |
| Etymology "pada + artha = fundamental meaning of existence" | Mahan Kosh sense 1 = "the meaning of a word, the sense of a line" | Corrected. |
| Eight treasures as a Gurbani list | The list of eight is Mal Singh's grouping (KPS p. 139), not a list in Gurbani | Paper says so. |
| "The liberated soul retains individuality" | Not settled by Gurbani; Ang 278 uses merging imagery (ਜਿਉ ਜਲ ਮਹਿ ਜਲੁ…) | Paper gives both images. |
| West/East "lame life" civilisational claim (KPS p. 136) | Generalisation | Reported, not relied on. |
| Maslow's top level is "self-referential" | Koltko-Rivera 2006: Maslow later added self-transcendence | Corrected in paper. |
| Hind di Chadar verses (Panth Prakash; bhatt verse) | Quoted in KPS p. 135 (bhatt named "ਚੁਹਾਨ ਭੱਟ", not "Buhan Bhatt") | Mentioned as later tradition only. |
| Sarkutavali ten marks of dharma | KPS p. 134 (OCR reads ਸੰਚ, ਕ੍ਰਿਸ਼ਨਾ) | Not used. |
| (added) ਜੀਵਨ ਮੁਕਤਿ ਸੋ ਆਖੀਐ ਮਰਿ ਜੀਵੈ ਮਰੀਆ | Ang 449, Guru Ram Das ✓ | |
| (added) ਜਿਉ ਜਲ ਮਹਿ ਜਲੁ ਆਇ ਖਟਾਨਾ | Ang 278, Guru Arjan ✓ | |

Academic and historical sources, confirmed through Crossref or OpenAlex. Claims are limited to what each abstract states:
- Maslow 1943, doi 10.1037/h0054346 (historical)
- Koltko-Rivera 2006, doi 10.1037/1089-2680.10.4.302
- Uskokov 2026, doi 10.1093/oso/9780197861493.003.0002 (book: *Deciphering the Hidden Meaning*; Crossref print date 2027)
- P. Singh 2024, doi 10.1093/oxfordhb/9780192894328.013.10 (eds. Amore & Barrera)
- Mandair 2023, doi 10.1017/s0034412523000598
- Grewal 2011, doi 10.1093/acprof:oso/9780198070740.003.0008 (Guru Tegh Bahadur)
- Mal Singh 2010 (KPS) and Nabha 1930 (Mahan Kosh) as traditional sources.

## Breath by Breath (Naam Simran): `app/blog/breath-by-breath`

| Lecture claim / citation | Verified as | Notes |
|---|---|---|
| ਆਪੀਨੑੈ ਆਪੁ ਸਾਜਿਓ | Ang 463 ✓, Guru Nanak, Asa ki Var | |
| ਕਿਰਤਮ ਨਾਮ ਕਥੇ ਤੇਰੇ ਜਿਹਬਾ | Ang 1083 ✓, Guru Arjan, Maru Solhe | Mahan Kosh s.v. ਕਿਰਤਮ: "artificial, imagined, made". |
| ਨਾਮ ਕੇ ਧਾਰੇ ਸਗਲੇ ਜੰਤ | Ang 284 ✓ | |
| ਵਾਹਿਗੁਰੂ ਗੁਰ ਮੰਤ੍ਰ ਹੈ | Bhai Gurdas Var 13.2 ✓ | |
| ਵਾਹਿਗੁਰੂ ਸਚੁ ਮੰਤ੍ਰੁ ਸੁਣਾਇਆ | Var 11.3 ✓ | |
| ਵੇਦ ਕਤੇਬ ਅਗੋਚਰਾ | Var 12.17 ✓ | |
| Four letters of Waheguru from the four ages | Bhai Gurdas Var 1.49 ✓ | Not cited in lecture; added. |
| ਸਾਰ ਮੰਤ੍ਰ ਚਾਰੋਂ ਕਾ ਚਾਰ | Sarabloh Granth (Shabad OS, "Furmaan Dasmesh Jee Daa") ✓ | Authorship disputed; treated as later witness. |
| "Waheguru appears in no scripture before Guru Nanak" | Not verifiable | In SGGS the word occurs only in Bhatt Gayand's savaiye, 13 times on Angs 1402–1403. |
| Kanshi's *Waheguru Mantrarath Granth* syllable analysis | Not consulted | Not reproduced. Mahan Kosh s.v. ਗੁਰ gives a different etymology (root "to swallow/explain"). |
| ਉਲਟੀ ਗੰਗਾ ਜਮੁਨ ਮਿਲਾਵਉ | Ang 327 ✓, Kabir | "Sushumna" is the translator's interpretation; next line internalises the Prayag pilgrimage. Mahan Kosh s.v. ਸੁਖਮਨਾ: "a channel imagined by yogis". |
| ਸ੍ਰਵਨ ਗੋਬਿੰਦ ਗੁਨੁ ਸੁਨਉ | Ang 631 ✓, Guru Tegh Bahadur | |
| ਵਾਜੇ ਨਾਦ ਅਨੇਕ ਅਸੰਖਾ | Ang 6 ✓ | Not quoted in paper. |
| ਰਾਮ ਕਬੀਰਾ ਏਕ ਭਏ ਹੈ | Ang 969 ✓ | |
| ਸਾਸਿ ਸਾਸਿ ਸਿਮਰਹੁ ਗੋਬਿੰਦ | Ang 295 ✓ | |
| ਅੰਮ੍ਰਿਤ ਵੇਲਾ ਸਚੁ ਨਾਉ | Ang 2 ✓ | |
| ਕੁੰਡਲਨੀ ਸੁਰਝੀ ਸਤਸੰਗਤਿ, "kundalini rises" | Ang 1402 ✓, **Bhatt Gayand** | ਸੁਰਝੀ = "untangled, freed" (Mahan Kosh s.v. ਸੁਰਝਨਾ), not "rises". |
| ਆਪਿ ਨ ਡਰਉ ਨ ਅਵਰ ਡਰਾਵਉ as proof of the second chakra | Ang 327 ✓ | Line says nothing about chakras. |
| Six-chakra table | Not in Gurbani | Randhir Singh, *Anhad Shabad* (SikhLibrary p. 116): "no need to get stuck in the six chakras". |
| ਆਤਮ ਰਸ ਜਿਹ ਜਾਨਹੀ | Sarabloh, Khalsa Mahima ✓ | Not used in paper. |
| ਜਗੁ ਸੁਪਨਾ ਬਾਜੀ ਬਨੀ | Ang 18 ✓ | |
| ਚਉਥੈ ਪਹਰਿ ਸਬਾਹ ਕੈ, "Anand Sahib, Ang 917" | **Ang 146**, Guru Angad, salok in Majh ki Var | |
| Turia in Gurbani | Ang 154, Ang 356 (Guru Nanak); Bhai Gurdas Kabitt 159 | Added. |
| ਗੁਰ ਸਿਖੀ ਬਾਰੀਕ ਹੈ ਸਿਲ ਚਟਣੁ ਫਿਕੀ, "Vaar 1, Pauri 2" | **Var 9, pauri 2** | In context, describes the whole path as hard, not just its start. |
| ਫਰੀਦਾ ਜੇ ਤੂ ਅਕਲਿ ਲਤੀਫੁ | Ang 1378 ✓ | Not used. |
| ਬਾਣੀ ਗੁਰੂ ਗੁਰੂ ਹੈ ਬਾਣੀ | Ang 982 ✓, Guru Ram Das | Not used. |
| ਸਤਿਗੁਰੁ ਸੇਵੇ ਤਾ ਨਾਮੁ ਲਹੈ | Ang 1262 ✓ | Not used. |
| ਭਾਂਡਾ ਧੋਇ ਬੈਸਿ ਧੂਪੁ ਦੇਵਹੁ, "Asa di Vaar" | Ang 728 ✓, Guru Nanak, **Suhi** (not Asa di Var) | Not used; not found quoted in *Ammrit Kee Hain*. |
| ਨਉ ਨਿਧਿ ਅੰਮ੍ਰਿਤੁ ਪ੍ਰਭ ਕਾ ਨਾਮੁ | Ang 293 ✓, Guru Arjan, Sukhmani | Lecture credited the line to KPS; it is Sukhmani. |
| ਆਪੇ ਗੁਰਮੁਖਿ ਆਪੇ ਦੇਵੈ | Ang 930 ✓ | Not used. |
| ਅੰਮ੍ਰਿਤੁ ਹਰਿ ਹਰਿ ਨਾਮੁ ਹੈ ਮੇਰੀ ਜਿੰਦੁੜੀਏ | Ang 538 ✓, Guru Ram Das | Not used. |
| ਜੋਗੁ ਨ ਭਗਵੀ ਕਪੜੀ | Ang 1421 ✓, Guru Amar Das (lecture said Guru Nanak) | |
| ਚਲਤ ਬੈਸਤ ਸੋਵਤ ਜਾਗਤ | Ang 1006 ✓ | |
| ਬਿਨੁ ਜਿਹਵਾ ਜੋ ਜਪੈ ਹਿਆਇ | Ang 1256 ✓, Guru Nanak, Malar | Added (also quoted in *Anhad Shabad*). |
| ਖਾਣੀ ਚਾਰੇ ਬਾਣੀ ਭੇਦਾ | Ang 839 ✓ | Cited by Mahan Kosh s.v. ਚਾਰ ਬਾਣੀਆ. |
| Four levels of speech; ਪਰਾ at the navel | Mahan Kosh s.v. ਚਾਰ ਬਾਣੀਆ puts ਪਰਾ at the **mūlādhāra** | Desnitskaya 2024: Bhartṛhari had three levels; ਪਰਾ added by Pratyabhijñā. |
| Breath method "Waa (inhale), Hey (diaphragm), Guru (exhale)", credited to *Anhad Shabad* | Not found in *Anhad Shabad* (English, 9th ed., SikhLibrary) | Bhai Randhir Singh describes breath held "pressed within the navel" (pp. 25, 113, 120). |
| "Exhale longer to clear CO2" | No source | Dropped. |
| Zaccaro 2018: slow breathing "reduces cortisol" | Abstract reports HRV, EEG alpha, mood; **no cortisol** | Corrected. |
| "Cortisol rises ~90 min before waking" | No source given or found | Replaced with Stalder et al. 2016 (CAR follows waking). |
| Dusek 2008 (gene expression) | Real paper (relaxation-response practitioners) | Not used. |
| Jerath 2015 | Real paper; no abstract available | Not used. |
| Binaural beats "confirmed" by EEG (Jirakittayakorn 2017) | Single study of 28; authors call responses "controversial" | Ingendoh et al. 2023 review: 5 of 14 studies support entrainment, 8 contradict, 1 mixed. |
| "ਪ੍ਰੇਮ ਹੈ, ਵੈਰਾਗ ਹੈ, ਪਰ ਅਫਸੋਸ ਰਸ ਨਹੀਂ" (Rajahmundry jail) | ✓ *Ammrit Kee Hain*, SikhLibrary pp. 2–4, 8, 10 | The book is Bhai Kartar Singh's record of conversations with Bhai Randhir Singh (ed. Balbir Singh, intro. Trilochan Singh, 1975), not Randhir Singh's own book. |
| Four qualities of ras (sweetness, coolness, fragrance, light) | ✓ *Ammrit Kee Hain*, SikhLibrary pp. 18, 22 | |
| Bhai Randhir Singh kavita lines, *Soora* articles, Maskeen katha, Baba Darshan Singh 1996 Q&A, Dr Inder Mohan Singh, AllAboutSikhs | Informal or unverifiable transcripts | Omitted. |
| "Sixteen years of imprisonment" (Randhir Singh) | Not verified | Omitted; the "16 years" in *Ammrit Kee Hain* is Kartar Singh's years of practice. |

Academic sources, all confirmed through Crossref or OpenAlex. Claims are limited to what each abstract states:
- Myrvold 2016, doi 10.21313/hawaii/9780824855680.003.0006, in Eifring (ed.), *Asian Traditions of Meditation*, pp. 103–121
- Zaccaro et al. 2018, doi 10.3389/fnhum.2018.00353
- Berkovich-Ohana et al. 2015, doi 10.1002/brb3.346
- Desnitskaya 2024, doi 10.55512/wmo625853
- Ferrante 2019, doi 10.1007/s10781-019-09412-2
- Ingendoh et al. 2023, doi 10.1371/journal.pone.0286023
- Jirakittayakorn & Wongsawat 2017, doi 10.3389/fnins.2017.00365
- Stalder et al. 2016, doi 10.1016/j.psyneuen.2015.10.010. OpenAlex lists it as 2015; Psychoneuroendocrinology vol. 63 is the January 2016 issue.
- Williams 2008, doi 10.1080/00332920802457760

Historical sources: Bhai Gurdas (Vārāṅ, Kabitt); Mahan Kosh; *Anhad Shabad Dasam Duar*; *Ammrit Kee Hain*; *Sarabloh Granth*.

## The Nectar Within (Amrit): `app/blog/the-nectar-within`

Lecture: "The Divine Nectar Within". Every Gurbani and Bhai Gurdas line was checked against Shabad OS. I read *Katha Praman Sagar* pp. 72–79, the Mahan Kosh entries (ਅਮ੍ਰਿਤ, ਪਾਹ, ਪਾਹੁਲ, ਚਰਣਾਮ੍ਰਿਤ, ਸਰਮ), the SGPC Rehat Maryada (SikhLibrary pp. 10, 17–18) and *Ammrit Kee Hain* (SikhLibrary p. 2).

| Lecture claim | Verified | Action |
|---|---|---|
| ਸੁਰਿ ਨਰ ਮੁਨਿ ਜਨ ਅੰਮ੍ਰਿਤੁ ਖੋਜਦੇ, "Ang 917" | **Ang 918**, Guru Amar Das, Anand | Corrected. |
| ਅੰਮ੍ਰਿਤੁ ਏਕੋ ਸਬਦੁ ਹੈ, "Guru Nanak" | **Ang 644, Guru Amar Das** (salok in Sorath ki Var) | Corrected. |
| ਨਾਨਕ ਅੰਮ੍ਰਿਤੁ ਏਕੁ ਹੈ…, "Guru Ram Das" | **Ang 1238, Guru Angad** (salok M2 in Sarang ki Var M4) | Corrected. KPS p. 74 has it right. |
| ਅੰਮ੍ਰਿਤੁ ਪੀਵੈ ਅਮਰੁ ਸੋ ਹੋਇ, "Ang 263" | **Ang 287**, Sukhmani | Corrected. |
| ਰੋਸੁ ਨ ਕੀਜੈ, "Ang 831" / ਖੋਜਤ ਖੋਜਤ ਅੰਮ੍ਰਿਤੁ ਪੀਆ, "Ang 832" | **Ang 931 / Ang 932** | Not used / not used. |
| ਘਟ ਅੰਤਰਿ ਅੰਮ੍ਰਿਤੁ ਰਖਿਓਨੁ, "Ang 651" | **Ang 951**, Guru Amar Das, Ramkali ki Var | Corrected. |
| ਅੰਤਰੁ ਸੀਤਲੁ ਸਾਂਤਿ ਹੋਇ, "Ang 981" | **Ang 424**, Guru Amar Das, Asa | Corrected. |
| Angs 31, 100, 293, 538, 598, 657, 930, 982, 993 | ✓ | Used. |
| Paah image (Asa di Var) applied to Amrit Sanchar | Ang 468 ✓. In the verse the mordant is ਸਰਮੁ and the vat is ਭੈ (an inner discipline). Mahan Kosh s.v. ਪਾਹੁਲ derives *pāhul* from *pāh* | Paper uses the image but flags the ceremony reading as later and interpretive. |
| Pre-1699 charan pahul | ✓ Bhai Gurdas Var 1.23; Mahan Kosh s.v. ਚਰਣਾਮ੍ਰਿਤ ("ਨੌ ਸਤਿਗੁਰਾਂ ਵੇਲੇ…") | Used. Koer Singh's *Gurbilas* (cited by the lecture with page numbers) was not consulted, so it is not cited. |
| Puranic churning myth | ✓ KPS p. 72, which adds that it "has no connection with Gurmat" | Used with that caveat. |
| Historical sources on 1699 (Suraj Prakash, Panth Prakash, Prachin Panth Prakash) | ✓ quoted in KPS pp. 75–79 | Cited as quoted in KPS, and labelled later tradition. |
| "1699 one of the most documented events" | Not supported. Dhavan 2011: the earliest narratives conflict. Fenech 2021: "meagre" scholarship on the Five | Replaced. |
| Guru Gobind Singh taking amrit from the five | Tradition. Earliest checked form: Bhai Gurdas Singh, Var 41.1 "ਆਪੇ ਗੁਰੁ ਚੇਲਾ" | Stated as tradition. |
| SRM procedure (bata, banis, chulle, parents, kurahits) | ✓ SRM pp. 17–18. Benti Chaupai ends at ਦੁਸਟ ਦੋਖ ਤੇ ਲੇਹੁ ਬਚਾਈ (Dasam panna 1388) | Used. |
| Sarabloh Granth section | Authorship disputed; SRM requires only the iron bowl | Not built on. |
| *Ammrit Kee Hain* "by Bhai Randhir Singh" | Kartar Singh's record of conversations. 1st ed. notice by Nahar Singh Giani, 10 April 1938; 2nd ed. 1975 (Balbir Singh) | Attributed correctly; the "only from the Guru's house" quote is dated 1938. |
| Lecture citations of Oberoi, Mandair, Nikky Singh, Kapur Singh, Mann, Pashaura Singh | Not checked against texts | Not cited. |

Academic sources, confirmed through Crossref and OpenAlex. Claims are limited to what each abstract states:
- Grewal 2020, doi 10.1093/oso/9780199494941.003.0007, pp. 127–150
- Dhavan 2011, doi 10.1093/acprof:oso/9780199756551.003.0002, pp. 23–46
- Fenech 2021, doi 10.1093/oso/9780197532843.003.0001, pp. 1–32
- Myrvold 2016, doi 10.21313/hawaii/9780824855680.003.0006

Historical sources: Bhai Gurdas (Var 1.23); Bhai Gurdas Singh (Var 41); Mahan Kosh (1930); SGPC Rehat Maryada (1945); *Ammrit Kee Hain* (1938/1975); *Katha Praman Sagar* (2010) for the Suraj Prakash and Panth Prakash passages.

## The Taste of the Name (Ras): `app/blog/the-taste-of-the-name`

Lecture: "ਰਸ: The Compounding Sweetness of Naam and Kirtan". Every Gurbani and Bhai Gurdas line was checked against Shabad OS. I read the Mahan Kosh entries (ਰਸ, ਰਹਾਉ, ਚੂਰਾ, ਚੋਲ੍ਹਾ, ਅਲੂਣੀ, ਕੀਰਤਨ, ਸੁਰਤਿ), Mansukhani 1982 (SikhLibrary), Beant Singh's biography of Bhai Randhir Singh (SikhLibrary) and the *Sūrā* reprint of *Jot Vigās* st. 34 (SikhLibrary "keertan-shally").

| Lecture claim | Verified | Action |
|---|---|---|
| ਹਰਿ ਧਨੁ ਸੰਚਹੁ… ਏਹੁ ਨਾਨਕ ਕੀਨੋ ਚੋਲਾ, "robe", Ang 672 | Ang 672 ✓, but the text is ਸੰਚਨੁ… ਇਹੁ… **ਚੋਲੑਾ** = a rich meal or feast (Mahan Kosh s.v. ਚੋਲ੍ਹਾ) | Text and translation corrected. |
| ਅਖੰਡ ਕੀਰਤਨ ਤਿਨਿ ਭੋਜਨੁ ਚੂਰਾ, Ang 236 | ✓ (ਕੀਰਤਨੁ). ਚੂਰਾ = ਚੂਰਮਾ (Mahan Kosh) | Used. |
| ਭਲੋ ਭਲੋ ਰੇ ਕੀਰਤਨੀਆ, Ang 885 | ✓ Ramkali M5 | Used. |
| ਭਈ ਪਰਾਪਤਿ ਮਾਨੁਖ ਦੇਹੁਰੀਆ, "Gauree Sukhmani" | Ang 12 ✓, but **So Purakh / Asa M5**, not Sukhmani | Not used. |
| ਧੁਨਿ ਮਹਿ ਧਿਆਨੁ…, Ang 879 | ✓ Guru Nanak, Ramkali | Used. |
| ਧੰਨੁ ਸੁ ਰਾਗ ਸੁਰੰਗੜੇ, Ang 958 | ✓ Salok M5, Ramkali ki Var | Used. |
| ਸਾਚਾ ਨਾਮੁ ਮੇਰਾ ਆਧਾਰੋ as "the Rahao of Anand Sahib" | Ang 917 ✓, but it opens Anand pauri 4; **the Anand has no rahāu** | Corrected in text. |
| ਹਮ ਹੋਵਹ ਲਾਲੇ ਗੋਲੇ…, "Ang 731, Soohi" | **Ang 493, Gujri**, Guru Ram Das | Corrected. |
| ਗੁਰ ਸਿਖੀ ਬਾਰੀਕ ਹੈ ਸਿਲ ਚਟਣੁ ਫਿਕੀ, "Var 1.2" | **Var 9.2** | Corrected. Paper adds Var 13.14, Var 28.4 and Ang 966: the stone is said to surpass nectars, not only to be a beginner's stage. |
| ਪਵਣੁ ਗੁਰੂ… Ang 8; ਬਾਣੀ ਗੁਰੂ… Ang 982 | ✓ | Not used. |
| Pashaura Singh's "four levels of Naam" (akhri, sookhsham, vyaapak, anubhavi); Gurnam Singh quotations; Sharma 2024 (*Swar Sindhu*); Mandair on "pre-givenness"; Kapur Singh quotations; Grewal on the Sarbloh Granth; Nikky Singh quote | Not checked against the books | Not used. |
| Pr. Gurmukh Singh, *Soora* 1994/1996 (Keertan Shally: professional kirtan, sangati abhyaas, women, 1953 Delhi smagam); *Jiwan Jhalkan* 1972; Inder Mohan Singh (chardikalaa.com) | The SikhLibrary "keertan-shally" file is a different, short article (*Sūrā*, June 1995) on Bhai Sahib's literary style | Not quoted; the debate is described without quotations. |
| *Jot Vigās* "ਅੰਮ੍ਰਿਤ ਵੇਲੜਾ ਬਿਰਤੀਆਂ ਜੋੜਨੇ ਦਾ…" | ✓ st. 34 in the *Sūrā* reprint (spelling ਬਿਸਕੋਲ੍ਹਆਂ, ਮਿਸਟੋਲ੍ਹਆਂ) | Quoted as printed. Bands 327–395 of *Nirban Kirtani* not consulted, so not quoted. |
| Biography: born 1878; 16 years' imprisonment; died 1961 | ✓ Beant Singh: b. 7 July 1878; amrit 14 June 1903; released 4 Oct 1930 "after a separation of sixteen long years"; d. 16 April 1961 | Used. |
| Solitary confinement; made sarbloh karas for kirtan in prison | Beant Singh: dark cells, no speech with other prisoners. **Karas not found** | Karas omitted. |
| 31 main and 31 mixed ragas; nine chaunkis table (Sharma 2024) | Not checked | Omitted. |
| "Tenth rasa" | Mansukhani 1982, corpus p. 52: "the Gurus added the tenth rasa… Nam or Amrit rasa" | Used. |

Academic sources, confirmed through OpenAlex and Crossref. Claims are limited to what each abstract states:
- Baldeep Singh 2011, doi 10.1080/17448727.2011.637382
- Bhogal 2016, doi 10.1080/17448727.2016.1147183
- Bhogal 2026, doi 10.1093/mts/mtag048
- Khalsa 2012, doi 10.1080/17448727.2012.720751
- Kaur 2024, doi 10.1093/oso/9780197566237.003.0015
- Kaur 2026, doi 10.1093/oso/9780197538982.003.0002
- Pearce et al. 2015, doi 10.1098/rsos.150221
- Tarr et al. 2014, doi 10.3389/fpsyg.2014.01096
- Pereira et al. 2011, doi 10.1371/journal.pone.0027241

Historical sources: Bhai Gurdas; Mahan Kosh (1930); Mansukhani (1982); Beant Singh (1978/2012); *Jot Vigās* (via *Sūrā*, 1995); *Ammrit Kee Hain*.

## The Pen and the Grace (Karam): `app/blog/the-pen-and-the-grace`

Lecture: "ਗੁਰਮਤਿ ਕਰਮ ਫ਼ਲਸਫ਼ਾ" (Gurmat Karam Philosophy). Every Gurbani, Dasam Granth and Bhai Gurdas line was checked against Shabad OS. I read the karam chapter of *Katha Praman Sagar* (pp. 55–71), the Mahan Kosh entries (ਕਰਮ, ਕਰਮੁ, ਕਰਮਖੰਡ, ਹੁਕਮ, ਪ੍ਰਾਰਬਧ, ਸੰਚਿਤ, ਗੁਲਾਬਸਿੰਘ) and Raghbir Singh's 1971 Panjab University thesis (SikhLibrary "concepts-of-karma-and-transmigration…").

| Lecture claim | Verified | Action |
|---|---|---|
| ਕਰਮ ਕਰਤ ਹੋਵੈ ਨਿਹਕਰਮ, Ang 278 | **Ang 274** (Sukhmani) | Corrected. |
| ਕਰਮੀ ਸਤਿਗੁਰੁ ਭੇਟੀਐ, Ang 851, Guru Ram Das | Ang 851 ✓, but **Guru Amar Das**, salok in Bilaval ki Var | Corrected. |
| ਨਾਨਕ ਸਤਿਗੁਰੁ ਸੇਵਿ… ਕਰਾਮੁ, Ang 851 | **Ang 1248, Guru Amar Das, Sarang** (ਜਿਨੑ ਪੂਰਬਿ) | Not used. |
| ਕਰਮ ਧਰਮ ਪਾਖੰਡ…, Ang 150 | **Ang 747, Suhi M5** | Corrected. |
| ਤੀਰਥ ਨਾਇ ਨ ਉਤਰਸਿ ਮੈਲੁ, Ang 770 (KPS: 687) | **Ang 890, Ramkali M5** | Corrected. |
| ਕਰਮ ਭੂਮਿ ਮਹਿ ਬੋਅਹੁ ਨਾਮੁ, Ang 1168 | **Ang 176, Gauri M5** | Corrected. |
| ਕਰਮ ਪੇੜੁ…, Ang 1198 | **Ang 1168, Basant M1**; text ਕਰਮ ਪੇਡੁ ਸਾਖਾ ਹਰੀ ਧਰਮੁ ਫੁਲੁ ਫਲੁ ਗਿਆਨੁ | Corrected. |
| ਗੁਰਮੁਖਿ ਜਾਤਾ ਕਰਮਿ ਬਿਧਾਤਾ, Ang 1048 (KPS: 1044) | **Ang 1054, Maru, Guru Amar Das** | Corrected. |
| ਮੁਸਨ ਪ੍ਰੇਮ ਪਿਰੰਮ ਕੈ…, Ang 1348 | **Ang 1364, Chaubole M5**; text ਮੂਸਨ | Corrected. |
| ਨਾਨਕ ਹੁਕਮੀ ਲਿਖੀਐ ਲੇਖੁ, Ang 433 | **Ang 466**, Asa ki Var | Corrected. |
| ਹੁਕਮੀ ਲਿਖੈ ਸਿਰਿ ਲੇਖੁ ਵਿਟਹੁ ਕਲਮ…, Ang 1280 | Ang 1280 ✓; text **ਵਿਣੁ ਕਲਮ** | Corrected. |
| ਹੁਕਮੁ ਸਾਜਿ ਹੁਕਮੈ ਵਿਚਿ ਰਖੈ…, Ang 1243, "M4" | Ang 1243 ✓, but **Guru Angad** (salok in Sarang ki Var M4) | Corrected. |
| ਹੁਕਮਿ ਚਲਾਏ ਆਪਣੈ ਕਰਮੀ ਵਹੈ ਕਲਾਮ, Ang 1241, "M3" | Ang 1241 ✓, **Guru Nanak** | Corrected. |
| ਲੇਖੁ ਨ ਮਿਟਈ ਹੇ ਸਖੀ, Ang 931 | **Ang 937**, Dakhani Oankar | Corrected. |
| Paras tuk ਲੋਹਾ ਪਾਰਸਿ ਛੇਟੀਐ…, Ang 1248 | **Ang 1245, Guru Ram Das**; text ਲੋਹਾ ਪਾਰਸਿ ਭੇਟੀਐ | Corrected. |
| ਕਰਮਾ ਉਪਰਿ ਨਿਬੜੈ (KPS: Ang 151) | **Ang 157** | Noted in text; line not quoted. |
| ਜੋ ਉਪਜਿਓ ਸੋ ਬਿਨਸਿ ਹੈ (KPS: Ang 1428) | **Ang 1429**, Guru Tegh Bahadur | Corrected. |
| Angs 433, 730, 268, 78, 308, 635, 8, 1, 261, 1195 (Ramanand), 466, 1115, 1014, 134, 277, 870 (Kabir), 787, 262, 1138, 948 | ✓ (1014 text ਪੂਰਬ) | Used where relevant. |
| Bhai Gurdas: *karam jog dehee kare…* and *hukamai andari sabhu ko mannai hukamu…*, "Vaar 3" | **Vār 1, pauris 12–13** | Corrected (pauri 13 quoted). |
| Bhai Gurdas: *hukamai andar sabh ko kudarat kis dee…*, "Vaar 24, Pauri 1" | **Vār 24, pauri 4** | Corrected. |
| Dasam Granth ਸਾਧ ਕਰਮ ਜੋ ਪੁਰਖ ਕਮਾਵੈ…, "Bachitar Natak, adhyay 1" | Bachittar Natak, **panna 48**; text ਜੇ…ਕਰਹੀਂ…ਤਿਨ ਕੋ | Paraphrased with panna. |
| Dasam "ਜੋ ਕਿਛੁ ਲੇਖੁ ਲਿਖਿਓ ਬਿਧਨਾ" (KPS p. 58) | Panna 716, Swayya (Khalsa Mahima); KPS text garbled | Not used. |
| Nine meanings of ਕਰਮ (KPS p. 55) | ✓ KPS pp. 55–56 | Figure 1, Angs corrected. |
| Moksh Panth couplet (Pandit Gulab Singh) | ✓ as quoted in KPS p. 57; Mahan Kosh s.v. ਗੁਲਾਬਸਿੰਘ: Nirmala scholar, *Mokshpanth* S. 1835. Not checked in an edition of the work | Quoted as KPS's witness, with caveat. |
| Clay pot and quiver images, Suraj "Rut 5, Ang 41" | ✓ KPS pp. 62–65 citing *Suraj* rut 5, ansu 41 (Bhai Daya Singh answers the Khalsa) | Quiver used. |
| Three fruits of prarabdh (jati, ayu, bhog) | ✓ KPS p. 65 | Used. |
| "The King from Kalianna" sakhi | KPS pp. 60–62 (*Suraj* ras 2, ansu 33–34): **Bhai Kalyana** brought the **raja of Suket (Hari Sen)** to Guru Arjan | Corrected. |
| Sulakhni sakhi, Suraj "Rut 6, Ang 29" | KPS pp. 69–71: Guru Hargobind, *Suraj* **ras 6, ansu 54**; Santokh Singh names her **Desan**, Gian Singh Sulakhni; second version with Guru Gobind Singh, *Suraj* ain 1, ansu 21 | Corrected, both names given. |
| Bhai Randhir Singh, *Gurmat Adhyatm Karam Falsafi* (page cites throughout) | Book not in the corpus; not checked | Not used. |
| Kapur Singh, *Parasaraprasna*; Mandair 2009, 2022; Pashaura Singh 2000, 2006; Nikky-Guninder Kaur Singh 1993, 1995, 2011; Kamalroop Singh's Sarbloh Granth translation; Sarbloh authorship debate (via Wikipedia) | Not checked page by page | Not used. |
| Jodh Singh, *Vārān Bhāī Gurdās* | Not checked | Lines cited from Shabad OS instead. |

Academic sources, confirmed through OpenAlex and Crossref. Claims are limited to what each abstract states:
- Horowitz 2007, USF thesis, https://digitalcommons.usf.edu/etd/2223 (degree level not confirmed; cited as "graduate thesis")
- Keshav Singh 2021, *The Monist*, doi 10.1093/monist/onab003
- Keshav Singh 2026, *Sikh Ethics*, doi 10.1017/9781009452311
- Pashaura Singh 1999/2013, in Hinnells & Porter (eds), *Religion, Health and Suffering*, doi 10.4324/9780203039243-10 (editors confirmed from reviews: doi 10.1017/s1356186302380155)

Historical sources: Bhai Gurdas; Mahan Kosh (1930); *Gur Pratap Suraj* (1843) via KPS; Sher Singh 1938 SOAS thesis, doi 10.25501/soas.00029631 (abstract only); Raghbir Singh 1971 Panjab University thesis (SikhLibrary; pp. 97, 102–103 read).
