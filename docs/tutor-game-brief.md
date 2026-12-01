# Build brief: “Mon parcours” — the tutor’s own French game (A1 → C2)

**For:** Astra (implementer) · **Repo:** this one · **Branch to start from:** `ccr-60121f5d-esh8sw`
**Owner’s request, in their words:** “When I hit Tutor I want to also play games and have lessons just like the kids, just higher level, from A1.” (They wrote “A1 – C4”; CEFR ends at **C2**. Build A1–C2, plus an optional **C2+** bonus world. Confirm with the owner.)

## 1. What to build, in one paragraph

Turn the existing hidden “Atelier du tuteur” into a full game for the adult tutor. It should mirror the children’s game: a map of places, a 4-mission unit per place, the same activity engine, tycoon progression (coins, XP, upgradable shops), spaced-repetition **Révision**, and a progress report. The content is graded by CEFR (A1, A2, B1, B2, C1, C2), and **guided practice in English** is allowed and expected. The children’s experience must not change.

## 2. Non-negotiables (carried over from the kids’ app)

- **Offline, local, free:** no accounts, servers, API keys or AI calls. Data lives in `localStorage` and in the JSON backup. It must still build into the single file `dist/mon-petit-quartier.html` (`python3 tools/build-single.py`).
- **No audio and no microphone** unless the owner explicitly changes this (see open questions). Speaking practice is self-rated: “I said it aloud: easy / hard / couldn’t”.
- **Accurate French only:** never assemble French from unverified fragments. Every generated sentence comes from `content/lexicon.js` forms, `js/core/french.js` and `js/core/conjugate.js`. Authored texts are written in full. Add tests for every new grammar rule (see §9).
- **No auto-advance, no countdowns**, large touch targets, works on Galaxy tablet / S24+ / laptop, portrait and landscape.
- **Kids are untouched:** the tutor must not appear in the student list, the class progress grid, or the kids’ rewards and backups per student.

## 3. Entry point and navigation

- Home → **Tutor ⚙** → a large first button: **🎓 Mon parcours (A1–C2)**, above the existing tabs. Remove the “Show the Atelier” checkbox requirement for this button; keep that checkbox only for the old Atelier tab, or merge the old Atelier into the new game (preferred: Atelier topics become lessons, §5).
- *Mon parcours* has its own home: level badge (CEFR + game level), XP bar, coins, “Continuer”, “Ma ville” (map), “🔁 Révision”, “📊 Mon progrès”, and “Test de niveau”.
- The tutor’s data is a **single hidden profile**: `db.tutor.learner`, the same shape as a student record (`js/core/store.js` → `ST.newStudent`), so `js/engine/progress.js` (mastery, coins, XP, stations, income) and `js/engine/review.js` work unchanged. Do **not** put it in `db.order`. Add a `ST.tutorLearner()` accessor and make the lesson player use “the current learner” instead of `ST.active()` while in tutor mode (one switch: `UI.mode = 'kid' | 'tutor'`).

## 4. The world (“La ville”)

One place per CEFR level, each with a 4-mission unit and four tycoon stations (data shaped like `content/tycoon.js`):

| Level | Place | Story thread | Stations (examples) |
|---|---|---|---|
| A1 | Le café de la gare | Arriving in a French-speaking town, ordering, introducing yourself | Le comptoir, La terrasse, La vitrine à pâtisseries, La machine à café |
| A2 | L’appartement | Settling in: renting, neighbours, routines, describing the past weekend | Le salon, La cuisine, Le balcon, La boîte aux lettres |
| B1 | Le bureau / l’école | Work and the classroom: emails, plans, problems, opinions | L’accueil, La salle de réunion, La photocopieuse, Le tableau |
| B2 | La médiathèque & le journal local | Media: articles, debates, hypotheses, nuance | Les rayonnages, La salle de presse, Le studio, Les archives |
| C1 | Le théâtre municipal | Culture and argument: reviews, formal letters, register | La scène, Les coulisses, La billetterie, Le foyer |
| C2 | La maison d’édition | Literature and style: literary tenses, rhetoric, idiom, editing | Le bureau d’édition, L’imprimerie, La librairie, Le salon du livre |
| C2+ (optional) | L’Académie | Mastery challenges: mixed, timed-free “boss” missions | — |

Reuse `js/art/scenes.js` (add backgrounds: `cafe`, `appart`, `bureau`, `mediatheque`, `theatre`, `edition`) and the existing characters, now as adults the tutor talks to (Madame Lila, Monsieur Karim, Léo, Mamie Jo, Monsieur Paul…).

## 5. Curriculum: 6 levels × 4 missions = 24 adult lessons (+ optional C2+)

