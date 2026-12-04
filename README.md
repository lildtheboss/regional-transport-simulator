# Mon petit quartier

A tutor-led French immersion game for elementary students (K–3), with a tycoon-style neighbourhood that grows as the child learns. The tutor talks; the app stays silent: no voices, no microphone, no recordings, no timers, no automatic advancing. Six neighbourhood locations, 24 authored missions, levels you set per student, and a bookshelf of the student’s own creations.

Everything runs in the browser with no account, server, API key or internet connection (after the first load). Each student’s data is saved on the device only.

## Launch

**Easiest: one file.** `dist/mon-petit-quartier.html` contains the whole app (lessons, pictures, fonts). Download it and double-click it, or open it in Chrome on a tablet from the Downloads / Files app. Progress is saved in that browser on that device. Rebuild it after editing lessons with `python3 tools/build-single.py`.

**Android app (APK):** `dist/mon-petit-quartier.apk` (Android 5.0 and later, fully offline, no permissions). Copy it to the phone or tablet, tap it, and allow *Install unknown apps* for your Files app or browser when Android asks. Inside the app, 🔊 on the tutor side uses Android’s French text-to-speech (*Settings › Text-to-speech*; install a French voice if it sounds English), backups open Android’s “save as” and file picker, and the Back button goes back one screen. The app keeps its own progress, separate from any browser copy: move it with *Tutor settings › Backup*. Rebuild with `bash tools/build-apk.sh` (needs `sudo apt-get install aapt zipalign apksigner android-sdk-platform-23 dalvik-exchange` and a JDK). The first build creates `android/release.keystore` (not committed): keep a copy, because Android only installs an update over an existing install when it is signed with the same key.

**Laptop (quickest):** double-click `index.html` (Chrome, Edge or Firefox). That’s all.

**Laptop with offline caching:** from this folder run `python3 -m http.server 8000` and open <http://localhost:8000>.

**Samsung Galaxy tablet / phone:** the app needs to be served over **https** once; after that it works offline.
1. Put this folder on any static host, for example drag it onto <https://app.netlify.com/drop>, or use GitHub Pages. No student data is uploaded: progress stays in the tablet’s browser.
2. Open the URL in Chrome on the tablet → ⋮ menu → **Add to Home screen**.
3. Open it once with internet. From then on it works offline.

(Serving from a laptop over Wi-Fi, e.g. `http://192.168.x.x:8000`, also works, but offline caching only switches on with https or localhost.)

## Updating to a new version (progress is kept)

The version number is on the home screen and in *Tutor settings › Updates*, which also lists what changed.

- **Phone / tablet (APK):** copy the new `mon-petit-quartier.apk` to the device and tap it. Android asks *“Do you want to install an update to this app?”* → **Install**. All progress stays (children, coins, missions, Mon parcours). **Don’t uninstall first**: uninstalling deletes the app’s data.
- **Laptop (single file):** open the new `mon-petit-quartier.html` in the same browser as before (Chrome or Edge). It finds the progress already saved in that browser, even when the new file has another name or folder. With Firefox or Safari, or to be extra safe: export a backup in the old version first (*Tutor settings › Backup*), then restore it in the new one.
- After an update the game shows « Nouvelle version ! » once. Before a new version touches the data it saves a **safety copy** of everything; *Tutor settings › Updates › Restore that copy* puts it back.
- Phone and laptop keep separate progress. Move children between them with Backup (export on one, restore/merge on the other).

**Releasing a new version (for whoever edits the code):** raise `ARA.VERSION` in `js/core/version.js` and add a line at the top of `ARA.CHANGELOG` (`fr` for the children’s note, `en` for the tutor). Then run `python3 tools/build-single.py` and `bash tools/build-apk.sh`. The APK’s versionCode comes from that number (1.5.0 → 10500), so it installs as an update. It must be signed with the same key, `android/release.keystore`; the build stops if the key is missing rather than silently making a new one.

