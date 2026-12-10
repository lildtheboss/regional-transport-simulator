# French tutoring game · handoff.md

## Claude’s standing instructions

Keep this file at the project root. From now on, read only this file for project history and session continuity. Open the specific game code, lesson data, and tests needed for the current task. Keep all decisions and progress in this same file. At the end of **every session**, including a partial or blocked session, update it in place before signing off. Keep the teaching requirements, replace outdated status, and leave one concrete starting point for the next session. A fresh Claude session should be able to resume from this file alone.

## Current checkpoint · December 10, 2026 · build 2.13.0 (HTML + Android)

Repo `lildtheboss/regional-transport-simulator`, branch `ccr-60121f5d-esh8sw` (push only there; no PRs unless asked). Builds: `python3 tools/build-single.py && bash tools/build-apk.sh` → `dist/mon-petit-quartier.html`, `dist/mon-petit-quartier.apk`. Release routine: bump `ARA.VERSION` + changelog (fr/en) at the top of `js/core/version.js`, bump `CACHE` in `sw.js`, add new files to `index.html` and to `FILES` in `sw.js`. Never commit `android/release.keystore`.

**Done this session (2.13.0): the other two speaking lessons, each mission on the lesson that fits its story, and « Mon histoire rigolote ».**

- How the speaking step works (from 2.12, unchanged): engine `js/engine/parler.js` (`ARA.parler`, banks of ≤20 items per lesson per grade, grade = the child’s Speaking level; memory in `s.parler[lesson][g] = { step, seen, last, wins, revisit, hist, top }`), activity `js/activities/parler.js` (★ taps checked on screen; other steps spoken and marked in the drawer: Independent · With help · Try again). Progression rules below.
- New bank `cherche` « Trouve ce qu’il te faut » (Find out what you need), `content/parler-cherche.js`, 80 items, ids `cherche-k1a … cherche-g3-5d`. K: « Où est le… ? » with a hidden card, « Ici ! », the role swap. G1: qui / où / quand info gaps with word cards (sur la place, samedi, à midi…). G2: pourquoi / comment / combien de (picnic, recipe, market) and using the answer to decide. G3: quel / quelle / quels / quelles (print choice for the spelling), est-ce que, then an unscripted follow-up.
- New bank `situation` « Dis-le bien ! » (Say it for the situation), `content/parler-situation.js`, 80 items. K: un / une + « s’il te plaît », « merci ». G1: Inès « Je suis prête », Sami and Monsieur Paul « Je suis prêt », « Et toi ? » (the child’s own form is accepted), « s’il vous plaît » to adults. G2: colour agreement moved to another noun (une casquette verte → un bonnet vert, des chaussures blanches, un pull blanc / une chemise blanche), « J’ai froid ». G3: « À qui est cette… ? », lost property, gris / grise as a print choice.
- Decisions: the grade table’s Léa / Hugo became the game’s own characters (Inès, Sami, Monsieur Paul); « veste » is not in the lexicon, so casquette / écharpe / bonnet carry the colour transfer. Item `ctx` = the mission places where the prompt fits the story; the picker serves unseen prompts that match the mission’s place first (`fits`, `freshest(R, ctx)` in the engine).
- Story fit: `content/parler-map.js` maps all 33 missions to the speaking lesson that fits their story (suite 12, cherche 12, situation 9) with a line from the mission’s own character shown above the prompt (`.pl-bridge`), e.g. u1l2 « Une commande ! Pose des questions pour savoir ce qu’il faut. » (Madame Lila), u8l3 « Le spectacle va commencer ! Tout le monde est prêt ? ». The step goes right after the story picture (u8l1: after `ch2`). The drawer says « In the story: … ». Word cards (`show.words`, `.pl-word`) were added for printed answers.
- New activity « Mon histoire rigolote » (the user’s request: reading where a noun, verb or adjective is missing and the child chooses it, silly stories). Content `content/rigolo.js` (12 stories, two per mission place, four levels each by Reading level; slot specs `N(det, pool, {c, sg})`, `V('il'|'ils')`, tokens `{1}` and `{1:le}` for the second mention), activity `js/activities/rigolo.js` (`ACT.rigolo`, engine helpers on `ARA.rigolo`: `blanks`, `np`, `verb`, `pool`, `pieces`, `plain`, `options`, `scene`). K: one noun with picture cards (« une chose »). G1: + a colour adjective. G2: + a verb (cards named « un nom / un adjectif / un verbe »). G3: « trois… », des + plural agreement, plural verbs, a second noun. The noun phrase agrees (une pomme verte, trois poules blanches, des chats orange), the verb is conjugated with its subject (own table for the 13 action pictograms), a chosen word can be tapped to change it, « D’autres mots » shows more cards, the finished story gets a picture (place, character, chosen things in their colours, the action pictogram), « Dans mon carnet » saves it to « Mon carnet de reporter » (kind `rigolo`), « Une autre histoire » switches to the place’s other story. A noun with a colour blank is only offered when its picture takes the colour (`RG.colourable`), so the picture always matches the words. Woven into every mission just before the story recall (`histoire`), 5 min taken from the longest steps, not on the short route, never a gate (Continue stays open; completion counts as creative). Drawer: each choice explained (gender, agreement, il / ils), « read it aloud », and at G2–3 « name the word class ».

