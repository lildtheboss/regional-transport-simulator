/* VERSION + WHAT'S NEW. Bump ARA.VERSION for every release (tools/build-apk.sh turns it into the Android
   versionCode, so a new APK installs as an update over the old one). Add the newest entry at the TOP of the list:
   `fr` = short lines the children can read after an update, `en` = details for the tutor. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  ARA.VERSION = '2.0.1';
  ARA.RELEASED = '2026-12-04';
  ARA.CHANGELOG = [
    { v: '2.0.1', date: '2026-12-04',
      fr: ['Les dessins sont de nouveau bien nets.', 'Plus aucune image coupée.', 'Chaque lieu a son propre décor.'],
      en: ['Sharp pictures again: 2.0.0 added a hand-inked shading effect that made the drawings blurry and trimmed anything close to the edge of its box (coat sleeves, for example). The effect is removed; every picture is a clean vector drawing at any screen size. The « Simple pictures » switch that went with it is gone too.',
           'Nothing cut off: the pencil, the box and the carrot, which touched the edge of their frame, are refitted. A new automatic check opens every screen at phone and tablet sizes and fails if a picture or icon is cut by the box around it.',
           'Backgrounds no longer look alike: the home is now a bedroom (bed, teddy, toy box), the story cabin has a round window, an armchair and a woven rug, the café has a chalkboard menu, a round table and a checkered floor, the flat has a balcony door on the city, the office a chart and a carpet, the library a globe, the publishing house posters and parcels, and the theatre is blue with a painted set (the school stage of « La lune en papier » stays red). A child’s own shop in « Mon coin » has its own colours instead of copying Madame Lila’s.'] },
    { v: '2.0.0', date: '2026-12-04',
      fr: ['Tout est redessiné comme un dessin animé !', 'Le quartier a de vraies petites maisons, et chaque lieu a un nouveau décor.', 'De nouveaux dessins remplacent les petits symboles.'],
      en: ['New cartoon art style. Characters are redrawn with bigger heads, large shiny eyes, round cheeks and clearer feelings (happy, worried, surprised, sad); animals have matching eyes. Skin tones, hair, clothes, colours and quantities are unchanged, so every exercise reads exactly as before.',
           'The neighbourhood map is redrawn: a shop with an awning, the animal shelter, a market stall, the square with its fountain, the park and a log cabin, on winding sandy paths. All 14 location backgrounds and the eight « Mon coin » places are redrawn in the same style, and pictures now fill their frame on wide screens (no white bars).',
           'Custom icon set: the device’s emoji (which looked different on every tablet) are replaced by 117 drawn icons in the game’s own style, on buttons, tiles, medals, rewards and Tutor screens. Chunkier buttons, sticker-style cards and a coloured wordmark on the home screen.'] },
    { v: '1.9.0', date: '2026-12-04',
      fr: ['La lune en papier : l’histoire est à ton niveau de lecture.', 'Chaque chapitre commence par 📖 la lecture, puis les activités.', 'Des réponses plus courtes, et des images pour les plus petits.'],
      en: ['La lune en papier is written at four reading levels, following Tutor settings › Levels › Reading (or the drawer, just for today): K = three very short sentences per chapter with everyday verbs (a, est, met, allume, voit, trouve); Gr 1 = four short sentences; Gr 2 = longer sentences with a few story words; Gr 3 = the original text. The events are the same at every level, and the verbs get simpler lower down (porte instead of transporte, allume instead of éclaire, met instead of pose).',
           'Each chapter now has its own 📖 reading step (the whole paragraph, tap a sentence to read it up close) before its activity step (one task per sentence, then the partner replay). An unfinished step switches at once when you change the level; a finished one keeps the text it was read with. Chapters saved by 1.8.0 carry on safely.',
           'Much simpler answers everywhere: questions such as « Que fait le garçon ? » → « Il porte un panier. », using words the child has just read (at most six words). At K the answers are pictures with their word (the girl is the child’s own character). The « Que veut dire… ? » definition questions are gone. The evidence and quiz steps are levelled too.'] },
    { v: '1.8.0', date: '2026-12-04',
      fr: ['Les lettres muettes et les liaisons sont justes : les‿enfants, un petit‿ami, ils parlent.', 'La lune en papier : le texte est en noir, touche une phrase pour la lire de près.', 'Toucher deux fois une bonne réponse ne saute plus de question.'],
      en: ['Reading overlay: silent letters and liaison follow how the words are said. Silent -ent on verbs only (ils parlent; souvent, vent, moment keep their sound), final consonants silent before a pause or a consonant (un chat orange, un petit chat, des hérissons), required liaisons linked and coloured with the sound you hear (les‿enfants = z, un petit‿ami = t), none after et, across punctuation or before h aspiré (les hérissons), and optional liaisons shown as possible but never required. The same rules drive the sentence view, the word workshop and the quizzes.',
           'La lune en papier: each chapter opens with the whole paragraph in plain text. Tap a sentence to open it on its own: there you can turn on 🎨 sound colours or ❌ silent letters, tap a word for help, and close it to come back to the same place in the story. With voice on, 🔊 reads aloud and highlights each word as it is said (🐢 reads slower in the sentence view). With voice off, every step still works. The story quiz follows the « Sound colours in quizzes » setting.',
           'Double taps: once a right answer is accepted, the round is locked. A second tap (on the same picture or another one) is ignored, the next question comes once and the answer counts once. Wrong answers can still be retried. Leaving during the « bravo » animation never moves the next screen on.',
           'Agreement pictures match the words: une robe grise = one dress, des robes grises = several; une chaussure noire = one shoe, des chaussures noires = two pairs, une paire de chaussures noires = one pair (noires agrees with chaussures); des bottes bleu clair (compound colours never change) with bleus clairs / bleues claires as wrong choices.',
           'Tutor grammar workshop: « which tense? » items whose form is shared by two tenses (il dit, je finis…) accept every tense the form can be, or are not asked. Être or avoir is now asked in a sentence (Hier, elle ___ sortie à huit heures → est; Hier, elle ___ sorti le chien → a), with monter, descendre, rentrer, passer too. With an open « vous », allé / allée / allés / allées are all right; with a named person (Madame Roy, Inès et Lila…) the agreement must match. Reflexives: elle s’est lavée vs elle s’est lavé les mains, explained in plain English with a practice item for each.'] },
    { v: '1.7.2', date: '2026-12-04',
      fr: ['Dans le quiz et la course, les questions sont écrites en noir.'],
      en: ['New toggle in Tutor settings › Levels: « 🎨 Sound colours in quizzes », per child (profile or just for today). Off by default, so the La course / Le grand quiz questions are plain black text. Turned on, they use the child’s « Lecture en couleurs » style (sound colours + silent letters, or silent letters only). Lessons and stories are unchanged and keep following « Lecture en couleurs ».'] },
    { v: '1.7.1', date: '2026-12-04',
      fr: ['Pas envie de voitures ? La course peut devenir un quiz 🧠.'],
      en: ['Tutor settings › Levels › « La course »: choose 🏁 Car race or 🧠 Just a quiz, per child (profile or just for today). The quiz has no cars, no neighbours and no countdown: the child picks a difficulty, taps « Commencer le quiz », answers the same questions (same ★ ladder, same spaced-review items) with a progress bar, and gets a medal: 🥇 for 80 %+ right the first time, 🥈 for 50 %+, 🥉 otherwise; prizes are the same as 1st/2nd/3rd place. It uses the same tickets. The home tile, the mission-end button and Mon personnage say « Le quiz » instead of « La course ». A quiz is logged separately and does not change the race neighbours’ speed.'] },
    { v: '1.7.0', date: '2026-12-04',
      fr: ['Choisis ton coin : château, cabane, fusée, ferme, plage, boutique, stade ou atelier !', 'Tes récompenses arrivent dans ton coin, chacune à sa place.', 'Au marché, glisse les fruits dans le panier.'],
      en: ['Mon personnage is now the rewards hub. Each child chooses their own place (castle, treehouse, space station, farm, beach, shop, stadium, art studio). Every reward has a set spot in every place, shown as a faint ? until it is unlocked with ⭐ (tap the ? to unlock). Clothes bought are worn at once and wait in the wardrobe. Tabs: 👕 Habiller · ⭐ Débloquer (show / put away, race tickets) · 🏠 Mon coin. Rewards no longer appear on the map.', 'Simpler home screen: one big ▶ Jouer button and five picture tiles; the child’s place is the home picture.', 'Shopping basket: drag pictures into the basket and drag them out to take one away (tap still works); boxes of ten for big numbers instead of +10 buttons.', 'Reward names fit the child’s place (« des pots de fleurs », « une enseigne avec mon prénom »…).'] },
    { v: '1.6.1', date: '2026-12-04',
      fr: ['Les phrases se construisent avec des blocs de couleur : Qui ? Action, Quoi ? Où ?…', 'Les vêtements vont mieux : les bottes passent sous les robes.'],
      en: ['Sentence blocks in every « build a sentence » step: each block has a job and a colour (🙂 Qui ? 🚩 Action ⭐ Quoi ? 📍 Où ? 🕐 Quand ? 🔢 Combien ? 🎨 Comment ? 💡 Pourquoi ? 🔗 small word 💬 politeness). Tap or drag a block: it jumps to the slot of its colour. Four levels per child that climb with first-try successes and step down after a miss: 🌱 first block given, 🌼 one extra block, 🌟 every extra block, 📖 numbered slots only with subject and verb as separate blocks (after three first-try successes in a row). Three hearts; after three misses the sentence is shown and read together, and 📖 rests for two sentences. Wrong blocks bounce back with a short French hint (« Commence par … », « … ne va pas ici »). The finished sentence appears in sound colours.', 'Clothes: bare feet no longer show through shoes, boots or socks; boots go under dresses and skirts (over trousers); socks are drawn; boot and sock shafts cover the legs.'] },
    { v: '1.6.0', date: '2026-12-04',
      fr: ['Nouvelle histoire : La lune en papier 🌙', 'Les lettres ont des couleurs : chaque son a sa couleur, les lettres muettes sont barrées.'],
      en: ['« La lune en papier »: a two-part read-together story mission (unit 8, open from the start in the story cabin). The child is the girl who runs the stage lamp. Eight chapters: read the whole paragraph, then each sentence with a task (find the missing letter group, what a phrase means, who / what it refers to, read with expression, act it out), then a partner replay. Two « find the sentence that shows it » steps and a story quiz per mission, an off-screen craft, and extensions.', 'Reading in colours everywhere children read: each sound has its colour (eau, ou, on, an, ch…), silent letters are red and crossed out, liaisons included. Tutor settings › Levels › « Lecture en couleurs »: colours + silent letters, silent letters only, or plain text, per child.', 'Focus reader: tap a sentence for the sound key (« eau comme dans bateau »; tap a sound to pick out its letters) and tap a word for the word workshop (syllables, sounds, silent letters).', 'Read-aloud (🔊 in stories) stays off on the children’s side unless you turn it on for that child in Levels.'] },
    { v: '1.5.2', date: '2026-12-04',
      fr: ['La course : plus tu as juste, plus les questions deviennent difficiles ★★★★★'],
      en: ['La course: the questions climb a five-step ladder as the child answers right (two first-try right answers = one step up, two misses = one step down). Each step uses longer French, bigger numbers and new kinds of questions: words, colours, counting and number words up to 100, positions, weather, where animals live, agreement, clair / foncé, and long « J’ai perdu… » clues. Never the same kind twice in a row. Their own spaced-review items still come back regularly at the current step. The ★ level shows during the race and on the podium.', 'Fixed « Combien de œufs ? » → « Combien d’œufs ? ».'] },
    { v: '1.5.1', date: '2026-12-04',
      fr: ['La course : choisis ta vitesse ! 🐢 🚗 🏎️ 🚀', 'Les voisins ne se laissent plus distancer.'],
      en: ['La course: four difficulties chosen in the garage (Tranquille, Normal, Rapide, Champion) with bigger prizes for harder ones (×1 to ×2.2).', 'Neighbours who fall behind speed up, so races stay close; after an easy win the next race at that difficulty is set just above the child’s time.', 'Rapide and Champion mix in full-sentence questions with several details (« J’ai perdu ma souris. Elle est blanche. Elle porte un ruban rouge. »). Grade 2–3 races need 10 right answers.'] },
    { v: '1.5.0', date: '2026-12-03',
      fr: ['Nouveau : la course du quartier ! 🏁', 'Le jeu se met à jour et garde ta progression.'],
      en: ['La course du quartier: a racing reward game (tickets from missions or 1 ⭐; questions from each child’s own review).', 'Updates: version number, a “what’s new” note after each update, and an automatic safety copy of all progress before a new version opens it (Tutor settings › Updates can restore it).'] },
    { v: '1.4.1', date: '2026-12-03',
      fr: ['Les images de 14 à 19 montrent le bon nombre.'],
      en: ['Counting pictures for 14–19 showed 1–3 objects too few (e.g. 14 bones for 16): fixed.', 'A1 café mission: the coffee with milk costs deux euros cinquante, as on the menu.', 'Bar graphs always have a single tallest bar.'] },
    { v: '1.4.0', date: '2026-12-02',
      fr: ['Le jeu existe en application Android.'],
      en: ['Android app (APK): offline, French voice for the tutor’s 🔊, Android save / open dialogs for backups, Back button support.'] },
    { v: '1.3.0', date: '2026-12-02',
      fr: ['Six nouvelles missions : On parle pour de vrai !'],
      en: ['« Ce qu’on veut dire »: six lessons organised by what we want to say, each with a children’s mission (unit 7) and the French behind it for the tutor, practice one question at a time, patterns that come back, My patterns.'] },
    { v: '1.2.0', date: '2026-12-01',
      fr: ['Nouveau coin pour le tuteur.'],
      en: ['Mon parcours for the tutor: A1–C2 phrase missions, tap any French word for English, 🔊, flashcards, Verb gym.'] },
    { v: '1.1.0', date: '2026-12-01',
      fr: ['Chaque enfant a son profil, ses pièces et ses boutiques.'],
      en: ['Typed-name profiles for each child, progress reports, coins, XP and shops, spaced review (Révision).'] },
    { v: '1.0.0', date: '2026-11-30',
      fr: ['Première version de Mon petit quartier.'],
      en: ['First version: 24 missions in six places, tutor drawer, placement, reading levels, rewards and bookshelf.'] }
  ];
  // "1.4.1" < "1.5.0"
  ARA.versionLess = function (a, b) {
    const pa = String(a || '0').split('.').map(Number), pb = String(b || '0').split('.').map(Number);
    for (let i = 0; i < 3; i++) { if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) < (pb[i] || 0); }
    return false;
  };
})(typeof window !== 'undefined' ? window : globalThis);