## Using it in a session

- **Profiles:** there is no built-in student. On first launch, and with **＋ Nouveau** on the home screen, you type a child’s name; each child gets their own levels, coins, shops, progress report and bookshelf.
- **Home:** choose the child, press **Commencer / Continuer la leçon**, open **Mon quartier**, start a **🔁 Révision**, or play **🏁 La course**.
- **🏁 La course du quartier (reward game):** the child picks a car by reading its colour (« la voiture verte »), then races two neighbours. Every right answer to a question from their own spaced review (French ↔ picture) boosts their car; a wrong answer just means no boost. The child chooses a difficulty in the garage: 🐢 Tranquille, 🚗 Normal, 🏎️ Rapide, 🚀 Champion (harder ones start higher on the question ladder; prizes ×1 to ×2.2). **The questions get harder as the child gets them right:** a five-step ladder (★ to ★★★★★); two first-try right answers move up a step, two misses move down one. Each step brings longer French, bigger numbers (to 100) and new kinds of questions (colours, counting, number words, positions, weather, where animals live, agreement, clair / foncé, long « J’ai perdu… » clues), never the same kind twice in a row; the child’s own spaced-review items still come back at the current step. 6 right answers to finish at K, 8 at Gr 1, 10 at Gr 2–3. Neighbours who fall behind speed up so races stay close; each difficulty adapts on its own (after a big win the next race is set just above the child’s time, after a loss a little slower). Prizes: coins and XP for the podium. Each finished mission gives a 🎟 ticket; a ticket can also be bought for 1 ⭐ in Récompenses; teaching mode (Tutor settings › Levels) makes races free. ⏸ pauses the race (it also pauses when the tutor drawer is open). Silent and French-only.
- **First time:** a short, skippable **“Où commence-t-on ?”** check (reading cards, numbers, speaking, vocabulary, and lessons to skip as familiar) sets the starting levels.
- **Tutor drawer** (the dashed **Tutor** button): the French prompt to say, plus English, follow-up, sample answers and a hands-on idea (each revealed only when you tap it). Also: speaking marks (**Independent / With help / Revisit / Just continue**), **Simpler version**, **New examples**, the **focus reader** (highlight a word, syllables, silent letters in red), level controls (**just for today** or **save to profile**), full / short route, step list, extra challenges, **Pause for cards**, and **End session · summary**.
- **Pause (⏸):** freezes the screen on a “Pause !” card showing exactly where you will return. The pause survives a refresh.
- **Next session:** the game reopens where you stopped and first offers a **Rappel**: something done *with help* last time, in a different place.
- **Tutor settings (⚙ on the home screen):** students (add, edit, choose a role, reset or delete with typed confirmation), levels and grade presets, the full **curriculum preview** (teach any lesson, *Repeat fresh*, *Short route*, or open a single activity), **Sessions** summaries, **Backup** (export or import JSON), and the teaching override that opens every location.
- **Tycoon layer (inspired by idle/tycoon games):** completed activities earn **coins 🪙** and **XP**; XP raises the child’s **level** (each level-up also gives a ⭐ for rewards). Coins buy upgrades for each place’s four stations (e.g. the boutique’s shelves, fitting room, window, till). Upgrades add pictures and visitors to the scene, raise that place’s coin multiplier, and add hourly **recettes** to collect from the home screen (capped at 8 hours). To keep it about learning, repeating the same activity on the same day pays a quarter, and a station’s maximum level only rises when lessons in that unit are completed (3 → 5 → 7 → 9 → 10).
- **Progress reports (Tutor settings → Progress):** a grid of every child × learning area, and a full report per child: **Needs work / Getting there / Solid / Not enough data yet** for 19 areas (colours, positions, numbers 11–20, inference, finding evidence, speaking…), the exact items to work on (e.g. « derrière », « violet », « nombres 11–20 »), mastered items, next steps with lesson buttons, and a targeted Révision per area. Accuracy counts first attempts only; speaking uses only your marks.
- **Révision (Rosetta Stone principles):** French word or sentence ↔ picture with no translation; minimal-pair options (same object, different colour / position / quantity); spaced repetition with five Leitner boxes (right first time → next box, a miss → box 1, items return when due); short mixed sets of at most 6; speaking stays with you (no voice recognition).
- **Atelier du tuteur (for you):** also tracked: **My progress** shows your tenses as Needs work / Solid, verbs to review and mastered verbs, and **Review my weak spots** weights questions toward what you miss.
- **🎓 Mon parcours: « Ce qu’on veut dire » (you and your students grow together):** the big purple button at the top of *Tutor settings*. Six lessons organised by what you want to **say**: *Help me find it* (describe so someone can find it) · *Go this way* (directions) · *Can you help me?* · *Guess what happened!* · *My day* · *And then?* (follow-up questions). Each lesson has two connected parts. **For the children:** a 60-minute mission in unit 7 (*On parle pour de vrai !*, open from the start in the story cabin), built on familiar topics (clothes, colours, animals, numbers, places) with a real reason to talk, reading at all four levels, and a tutor drawer with the exact questions, sample answers, *Easier / harder* and *Why do we say it that way?*. **For you:** 1) the plan (what the children and you will be able to say); 2) *the French behind it*: one or two language choices (porter / mettre, son / sa / ses, commands, au / du, three ways to ask, je voudrais, passé composé / imparfait, avoir / être, je me lève, les mains, question words, moi aussi / moi non plus) explained in plain English, with what changes if you swap a word, a reusable frame, a likely English-speaker mistake, one line to say to a child, and an honest note when something is fixed or depends on context; 3) *your practice*, **one question at a time**: say it in French, choose, respond to something a child unexpectedly says, explain the pattern in your own words. Feedback is on your exact wording (what you got right, what to fix, and what every other natural version would mean); only your first try is scored; 4) *it comes back*: patterns from earlier lessons return on the new topic; **My patterns** shows whether each one stuck; 5) *the session*: the 60-minute plan with timings, questions, word bank, speaking frames by level, the reading at every level, and **▶ Teach it now** to open the children’s mission for a child. **Tap any French word** for its English meaning; **🔊** reads it with the device’s French voice (tutor side only: the children’s screens stay silent and French-only). Reading, practising and teaching earn coins and XP and raise how far each lesson’s shops can be upgraded. The earlier A1–C2 phrase missions and the **Mes briques** flashcards are still there as optional extra practice (under *More practice*). Your progress is saved with the backups and never appears in the children’s lists.
- **Atelier details:** turn it on in *Tutor settings → Levels → Show the Atelier* (also reachable as **Verb gym** inside Mon parcours). It has tense explanations (présent → subjonctif, passé simple, participe présent, si-clauses), verb tables for 61 common verbs, and endless generated drills with scores.

