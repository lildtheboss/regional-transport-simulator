# French tutoring game · handoff.md

## Claude’s standing instructions

Keep this file at the project root. From now on, read only this file for project history and session continuity. Open the specific game code, lesson data, and tests needed for the current task. Keep all decisions and progress in this same file. At the end of **every session**, including a partial or blocked session, update it in place before signing off. Keep the teaching requirements, replace outdated status, and leave one concrete starting point for the next session. A fresh Claude session should be able to resume from this file alone.

## Current checkpoint · December 10, 2026 · build 2.12.0 (HTML + Android)

Repo `lildtheboss/regional-transport-simulator`, branch `ccr-60121f5d-esh8sw` (push only there; no PRs unless asked). Builds: `python3 tools/build-single.py && bash tools/build-apk.sh` → `dist/mon-petit-quartier.html`, `dist/mon-petit-quartier.apk`. Release routine: bump `ARA.VERSION` + changelog (fr/en) at the top of `js/core/version.js`, bump `CACHE` in `sw.js`, add new files to `index.html` and to `FILES` in `sw.js`. Never commit `android/release.keystore`.

**Done this session (2.12.0): « Raconte la suite » (Tell what happened next), K–3, with the bank and progression engine.**

- How an ordinary lesson runs (traced): profile grade → settings (`read`, `speak`, `vocab`, `numMax`; Tutor › Levels can override for today or the profile) → `ST.effective` → `makeApi` in `js/ui/lesson.js` (gives the activity `api.s`, `api.set.speak`, `save`, `next`, `complete`, `wrong`) → `ARA.acts[step.type].render` → answer feedback (`W.toast`, `W.roundLock`, two tries `W.TRIES`) → tutor drawer marks → `ST.logObs` / `ST.awardStar` / coins. Lessons are built in `content/lessons/*.js` via `CUR.addUnit`; later scripts weave steps in (`ARA.reading.weave`, `content/expression.js`, and now `ARA.parler.weaveAll()` in `content/parler.js`).
- Engine `js/engine/parler.js` (`ARA.parler`): banks of up to 20 items per lesson per grade (grade = the child’s **Speaking level**, so a tutor-selected level is honoured). Memory per student › lesson › grade in `s.parler[lesson][g] = { step, seen, last, wins, revisit, hist, top }`, saved with the profile (survives reloads and sessions). `P.pick` / `P.mark` implement the rules below. `P.weave` puts one speaking step (`type: 'parler'`, id `parler`, 6 min, core) after each mission’s first story picture, on the full and short routes, taking the minutes from the longest activities (missions stay 45–75 min). Banks rotate per mission once there are several.
- Activity `js/activities/parler.js` (`ACT.parler`): ★ items are checked on screen (choose a strip, or touch clothes in the order heard and the doll gets dressed): right first time = independent, right after a miss = with help, two misses = answer shown + miss. Other items are spoken: the child sees the scene/cards, the frame when supported, and « Parle avec ton tuteur ou ta tutrice. ». The drawer shows Say / Then reveal / step / why this prompt / success criterion / model + alternatives / hint fr+en / coverage, three marks **Independent · With help · Try again** (replacing the general marks for this step), « Reveal the new information » (★★★★), round length 3/4/6, and « Start n★ ». Oral marks are logged with `ST.logObs` (mark, `parler: {lesson, id, step, support}`), stars and coins as before. A round is 4 turns by default; when it ends the step is done and « Encore » starts a new round (« On révise » when the bank is used up).
- Content `content/parler.js`: bank `suite`, 80 items (20 per grade, 4 per step), IDs `suite-k1a … suite-k5d`, `suite-g1-1a … suite-g3-5d`. Fields: id, step, kind (= the context, used to make revisits a different context), prompt (child, French), say, model, alt, crit, hint {fr, en}, frame (★★), show, choose/order (★), reveal (★★★★). K: two actions + « et puis » (action pictograms). G1: « d’abord, puis, enfin » directing the doll, then a fruit salad, a route in the park, feeding the dog, my morning. G2: « parce que, mais, donc » with weather choices, a picnic, the shelter, the party, the market, the park. G3: « pendant que, pourtant, finalement » with story strips, then « what if » changes (★★★★) and new scenes (★★★★★).
- Art `js/art/actions.js`: 13 action pictograms (`A.action`: sauter, danser, tourner, taper, marcher, courir, chanter, manger, boire, dormir, lire, dessiner, nager) and weather icons (`A.wxIcon`).

