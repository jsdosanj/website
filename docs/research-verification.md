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
