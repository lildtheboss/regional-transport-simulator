/* VERSION + WHAT'S NEW. Bump ARA.VERSION for every release (tools/build-apk.sh turns it into the Android
   versionCode, so a new APK installs as an update over the old one). Add the newest entry at the TOP of the list:
   `fr` = short lines the children can read after an update, `en` = details for the tutor. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  ARA.VERSION = '1.5.2';
  ARA.RELEASED = '2026-12-04';
  ARA.CHANGELOG = [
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