**Progression rules as implemented (changes from the starting rules explained):**
- Unseen first, then least seen, then seen longest ago; never twice in one round.
- Two independent successes on *different* prompts at the current step → next step. Two at ★★★★★ → « top step mastered » (stays at ★★★★★).
- With help → a different prompt at the same step, support « less » (tutor note: wait, point to one picture only). Help does not count toward advancing.
- Try again (or two misses on a ★ tap) → one step lower with support « more » (frame + numbered cues), and the missed step is queued as a revisit: served in a later turn or a later session, with a prompt of a different `kind` (context). Kept across sessions until served.
- A step with no unused prompt left in the round → the step below, else above (« adjacent »); nothing left → the round ends as « exhausted » and offers a review round (oldest seen first).
- Tutor overrides: Speaking level (switches bank), « Start n★ » (sets the step, clears wins), round length.

**Bank coverage (items per step ★/★★/★★★/★★★★/★★★★★):**

| Lesson | K | G1 | G2 | G3 |
|---|---|---|---|---|
| Raconte la suite (`suite`) | 4/4/4/4/4 = 20 | 4/4/4/4/4 = 20 | 4/4/4/4/4 = 20 | 4/4/4/4/4 = 20 |
| Find out what you need | — | — | — | — |
| Say it for the situation | — | — | — | — |
| Existing mission topics | not on banks yet (their own generators + reading ladders) | | | |

PGCPS: no new standard recorded as verified; the alignment table from 2.10 is unchanged and still needs a checked mapping for the speaking lessons.

**Changed paths (2.12.0):** new `js/art/actions.js`, `js/engine/parler.js`, `js/activities/parler.js`, `content/parler.js`, `tests/e2e-parler.js`, `handoff.md`; edited `index.html`, `sw.js` (cache v38), `js/ui/lesson.js` (drawer: activity-owned marks, « Start n★ »), `css/app.css` (`.parler`, `.pl-*`), `js/core/version.js`, `tests/content-check.js` (bank + picker checks), `tests/run-all.sh`, `dist/mon-petit-quartier.html`, `dist/mon-petit-quartier.apk`.

**Tests and results:** all pass. `node tests/content-check.js` 82,790 checks, 0 failures (includes the bank checks: unique IDs, ≤20 per grade, 4 per step, ≥2 contexts per step, complete prompts/criteria/hints, frames at ★★, reveals at ★★★★, pictures exist, no repeated task or model; and the picker: fresh student, same prompt twice ≠ two wins, with help, miss → scaffold → revisit in another context, revisit carried to the next session, replay brings unseen prompts, oldest-seen when all seen, adjacent step, exhausted round, review round, short bank, 60 random rounds without a duplicate). New `tests/e2e-parler.js` 29/29 (same lesson at K and G3, independent / with help / miss and the next prompt, drawer marks, round end + Encore, reload, replay, Start 3★, round length, Speaking level → G1 bank, doll order). Browser suite: lessons (no page errors), workflows 61, layout OK, parcours 73 (session plan now 11 steps, still 60 min), android-bridge 10, visual-math 6, course 48, update 16, lune 97, blocs 31, basket 11, moncoin 27, fair 44, pictures 7, reading 112, math 141, tries 15, math-units 151, skills 20, quests 20, expression 35, continuity 28, polish 26, safety 19, feedback 90, recall 393, g3-reading 35, quiz-tailored 8. Built single-file HTML (`dist/`) passed parler 29, lessons, polish 26, android-bridge 10, tries 15, reading 112, moncoin 27. Note: run the e2e files one by one or with a long timeout; the whole suite takes more than 10 minutes.

