# Mon petit quartier

A tutor-led French immersion game for elementary students (K–3), with a tycoon-style neighbourhood that grows as the child learns. The tutor talks; the app stays silent: no voices, no microphone, no recordings, no timers, no automatic advancing. Six neighbourhood locations, 24 authored missions, levels you set per student, and a bookshelf of the student’s own creations.

Everything runs in the browser with no account, server, API key or internet connection (after the first load). Each student’s data is saved on the device only.

## Launch

**Easiest: one file.** `dist/mon-petit-quartier.html` contains the whole app (lessons, pictures, fonts). Download it and double-click it, or open it in Chrome on a tablet from the Downloads / Files app. Progress is saved in that browser on that device. Rebuild it after editing lessons with `python3 tools/build-single.py`.

**Laptop (quickest):** double-click `index.html` (Chrome, Edge or Firefox). That’s all.

**Laptop with offline caching:** from this folder run `python3 -m http.server 8000` and open <http://localhost:8000>.

**Samsung Galaxy tablet / phone:** the app needs to be served over **https** once; after that it works offline.
1. Put this folder on any static host, for example drag it onto <https://app.netlify.com/drop>, or use GitHub Pages. No student data is uploaded: progress stays in the tablet’s browser.
2. Open the URL in Chrome on the tablet → ⋮ menu → **Add to Home screen**.
3. Open it once with internet. From then on it works offline.

(Serving from a laptop over Wi-Fi, e.g. `http://192.168.x.x:8000`, also works, but offline caching only switches on with https or localhost.)

## Using it in a session

- **Profiles:** there is no built-in student. On first launch, and with **＋ Nouveau** on the home screen, you type a child’s name; each child gets their own levels, coins, shops, progress report and bookshelf.
- **Home:** choose the child, press **Commencer / Continuer la leçon**, open **Mon quartier**, or start a **🔁 Révision**.
- **First time:** a short, skippable **“Où commence-t-on ?”** check (reading cards, numbers, speaking, vocabulary, and lessons to skip as familiar) sets the starting levels.
- **Tutor drawer** (the dashed **Tutor** button): the French prompt to say, plus English, follow-up, sample answers and a hands-on idea (each revealed only when you tap it). Also: speaking marks (**Independent / With help / Revisit / Just continue**), **Simpler version**, **New examples**, the **focus reader** (highlight a word, syllables, silent letters in red), level controls (**just for today** or **save to profile**), full / short route, step list, extra challenges, **Pause for cards**, and **End session · summary**.
- **Pause (⏸):** freezes the screen on a “Pause !” card showing exactly where you will return. The pause survives a refresh.
- **Next session:** the game reopens where you stopped and first offers a **Rappel**: something done *with help* last time, in a different place.
- **Tutor settings (⚙ on the home screen):** students (add, edit, choose a role, reset or delete with typed confirmation), levels and grade presets, the full **curriculum preview** (teach any lesson, *Repeat fresh*, *Short route*, or open a single activity), **Sessions** summaries, **Backup** (export or import JSON), and the teaching override that opens every location.
- **Tycoon layer (inspired by idle/tycoon games):** completed activities earn **coins 🪙** and **XP**; XP raises the child’s **level** (each level-up also gives a ⭐ for rewards). Coins buy upgrades for each place’s four stations (e.g. the boutique’s shelves, fitting room, window, till). Upgrades add pictures and visitors to the scene, raise that place’s coin multiplier, and add hourly **recettes** to collect from the home screen (capped at 8 hours). To keep it about learning, repeating the same activity on the same day pays a quarter, and a station’s maximum level only rises when lessons in that unit are completed (3 → 5 → 7 → 9 → 10).
- **Progress reports (Tutor settings → Progress):** a grid of every child × learning area, and a full report per child: **Needs work / Getting there / Solid / Not enough data yet** for 19 areas (colours, positions, numbers 11–20, inference, finding evidence, speaking…), the exact items to work on (e.g. « derrière », « violet », « nombres 11–20 »), mastered items, next steps with lesson buttons, and a targeted Révision per area. Accuracy counts first attempts only; speaking uses only your marks.
- **Révision (Rosetta Stone principles):** French word or sentence ↔ picture with no translation; minimal-pair options (same object, different colour / position / quantity); spaced repetition with five Leitner boxes (right first time → next box, a miss → box 1, items return when due); short mixed sets of at most 6; speaking stays with you (no voice recognition).
- **Atelier du tuteur (for you):** also tracked: **My progress** shows your tenses as Needs work / Solid, verbs to review and mastered verbs, and **Review my weak spots** weights questions toward what you miss.
- **Atelier details:** turn it on in *Tutor settings → Levels → Show the Atelier*. It has tense explanations (présent → subjonctif, passé simple, participe présent, si-clauses), verb tables for 61 common verbs, and endless generated drills with scores.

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

A lesson step is a plain object, for example:

```js
S('lire', 'pick', 'Lis la couleur', 10, { gen: 'pickColor', opt: { nouns: ['pull', 'robe'] } })
S('lettre', 'pick', 'Quel lapin ?', 10, { rounds: { k: [...], g1: [...], g2: [...], g3: [...] } })
```

Step types: `story`, `speak`, `offscreen`, `pick`, `questions`, `sequence`, `build`, `sort`, `dress`, `pack` (list / count / missing / compare), `place`, `route`, `search`, `graph`, `create` (clue / outfit / list / postcard / book). Picture specs are short strings such as `'lapin:blanc+ruban:bleu'`, `'carotte#3'` or `'pull:bleu_clair'`. The picture is drawn from the same spec as the text, so they always agree.

After editing, run `node tests/content-check.js`. It catches unknown words, impossible colours, bad answer indexes and missing reading bands.

## Tests

`tests/run-all.sh` runs everything. It needs Node, Playwright with Chromium, and Python 3.

- `content-check.js`: about 71,000 checks (including the review rounds, mastery boxes and coin rules) covering French agreement and elision, numbers, the conjugation tables, all 24 lessons’ structure, and generated questions at every level (exactly one correct picture, distractors that share one detail, quantities within range).
- `e2e-lessons.js`: opens every step and extra challenge of every lesson at all four reading levels, and watches for any microphone, speech or audio call.
- `e2e-workflows.js`: placement → skipping familiar work → drawer → reading task → number range → pause → refresh → next-session Rappel → second typed-name student → coins, XP and shop upgrades → Révision → progress reports → touch and drag → backup/restore → summary → Atelier.
- `e2e-layout.js`: phone (Galaxy S24+ size) and tablet, portrait and landscape: no sideways scrolling, touch-target sizes.

## Notes

- PGCPS French immersion (Maya Angelou, Dora Kennedy) follows the regular district curriculum taught in French. Each unit lists its “school links” (K–3 math and ELA standards, plus formats from the French workbooks students bring home, such as Alphabétik comprehension, Zig Zag “La phrase”, noun-group agreement, bar graphs and cents).
- Font: Andika (SIL Open Font License, `fonts/OFL-LICENSE.txt`), chosen for beginning readers.
