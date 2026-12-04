/* VERSION + WHAT'S NEW. Bump ARA.VERSION for every release (tools/build-apk.sh turns it into the Android
   versionCode, so a new APK installs as an update over the old one). Add the newest entry at the TOP of the list:
   `fr` = short lines the children can read after an update, `en` = details for the tutor. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  ARA.VERSION = '1.7.2';
  ARA.RELEASED = '2026-12-04';
  ARA.CHANGELOG = [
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