- **🌙 « La lune en papier » (unit 8, *Lire à deux*, in the story cabin):** two read-together missions. The active child’s own character is the girl who runs the stage lamp. Each chapter: the child reads the whole paragraph (sound colours; tap a sentence for the focus reader), then each sentence with a small task — the missing letter group, what a phrase means, who or what it refers to, read it with expression, act it out — then you replay it together. Each mission also has « find the sentence that shows it » steps, a story quiz, an off-screen craft and extensions. The drawer gives the answer, the hint and what to listen for.
- **🧱 Sentence blocks (every « build a sentence » step):** each block has a job and a colour — 🙂 *Qui ?* 🚩 *Action* ⭐ *Quoi ?* 📍 *Où ?* 🕐 *Quand ?* 🔢 *Combien ?* 🎨 *Comment ?* 💡 *Pourquoi ?* 🔗 small word 💬 politeness. The child taps or drags a block and it jumps to the slot of its colour, so they see how a French sentence is built (who → action → what → where). Levels per child: 🌱 first block given · 🌼 one extra block · 🌟 every extra block · 📖 numbered slots only, subject and verb as separate blocks (after three first-try successes in a row). Up a level after a first-try success, down after a miss; three hearts, then the sentence is shown and you read it together. Jobs are worked out from the words (`js/core/blocks.js`); the tutor drawer shows each block's job.
- **🎨 Reading in colours:** every reading screen colours the sounds (eau, ou, on, an, ch…) and crosses out silent letters in red, with liaisons. *Tutor settings › Levels › Lecture en couleurs*: colours + silent letters / silent letters only / plain, per child. In the focus reader, the sound key (« eau comme dans bateau ») picks out a sound's letters, and tapping a word opens the word workshop. Read-aloud 🔊 in stories is off unless you tick it for that child in Levels.

