/* CONTINUITY BETWEEN SESSIONS (Phase 6).
     tease  { lessonId: [K, Grade 1+] }  the cliffhanger shown on « Où en étions-nous ? » just before that mission
     home   { unit: [{ fr, en, say }] }  « Try it at home » on the printable parent page (adult-facing: English + French)
   Child-facing French only in tease; every line works for any child (no adjective agrees with « tu »). */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const CT = ARA.continuity = {};

  CT.tease = {
    u1l1: ['Boum ! Une boîte tombe.', 'Boum ! Une grande boîte tombe à la boutique. Qu’est-ce qu’il y a dedans ?'],
    u1l2: ['Dring ! Le téléphone sonne.', 'Dring ! Dring ! Le téléphone de la boutique sonne sans arrêt. Qui appelle ?'],
    u1l3: ['Une lettre arrive !', 'Une lettre glisse sous la porte. Mais il n’y a pas de nom… Qui l’a écrite ?'],
    u1l4: ['Madame Lila a une idée !', 'Madame Lila a une grande idée pour la place. Mais il faut des tenues !'],
    u2l1: ['Un camion arrive au refuge !', 'Un camion arrive au refuge de Léo. Quels animaux sont dedans ?'],
    u2l2: ['Les animaux ont faim !', 'Miaou ! Ouaf ! C’est l’heure du repas, mais Léo a mal au poignet…'],
    u2l3: ['Un petit mot arrive.', 'Inès a écrit un petit mot. Son lapin est au refuge… mais lequel ?'],
    u2l4: ['Devine mon animal !', 'Des visiteurs arrivent au refuge. Ils veulent jouer aux devinettes !'],
    u3l1: ['Le marché va ouvrir !', 'Monsieur Karim arrive au marché. Tout est en désordre, et le marché ouvre bientôt !'],
    u3l2: ['Mamie Jo a une liste.', 'Mamie Jo veut faire une soupe. Elle a une liste… mais son panier est vide !'],
    u3l3: ['Il manque quelque chose !', 'Inès regarde son panier, puis sa liste. Oh non ! Il manque quelque chose…'],
    u3l4: ['C’est toi qui vends !', 'Monsieur Karim doit partir. Qui va vendre au marché ? C’est toi !'],
    u4l1: ['Quel temps fait-il ?', 'Aujourd’hui, il fait beau. Mais demain ? Sami ne sait pas ce qu’il faut porter !'],
    u4l2: ['Sami oublie tout !', 'Les amis partent bientôt. Mais Sami ne trouve pas ses affaires…'],
    u4l3: ['Inès sort aujourd’hui.', 'Inès a un grand programme aujourd’hui. Mais quel temps va-t-il faire ?'],
    u4l4: ['Il y a une place vide.', 'Mamie Jo a un mur de cartes postales. Il y a une place vide… pour ta carte !'],
    u5l1: ['Où est Moustache ?', 'Moustache n’est pas à la maison. Il se cache quelque part dans le parc…'],
    u5l2: ['Le vent souffle !', 'Cette nuit, le vent a soufflé très fort. Le parc est tout en désordre !'],
    u5l3: ['Une surprise !', 'Monsieur Paul a caché une surprise dans le parc. Les indices sont prêts !'],
    u5l4: ['Une nouvelle chasse !', 'Les petits-enfants de Monsieur Paul arrivent. Ils veulent une nouvelle chasse aux indices !'],
    u6l1: ['Samedi, c’est la fête !', 'Samedi, c’est la fête du quartier ! Mais personne n’est encore invité…'],
    u6l2: ['La place est toute grise.', 'La fête arrive, mais la place est toute grise. Mamie Jo a un plan !'],
    u6l3: ['La fête commence !', 'La fête commence… mais attention, tout va se mélanger !'],
    u6l4: ['Les photos sont mélangées !', 'Mamie Jo a pris des photos de la fête. Oh non, elles sont toutes mélangées !'],
    u7l1: ['Il neige !', 'Il neige sur le quartier ! Mamie Jo veut sortir… mais où est son manteau ?'],
    u7l2: ['Biscuit est perdu !', 'Sami appelle : « Biscuit ! Biscuit ! » Mais le chien ne vient pas…'],
    u7l3: ['Le marché est plein !', 'Aujourd’hui, il y a beaucoup de clients au marché. Monsieur Karim a besoin d’aide !'],
    u7l4: ['Il y a de la peinture partout !', 'Au refuge, il y a de la peinture partout ! Qui a fait ça ?'],
    u7l5: ['Le réveil sonne !', 'Le réveil sonne. Inès dort encore… et l’école commence bientôt !'],
    u7l6: ['Le journal a besoin de toi !', 'Le journal du quartier cherche un reporter. Prends ton micro !'],
    u8l1: ['Mamie Jo ouvre un livre.', 'Mamie Jo ouvre un nouveau livre : « La lune en papier ». Qu’est-ce qui va se passer ?'],
    u8l2: ['La suite de l’histoire !', 'La dernière fois, l’histoire s’est arrêtée… Lis la suite de « La lune en papier » !'],
    u8l3: ['Ce soir, c’est le spectacle !', 'Ce soir, c’est le spectacle du quartier. Mais rien n’est prêt !']
  };

  // the movement break (pause 🤸): one action at a time, the child does it
  CT.moves = ['Saute trois fois !', 'Touche ta tête !', 'Touche tes pieds !', 'Lève les bras !', 'Tourne sur toi-même !', 'Tape dans tes mains cinq fois !',
    'Marche comme un canard !', 'Saute comme une grenouille !', 'Vole comme un oiseau !', 'Fais le chat : miaou !', 'Touche ton nez !', 'Assieds-toi par terre !'];
  // the pause screen's own words
  CT.pauseText = ['Pause !', 'On travaille avec les cartes.', 'On bouge !', 'Encore !', 'On respire.', 'Inspire…', 'Expire…', 'On revient ici :'];

  CT.home = {
    1: [{ fr: 'Qu’est-ce que tu portes aujourd’hui ?', en: 'What are you wearing today?', say: 'Je porte un pull bleu.' },
        { fr: 'De quelle couleur est ton t-shirt ?', en: 'What colour is your T-shirt?', say: 'Il est rouge.' }],
    2: [{ fr: 'Quel est ton animal préféré ?', en: 'What is your favourite animal?', say: 'J’aime le lapin. Il saute.' },
        { fr: 'Comment bouge le poisson ?', en: 'How does a fish move? (try a bird, a frog, a dog…)', say: 'Il nage.' }],
    3: [{ fr: 'Qu’est-ce qu’on achète au marché ?', en: 'What do we buy at the market? (at the grocery store, name what goes in the cart)', say: 'Des pommes et des carottes.' },
        { fr: 'Combien de pommes il y a ?', en: 'How many apples are there? (count real fruit together)', say: 'Il y a cinq pommes.' }],
    4: [{ fr: 'Quel temps fait-il ?', en: 'What is the weather like? (look out of the window together)', say: 'Il fait beau. / Il pleut. / Il fait froid.' },
        { fr: 'Qu’est-ce qu’on porte quand il pleut ?', en: 'What do we wear when it rains?', say: 'Un imperméable et des bottes.' }],
    5: [{ fr: 'Où est le nounours ?', en: 'Where is the teddy bear? (hide a toy, then ask)', say: 'Il est sous la table. / Il est derrière le canapé.' },
        { fr: 'Tourne à gauche ! Va tout droit !', en: 'Turn left! Go straight ahead! (give directions to a toy, or to each other)', say: '' }],
    6: [{ fr: 'Qu’est-ce que tu aimes à une fête ?', en: 'What do you like at a party?', say: 'J’aime la musique et le gâteau.' },
        { fr: 'Qu’est-ce que tu as fait aujourd’hui ?', en: 'What did you do today? (first, next, at the end)', say: 'D’abord… Ensuite… À la fin…' }],
    7: [{ fr: 'Tu peux m’aider, s’il te plaît ?', en: 'Can you help me, please? (ask for small help around the house in French)', say: 'Oui, bien sûr !' },
        { fr: 'Qu’est-ce qui s’est passé ?', en: 'What happened? (after a small event at home)', say: 'Le chat a fait tomber le verre.' }],
    8: [{ fr: 'Qu’est-ce qui se passe dans l’histoire ?', en: 'What happens in the story? (a picture book in French, or one from « Mes livres »)', say: 'Au début… À la fin…' },
        { fr: 'Tu me lis une page ?', en: 'Will you read me a page? (from « Mes livres » in the app)', say: '' }]
  };
})(typeof window !== 'undefined' ? window : globalThis);