Same four purposes per unit as the kids’ units (`discover`, `task`, `read`, `create`). Each lesson defines everything the kids’ lessons do (see any file in `content/lessons/`): `title`, `mission {fr,en}`, `story`, a **can-do statement** (CEFR descriptor, paraphrased; replaces `speaking`), `grammar` focus, `vocab` theme, `reading` text type, `endCheck`, `steps`, `short`, `extensions`.

| Level | Grammar focus (by mission) | Vocabulary themes | Reading / writing |
|---|---|---|---|
| **A1** | être/avoir/-er présent · articles & gender · negation ne…pas · questions (est-ce que, inversion simple) | greetings, café, numbers & prices, family, time | menu, ticket, short profile; write a self-introduction |
| **A2** | passé composé avoir/être · imparfait (intro) · futur proche / passé récent · pronoms COD/COI (le, la, lui) | home, routines, shopping, weather, transport | ads, text messages, a postcard; write about your weekend |
| **B1** | passé composé vs imparfait · futur simple · conditionnel présent · relatives qui/que/où · pronominal verbs | work, school, health, travel problems | emails, notices, a short story; write a formal email |
| **B2** | subjonctif présent (triggers) · si-clauses (3 types) · plus-que-parfait · passive voice · y / en · reported speech | media, environment, society | news articles, opinion pieces; write an argued paragraph |
| **C1** | subjonctif passé · concession (bien que, quoique) · participe présent/gérondif · relatives dont/lequel · nominalisation | culture, law/administration, abstract ideas | reviews, formal letters, essays; register changes |
| **C2** | passé simple & passé antérieur (reading) · imparfait du subjonctif (recognition) · stylistic inversion · ne explétif · idioms | literature, rhetoric, nuance | literary excerpts, editing a text for style; write a pastiche |

Map the existing `content/grammar-atelier.js` topics into these lessons; keep its explanations as the “Leçon” pages.

## 6. Guided practice with English (the key new feature)

Each grammar point runs a **scaffold ladder**. The learner moves down a rung automatically on success and up a rung after two misses, and can always tap “Aide”.

1. **Explain (English):** a short rule with French examples and English glosses (from the topic text).
2. **Worked example:** an animated step-through, e.g. *imparfait of finir with nous* → “nous **finiss**ons → drop **-ons** → finiss- → add **-ions** → **nous finissions**”. Generate the steps from `conjugate.js` (expose `CJ.steps(inf, tense, i)` returning stem → ending → result, with the irregular-stem explanation when relevant).
3. **Guided item:** the question with hints revealed one at a time (“Which auxiliary?” → “Participle?” → “Agreement?”).
4. **Independent item:** no hints; English appears only in feedback.
5. **Transfer:** English → French translation or a short production task.

Feedback is always: ✓/✗ + the correct form + **a one-line English reason** + the relevant table row.

## 7. Activity types

**Reuse** (already in `js/activities/`): `pick` (incl. scene/person options), `questions` (literal / inference / evidence / vrai-faux / who), `sequence`, `build` (word tiles), `sort` (e.g. sort verbs by auxiliary, sentences by tense), `create` (book / list / postcard, used for writing tasks), `route`, `story`, `speak` (switch to the self-rating variant in tutor mode).

**New** (add to `js/activities/`, register in `ARA.acts`, and add tutor defaults in `js/engine/curriculum.js`):

| Type | What it does | Checking |
|---|---|---|
| `conj` | Typed conjugation with accent keypad (move from `js/ui/atelier.js`) | `CJ.check` (normalised apostrophes, accepted variants) |
| `cloze` | Fill-in-the-blank in a sentence or paragraph; choice or typed | authored answer + `alts` list |
| `translate` | English → French: tiles at lower rungs, typed at higher rungs | list of accepted French versions; normalise case, spaces, apostrophes and punctuation; show the closest accepted version |
| `transform` | Rewrite a sentence (present → passé composé; active → passive; direct → reported) | engine-generated for conjugation-only transforms; authored otherwise |
| `errorhunt` | Tap the incorrect word in a sentence, then choose the fix | authored |
| `dialogue` | Choose (or build) the next line in a conversation; register-sensitive at B2+ | authored |
| `guided` | Runs the scaffold ladder of §6 for one grammar point | engine + authored |
| `speakself` | Shows a prompt; the learner says it aloud and self-rates; a model answer is revealed after rating | self-rating only (counts as speaking data, separate from on-screen accuracy) |

Do not grade open writing automatically. `create`-type writing is self-checked against a model answer and a checklist (“used 2 connectors”, “used the subjunctive after *il faut que*”).

## 8. Progress, review and levels