**Progression rules as implemented (unchanged from 2.12):** unseen first (now: unseen at the mission’s place first), then least seen, then seen longest ago, never twice in a round; two independent successes on different prompts → next step; with help → same step, different prompt, less support; try again → one step lower with more support + a revisit in another context, kept across sessions; a used-up step → adjacent step; nothing left → « exhausted » + review round; tutor overrides: Speaking level, « Start n★ », round length.

**Bank coverage (items per step ★/★★/★★★/★★★★/★★★★★):**

| Lesson | K | G1 | G2 | G3 | Missions |
|---|---|---|---|---|---|
| Raconte la suite (`suite`) | 4/4/4/4/4 = 20 | 20 | 20 | 20 | 12 |
| Trouve ce qu’il te faut (`cherche`) | 4/4/4/4/4 = 20 | 20 | 20 | 20 | 12 |
| Dis-le bien ! (`situation`) | 4/4/4/4/4 = 20 | 20 | 20 | 20 | 9 |
| Mon histoire rigolote (reading, not a bank) | 12 stories × 4 levels | | | | 33 |
| Existing mission topics | not on banks yet (their own generators + reading ladders) | | | | |

PGCPS: no new standard recorded as verified; the alignment table from 2.10 still needs a checked mapping for the speaking lessons and the new reading activity.

**Changed paths (2.13.0):** new `content/parler-cherche.js`, `content/parler-situation.js`, `content/parler-map.js`, `content/rigolo.js`, `js/activities/rigolo.js`, `tests/e2e-rigolo.js`; edited `js/engine/parler.js` (ctx-first picking, `P.MAP`, story bridge in `P.weave`), `js/activities/parler.js` (word cards, bridge line, ctx, « In the story »), `content/parler.js` (weaving moved to parler-map.js), `content/gloss-kids.js` (new words), `css/app.css` (`.pl-bridge`, `.pl-word`, larger single-picture options, `.rigolo` / `.rg-*`), `index.html`, `sw.js` (cache v39), `js/core/version.js`, `tests/content-check.js` (all banks, mission map, rigolo), `tests/e2e-parler.js` (suite mission u2l1; cherche/situation missions), `tests/e2e-parcours.js`, `tests/run-all.sh`, `handoff.md`, `dist/`.

**Tests and results:** TESTRESULTS

**Still needs a device:** install the APK on an Android tablet and check by touch: the speaking step in a cherche and a situation mission (bridge line, word cards, drawer marks), and « Mon histoire rigolote » (tap a blank, cards, change a word, the picture, « Dans mon carnet »). Not done: a native-speaker read of the 160 new items and the 48 story texts (automated agreement checks and a manual pass were done).

**Outstanding:** existing mission topics are not yet on the 20-item bank structure; PGCPS mapping unverified; device check above.

**Start here next session.** Bring the first existing mission topic onto the bank structure: pick u1l1 « tri » (sorting clothes) as the pilot, write its 20 items per grade with the same item fields as `content/parler.js` (or a reading-bank equivalent with ★ steps), register with `P.add` or a sibling engine, and record its coverage in the table above. Before that, if the user reports device results, fix those first.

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