## Where to edit the curriculum

All teaching content is in `content/`. Interface code is in `js/`.

| File | What it holds |
|---|---|
| `content/lessons/u1-boutique.js` … `u6-fete.js` | The 24 lessons: mission, story, goals, vocabulary, end check, school links, steps, short route, extra challenges, and every banded text (`k`, `g1`, `g2`, `g3`; arrays give alternate versions for repeats). |
| `content/lexicon.js` | Every word with its gender, plural and all four adjective forms; colours; positions; weather. Add a word here before using it in a lesson. |
| `content/phonics-overrides.js` | Syllable or silent-letter exceptions and plural verbs ending in silent *-ent*. |
| `content/characters.js` | Neighbourhood characters, recurring pets (Pompon…) and avatar options. |
| `content/tycoon.js` | Shop stations per place, learning areas and which lessons practise each area. Coin/XP rates are at the top of `js/engine/progress.js`. |
| `content/extras.js` | Reward catalogue and the placement examples. |
| `content/grammar-atelier.js` | The tutor’s grammar topics and fill-in items. |
| `content/dire.js` | **Mon parcours: « Ce qu’on veut dire »**, your six lessons: `focus` (the French behind it: `says`, `swaps`, `frames`, `mistakes`, `child`, `honest`), `practice` and `recall` questions (`write` / `choose` / `react` / `explain`; feedback `rules` are regular expressions on the answer; every `accept`ed answer must pass them, which `tests/content-check.js` verifies). `kids` names the paired children’s mission. |
| `content/lessons/u7-on-parle.js` | Unit 7, the children’s side of those six lessons (same format as the other units, plus `wordBank` and tutor `easier` / `harder` / `why`). |
| `content/lessons/u8-lune.js` | Unit 8, « La lune en papier »: eight `chapitre` steps (`chapter.lines`, `tasks`, `replay`), the evidence and quiz steps, and the stage scenes (`bg: 'spectacle'`, props from `ARA.art.story`). The activity is `js/activities/story.js`. |
| `content/phonics-sounds.js` | Sound colours: `soundFamilies` (colour and key word per sound), `soundChart`, and `soundWords` (hand-checked words that override the rules in `js/core/sounds.js`). |
| `content/adult/a-levels.js`, `b-levels.js`, `c-levels.js` | **Mon parcours** missions (A1–C2): word groups (`chunks`), the stacking `pattern` (slots + colour-coded examples), sentence `stacks` (English → tiles, optional `distract`, `why`), `dialogue`, `read`, `cloze`, `speak`. The last stack and last gap form the final challenge. |
| `content/adult/glossary.js` | English for every French word in Mon parcours (verb forms and lexicon words are glossed automatically). After editing the missions run `node tools/gloss-missing.js`: it lists any word without a gloss. |

A lesson step is a plain object, for example:

```js
S('lire', 'pick', 'Lis la couleur', 10, { gen: 'pickColor', opt: { nouns: ['pull', 'robe'] } })
S('lettre', 'pick', 'Quel lapin ?', 10, { rounds: { k: [...], g1: [...], g2: [...], g3: [...] } })
```