- **Mastery keys** (reuse `PR.record`): `tense:<t>`, `verb:<inf>`, `gram:<topicId>`, `vocab:<theme>:<word>`, `skill:<reading|writing|speaking|translation>`, `cefr:<A1..C2>`. Add these key families to `PR.areaOf` / `PR.label` for the tutor report.
- **My progress** (extend `UI.screens.myProgress`): per CEFR level and per grammar point, Needs work / Getting there / Solid; weakest verbs; can-do checklist ticked by end checks; on-screen accuracy and self-rated speaking kept separate.
- **Révision:** extend `js/engine/review.js` with builders for `tense:`, `verb:`, `gram:` and `vocab:` keys (picture ↔ word stays for vocabulary; conjugation and cloze for grammar). Keep the Leitner rules unchanged.
- **CEFR level-up:** a level is “validé” when (a) its 4 missions are completed, (b) ≥ 80 % of that level’s mastery items are in box ≥ 4, and (c) its end-of-level test (a short mixed mission) is passed at ≥ 80 %. Show a certificate-style celebration and unlock the next place. The tycoon cap mirrors the kids’ version (`PR.maxStation`: station levels unlock with completed missions).
- **Test de niveau** (placement): about 20 adaptive items from A1 upward; stop when two in a row are missed at a level; suggest a starting level. It is skippable and overridable.

## 9. Tests to add (keep the existing ones green)

- `tests/content-check.js`: every adult lesson has the required fields and four purposes per level; every answer index is valid; every `translate` / `cloze` item has at least one accepted answer; a reference table for each new grammar rule (pronominal verbs, negation placement, object-pronoun order, passive, subjonctif passé, passé antérieur, imparfait du subjonctif) with hand-verified expected strings; `CJ.steps` output matches `CJ.form`.
- `tests/e2e-lessons.js`: open every adult step at every rung of the ladder; no errors; no audio or microphone calls.
- `tests/e2e-workflows.js`: Tutor → Mon parcours → placement → A1 mission with a guided item → miss twice (ladder moves up) → succeed (ladder moves down) → coins / XP → shop upgrade → Révision → My progress shows a weak tense → reload keeps position → the kids’ student list and class grid do **not** contain the tutor → backup / restore includes `db.tutor.learner`.
- `tests/e2e-layout.js`: add the new screens at phone and tablet sizes; no horizontal scroll.
- Rebuild and re-run against `dist/mon-petit-quartier.html` (`APP_URL=file:///…`).

## 10. Where things are today

| Area | File(s) |
|---|---|
| Word forms, colours, positions | `content/lexicon.js` |
| Grammar helpers (agreement, elision, numbers) | `js/core/french.js` |
| Conjugation engine (61 verbs, 13 tenses / moods) | `js/core/conjugate.js` |
| Atelier topics and fill-in items | `content/grammar-atelier.js`, `js/ui/atelier.js` |
| Curriculum registry, step defaults, session summary | `js/engine/curriculum.js` |
| Mastery, coins, XP, stations | `js/engine/progress.js`, `content/tycoon.js` |
| Rosetta-style review builders | `js/engine/review.js` |
| Lesson player, tutor drawer, focus reader | `js/ui/lesson.js` |
| Home, map, shops, welcome | `js/ui/app.js` |
| Tutor settings, curriculum preview, backup | `js/ui/tutor.js` |
| Progress reports (kids, class, tutor) | `js/ui/progress.js` |
| Kids’ lessons (pattern to copy) | `content/lessons/u1-boutique.js` … `u6-fete.js` |
| Single-file build | `tools/build-single.py` → `dist/mon-petit-quartier.html` |

Suggested new files: `content/adult/a1-cafe.js` … `c2-edition.js` (registered with a `track: 'adult'` flag, or in a separate `ARA.curriculumAdult` registry so the kids’ map, curriculum preview and `nextLesson` never see them), `content/adult/tycoon-adult.js`, `js/activities/adult.js`, `js/ui/parcours.js`.

## 11. Suggested delivery order

1. Tutor learner profile + mode switch + *Mon parcours* home (no content yet).
2. New activity types `conj`, `cloze`, `translate`, `guided` + `CJ.steps`.
3. A1 unit end to end (4 missions, shops, review, progress) → show the owner.
4. A2 → C2 content, one level per pass, each with its tests.
5. Placement test, CEFR validation, C2+ (if wanted), single-file rebuild.

## 12. Open questions for the owner

1. CEFR ends at C2. Is “C4” meant as C2 plus a mastery/bonus world, or something else?
2. Should the tutor mode allow **audio** (text-to-speech pronunciation models) or a **microphone**? Currently both are banned app-wide for the children. The default in this brief is still no audio, with self-rated speaking.
3. Should the old Atelier tab be replaced by *Mon parcours* or kept as a quick-drill shortcut?
4. European French or Canadian/Québec usage where they differ (e.g. *déjeuner / dîner / souper*)? The kids’ content currently uses neutral/international forms plus a few Canadian words (*soccer*).
5. Does the tutor’s progress need its own backup file, or should it stay in the main backup? It is in the main backup today.