**Still needs a device:** the APK was built but not installed on an Android tablet this session: check that the speaking step launches, the drawer marks record, and the doll/order taps work by touch. Not done: a native-speaker read of the 80 items (an automated French review and a manual pass were done).

**Outstanding:** the other two speaking lessons (« Find out what you need », « Say it for the situation ») need their 3 × 80 items (add a bank with `P.add` in a new content file; the rotation then alternates lessons per mission); existing mission topics are not yet on the 20-item bank structure; PGCPS mapping unverified.

**Start here next session.** Write bank `cherche` (« Find out what you need », interrogatives) in a new `content/parler-cherche.js` with `P.add({...})`, 20 items per grade following the grade table (K « Où est le chat ? » / « Ici ! » with a hidden card; G1 qui/où/quand info gaps; G2 pourquoi/comment/combien de picnic planning; G3 quel/quelle/quels/quelles + est-ce que with an unscripted follow-up). Reuse `content/parler.js` as the template and extend the bank checks in `tests/content-check.js` (section « SPEAKING BANKS », written for `suite`: loop them over `P.lessons`), then run it and `node tests/e2e-parler.js`.

## What students should learn to say

Build three recurring speaking lessons into the curriculum. Give each a real reason to speak. Reuse animals, clothes, food, colors, numbers, and familiar verbs in new exchanges. Introduce words as usable phrases with an example of when to say them.

| Grade | Tell what happened next · transitions | Find out what you need · interrogatives | Say it for the situation · everyday French and agreement |
|---|---|---|---|
| K | Act out two actions, then join them with *et puis*. Model *Je saute et puis je danse.* | Hide an animal. The child asks *Où est le chat ?* The tutor moves it and the child answers *Ici !* | Ask for a card using *Un chat, s’il te plaît* or *Une robe, s’il te plaît*. Learn each noun with its article. Use *merci* when receiving it. |
| 1 | Use *d’abord, puis, enfin* to tell a partner how to dress a doll. Change the order and have the partner follow the new directions. | Use *qui, où, quand* to find out a person, place, or time. Swap roles so the child asks the question that gets the missing clue. | Describe a named speaker getting ready. Léa says *Je suis prête*. Hugo says *Je suis prêt*. Ask a classmate *Et toi ?* Practice *s’il vous plaît* when addressing an adult politely. |
| 2 | Use *parce que, mais, donc* to explain a choice or result. Ask why a character takes a coat. Accept *Il prend son manteau parce qu’il fait froid.* | Use *pourquoi, comment, combien de* to plan a picnic. Ask for missing information, listen to the answer, then make a decision using it. | Ask for help finding *un sac vert* or *une veste verte*. Transfer the color to a different noun. Use *J’ai froid* to explain why a character needs the jacket. The phrase works for any speaker. |
| 3 | Retell a short scene using *pendant que, pourtant, finalement*. Change one fact and have the child explain how it changes the ending. | Ask a precise question with *quel, quelle, quels, quelles* or *est-ce que*, then ask an unscripted follow-up. Example: *Quelles chaussures est-ce que tu préfères ? Pourquoi ?* | Role-play finding lost property. Ask *À qui est cette écharpe ?* Describe two possibilities (*une écharpe grise*, *des gants gris*) and clarify which belongs to whom. |

Teach the reason for each form. In *Je suis content/contente*, the adjective describes the speaker. In *Elle porte un pull bleu*, *bleu* describes *pull*, regardless of who wears it. In *J’ai faim*, everyone uses the same expression. In *mon sac / ma veste*, the noun determines the possessive form. Introduce *mon écharpe* later to teach the vowel exception. Choose characters with stated names and roles when a specific form matters. For personal responses, accept the form the child uses for themself. Use print or an explicit choice to assess spelling distinctions that sound identical in speech.

