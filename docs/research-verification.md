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