Step types: `story`, `speak`, `offscreen`, `pick`, `questions`, `sequence`, `build`, `sort`, `dress`, `pack` (list / count / missing / compare), `place`, `route`, `search`, `graph`, `create` (clue / outfit / list / postcard / book). Picture specs are short strings such as `'lapin:blanc+ruban:bleu'`, `'carotte#3'` or `'pull:bleu_clair'`. The picture is drawn from the same spec as the text, so they always agree.

After editing, run `node tests/content-check.js`. It catches unknown words, impossible colours, bad answer indexes and missing reading bands.

## Tests

`tests/run-all.sh` runs everything. It needs Node, Playwright with Chromium, and Python 3.

- `content-check.js`: about 74,000 checks (including the six tutor lessons: every accepted answer passes its feedback rules, real tutor answers get the right feedback, patterns come back in later lessons; every Mon parcours mission’s structure; a gloss for every French word on the tutor side) (including the review rounds, mastery boxes and coin rules) covering French agreement and elision, numbers, the conjugation tables, all 30 lessons’ structure, and generated questions at every level (exactly one correct picture, distractors that share one detail, quantities within range).
- `e2e-lessons.js`: opens every step and extra challenge of every lesson at all four reading levels, and watches for any microphone, speech or audio call.
- `e2e-workflows.js`: placement → skipping familiar work → drawer → reading task → number range → pause → refresh → next-session Rappel → second typed-name student → coins, XP and shop upgrades → Révision → progress reports → touch and drag → backup/restore → summary → Atelier.
- `e2e-parcours.js`: plays a whole « Ce qu’on veut dire » lesson (plan → French behind it → six practice questions with real answers → session → ▶ Teach it now → the children’s mission stays French-only and silent → the pattern comes back in lesson 2 → My patterns), renders every tab and question of all six lessons, then plays a whole A1–C2 phrase mission by tapping (wrong order, hint ladder, wrong reply with explanation…), tap-for-English and 🔊 on the tutor side only, flashcards, shops, level opening, progress, every step of all 24 missions, phone layout, and no audio or English on the children’s side.
- `e2e-visual-math.js`: what a child SEES must add up. Every counting picture (1–100, every counted item), bar-graph scene and basket is drawn in Chromium and its visible objects are counted against the expected answer; then every step of every lesson is opened at all four levels on phone and tablet to check no quantity picture is cut off.
- `e2e-course.js`: plays a whole race (ticket, garage, countdown, a wrong then right answers, pause, podium, buying a ticket with a star, phone size, no sound).
- `e2e-blocs.js`: sentence blocks — coloured slots, the given first block, a wrong extra block (heart, hint, back to the bank), drag onto a slot, three misses, levels up and down, 📖 order with split subject/verb, phone.
- `e2e-lune.js`: plays a whole « La lune en papier » chapter (wrong then right answers, voice and act tasks, partner replay), the focus reader's sound key and word workshop, the three colour modes, silence unless read-aloud is on, every step of both missions, and phone layout.
- `e2e-update.js`: opens data saved by older versions: « Nouvelle version ! » once, every child’s progress and the tutor’s scores kept, safety copy and restore, newer data opened by an older copy, fresh install, and the laptop case (new file in another folder, same browser profile).
- `e2e-layout.js`: phone (Galaxy S24+ size) and tablet, portrait and landscape: no sideways scrolling, touch-target sizes.

## Notes

- PGCPS French immersion (Maya Angelou, Dora Kennedy) follows the regular district curriculum taught in French. Each unit lists its “school links” (K–3 math and ELA standards, plus formats from the French workbooks students bring home, such as Alphabétik comprehension, Zig Zag “La phrase”, noun-group agreement, bar graphs and cents).
- Font: Andika (SIL Open Font License, `fonts/OFL-LICENSE.txt`), chosen for beginning readers.
