/* Which speaking lesson each mission uses, and why it fits the story. The « bridge » is one line from the mission's own
   character (child's screen, French) that gives the reason to speak; `en` is the tutor's note. `after` places the step
   after a given step (missions without a story picture). Every mission's place (L.loc) also makes the prompts set
   there come first. Missions not listed take the lessons in turn. Loaded after every bank; it weaves the step in. */
(function (root) {
  'use strict';
  const P = root.ARA.parler;
  const M = (bank, who, fr, en, o) => Object.assign({ bank: bank, who: who, fr: fr, en: en }, o || {});
  Object.assign(P.MAP, {
    // Unit 1 · the clothes shop (Madame Lila)
    u1l1: M('situation', 'lila', 'On range la boutique avant l’ouverture ! Aide-moi, et parle bien.', 'The big tidy-up before the shop opens: find what Madame Lila asks for, ask for things politely, with the right article and colour.'),
    u1l2: M('cherche', 'lila', 'Une commande ! Pose des questions pour savoir ce qu’il faut.', 'The phone order: ask what, who and how many before packing it.'),
    u1l3: M('cherche', 'lila', 'Un mystère dans la boutique ! Pose des questions pour savoir.', 'The mystery customer: questions that get the missing clue.'),
    u1l4: M('suite', 'lila', 'Le défilé commence ! Raconte la suite.', 'The parade: tell what happens next, in order.'),
    // Unit 2 · the animal shelter (Léo)
    u2l1: M('suite', 'leo', 'Au refuge, il se passe beaucoup de choses ! Raconte la suite.', 'New animals arrive: tell what happens next.'),
    u2l2: M('cherche', 'leo', 'Au refuge, on pose des questions pour savoir ce qu’il faut !', 'Feeding time: find out what each animal needs.'),
    u2l3: M('situation', 'leo', 'Au refuge, tout le monde aide ! Aide-moi, et parle bien.', 'The blue ribbon: say who owns what, with agreement.'),
    u2l4: M('cherche', 'leo', 'Pose des questions pour deviner !', 'Guess my animal: precise questions.'),
    // Unit 3 · the market (Monsieur Karim, Mamie Jo, Inès)
    u3l1: M('situation', 'karim', 'Je prépare mon étal. Demande poliment ce qu’il te faut !', 'Setting up the stall: polite requests with un / une and colours.'),
    u3l2: M('cherche', 'mamiejo', 'On fait les courses ! Pose des questions pour savoir ce qu’il faut.', 'The shopping list: how many, which, for whom.'),
    u3l3: M('cherche', 'ines', 'Il me manque quelque chose ! Pose des questions.', 'Something is missing: questions to find it.'),
    u3l4: M('situation', 'karim', 'C’est toi qui vends ! Parle bien aux clients.', 'Your own stall: polite French with customers.'),
    // Unit 4 · the weather on the square (Sami, Inès)
    u4l1: M('suite', 'sami', 'Quel temps ! Raconte la suite.', 'The week’s weather: what happens next, and why.'),
    u4l2: M('cherche', 'sami', 'Je prépare ma sortie. Pose des questions pour m’aider !', 'Sami’s empty bag: find out what he needs.'),
    u4l3: M('situation', 'ines', 'Je me prépare pour ma journée. Aide-moi, et parle bien !', 'What to wear: J’ai froid, colour agreement.'),
    u4l4: M('suite', 'mamiejo', 'Raconte-moi la suite pour ma carte postale !', 'The postcard: tell what happened next.'),
    // Unit 5 · the park (Paul)
    u5l1: M('cherche', 'paul', 'Au parc, tout se cache ! Pose des questions pour trouver.', 'Where is Moustache?: Où est… ? and the answers.'),
    u5l2: M('suite', 'paul', 'Le grand vent ! Raconte ce qui se passe.', 'The big wind: what happens next.'),
    u5l3: M('cherche', 'paul', 'Pose des questions pour trouver les indices !', 'The clue hunt: questions that get the next clue.'),
    u5l4: M('suite', 'paul', 'Raconte la suite du jeu !', 'The trail game: directions in order.'),
    // Unit 6 · the party (Mamie Jo, Inès)
    u6l1: M('cherche', 'mamiejo', 'Une fête ! Pose des questions pour tout savoir.', 'The invitations: who, where, when.'),
    u6l2: M('suite', 'mamiejo', 'On prépare la fête ! Raconte la suite.', 'Decorating the square: what comes next.'),
    u6l3: M('situation', 'ines', 'Tout est mélangé à la fête ! Aide les invités, et parle bien.', 'The big mix-up: describe things by colour (agreement) and give them back to their owners.'),
    u6l4: M('suite', 'mamiejo', 'Raconte la fête : et après ?', 'The party story: retell it.'),
    // Unit 7 · on parle (everyone)
    u7l1: M('situation', 'mamiejo', 'Où sont mes affaires ? Aide-moi, et parle bien !', 'Mamie Jo’s coat: lost property, À qui est… ?'),
    u7l2: M('cherche', 'sami', 'On cherche partout ! Pose des questions pour trouver.', 'The lost dog: questions to find Biscuit.'),
    u7l3: M('situation', 'karim', 'Je suis tout seul au marché ! Aide-moi, et demande poliment.', 'Can you help me?: polite requests.'),
    u7l4: M('suite', 'leo', 'On mène l’enquête ! Raconte ce qui se passe.', 'What happened?: tell it in order.'),
    u7l5: M('suite', 'ines', 'Je suis en retard ! Raconte la suite.', 'My day: what happens next.'),
    u7l6: M('cherche', 'lila', 'Tu es reporter ! Pose des questions.', 'The neighbourhood reporter: interview questions.'),
    // Unit 8 · La lune en papier, the show
    u8l1: M('suite', 'mamiejo', 'La lune en papier ! Raconte la suite.', 'After the first two chapters: what happens next?', { after: 'ch2' }),
    u8l2: M('suite', 'mamiejo', 'Te souviens-tu de la lune en papier ? Raconte la suite !', 'Before part 2: what happens after part 1?'),
    u8l3: M('situation', 'mamiejo', 'Le spectacle va commencer ! Tout le monde est prêt ?', 'Getting ready for the show: prêt / prête, Et toi ?')
  });
  P.weaveAll();
})(typeof window !== 'undefined' ? window : globalThis);