## How an ordinary lesson should play

1. Give one speaking goal, a meaningful scene, and a short tutor model. For K, begin with 2–3 new words, 2–4 visible choices, picture cards, and time to respond. Keep the larger bank behind the scenes.
2. Read a clue, caption, or line of dialogue as part of solving the task. Preserve the independent Reading level and its vowel, syllable, and optional translation supports. Keep reading integrated throughout play. Use French answer choices directly and retire any “J’ai lu” or “Je choisis” gate.
3. Move from a supported attempt to an independent turn. The tutor does the talking and listening. Leave audio and microphone scoring off. For open speech, give the tutor a private model, acceptable alternatives, and three quick marks: independent, with help, or try again. A correct tap demonstrates recognition. Record spoken production when the tutor hears it.
4. Give the next line a consequence. If the student asks *Où est le lapin ?*, the tutor reveals a location. The student uses that information to direct the tutor to the right picture. Switch roles and change the hiding place. Finish with a fresh scene where the student can use the same skill independently.

## Question bank and progression

Support **up to 20 stored questions for each lesson at each grade**. A lesson available at all four grades can hold four separate banks of 20. Populate the three new speaking lessons with 20 reviewed questions per grade. Bring existing lessons onto the same structure, recording actual coverage in this file as work proceeds. Keep the round length separate from bank capacity so a tutor can play a shorter lesson.

For a full bank, write four distinct prompts at each of five difficulty steps. Within the selected grade, progress from ★ understanding a model, through ★★ completing a supported phrase, ★★★ saying or asking independently, ★★★★ responding to a partner’s new information, and ★★★★★ transferring the skill to a new scene. Scale the expected language using the grade table. A kindergarten transfer can be two actions and *et puis*. A third grader can explain a changed sequence and answer a follow-up. These speaking steps complement the existing reading ladders.

For example, in grade 2 a child might first hear two reasons and point to the one that fits a rainy picture. Later, show two items to pack and ask *Que prends-tu ? Pourquoi ?* Accept any plausible choice with a fitting reason. At the top step, the tutor reveals *Maintenant, il fait beau*. The child revises the choice and explains it without the frame. Shuffling the same answers or changing only an animal’s name does not count as another authored question.

Give each item a stable ID, grade, lesson, skill, star step, prompt, task type, expected response or oral success criterion, and hint. Reuse the game’s existing equivalents. Mix picture prompts, information gaps, role reversals, sequencing, explanations, and short dialogues. Keep sample answers and teaching notes in tutor view. Carry the requested PGCPS French immersion and math alignment forward. Record a verified standard only when the mapping has actually been checked.

Draw unseen eligible items first. Remember exposure per student, grade, and lesson across sessions. Keep each round free of accidental duplicates. Advance after two independent successes on distinct prompts at the current step. After a supported answer, give a different prompt at that step with less support. After a miss, scaffold the same skill and revisit it later in a new context. When a tier runs out, use a suitable adjacent item or end the round and offer intentional review. Retain progress for returning players and honor tutor-selected levels. Explain any change to these starting progression rules in the checkpoint.

## Completion checks and session close

- Launch the same lesson at K and grade 3. Verify a different communicative demand and different language at each grade. Play through an independent success, a supported answer, and a miss. Verify the next prompt and its difficulty in each case.
- Validate unique IDs, a maximum of 20 items per grade per lesson, complete hints and success criteria, and actual coverage by lesson, grade, and step. Test a short bank, a full bank, an exhausted bank, and a returning student. Check that replaying a lesson surfaces fresh questions.
- Review French in context, including articles, agreement, elision, question forms, and valid alternate answers. Verify that the real lesson launches, displays, and records oral turns in the HTML and Android builds. Record exactly which checks ran and which still need a device.
- Before closing **every session**, refresh the current checkpoint with the date and build, completed work, exact changed paths, bank coverage, tests and results, outstanding issues or decisions, and the next concrete action. Keep this as the single handoff.
