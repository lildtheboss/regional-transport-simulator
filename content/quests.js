/* STORIES WITH A DESTINATION (Phase 4). Each mission is one story with a goal the child can see:
     goal    [K, Grade 1–3]  the destination, shown in the quest bar during the whole mission
     pieces  { stepId: '…' } each activity earns one piece of the solution (a puzzle piece in the quest bar)
     end     the closing line on « Mission accomplie ! », with every piece
     story   { k, g1, g2, g3 } the last step « La fin de l’histoire »: a short recap of THIS story and authored
             questions about it (the problem, how it was solved, how it ended; inference and evidence from Grade 2).
             ev: the start of the sentence that proves it (turned into its index when the lesson loads).
   Child-facing French only; every line works for any child (no adjective agrees with « tu »). */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const Q = ARA.quests = {};
  const inf = (q, opts, extra) => Object.assign({ q: q, opts: opts, ans: 0, kind: 'inference' }, extra || {});
  const ev = (q, start) => ({ q: q, kind: 'evidence', ev: start });
  const vf = (q, ans) => ({ q: q, kind: 'vf', ans: ans });
  const lit = (q, opts) => ({ q: q, opts: opts, ans: 0 });
  const pic = (q, pics) => ({ q: q, pics: pics, ans: 0 });

  // ======================================================= UNIT 1 — La boutique de Madame Lila
  Q.u1l1 = { goal: ['Range la boutique !', 'Aide Madame Lila à ranger la boutique avant l’ouverture.'],
    pieces: { tri: 'Les étagères sont rangées.', lire: 'Chaque couleur est à sa place.', fin: 'La boutique est prête.' },
    end: 'La boutique est ouverte !',
    story: {
      k: { text: 'La boîte de Madame Lila tombe. Tu ranges les pulls.', qs: [pic('Qui as-tu aidé ?', ['lila', 'leo', 'karim']), pic('Qu’est-ce que tu as rangé ?', ['pull:rouge', 'pomme:rouge', 'chien:marron'])] },
      g1: { text: 'Une boîte tombe à la boutique. Les vêtements sont mélangés. Tu ranges les pulls, les robes et les chapeaux. La boutique ouvre !', qs: [lit('Qu’est-ce qui tombe ?', ['Une boîte.', 'Un chapeau.', 'Une pomme.']), vf('À la fin, la boutique est fermée.', false)] },
      g2: { text: 'Ce matin, une grande boîte de vêtements tombe. Les couleurs sont toutes mélangées, et la boutique ouvre bientôt. Tu ranges chaque vêtement sur la bonne étagère. Madame Lila tourne le panneau : OUVERT !', qs: [lit('Quel était le problème ?', ['Les vêtements étaient mélangés.', 'La boutique n’avait pas de vêtements.', 'Madame Lila était malade.']), inf('Pourquoi fallait-il ranger vite ?', ['Parce que la boutique ouvre bientôt.', 'Parce qu’il pleut.', 'Parce que les pulls sont rouges.'])] },
      g3: { text: 'Ce matin, une grande boîte de vêtements arrive à la boutique. Elle tombe, et toutes les couleurs se mélangent. Madame Lila regarde l’horloge : la boutique ouvre dans dix minutes. Tu ranges chaque vêtement sur la bonne étagère. Enfin, Madame Lila tourne le panneau : OUVERT !', qs: [inf('Pourquoi Madame Lila regarde-t-elle l’horloge ?', ['Elle a peu de temps avant d’ouvrir.', 'Elle veut savoir le temps qu’il fait.', 'Elle cherche un pull.']), ev('Quelle phrase montre que tout est prêt ?', 'Enfin'), lit('Qu’est-ce que tu as fait ?', ['J’ai rangé les vêtements par couleur.', 'J’ai acheté une robe.', 'J’ai fermé la boutique.'])] } } };

  Q.u1l2 = { goal: ['Trouve les commandes !', 'Lis les petits papiers et prépare chaque commande.'],
    pieces: { commandes: 'Les premières commandes sont prêtes.', deux: 'Les commandes de deux vêtements sont prêtes.', maths: 'Les rubans sont mesurés.', fin: 'Les dernières commandes partent.' },
    end: 'Chaque client a sa commande !',
    story: {
      k: { text: 'Le téléphone de Madame Lila sonne. Tu trouves la robe rose.', qs: [pic('Qui as-tu aidé ?', ['lila', 'paul', 'sami']), pic('Qu’est-ce que tu as trouvé ?', ['robe:rose', 'pomme:rouge', 'os'])] },
      g1: { text: 'Le téléphone sonne. Madame Lila écrit les commandes. Tu lis les papiers et tu trouves les vêtements. Les clients sont contents.', qs: [lit('Qui écrit les commandes ?', ['Madame Lila.', 'Sami.', 'Monsieur Karim.']), vf('Les clients sont tristes.', false)] },
      g2: { text: 'Le téléphone sonne encore et encore. Madame Lila n’a pas le temps : elle écrit chaque commande sur un petit papier. Tu lis les papiers et tu prépares les vêtements. Chaque client reçoit exactement sa commande.', qs: [lit('Comment Madame Lila note-t-elle les commandes ?', ['Sur des petits papiers.', 'Sur l’ordinateur.', 'Elle ne les note pas.']), inf('Pourquoi Madame Lila a-t-elle besoin d’aide ?', ['Elle a trop de travail.', 'Elle ne sait pas lire.', 'La boutique est fermée.'])] },
      g3: { text: 'Le téléphone de la boutique sonne sans arrêt. Madame Lila n’a pas le temps de tout préparer, alors elle écrit chaque commande sur un petit papier. Tu lis les détails : la couleur, le vêtement et le nombre. Chaque client reçoit exactement ce qu’il a demandé. Madame Lila sourit : « Merci pour ton aide ! »', qs: [lit('Qu’est-ce que tu dois lire sur chaque papier ?', ['La couleur, le vêtement et le nombre.', 'Le nom de la rue.', 'Le prix seulement.']), ev('Quelle phrase montre que le travail est bien fait ?', 'Chaque client'), inf('Pourquoi faut-il bien lire les détails ?', ['Pour donner exactement la bonne commande.', 'Pour aller plus vite au parc.', 'Pour ranger les chapeaux.'])] } } };

  Q.u1l3 = { goal: ['Qui a écrit la lettre ?', 'Lis la lettre et trouve la cliente mystère.'],
    pieces: { lettre: 'La tenue est prête.', questions: 'Tu connais tous les détails.', fin: 'Tu sais qui c’est !' },
    end: 'C’était Inès !',
    story: {
      k: { text: 'Une lettre arrive à la boutique. Inès vient chercher sa tenue.', qs: [pic('Qui a écrit la lettre ?', ['ines', 'lila', 'leo']), pic('Qu’est-ce qui arrive ?', ['i:envelope', 'i:truck', 'cadeau'])] },
      g1: { text: 'Une lettre arrive à la boutique. Il n’y a pas de nom. Tu prépares la tenue. Puis Inès arrive : c’est elle !', qs: [lit('Qui est la cliente mystère ?', ['Inès.', 'Mamie Jo.', 'Madame Lila.']), vf('La lettre a un nom.', false)] },
      g2: { text: 'Une lettre glisse sous la porte de la boutique. Elle décrit une tenue, mais elle n’a pas de nom. Tu prépares la tenue avec tous les détails. L’après-midi, Inès entre dans la boutique : c’était elle, la cliente mystère !', qs: [lit('Pourquoi est-ce un mystère ?', ['La lettre n’a pas de nom.', 'La boutique est fermée.', 'La lettre est vide.']), inf('Comment sait-on que c’était Inès ?', ['Elle vient chercher la tenue.', 'Elle porte un chapeau.', 'Elle téléphone.'])] },
      g3: { text: 'Un matin, une lettre glisse sous la porte de la boutique. Elle décrit une tenue avec beaucoup de détails, mais elle n’est pas signée. Tu lis chaque détail et tu prépares la tenue. L’après-midi, Inès entre et demande sa tenue. Le mystère est résolu : la cliente, c’était elle !', qs: [lit('Qu’est-ce qui manque sur la lettre ?', ['La signature.', 'Les détails.', 'La couleur.']), ev('Quelle phrase montre qu’Inès est la cliente ?', 'L’après-midi'), inf('Pourquoi fallait-il lire tous les détails ?', ['Pour que la tenue soit exactement la bonne.', 'Pour trouver la boutique.', 'Pour écrire une autre lettre.'])] } } };

  Q.u1l4 = { goal: ['Crée les tenues du défilé !', 'Aide Madame Lila : chaque mannequin a besoin d’une tenue.'],
    pieces: { fiches: 'Tu as lu les fiches du défilé.', creer: 'Ta tenue est créée.', prefere: 'Tu as dit ce que tu préfères.', fin: 'La fiche de styliste est écrite.' },
    end: 'Le défilé commence !',
    story: {
      k: { text: 'Tu crées une tenue pour Sami. Sami marche au défilé de Madame Lila.', qs: [pic('Qui organise le défilé ?', ['lila', 'karim', 'paul']), pic('Qui marche au défilé ?', ['sami', 'i:truck', 'pomme:rouge'])] },
      g1: { text: 'Madame Lila fait un défilé sur la place. Sami et Monsieur Karim n’ont pas de tenue. Tu crées les tenues. Tout le monde marche au défilé !', qs: [lit('Où est le défilé ?', ['Sur la place.', 'Au refuge.', 'Au marché.']), vf('Sami a déjà une tenue au début.', false)] },
      g2: { text: 'Madame Lila organise un défilé sur la place. Mais les mannequins n’ont rien à porter ! Tu lis les fiches et tu crées une tenue. À la fin, chaque mannequin marche, et ta fiche va dans le catalogue.', qs: [lit('Quel était le problème ?', ['Les mannequins n’avaient pas de tenue.', 'Il pleuvait.', 'La place était fermée.']), inf('Pourquoi ta fiche va-t-elle dans le catalogue ?', ['Pour garder ta tenue en souvenir.', 'Pour la jeter.', 'Pour acheter des pommes.'])] },
      g3: { text: 'Madame Lila organise un petit défilé sur la place. Les mannequins sont là : Sami, Inès et Monsieur Karim. Mais personne n’a de tenue ! Tu lis les fiches, tu choisis les couleurs et tu crées une tenue. Le défilé commence, et chaque fiche rejoint le catalogue de la cabane.', qs: [lit('Qui sont les mannequins ?', ['Sami, Inès et Monsieur Karim.', 'Léo et Mamie Jo.', 'Monsieur Paul et Lina.']), ev('Quelle phrase montre le problème ?', 'Mais personne'), inf('Pourquoi lis-tu les fiches avant de créer ?', ['Pour savoir ce que chaque mannequin veut.', 'Pour compter les chaises.', 'Pour trouver le chat.'])] } } };

  // ======================================================= UNIT 2 — Le refuge de Léo
  Q.u2l1 = { goal: ['Chaque animal a sa place !', 'Aide Léo : chaque nouvel animal doit trouver sa place.'],
    pieces: { tri: 'Les animaux sont rangés.', lire: 'Tu sais comment ils bougent.', fin: 'Léo a ses nouvelles étiquettes.' },
    end: 'Le refuge est calme !',
    story: {
      k: { text: 'Un renard arrive au refuge. Tu aides Léo à ranger les animaux.', qs: [pic('Qui as-tu aidé ?', ['leo', 'lila', 'ines']), pic('Qui est arrivé au refuge ?', ['renard', 'pomme:rouge', 'chapeau:bleu'])] },
      g1: { text: 'Un camion arrive au refuge. Il y a un renard, une tortue et un hibou. Les étiquettes sont tombées. Tu ranges chaque animal. Léo dit merci.', qs: [lit('Qu’est-ce qui arrive au refuge ?', ['Un camion.', 'Un vélo.', 'Un bateau.']), vf('Les étiquettes sont tombées.', true)] },
      g2: { text: 'Un camion arrive au refuge avec de nouveaux animaux. Les étiquettes des enclos sont tombées, et les animaux ne savent pas où aller. Tu ranges chaque animal : la ferme, la forêt, la mare ou la maison. Le soir, tout le refuge est calme.', qs: [lit('Quel était le problème ?', ['Les étiquettes étaient tombées.', 'Les animaux avaient faim.', 'Le camion était en panne.']), inf('Pourquoi le refuge est-il calme le soir ?', ['Chaque animal est à sa place.', 'Les animaux sont partis.', 'Léo dort.'])] },
      g3: { text: 'Ce matin, un camion s’arrête devant le refuge. Un renard, une tortue et un hibou descendent. Oh non, les étiquettes des enclos sont tombées ! Tu ranges chaque animal là où il vit le plus souvent. Le soir, Léo écrit de nouvelles étiquettes, et tout le refuge est calme.', qs: [lit('Quels animaux arrivent ?', ['Un renard, une tortue et un hibou.', 'Un chat, un chien et un lapin.', 'Une vache, un cochon et un mouton.']), ev('Quelle phrase montre le problème ?', 'Oh non'), inf('Pourquoi Léo écrit-il de nouvelles étiquettes ?', ['Pour que chaque animal retrouve son enclos.', 'Pour écrire une lettre.', 'Pour vendre les animaux.'])] } } };

  Q.u2l2 = { goal: ['Prépare les repas !', 'Léo a mal au poignet : lis le tableau et prépare chaque bol.'],
    pieces: { bols: 'Les premiers bols sont prêts.', parle: 'Tu sais qui a faim.', maths: 'Les maths du refuge sont faites.', fin: 'Le dernier bol est prêt.' },
    end: 'Tous les animaux mangent !',
    story: {
      k: { text: 'Léo a mal au poignet. Tu donnes une carotte au lapin.', qs: [pic('Qui a mal au poignet ?', ['leo', 'sami', 'karim']), pic('Qu’est-ce que le lapin mange ?', ['carotte', 'os', 'poisson:bleu'])] },
      g1: { text: 'C’est l’heure du repas. Léo a mal au poignet. Tu lis le tableau et tu prépares les bols. Le lapin saute de joie !', qs: [lit('Qui a mal ?', ['Léo.', 'Le lapin.', 'Inès.']), vf('Le lapin est triste à la fin.', false)] },
      g2: { text: 'C’est l’heure du repas au refuge, mais Léo a mal au poignet. Il ne peut pas préparer les bols. Tu lis le tableau des repas et tu remplis chaque bol. Tous les animaux mangent, et le lapin saute de joie.', qs: [lit('Comment sais-tu ce qu’il faut mettre dans les bols ?', ['Le tableau des repas le dit.', 'Le chien le dit.', 'Personne ne le dit.']), inf('Pourquoi Léo a-t-il besoin de toi ?', ['Il ne peut pas utiliser sa main.', 'Il est au marché.', 'Il dort.'])] },
      g3: { text: 'C’est l’heure du repas au refuge. Léo a mal au poignet, alors il ne peut pas porter les sacs de croquettes. Il te montre le tableau : chaque animal a son repas et sa quantité. Tu lis bien et tu remplis chaque bol. Bientôt, tous les animaux mangent, et le lapin saute de joie.', qs: [lit('Qu’est-ce qu’on lit sur le tableau ?', ['Le repas et la quantité de chaque animal.', 'Le nom des visiteurs.', 'La météo.']), ev('Quelle phrase dit pourquoi Léo ne peut pas porter les sacs ?', 'C’est l’heure'), inf('Qu’est-ce qui arriverait sans le tableau ?', ['Les animaux pourraient avoir le mauvais repas.', 'Le refuge fermerait.', 'Il neigerait.'])] } } };

  Q.u2l3 = { goal: ['Trouve Pompon !', 'Lis le petit mot d’Inès et trouve son lapin, Pompon.'],
    pieces: { lettre: 'Tu as trouvé Pompon.', rendre: 'Pompon retrouve Inès.', panier: 'Le panier de Pompon est prêt.', fin: 'Ton indice est écrit.' },
    end: 'Inès et Pompon sont ensemble !',
    story: {
      k: { text: 'Inès perd son lapin. Tu trouves Pompon.', qs: [pic('Qui a perdu son lapin ?', ['ines', 'leo', 'paul']), pic('Qui est Pompon ?', ['lapin:blanc+ruban:bleu', 'chat:noir', 'chien:marron'])] },
      g1: { text: 'Inès a perdu son lapin, Pompon. Au refuge, il y a trois lapins blancs. Pompon a un ruban bleu. Tu le trouves !', qs: [lit('Comment est le ruban de Pompon ?', ['Bleu.', 'Rouge.', 'Vert.']), vf('Il y a un seul lapin au refuge.', false)] },
      g2: { text: 'Inès a perdu son lapin, Pompon. Elle laisse un petit mot au refuge. Mais trois lapins blancs se ressemblent ! Tu lis le mot : Pompon a un ruban bleu. Inès serre Pompon dans ses bras.', qs: [lit('Pourquoi est-ce difficile de trouver Pompon ?', ['Les trois lapins se ressemblent.', 'Pompon est caché.', 'Le refuge est fermé.']), inf('Comment Inès se sent-elle à la fin ?', ['Heureuse.', 'Fâchée.', 'Fatiguée.'])] },
      g3: { text: 'Un matin, Léo trouve un petit mot sur la porte : Inès a perdu son lapin, Pompon. Au refuge, il y a trois lapins blancs, et ils se ressemblent beaucoup. Le mot dit que Pompon porte un ruban bleu, pas un collier. Tu trouves le bon lapin. Inès serre Pompon dans ses bras, et tu prépares son panier.', qs: [lit('Quel détail aide à trouver Pompon ?', ['Il porte un ruban bleu.', 'Il est gris.', 'Il est le plus petit.']), ev('Quelle phrase donne l’indice ?', 'Le mot dit'), inf('Pourquoi le collier bleu est-il un piège ?', ['Il est bleu aussi, mais ce n’est pas un ruban.', 'Il est rouge.', 'Pompon n’aime pas le bleu.'])] } } };

  Q.u2l4 = { goal: ['Écris des devinettes !', 'Les visiteurs veulent jouer : remplis la boîte à devinettes.'],
    pieces: { lire: 'Tu as lu les devinettes.', pattes: 'Tu as compté les pattes.', creer: 'Ta devinette est créée.', fin: 'La boîte à devinettes est pleine.' },
    end: 'Les visiteurs devinent tous les animaux !',
    story: {
      k: { text: 'Mamie Jo visite le refuge. Tu écris une devinette sur le chien.', qs: [pic('Qui visite le refuge ?', ['mamiejo', 'lila', 'karim']), pic('Quel animal est dans ta devinette ?', ['chien:marron', 'oiseau:bleu', 'poisson:jaune'])] },
      g1: { text: 'Le refuge ouvre ses portes. Les visiteurs veulent jouer aux devinettes. Il n’y a pas de cartes. Tu écris une devinette !', qs: [lit('Qu’est-ce que les visiteurs veulent ?', ['Jouer aux devinettes.', 'Manger une pomme.', 'Dormir.']), vf('Il y a beaucoup de cartes au début.', false)] },
      g2: { text: 'Aujourd’hui, c’est la journée portes ouvertes au refuge. Mamie Jo et les visiteurs veulent jouer aux devinettes, mais il n’y a pas de cartes. Tu lis des devinettes, puis tu écris la tienne. La boîte à devinettes est pleine !', qs: [lit('Quel était le problème ?', ['Il n’y avait pas de cartes.', 'Les animaux étaient perdus.', 'Il pleuvait.']), inf('Pourquoi faut-il de bons détails dans une devinette ?', ['Pour que les autres trouvent l’animal.', 'Pour que ce soit très long.', 'Pour cacher l’animal.'])] },
      g3: { text: 'Aujourd’hui, le refuge ouvre ses portes aux visiteurs. Mamie Jo adore les devinettes, mais la boîte est vide. Tu lis d’abord quelques devinettes pour voir comment elles marchent. Ensuite, tu écris la tienne avec des détails : les pattes, la couleur, où l’animal vit. À la fin, les visiteurs devinent tous les animaux.', qs: [lit('Qu’est-ce qui vient d’abord ?', ['Lire des devinettes.', 'Écrire la tienne.', 'Nourrir les animaux.']), ev('Quelle phrase dit quels détails écrire ?', 'Ensuite'), inf('Pourquoi lire des devinettes avant d’écrire ?', ['Pour savoir comment une devinette marche.', 'Pour finir plus vite.', 'Pour trouver Mamie Jo.'])] } } };

  // ======================================================= UNIT 3 — Le marché de Monsieur Karim
  Q.u3l1 = { goal: ['Range et compte !', 'Aide Monsieur Karim à ranger et à compter avant le marché.'],
    pieces: { tri: 'Les caisses sont rangées.', compte: 'Tout est compté.', fin: 'Les panneaux sont écrits.' },
    end: 'Le marché est prêt !',
    story: {
      k: { text: 'Monsieur Karim ouvre son camion au marché. Tu ranges les pommes.', qs: [pic('Qui as-tu aidé ?', ['karim', 'leo', 'lila']), pic('Qu’est-ce qu’on vend au marché ?', ['pomme:rouge', 'chat:noir', 'manteau:bleu'])] },
      g1: { text: 'C’est jour de marché. Les fruits et les légumes sont mélangés. Tu ranges les caisses. Tu comptes chaque chose.', qs: [lit('Qu’est-ce qui est mélangé ?', ['Les fruits et les légumes.', 'Les chats et les chiens.', 'Les pulls et les robes.']), vf('Tu comptes chaque chose.', true)] },
      g2: { text: 'C’est jour de marché. Monsieur Karim ouvre son camion : les fruits, les légumes et les crayons sont dans la même caisse ! Les panneaux sont vides. Tu ranges chaque caisse et tu écris le bon nombre. Les clients arrivent.', qs: [lit('Qu’est-ce qui est vide ?', ['Les panneaux.', 'Le camion.', 'Les paniers.']), inf('Pourquoi faut-il écrire le nombre ?', ['Pour savoir combien il y a de chaque chose.', 'Pour décorer.', 'Pour fermer le marché.'])] },
      g3: { text: 'C’est jour de marché sur la place. Monsieur Karim ouvre son camion et soupire : les fruits, les légumes et les crayons sont tous dans la même caisse. En plus, les panneaux sont vides. Tu tries chaque chose dans la bonne caisse, puis tu comptes. Quand les clients arrivent, chaque panneau montre le bon nombre.', qs: [lit('Qu’est-ce que tu fais après le tri ?', ['Je compte.', 'Je mange.', 'Je ferme le camion.']), ev('Quelle phrase montre que Monsieur Karim n’est pas content au début ?', 'C’est jour'), inf('Pourquoi Monsieur Karim soupire-t-il ?', ['Tout est mélangé.', 'Il fait trop chaud.', 'Il a faim.'])] } } };

  Q.u3l2 = { goal: ['Fais les courses de Mamie Jo !', 'Lis la liste de Mamie Jo et remplis son panier.'],
    pieces: { courses: 'Le panier est plein.', parle: 'Tu as demandé poliment.', fin: 'La deuxième liste est faite.' },
    end: 'Mamie Jo peut faire sa soupe !',
    story: {
      k: { text: 'Mamie Jo fait une soupe. Tu achètes des carottes.', qs: [pic('Qui fait une soupe ?', ['mamiejo', 'sami', 'leo']), pic('Qu’est-ce qu’on met dans la soupe ?', ['carotte', 'livre', 'balle:rouge'])] },
      g1: { text: 'Mamie Jo fait une soupe. Elle ne peut pas aller au marché. Elle te donne une liste. Tu remplis le panier.', qs: [lit('Qu’est-ce que Mamie Jo te donne ?', ['Une liste.', 'Un chapeau.', 'Un chat.']), vf('Mamie Jo va au marché.', false)] },
      g2: { text: 'Mamie Jo prépare une grande soupe pour les voisins. Elle ne peut pas aller au marché, alors elle te donne sa liste et un panier. Tu lis la liste et tu demandes poliment à Monsieur Karim. Le panier est exactement comme la liste.', qs: [lit('Pour qui est la soupe ?', ['Pour les voisins.', 'Pour les animaux.', 'Pour Monsieur Karim.']), inf('Pourquoi faut-il bien lire la liste ?', ['Pour acheter exactement ce qu’il faut.', 'Pour aller plus vite.', 'Pour jouer.'])] },
      g3: { text: 'Aujourd’hui, Mamie Jo prépare une grande soupe pour tous les voisins. Elle ne peut pas aller au marché, alors elle écrit une liste précise. Tu lis chaque ligne : combien de carottes, combien de tomates. Tu demandes poliment à Monsieur Karim et tu vérifies le panier. Le soir, toute la rue sent la soupe.', qs: [lit('Qu’est-ce que la liste dit ?', ['Combien il faut de chaque légume.', 'L’heure du repas.', 'Le nom des voisins.']), ev('Quelle phrase montre que la soupe est faite ?', 'Le soir'), inf('Pourquoi vérifies-tu le panier ?', ['Pour être sûr qu’il ne manque rien.', 'Pour le décorer.', 'Pour le vider.'])] } } };

  Q.u3l3 = { goal: ['Qu’est-ce qui manque ?', 'Compare le panier d’Inès et sa liste : trouve ce qui manque.'],
    pieces: { manque: 'Tu as trouvé ce qui manque.', mot: 'Tu as lu le mot d’Inès.', fin: 'Le panier est complet.' },
    end: 'Pompon mange bien !',
    story: {
      k: { text: 'Tu trouves les carottes d’Inès. Pompon mange les carottes.', qs: [pic('Qui as-tu aidé ?', ['ines', 'karim', 'paul']), pic('Qui mange les carottes ?', ['lapin:blanc+ruban:bleu', 'poisson:bleu', 'oiseau:jaune'])] },
      g1: { text: 'Inès fait les courses pour Pompon. À la maison, il manque quelque chose. Tu compares le panier et la liste. Tu trouves ce qui manque !', qs: [lit('Pour qui Inès fait-elle les courses ?', ['Pour Pompon.', 'Pour Léo.', 'Pour Mamie Jo.']), vf('Le panier est comme la liste au début.', false)] },
      g2: { text: 'Tu te souviens de Pompon ? Aujourd’hui, Inès fait les courses pour lui. Mais à la maison, le panier n’est pas comme la liste. Tu compares les deux et tu trouves ce qui manque. Pompon mange enfin ses carottes.', qs: [lit('Comment trouves-tu ce qui manque ?', ['Je compare le panier et la liste.', 'Je demande à Pompon.', 'Je compte les voisins.']), inf('Pourquoi Pompon est-il content à la fin ?', ['Il a son repas.', 'Il a un ruban rouge.', 'Il dort.'])] },
      g3: { text: 'Inès et Pompon, le lapin au ruban bleu, sont allés au marché. À la maison, Inès vide son panier sur la table. Elle relit sa liste : quelque chose ne va pas. Tu compares chaque ligne avec le panier et tu trouves ce qui manque. Inès retourne au marché, et Pompon mange enfin.', qs: [lit('Où Inès vide-t-elle son panier ?', ['Sur la table.', 'Dans le jardin.', 'Au refuge.']), ev('Quelle phrase montre qu’Inès voit le problème ?', 'Elle relit'), inf('Pourquoi Inès retourne-t-elle au marché ?', ['Pour acheter ce qui manque.', 'Pour rendre Pompon.', 'Pour voir Monsieur Karim danser.'])] } } };

  Q.u3l4 = { goal: ['Tiens l’étal !', 'Monsieur Karim est parti : c’est toi qui vends.'],
    pieces: { liste: 'Ta liste est écrite.', parle: 'Tu as servi les clients.', maths: 'Tu as compté les pièces.', fin: 'Les commandes sont finies.' },
    end: 'Ton étal est un succès !',
    story: {
      k: { text: 'Monsieur Karim part. Tu vends les pommes.', qs: [pic('Qui part une heure ?', ['karim', 'ines', 'mamiejo']), pic('Qu’est-ce qu’on donne pour payer ?', ['i:coin', 'i:envelope', 'i:clock'])] },
      g1: { text: 'Monsieur Karim doit partir. Il te donne son étal. Les clients arrivent. Tu vends les fruits.', qs: [lit('Qui vend au marché ?', ['Moi.', 'Le chat.', 'Léo.']), vf('Monsieur Karim reste à l’étal.', false)] },
      g2: { text: 'Monsieur Karim doit partir une heure. Il te confie son étal. Tu écris une liste, tu sers les clients et tu comptes les pièces. Quand il revient, tout est en ordre.', qs: [lit('Combien de temps Monsieur Karim part-il ?', ['Une heure.', 'Une semaine.', 'Une minute.']), inf('Pourquoi Monsieur Karim te confie-t-il son étal ?', ['Il sait que tu peux t’en occuper.', 'Il n’aime plus le marché.', 'Il est en vacances.'])] },
      g3: { text: 'Monsieur Karim doit partir une heure, et le marché est plein. Il te confie son étal et sa caisse. Tu écris ce que tu vends, tu demandes aux clients combien ils en veulent et tu comptes les pièces. Quand Monsieur Karim revient, il regarde la caisse et sourit. Ta liste va dans la bibliothèque de la cabane.', qs: [lit('Qu’est-ce que Monsieur Karim te confie ?', ['Son étal et sa caisse.', 'Son chat.', 'Son camion.']), ev('Quelle phrase montre que Monsieur Karim est content ?', 'Quand Monsieur Karim'), inf('Pourquoi regarde-t-il la caisse ?', ['Pour voir si l’argent est juste.', 'Pour la ranger.', 'Pour la peindre.'])] } } };

  // ======================================================= UNIT 4 — Sortir avec Sami
  Q.u4l1 = { goal: ['Prépare Sami pour la semaine !', 'Le temps change chaque jour : aide Sami à choisir ses vêtements.'],
    pieces: { tri: 'Les vêtements sont triés.', lire: 'Tu as lu la météo.', parle: 'Tu sais ce qu’il faut porter.', maths: 'Le temps et l’heure sont trouvés.', fin: 'Ta phrase météo est prête.' },
    end: 'Sami est prêt pour chaque temps !',
    story: {
      k: { text: 'Il pleut. Sami prend un parapluie.', qs: [pic('Qui prend un parapluie ?', ['sami', 'lila', 'karim']), pic('Qu’est-ce qu’on prend quand il pleut ?', ['parapluie:bleu', 'sandales:jaune', 'balle:rouge'])] },
      g1: { text: 'Sami veut jouer dehors. Lundi, il pleut. Mardi, il neige. Tu choisis ses vêtements chaque jour.', qs: [lit('Quel temps fait-il mardi ?', ['Il neige.', 'Il fait chaud.', 'Il pleut.']), vf('Sami veut rester à la maison.', false)] },
      g2: { text: 'Sami veut jouer dehors toute la semaine. Mais le temps change chaque jour, et ses vêtements sont mélangés. Tu lis la météo et tu choisis ce qu’il faut porter. Sami est prêt pour la pluie, la neige et le soleil.', qs: [lit('Quel était le problème ?', ['Le temps change et les vêtements sont mélangés.', 'Sami est malade.', 'Il n’y a pas de parc.']), inf('Pourquoi lis-tu la météo d’abord ?', ['Pour savoir ce qu’il faut porter.', 'Pour savoir l’heure.', 'Pour trouver un ami.'])] },
      g3: { text: 'Sami regarde le panneau de la météo sur la place. Lundi, il pleut ; mardi, il neige ; vendredi, il fait chaud. Ses vêtements sont tous dans une grosse pile. Tu tries la pile et tu prépares une tenue pour chaque jour. Maintenant, Sami peut jouer dehors, quel que soit le temps.', qs: [lit('Où Sami lit-il la météo ?', ['Sur le panneau de la place.', 'Dans un livre.', 'Sur le frigo.']), ev('Quelle phrase dit le temps de la semaine ?', 'Lundi'), inf('Pourquoi prépare-t-on une tenue pour chaque jour ?', ['Parce que le temps change chaque jour.', 'Parce que Sami aime le rouge.', 'Parce que c’est la fête.'])] } } };

  Q.u4l2 = { goal: ['Remplis le sac !', 'Sami oublie toujours quelque chose : remplis son sac avec la liste.'],
    pieces: { sac: 'Le sac de Sami est prêt.', manque: 'Le sac d’Inès est complet.', fin: 'Le dernier sac est prêt.' },
    end: 'Les amis partent à l’heure !',
    story: {
      k: { text: 'Sami va à la piscine. Tu mets son maillot dans le sac.', qs: [pic('Qui va à la piscine ?', ['sami', 'paul', 'lila']), pic('Qu’est-ce qu’on met pour nager ?', ['maillot:bleu', 'manteau:rouge', 'bonnet:vert'])] },
      g1: { text: 'Demain, la classe va à la piscine. Le sac de Sami est vide. Tu lis la liste de Sami. Tu remplis le sac. Sami est prêt !', qs: [lit('Où va la classe ?', ['À la piscine.', 'Au marché.', 'Au refuge.']), vf('Le sac de Sami est plein au début.', false)] },
      g2: { text: 'Demain, la classe va à la piscine, puis au parc sous la neige. Sami oublie toujours quelque chose, et le sac d’Inès est à moitié vide. Tu lis les listes et tu remplis les deux sacs. Les amis partent à l’heure.', qs: [lit('Qu’est-ce que Sami fait souvent ?', ['Il oublie quelque chose.', 'Il arrive en retard au marché.', 'Il chante.']), inf('Pourquoi les amis partent-ils à l’heure ?', ['Les sacs sont prêts.', 'Il pleut.', 'Le bus est en panne.'])] },
      g3: { text: 'La classe part en sortie : d’abord à la piscine, puis au parc sous la neige. Sami a une liste, mais il oublie toujours quelque chose. Le sac d’Inès est à moitié vide, lui aussi. Tu lis chaque liste et tu vérifies ce qui manque dans chaque sac. Grâce à toi, les deux amis partent à l’heure.', qs: [lit('Où va la classe après la piscine ?', ['Au parc sous la neige.', 'Au marché.', 'À la boutique.']), ev('Quelle phrase montre que le sac d’Inès n’est pas prêt ?', 'Le sac d’Inès'), inf('Pourquoi faut-il des choses différentes dans le sac ?', ['Les sorties ne sont pas pareilles.', 'Sami aime les sacs.', 'Il fait toujours chaud.'])] } } };

  Q.u4l3 = { goal: ['Habille Inès !', 'Lis la météo et le programme d’Inès : qu’est-ce qu’elle porte ?'],
    pieces: { habille: 'Inès est habillée.', questions: 'Tu as lu son programme.', parle: 'Tu sais pourquoi.', fin: 'Tu as fait le bon choix.' },
    end: 'Inès reste au chaud et au sec !',
    story: {
      k: { text: 'La neige tombe. Inès met un bonnet.', qs: [pic('Qui as-tu habillé ?', ['ines', 'karim', 'leo']), pic('Qu’est-ce qu’on met quand il fait froid ?', ['bonnet:rouge', 'short:jaune', 'sandales:bleu'])] },
      g1: { text: 'Inès a une journée chargée. Il fait froid et il pleut. Tu choisis ses vêtements. Elle reste au sec.', qs: [lit('Quel temps fait-il ?', ['Il fait froid et il pleut.', 'Il fait chaud.', 'Il neige.']), vf('Inès a froid à la fin.', false)] },
      g2: { text: 'Inès a une journée chargée : le marché, le parc et une visite. Sur le frigo, il y a la météo et son programme. Tu lis tout et tu l’aides à choisir ses vêtements. Inès sort bien habillée et reste au chaud.', qs: [lit('Où sont la météo et le programme ?', ['Sur le frigo.', 'Au marché.', 'Dans le sac.']), inf('Pourquoi faut-il lire le programme ?', ['Pour savoir où Inès va.', 'Pour savoir son âge.', 'Pour trouver Pompon.'])] },
      g3: { text: 'Inès a une journée chargée : le marché le matin, le parc à midi et une visite chez Mamie Jo. Sur le frigo, elle a collé la météo et son programme, mais elle est pressée. Tu lis la météo de chaque moment de la journée. Tu choisis des vêtements qui vont pour tout le programme. Inès sort, et elle reste au chaud et au sec toute la journée.', qs: [lit('Où va Inès à midi ?', ['Au parc.', 'Au marché.', 'Chez Mamie Jo.']), ev('Quelle phrase montre qu’Inès n’a pas le temps ?', 'Sur le frigo'), inf('Pourquoi choisir des vêtements pour tout le programme ?', ['Inès ne revient pas se changer.', 'Inès aime changer de tenue.', 'Il fait le même temps partout.'])] } } };

  Q.u4l4 = { goal: ['Écris une carte postale !', 'Le mur de Mamie Jo a une place vide : écris-lui une carte.'],
    pieces: { lire: 'Tu as lu les cartes des amis.', creer: 'Ta carte est créée.', parle: 'Tu as dit ce que tu préfères.', fin: 'Ta phrase de carte est écrite.' },
    end: 'Ta carte est sur le mur de Mamie Jo !',
    story: {
      k: { text: 'Tu écris une carte pour Mamie Jo. Mamie Jo accroche ta carte.', qs: [pic('Pour qui est ta carte ?', ['mamiejo', 'sami', 'karim']), pic('Qu’est-ce que tu as écrit ?', ['i:envelope', 'i:truck', 'pomme:rouge'])] },
      g1: { text: 'Mamie Jo a des cartes postales sur son mur. Il y a une place vide. Tu écris une carte. La carte va sur le mur !', qs: [lit('Où sont les cartes de Mamie Jo ?', ['Sur son mur.', 'Dans un panier.', 'Au marché.']), vf('Le mur est plein au début.', false)] },
      g2: { text: 'Mamie Jo collectionne les cartes postales du quartier. Sur son mur, il reste une place vide. Tu lis les cartes des amis, puis tu écris la tienne : le temps, ce que tu fais et ce que tu préfères. Mamie Jo l’accroche sur le mur.', qs: [lit('Qu’est-ce que tu lis d’abord ?', ['Les cartes des amis.', 'Un livre de recettes.', 'La liste de courses.']), inf('Pourquoi Mamie Jo est-elle contente ?', ['Son mur est complet.', 'Il neige.', 'Elle a un nouveau manteau.'])] },
      g3: { text: 'Mamie Jo collectionne les cartes postales de tout le quartier. Son mur est presque plein, mais il reste une place au milieu. Tu lis d’abord les cartes de Sami et d’Inès pour voir ce qu’ils racontent. Ensuite, tu écris ta carte : le temps qu’il fait, ce que tu fais et ce que tu préfères, avec une raison. Mamie Jo l’accroche au milieu du mur, et une copie va dans la bibliothèque.', qs: [lit('Où reste-t-il une place ?', ['Au milieu du mur.', 'En haut de l’armoire.', 'Sur la porte.']), ev('Quelle phrase dit ce que tu écris sur ta carte ?', 'Ensuite'), inf('Pourquoi lire les cartes des amis avant ?', ['Pour voir comment on écrit une carte.', 'Pour les jeter.', 'Pour trouver une adresse.'])] } } };

  // ======================================================= UNIT 5 — Le parc de Monsieur Paul
  Q.u5l1 = { goal: ['Trouve Moustache !', 'Moustache se cache dans le parc : lis les indices et trouve-le.'],
    pieces: { lire: 'Tu as lu les indices.', place: 'Tu sais où il se cache.', parle: 'Tu as dit où il est.', fin: 'Moustache est trouvé !' },
    end: 'Moustache dort sous le banc.',
    story: {
      k: { text: 'Monsieur Paul cherche son chat. Tu trouves Moustache dans l’arbre.', qs: [pic('Qui cherche son chat ?', ['paul', 'lila', 'ines']), pic('Qui est Moustache ?', ['chat:noir', 'chien:marron', 'lapin:blanc'])] },
      g1: { text: 'Monsieur Paul cherche son chat, Moustache. Moustache se cache sous le banc, puis dans l’arbre. Tu lis les indices. Tu le trouves !', qs: [lit('Comment s’appelle le chat ?', ['Moustache.', 'Pompon.', 'Biscuit.']), vf('Moustache est un chien.', false)] },
      g2: { text: 'Monsieur Paul cherche son chat noir, Moustache. Moustache adore se cacher : sous les bancs, dans les arbres, derrière les boîtes. Tu lis chaque indice et tu places Moustache. À la fin, il dort sous le banc.', qs: [lit('Où Moustache dort-il à la fin ?', ['Sous le banc.', 'Dans l’arbre.', 'Derrière la boîte.']), inf('Pourquoi est-ce difficile de trouver Moustache ?', ['Il change souvent de cachette.', 'Il est très grand.', 'Il est au marché.'])] },
      g3: { text: 'Ce matin, Moustache a quitté la maison de Monsieur Paul. Ce chat noir adore se cacher : sous les bancs, dans les arbres, derrière les boîtes. Monsieur Paul trouve des indices partout dans le parc. Tu lis chaque indice et tu regardes bien les petits mots : sous, sur, derrière, dans. Enfin, Moustache fait la sieste sous le banc.', qs: [lit('Qu’est-ce qui aide à trouver Moustache ?', ['Les petits mots : sous, sur, derrière, dans.', 'Les couleurs des fleurs.', 'Le bruit du marché.']), ev('Quelle phrase montre que Moustache est trouvé ?', 'Enfin'), inf('Pourquoi Monsieur Paul est-il inquiet au début ?', ['Son chat a quitté la maison.', 'Il pleut.', 'Il a perdu son chapeau.'])] } } };

  Q.u5l2 = { goal: ['Range le parc !', 'Le vent a tout dérangé : suis les consignes de Monsieur Paul.'],
    pieces: { range: 'Les balles sont rangées.', lire: 'Les consignes sont faites.', parle: 'Tu as donné des consignes.', fin: 'Le parc est rangé.' },
    end: 'Le parc est propre : voici ton badge de jardinier !',
    story: {
      k: { text: 'Le vent souffle sur le parc. Tu ranges les balles de Monsieur Paul.', qs: [pic('Qui as-tu aidé ?', ['paul', 'karim', 'sami']), pic('Qu’est-ce que le vent a déplacé ?', ['balle:rouge', 'i:truck', 'i:home'])] },
      g1: { text: 'Cette nuit, il y a eu du vent. Les balles et les chapeaux sont mal placés. Tu lis les consignes. Tu ranges le parc.', qs: [lit('Qu’est-ce qui a tout dérangé ?', ['Le vent.', 'Le chat.', 'Les enfants.']), vf('Le parc est rangé à la fin.', true)] },
      g2: { text: 'Cette nuit, il y a eu beaucoup de vent dans le parc. Les balles, les chapeaux et même les animaux sont mal placés. Monsieur Paul écrit des consignes, et tu les suis une par une. Le parc est rangé, et tu reçois un badge de jardinier.', qs: [lit('Qu’est-ce que tu reçois ?', ['Un badge de jardinier.', 'Un chapeau.', 'Une pomme.']), inf('Pourquoi faut-il suivre les consignes une par une ?', ['Pour mettre chaque chose à la bonne place.', 'Pour aller vite au marché.', 'Pour jouer au ballon.'])] },
      g3: { text: 'Cette nuit, un grand vent a soufflé sur le parc. Au matin, les balles sont dans les buissons, un chapeau est sur le toboggan, et les canards sont sur le banc ! Monsieur Paul écrit des consignes précises. Tu lis chaque consigne et tu remets tout à sa place. Pour te remercier, il te donne un badge de jardinier.', qs: [lit('Où est le chapeau au matin ?', ['Sur le toboggan.', 'Dans la mare.', 'Sous le banc.']), ev('Quelle phrase montre que Monsieur Paul te remercie ?', 'Pour te remercier'), inf('Pourquoi Monsieur Paul écrit-il des consignes précises ?', ['Pour que tout retourne à la bonne place.', 'Pour faire une liste de courses.', 'Pour écrire au journal.'])] } } };

  Q.u5l3 = { goal: ['Trouve la surprise !', 'Lis les indices dans l’ordre et trouve la surprise de Monsieur Paul.'],
    pieces: { chemin: 'Tu as suivi le chemin.', questions: 'Tu as lu les indices.', parle: 'Tu as raconté ton chemin.', maths: 'Le cahier de Monsieur Paul est fait.', fin: 'Tu as trouvé la surprise !' },
    end: 'Une invitation pour la fête du quartier !',
    story: {
      k: { text: 'Monsieur Paul cache un panier. Tu trouves le panier.', qs: [pic('Qui a caché la surprise ?', ['paul', 'lila', 'lina']), pic('Qu’est-ce que tu as trouvé ?', ['panier', 'chat:noir', 'manteau:rouge'])] },
      g1: { text: 'Monsieur Paul cache une surprise. Tu lis les indices. Tu suis le chemin. C’est un panier avec une invitation !', qs: [lit('Qu’est-ce qu’il y a dans le panier ?', ['Une invitation.', 'Un chat.', 'Un ballon.']), vf('Tu lis les indices.', true)] },
      g2: { text: 'Monsieur Paul a caché une surprise dans le parc. Les indices marchent seulement dans l’ordre, et il y a deux bancs ! Tu lis chaque indice et tu suis le bon chemin. Dans le panier, il y a une invitation pour la fête du quartier.', qs: [lit('Pourquoi faut-il faire attention ?', ['Il y a deux bancs.', 'Il pleut.', 'Le parc est fermé.']), inf('Pourquoi faut-il lire les indices dans l’ordre ?', ['Chaque indice mène au suivant.', 'Ils sont tous pareils.', 'Pour finir plus vite.'])] },
      g3: { text: 'Monsieur Paul a caché une surprise pour les enfants du quartier. Il te donne le premier indice : chaque indice mène au suivant. Attention, il y a deux bancs dans le parc ! Tu relis les détails pour choisir le bon. Au bout du chemin, tu trouves un panier de pique-nique avec une invitation pour la fête du quartier.', qs: [lit('Qu’est-ce que tu trouves au bout du chemin ?', ['Un panier de pique-nique avec une invitation.', 'Moustache.', 'Un badge.']), ev('Quelle phrase montre le piège ?', 'Attention'), inf('Pourquoi relis-tu les détails ?', ['Pour choisir le bon banc.', 'Pour compter les arbres.', 'Pour trouver Monsieur Paul.'])] } } };

  Q.u5l4 = { goal: ['Invente un jeu de piste !', 'Les petits-enfants de Monsieur Paul veulent une nouvelle chasse : cache les animaux.'],
    pieces: { cache: 'Le hérisson est caché.', parle: 'Ton indice est dit.', fin: 'Ton indice est écrit.' },
    end: 'Ton jeu de piste est dans la bibliothèque !',
    story: {
      k: { text: 'Tu caches le hérisson. Les enfants de Monsieur Paul trouvent le hérisson.', qs: [pic('Qu’est-ce que tu as caché ?', ['herisson', 'pomme:rouge', 'chapeau:bleu']), pic('Qui as-tu aidé ?', ['paul', 'karim', 'lila'])] },
      g1: { text: 'Les petits-enfants de Monsieur Paul veulent jouer. Tu caches le hérisson. Tu écris un indice. Ils le trouvent !', qs: [lit('Qu’est-ce que tu écris ?', ['Un indice.', 'Une liste.', 'Une carte postale.']), vf('Les enfants trouvent le hérisson.', true)] },
      g2: { text: 'Les petits-enfants de Monsieur Paul visitent le parc. Ils veulent une nouvelle chasse, mais Monsieur Paul n’a plus d’idées. Tu caches le hérisson et tu écris des indices précis. Ton jeu de piste va dans la bibliothèque.', qs: [lit('Quel était le problème ?', ['Monsieur Paul n’avait plus d’idées.', 'Le hérisson était perdu.', 'Il neigeait.']), inf('Pourquoi un indice doit-il être précis ?', ['Pour qu’on trouve la bonne cachette.', 'Pour être très long.', 'Pour être drôle.'])] },
      g3: { text: 'Les petits-enfants de Monsieur Paul arrivent au parc pour la journée. Ils ont déjà fait toutes les chasses de leur grand-père et veulent quelque chose de nouveau. C’est toi qui inventes ! Tu caches le hérisson et tu écris des indices avec des mots de position. Ils trouvent tout, et ton jeu de piste rejoint la bibliothèque de la cabane.', qs: [lit('Qu’est-ce que les enfants veulent ?', ['Une nouvelle chasse.', 'Un goûter.', 'Un ballon.']), ev('Quelle phrase dit que c’est ton tour d’inventer ?', 'C’est toi'), inf('Pourquoi utiliser des mots de position ?', ['Pour dire exactement où est le hérisson.', 'Pour dire sa couleur.', 'Pour dire l’heure.'])] } } };

  // ======================================================= UNIT 6 — La fête de Mamie Jo
  Q.u6l1 = { goal: ['Prépare la fête !', 'Samedi, c’est la fête : aide Mamie Jo avec les invitations.'],
    pieces: { lire: 'Tu as lu l’invitation.', tri: 'Les boîtes de la fête sont rangées.', parle: 'Tu as invité les voisins.', fin: 'Les invitations sont parties.' },
    end: 'Tous les voisins sont invités !',
    story: {
      k: { text: 'Mamie Jo prépare la fête. Tu ranges les invitations.', qs: [pic('Qui prépare la fête ?', ['mamiejo', 'leo', 'sami']), pic('Qu’est-ce qu’on envoie aux voisins ?', ['invitation', 'os', 'bottes:noir'])] },
      g1: { text: 'Samedi, c’est la fête du quartier. Mamie Jo écrit des invitations. Tu ranges les boîtes. Tous les voisins sont invités !', qs: [lit('Quand est la fête ?', ['Samedi.', 'Lundi.', 'Ce soir.']), vf('Les voisins sont invités.', true)] },
      g2: { text: 'Mamie Jo lit l’invitation trouvée au parc : samedi, c’est la fête du quartier ! Mais rien n’est prêt. Tu lis les invitations, tu ranges les boîtes et tu invites les voisins. Tout le monde va venir.', qs: [lit('Où Mamie Jo a-t-elle trouvé l’invitation ?', ['Au parc.', 'Au marché.', 'À la boutique.']), inf('Pourquoi faut-il se dépêcher ?', ['La fête est samedi et rien n’est prêt.', 'Il va neiger.', 'Mamie Jo part en voyage.'])] },
      g3: { text: 'Mamie Jo ouvre le panier de la chasse au trésor et lit l’invitation : samedi, c’est la fête du quartier ! Elle regarde autour d’elle : pas d’invitations, pas de liste, et les fournitures sont en désordre. Tu lis les invitations pour vérifier le jour et l’heure. Ensuite, tu ranges les fournitures dans les bonnes boîtes. Avant samedi, chaque voisin a son invitation.', qs: [lit('Qu’est-ce que tu vérifies sur les invitations ?', ['Le jour et l’heure.', 'La couleur du papier.', 'Le nom du chat.']), ev('Quelle phrase montre que rien n’est prêt ?', 'Elle regarde'), inf('Pourquoi vérifier le jour et l’heure ?', ['Pour que les voisins viennent au bon moment.', 'Pour décorer la place.', 'Pour faire une soupe.'])] } } };

  Q.u6l2 = { goal: ['Décore la place !', 'Lis le plan de Mamie Jo et décore la place pour la fête.'],
    pieces: { deco: 'Les décorations sont prêtes.', place: 'La place est décorée.', parle: 'Tu as choisi des décorations.', fin: 'La dernière liste est faite.' },
    end: 'La place est belle !',
    story: {
      k: { text: 'Mamie Jo dessine un plan. Tu accroches une guirlande.', qs: [pic('Qui a fait le plan ?', ['mamiejo', 'paul', 'lina']), pic('Qu’est-ce qu’on accroche pour la fête ?', ['guirlande', 'carotte', 'chaussettes:rouge'])] },
      g1: { text: 'C’est samedi matin. La place est vide. Mamie Jo a un plan. Tu mets les guirlandes et les ballons. La place est belle !', qs: [lit('Comment est la place au début ?', ['Vide.', 'Pleine.', 'Mouillée.']), vf('Mamie Jo a un plan.', true)] },
      g2: { text: 'C’est samedi matin, et la place est vide. Le plan de Mamie Jo mélange les nombres, les couleurs et les places. Tu lis le plan avec attention et tu installes chaque décoration. La place est décorée exactement comme prévu.', qs: [lit('Qu’est-ce que le plan mélange ?', ['Les nombres, les couleurs et les places.', 'Les fruits et les légumes.', 'Les chats et les chiens.']), inf('Pourquoi lire le plan avec attention ?', ['Il y a beaucoup de détails.', 'Il est en anglais.', 'Il est très court.'])] },
      g3: { text: 'Samedi matin, la place est encore vide, et la fête commence à midi. Mamie Jo a dessiné un plan, mais il est plein de détails : combien de ballons, de quelle couleur et où. Tu lis chaque ligne et tu prépares les décorations. Puis tu les places une par une. À midi, la place est exactement comme sur le plan.', qs: [lit('À quelle heure commence la fête ?', ['À midi.', 'À huit heures.', 'Le soir.']), ev('Quelle phrase montre que le travail est réussi ?', 'À midi'), inf('Pourquoi préparer avant de placer ?', ['Pour avoir le bon nombre et les bonnes couleurs.', 'Pour finir après la fête.', 'Pour jouer.'])] } } };

  Q.u6l3 = { goal: ['Démêle les mélanges !', 'La fête commence, mais tout se mélange : aide chaque invité.'],
    pieces: { lapins: 'Pompon est retrouvé.', robe: 'La robe est trouvée.', preuve: 'Tu as trouvé la preuve.', maths: 'Le goûter est partagé.' },
    end: 'La fête continue !',
    story: {
      k: { text: 'Pompon arrive à la fête. Tu partages le gâteau.', qs: [pic('Qui est Pompon ?', ['lapin:blanc+ruban:bleu', 'chat:noir', 'canard:jaune']), pic('Qu’est-ce que tu as partagé ?', ['gateau', 'chaussures:noir', 'livre'])] },
      g1: { text: 'La fête commence. Les lapins sont mélangés. Les robes aussi ! Tu lis les petits mots. Tu aides chaque invité.', qs: [lit('Qu’est-ce qui est mélangé ?', ['Les lapins et les robes.', 'Les livres.', 'Les voitures.']), vf('La fête s’arrête.', false)] },
      g2: { text: 'La fête commence et les invités arrivent. Mais tout se mélange : les lapins, les robes et même le goûter ! Tu lis les petits mots et tu trouves la preuve. Chaque problème est réglé, et la fête continue.', qs: [lit('Comment règles-tu les problèmes ?', ['Avec les petits mots.', 'Avec un ballon.', 'Avec de la peinture.']), inf('Pourquoi chercher la preuve dans le texte ?', ['Pour être sûr de la réponse.', 'Pour finir plus vite.', 'Pour décorer.'])] },
      g3: { text: 'La fête du quartier commence, et les invités arrivent les uns après les autres. Très vite, tout se mélange : deux lapins blancs se ressemblent, une robe est au mauvais endroit et le goûter n’est pas partagé. Pour chaque problème, tu lis le petit mot et tu cherches la phrase qui le prouve. Tu partages aussi le goûter en parts égales. Chaque invité repart content, et la fête continue.', qs: [lit('Comment partages-tu le goûter ?', ['En parts égales.', 'Tout pour moi.', 'Je ne le partage pas.']), ev('Quelle phrase dit tous les problèmes ?', 'Très vite'), inf('Pourquoi chercher la phrase qui prouve ?', ['Pour ne pas se tromper d’invité.', 'Pour lire plus vite.', 'Pour faire un dessin.'])] } } };

  Q.u6l4 = { goal: ['Raconte la fête !', 'Les photos sont mélangées : remets-les en ordre et écris l’histoire.'],
    pieces: { ordre: 'Les photos sont en ordre.', raconte: 'Tu as raconté la fête.', livre: 'Ton livre est écrit.', lis: 'Tu as lu ton livre.', fin: 'La dernière phrase est écrite.' },
    end: 'Ton livre est dans la bibliothèque !',
    story: {
      k: { text: 'Mamie Jo prend des photos de la fête. Tu fais un livre avec les photos.', qs: [pic('Qui a pris les photos ?', ['mamiejo', 'karim', 'sami']), pic('Qu’est-ce que tu as fait ?', ['livre', 'gateau', 'balle:rouge'])] },
      g1: { text: 'Après la fête, Mamie Jo regarde ses photos. Elles sont mélangées. Tu les remets en ordre. Tu écris un livre !', qs: [lit('Qu’est-ce qui est mélangé ?', ['Les photos.', 'Les fruits.', 'Les vêtements.']), vf('Tu écris un livre.', true)] },
      g2: { text: 'Après la fête, Mamie Jo veut se souvenir de tout. Mais ses photos sont mélangées, et il n’y a pas encore d’histoire. Tu remets les photos dans l’ordre, tu racontes la fête et tu écris ton livre. Il rejoint la bibliothèque de la cabane.', qs: [lit('Où va ton livre ?', ['Dans la bibliothèque de la cabane.', 'Au marché.', 'À la poubelle.']), inf('Pourquoi remettre les photos dans l’ordre d’abord ?', ['Pour raconter l’histoire du début à la fin.', 'Pour les colorier.', 'Pour les compter.'])] },
      g3: { text: 'Le lendemain de la fête, Mamie Jo étale ses photos sur la table. Elles sont toutes mélangées, et elle ne se souvient plus de l’ordre. Tu regardes les indices sur chaque photo : le soleil, les décorations, le goûter. Tu les remets dans l’ordre, puis tu racontes et tu écris l’histoire. Ton livre rejoint la bibliothèque, et Mamie Jo le relit souvent.', qs: [lit('Quels indices t’aident à trouver l’ordre ?', ['Le soleil, les décorations, le goûter.', 'Le nom des photos.', 'La couleur de la table.']), ev('Quelle phrase montre que Mamie Jo aime ton livre ?', 'Ton livre'), inf('Pourquoi le soleil est-il un bon indice ?', ['Il change de place pendant la journée.', 'Il est jaune.', 'Il fait chaud.'])] } } };

  // ======================================================= UNIT 7 — On parle !
  Q.u7l1 = { goal: ['Trouve le manteau !', 'Il neige : aide Mamie Jo à trouver son manteau et ses affaires.'],
    pieces: { ecoute: 'Tu as trouvé les affaires.', detective: 'Tu as dit où elles sont.', lecture: 'Tu as lu le texte.', fin: 'La phrase du détective est prête.' },
    end: 'Mamie Jo sort dans la neige !',
    story: {
      k: { text: 'Mamie Jo cherche son manteau. Elle trouve le manteau sous le chat.', qs: [pic('Qui cherche son manteau ?', ['mamiejo', 'lila', 'ines']), pic('Où est le manteau ?', ['chat:noir', 'arbre', 'banc'])] },
      g1: { text: 'Il neige. Mamie Jo veut sortir. Elle cherche son manteau rouge. Il est sous le chat ! Elle peut sortir.', qs: [lit('De quelle couleur est le manteau ?', ['Rouge.', 'Bleu.', 'Vert.']), vf('Le manteau est sur la chaise.', false)] },
      g2: { text: 'Il neige, et Mamie Jo veut sortir. Mais son manteau, son bonnet et ses gants sont cachés partout ! Tu cherches chaque chose et tu dis où elle est. Enfin, Mamie Jo met son manteau et sort dans la neige.', qs: [lit('Pourquoi Mamie Jo a-t-elle besoin d’aide ?', ['Ses affaires sont cachées.', 'Elle est malade.', 'Elle a perdu son chat.']), inf('Pourquoi Mamie Jo veut-elle son manteau ?', ['Parce qu’il fait froid.', 'Parce qu’il fait chaud.', 'Parce que c’est la fête.'])] },
      g3: { text: 'Il neige sur le quartier, et Mamie Jo veut aller au marché. Mais son manteau, son bonnet, son écharpe et ses gants sont cachés partout dans la cabane. Tu écoutes, tu cherches et tu dis exactement où chaque chose se trouve. Le manteau rouge était sous Moustache, qui dormait dessus ! Mamie Jo met tout et sort dans la neige.', qs: [lit('Où était le manteau ?', ['Sous Moustache.', 'Dans l’armoire.', 'Sur la porte.']), ev('Quelle phrase dit où était le manteau ?', 'Le manteau rouge'), inf('Pourquoi le manteau était-il difficile à trouver ?', ['Le chat dormait dessus.', 'Il était tout petit.', 'Il était dehors.'])] } } };

  Q.u7l2 = { goal: ['Trouve Biscuit !', 'Biscuit est perdu dans le parc : guide Sami jusqu’à lui.'],
    pieces: { chemin: 'Tu as trouvé le chemin.', lecture: 'Tu as lu le mot de Monsieur Paul.', guide: 'Tu as guidé Sami.', fin: 'La phrase du guide est prête.' },
    end: 'Sami retrouve Biscuit près de la mare !',
    story: {
      k: { text: 'Sami perd son chien, Biscuit. Sami retrouve Biscuit.', qs: [pic('Qui a perdu son chien ?', ['sami', 'paul', 'lila']), pic('Qui est Biscuit ?', ['chien:marron', 'chat:noir', 'lapin:blanc'])] },
      g1: { text: 'Sami va au parc avec Biscuit. Biscuit court après un écureuil. Il est perdu ! Tu guides Sami jusqu’à la mare.', qs: [lit('Après quoi Biscuit court-il ?', ['Un écureuil.', 'Un ballon.', 'Un chat.']), vf('Biscuit est près de la mare.', true)] },
      g2: { text: 'Sami promène son chien Biscuit au parc. Biscuit court après un écureuil et disparaît. Sami ne connaît pas le chemin, mais Monsieur Paul a vu Biscuit près de la mare. Tu guides Sami, et il retrouve son chien.', qs: [lit('Qui a vu Biscuit ?', ['Monsieur Paul.', 'Mamie Jo.', 'Inès.']), inf('Comment Sami se sent-il au début ?', ['Triste et inquiet.', 'Content.', 'Fatigué.'])] },
      g3: { text: 'Sami promène Biscuit dans le grand parc. Soudain, Biscuit voit un écureuil et part en courant. Sami ne connaît pas bien le parc, et il est très inquiet. Monsieur Paul lui laisse un mot : il a vu Biscuit près de la mare. Avec tes indications, Sami tourne au bon endroit et retrouve Biscuit, qui boit tranquillement.', qs: [lit('Qu’est-ce que Biscuit fait à la fin ?', ['Il boit tranquillement.', 'Il court encore.', 'Il dort sous le banc.']), ev('Quelle phrase dit où est Biscuit ?', 'Monsieur Paul'), inf('Pourquoi Sami a-t-il besoin de tes indications ?', ['Il ne connaît pas bien le parc.', 'Il ne voit pas la mare.', 'Il ne veut pas marcher.'])] } } };

  Q.u7l3 = { goal: ['Aide Monsieur Karim !', 'Le marché est plein : sers les clients poliment avec Monsieur Karim.'],
    pieces: { commande: 'Les commandes sont prêtes.', aide: 'Tu as proposé ton aide.', lecture: 'Tu as lu le message.', maths: 'Les clients ont payé.', fin: 'La phrase polie est prête.' },
    end: 'Monsieur Karim te donne une belle pomme !',
    story: {
      k: { text: 'Tu aides Monsieur Karim. Il te donne une pomme.', qs: [pic('Qui as-tu aidé ?', ['karim', 'leo', 'lila']), pic('Qu’est-ce que Monsieur Karim te donne ?', ['pomme:rouge', 'chapeau:bleu', 'livre'])] },
      g1: { text: 'Il y a beaucoup de clients au marché. Monsieur Karim est tout seul. Tu l’aides poliment. Il te donne une pomme !', qs: [lit('Comment parles-tu aux clients ?', ['Poliment.', 'Très fort.', 'En anglais.']), vf('Monsieur Karim a beaucoup d’aide au début.', false)] },
      g2: { text: 'Le marché est plein, et Monsieur Karim est tout seul. Il ne peut pas servir, compter et porter en même temps. Tu demandes « Je peux t’aider ? » et tu prépares chaque commande. Pour te remercier, il te donne une belle pomme.', qs: [lit('Qu’est-ce que Monsieur Karim ne peut pas faire seul ?', ['Servir, compter et porter en même temps.', 'Ouvrir son camion.', 'Lire.']), inf('Pourquoi te donne-t-il une pomme ?', ['Pour te remercier.', 'Parce qu’elle est abîmée.', 'Pour la vendre.'])] },
      g3: { text: 'Ce matin, le marché est plein de clients, et Monsieur Karim est tout seul derrière son étal. Il essaie de servir, de compter et de porter les paniers en même temps. Tu t’approches et tu demandes poliment : « Je peux t’aider ? » Ensemble, vous préparez chaque commande et vous rendez la monnaie. À la fin, il choisit sa plus belle pomme pour toi.', qs: [lit('Qu’est-ce que vous faites ensemble ?', ['Nous préparons les commandes et rendons la monnaie.', 'Nous rangeons la boutique.', 'Nous cherchons un chat.']), ev('Quelle phrase montre que tu proposes ton aide ?', 'Tu t’approches'), inf('Pourquoi Monsieur Karim choisit-il sa plus belle pomme ?', ['Il est très reconnaissant.', 'Il ne l’aime pas.', 'Elle coûte cher.'])] } } };

  Q.u7l4 = { goal: ['Qui a fait ça ?', 'Il y a de la peinture partout au refuge : mène l’enquête.'],
    pieces: { ordre: 'Tu sais dans quel ordre.', enquete: 'L’enquête est faite.', raconte: 'Tu as tout raconté.', fin: 'Le rapport du détective est écrit.' },
    end: 'C’était le petit chat gris !',
    story: {
      k: { text: 'La peinture de Léo tombe. Tu trouves le chat gris.', qs: [pic('Qui a fait tomber la peinture ?', ['chat:gris', 'chien:marron', 'lapin:blanc']), pic('Qui as-tu aidé ?', ['leo', 'karim', 'lila'])] },
      g1: { text: 'Léo arrive au refuge. Le pot de peinture est tombé. Il y a des pattes bleues partout. C’est le petit chat gris !', qs: [lit('De quelle couleur sont les traces ?', ['Bleues.', 'Rouges.', 'Vertes.']), vf('Le chien a fait tomber le pot.', false)] },
      g2: { text: 'Ce matin, Léo arrive au refuge. Le pot de peinture est par terre, et il y a des traces bleues partout. Tu remets les indices dans l’ordre et tu mènes l’enquête. C’était le petit chat gris, et tu racontes toute l’histoire.', qs: [lit('Qu’est-ce que Léo trouve par terre ?', ['Le pot de peinture.', 'Un manteau.', 'Une pomme.']), inf('Comment sait-on que c’est un animal ?', ['Il y a des traces de pattes.', 'Il y a une lettre.', 'Léo l’a vu.'])] },
      g3: { text: 'Hier, Léo voulait peindre la niche du chien en bleu. Ce matin, quand il arrive, le pot est renversé et il y a de petites traces bleues jusqu’au panier des chats. Les traces sont trop petites pour le chien. Tu remets les indices dans l’ordre et tu mènes l’enquête. Le coupable, c’est le petit chat gris, qui a encore les pattes bleues !', qs: [lit('Où vont les traces ?', ['Jusqu’au panier des chats.', 'Jusqu’à la mare.', 'Jusqu’au marché.']), ev('Quelle phrase montre que ce n’est pas le chien ?', 'Les traces'), inf('Pourquoi les pattes bleues du chat sont-elles une preuve ?', ['Il a marché dans la peinture.', 'Il est né bleu.', 'Il aime le bleu.'])] } } };

  Q.u7l5 = { goal: ['Inès est en retard !', 'Aide Inès à se préparer, puis raconte ta journée.'],
    pieces: { ordre: 'Le matin d’Inès est en ordre.', journee: 'Tu as lu sa journée.', majournee: 'Tu as raconté ta journée.', fin: 'Ta phrase du matin est prête.' },
    end: 'Inès arrive à l’école à l’heure (presque) !',
    story: {
      k: { text: 'Le réveil sonne. Inès se lève vite.', qs: [pic('Qui est en retard ?', ['ines', 'paul', 'karim']), pic('Qu’est-ce qui sonne ?', ['i:clock', 'i:envelope', 'cadeau'])] },
      g1: { text: 'C’est lundi. Le réveil sonne. Inès se rendort ! Elle doit se préparer très vite.', qs: [lit('Quel jour est-ce ?', ['Lundi.', 'Samedi.', 'Dimanche.']), vf('Inès se lève tout de suite.', false)] },
      g2: { text: 'Lundi matin, le réveil sonne à sept heures. Inès est fatiguée et se rendort. À sept heures et demie, elle doit se préparer très vite. Tu remets son matin dans l’ordre, puis tu racontes le tien.', qs: [lit('À quelle heure sonne le réveil ?', ['À sept heures.', 'À midi.', 'À huit heures et demie.']), inf('Pourquoi Inès doit-elle se dépêcher ?', ['Elle s’est rendormie.', 'Elle va à la fête.', 'Il neige.'])] },
      g3: { text: 'Lundi matin, le réveil sonne à sept heures, mais Inès est très fatiguée. Elle se rendort. Quand elle ouvre les yeux, il est déjà sept heures et demie ! Elle se lave, s’habille et déjeune en quatre minutes. Elle arrive à l’école juste quand la cloche sonne.', qs: [lit('Qu’est-ce qu’Inès fait très vite ?', ['Elle se lave, s’habille et déjeune.', 'Elle joue au parc.', 'Elle range sa chambre.']), ev('Quelle phrase montre qu’Inès est en retard ?', 'Quand elle'), inf('Est-ce qu’Inès est en retard à l’école ?', ['Non, elle arrive juste à l’heure.', 'Oui, très en retard.', 'Elle ne va pas à l’école.'])] } } };

  Q.u7l6 = { goal: ['Sois reporter !', 'Le journal du quartier a besoin d’interviews : pose de bonnes questions.'],
    pieces: { interview: 'Tu as lu les interviews.', reporter: 'Tu as interviewé les voisins.', fin: 'La question du reporter est prête.' },
    end: 'Le journal du quartier est plein d’histoires !',
    story: {
      k: { text: 'Madame Lila écrit le journal. Tu poses des questions avec un micro.', qs: [pic('Qui écrit le journal ?', ['lila', 'sami', 'leo']), pic('Qu’est-ce qu’un reporter utilise ?', ['i:mic', 'i:truck', 'i:clock'])] },
      g1: { text: 'C’est la fête du quartier. Madame Lila écrit le journal. Tu poses des questions aux voisins. Tu es reporter !', qs: [lit('Qui écrit le journal ?', ['Madame Lila.', 'Monsieur Karim.', 'Léo.']), vf('Tu poses des questions aux voisins.', true)] },
      g2: { text: 'Madame Lila écrit le journal du quartier et a besoin d’un reporter. Mais les voisins répondent seulement « oui » ou « non ». Tu poses une autre question pour en savoir plus. Le journal est plein de vraies histoires.', qs: [lit('Quel était le problème ?', ['Les voisins répondaient seulement oui ou non.', 'Il n’y avait pas de journal.', 'Il pleuvait.']), inf('Pourquoi poser une autre question ?', ['Pour avoir une vraie histoire.', 'Pour finir plus vite.', 'Pour changer de voisin.'])] },
      g3: { text: 'Le jour de la fête, Madame Lila prépare un numéro spécial du journal du quartier. Elle te donne un micro : tu es son reporter. Au début, les voisins répondent seulement « oui » ou « non ». Alors tu poses une deuxième question : pourquoi, comment, avec qui ? Le journal se remplit de vraies histoires.', qs: [lit('Qu’est-ce que Madame Lila te donne ?', ['Un micro.', 'Un chapeau.', 'Une pomme.']), ev('Quelle phrase montre comment tu règles le problème ?', 'Alors'), inf('Pourquoi « pourquoi » et « comment » sont-elles de bonnes questions ?', ['On ne peut pas répondre seulement oui ou non.', 'Elles sont courtes.', 'Elles sont drôles.'])] } } };

  // ======================================================= UNIT 8 — La cabane à histoires (goal and pieces only:
  // the chapter book and the show have their own endings)
  Q.u8l1 = { goal: ['Lis l’histoire de la lune !', 'Lis les quatre premiers chapitres de « La lune en papier ».'],
    pieces: { ch1: 'Le chapitre 1 est lu.', ch2: 'Le chapitre 2 est lu.', ch3: 'Le chapitre 3 est lu.', ch4: 'Le chapitre 4 est lu.', quiz1: 'Tu as répondu aux questions.' },
    end: 'À suivre…' };
  Q.u8l2 = { goal: ['Finis l’histoire de la lune !', 'Lis la fin de « La lune en papier ».'],
    pieces: { ch5: 'Le chapitre 5 est lu.', ch6: 'Le chapitre 6 est lu.', ch7: 'Le chapitre 7 est lu.', ch8: 'Le chapitre 8 est lu.', quiz2: 'Tu as répondu aux questions.', raconte: 'Tu as raconté l’histoire.' },
    end: 'Fin de l’histoire !' };
  Q.u8l3 = { goal: ['Prépare le spectacle !', 'Aide Lina : tout doit être prêt pour le spectacle de ce soir.'],
    pieces: { lire: 'Tu as lu le programme.', salle: 'Les chaises sont prêtes.', decor: 'Le décor est prêt.', sortie: 'Tout est vérifié.', dire: 'Tu as expliqué.' },
    end: 'Le spectacle commence !' };

  /* Wire the stories into the lessons: the closing step « La fin de l’histoire » (just before the exit reading check,
     in both routes), its picture (the lesson's ending scene) and the evidence sentences. */
  const CUR = ARA.curriculum;
  Q.STEP = 'histoire';
  Object.keys(Q).forEach(id => {
    const q = Q[id], L = q && q.goal && CUR.byId[id]; if (!L) return;
    L.quest = q;
    if (!q.story || L.steps.some(s => s.id === Q.STEP)) return;
    const pic = L.outcome && L.outcome.scene ? L.outcome.scene : null;
    const texts = {};
    Object.keys(q.story).forEach(b => {
      const t = q.story[b], sents = ARA.phonics.sentences(t.text);
      texts[b] = [{ title: 'La fin de l’histoire', text: t.text, pic: pic, qs: t.qs.map(x => {
        if (x.kind !== 'evidence' || typeof x.ev !== 'string') return x;
        const i = sents.findIndex(s => s.indexOf(x.ev) === 0);
        return Object.assign({}, x, { ev: i, hint: 'Relis le texte : quelle phrase le dit ?' });
      }) }];
    });
    const min = CUR.minutes(L) > 72 ? 2 : 3;
    // unit 7 missions are the tutor's 60-minute session plans (« Ce qu’on veut dire »): the story ending takes its
    // minutes from the warm-up and the end check, so the session stays 60 minutes
    if (L.unit === 7) [['warm', 1], ['fin', 2]].forEach(([id, d]) => { const s = L.steps.find(x => x.id === id); if (s) s.min -= d; });
    const at = L.steps.findIndex(s => s.id === 'lis2');
    L.steps.splice(at >= 0 ? at : L.steps.length, 0, { id: Q.STEP, type: ARA.acts && ARA.acts.histoire ? 'histoire' : 'questions', title: 'La fin de l’histoire', min: min, core: true, skill: 'lecture', texts: texts, story: true,
      goal: 'The story closes: a recap of this mission, then questions about the story itself (the problem, how it was solved, how it ended; inference and evidence from Grade 2).',
      tutor: { fr: 'Raconte-moi l’histoire. Quel était le problème ? Comment est-ce qu’on l’a réglé ?', en: 'The end of the story. After the questions, ask the child to retell the story in three parts: the problem, what we did, how it ended.', answers: [q.end] } });
    if (L.short && L.short.indexOf(Q.STEP) < 0) { const k = L.short.indexOf('lis2'); L.short.splice(k >= 0 ? k : L.short.length, 0, Q.STEP); }
  });
})(typeof window !== 'undefined' ? window : globalThis);
