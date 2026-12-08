/* READING BANK — the hand-written passages of the top rung (★★★★★: make an inference, then show the evidence).
   Rungs ★ to ★★★★ are built from the lexicon by js/engine/reading.js, so they never run out.
   One list per theme (each lesson reads about its own adventure); each passage belongs to ONE grade:
     g     0 = K (a riddle with pictures), 1 = Grade 1, 2 = Grade 2, 3 = Grade 3 — a child only meets the passages of
           their own grade's ★★★★★ (tests/content-check.js: at least two per theme and grade)
     t     the passage (two or three short sentences: everything needed to answer is written here)
     q     the inference question                 o / pics   the choices, the FIRST one is right (they are shuffled on screen)
     evp   « Montre les mots qui le disent. » phrase choices: [words copied from the passage, 1 if it is a real clue]
           — every genuinely useful clue is marked 1, and the tutor can always accept a spoken explanation
     ev    or: the numbers of the sentences that are valid evidence (first sentence = 0)
     lit   a direct question on the same passage, used when the inference was too much (one demand at a time)
     say   a model answer for the tutor            why   a follow-up to talk about (motive, another way to know)
   tests/content-check.js checks that every evp phrase is really in its passage and that every word has an English card. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  ARA.readingBank = {
    vet: [
      { id: 'v1', g: 2, t: 'Mamie Jo cherche son manteau rouge. Dans l’armoire, il y a seulement un manteau bleu. Sur le lit, une manche rouge dépasse de la couverture.', q: 'Où Mamie Jo devrait-elle chercher son manteau ?', o: ['sur le lit', 'dans l’armoire', 'sous la chaise'],
        evp: [['Sur le lit', 1], ['une manche rouge', 1], ['Mamie Jo cherche', 0]], lit: { q: 'Qu’est-ce qu’il y a dans l’armoire ?', o: ['un manteau bleu', 'un manteau rouge', 'une couverture'] },
        say: 'Sur le lit : on voit une manche rouge, et le manteau de l’armoire est bleu.', why: 'Pourquoi est-ce que c’est peut-être son manteau ?', words: ['manteau'] },
      { id: 'v2', g: 0, t: 'Sami a très froid aux mains. Sur la table, il y a un bonnet, une écharpe et des gants.', q: 'Qu’est-ce que Sami va prendre ?', pics: ['gants:noir', 'bonnet:bleu', 'echarpe:vert'],
        evp: [['froid aux mains', 1], ['des gants', 1], ['Sur la table', 0]], lit: { q: 'Où sont les gants ?', o: ['sur la table', 'dans le panier', 'sous le lit'] },
        say: 'Les gants, parce qu’il a froid aux mains.', why: 'Et s’il avait froid à la tête ?', words: ['gants'] },
      { id: 'v3', g: 2, t: 'Inès va à l’école. Il pleut très fort. Elle ne veut pas mouiller ses chaussures neuves.', q: 'Qu’est-ce qu’Inès met aux pieds ?', pics: ['bottes:jaune', 'sandales:rouge', 'chaussettes:blanc'],
        ev: [1, 2], lit: { q: 'Quel temps fait-il ?', o: ['Il pleut.', 'Il neige.', 'Il fait chaud.'] }, say: 'Ses bottes, parce qu’il pleut.', why: 'Pourquoi pas ses sandales ?', words: ['bottes'] },
      { id: 'v4', g: 1, t: 'Léo a deux bonnets : un bleu et un rouge. Aujourd’hui, il veut la même couleur que son manteau rouge.', q: 'Quel bonnet Léo va-t-il mettre ?', pics: ['bonnet:rouge', 'bonnet:bleu', 'manteau:rouge'],
        evp: [['la même couleur', 1], ['son manteau rouge', 1], ['deux bonnets', 0]], lit: { q: 'Combien de bonnets a Léo ?', o: ['deux', 'un', 'trois'] }, say: 'Le bonnet rouge, comme son manteau.', why: 'Comment le sais-tu ?', words: ['bonnet'] },
      { id: 'v5', g: 3, t: 'Madame Lila prépare un cadeau pour Sami. Sami adore le bleu, mais il a déjà un pull bleu. Il n’a pas d’écharpe.', q: 'Quel cadeau Madame Lila va-t-elle choisir ?', pics: ['echarpe:bleu', 'pull:bleu', 'echarpe:rouge'],
        ev: [1, 2], lit: { q: 'Pour qui est le cadeau ?', o: ['pour Sami', 'pour Léo', 'pour Mamie Jo'] }, say: 'Une écharpe bleue : il adore le bleu et il n’a pas d’écharpe.', why: 'Pourquoi pas un pull bleu ?', words: ['echarpe'] },
      // added for one bank per grade
      { id: 'v6', g: 0, t: 'Qui suis-je ? On me met sur la tête. Je garde les oreilles au chaud.', q: 'Qui suis-je ?', pics: ['bonnet:rouge', 'chaussettes:blanc', 'robe:bleu'],
        evp: [['sur la tête', 1], ['les oreilles au chaud', 1], ['Qui suis-je', 0]], lit: { q: 'Où met-on cet habit ?', o: ['sur la tête', 'aux pieds', 'sur les mains'] }, say: 'Un bonnet : il va sur la tête et garde les oreilles au chaud.', why: 'Le chapeau va sur la tête aussi. Quel indice change tout ?', words: ['bonnet'] },
      { id: 'v7', g: 1, t: 'Sami met son pyjama. Il range ses chaussures sous le lit.', q: 'Qu’est-ce que Sami va faire ?', o: ['dormir', 'aller à l’école', 'jouer dehors'],
        evp: [['son pyjama', 1], ['Il range ses chaussures', 1], ['Sami met', 0]], lit: { q: 'Qu’est-ce que Sami met ?', o: ['son pyjama', 'son manteau', 'ses bottes'] }, say: 'Il va dormir : il met son pyjama.', why: 'Qu’est-ce que tu mets le soir ?', words: ['chaussures'] },
      { id: 'v8', g: 3, t: 'Léo doit choisir un vêtement pour la fête. Il ne veut pas de rouge. Le pull est rouge, la chemise est verte et le manteau est trop chaud.', q: 'Qu’est-ce que Léo va mettre ?', pics: ['chemise:vert', 'pull:rouge', 'manteau:bleu'],
        evp: [['Il ne veut pas de rouge', 1], ['le manteau est trop chaud', 1], ['pour la fête', 0]], lit: { q: 'De quelle couleur est la chemise ?', o: ['verte', 'rouge', 'bleue'] }, say: 'La chemise verte : le pull est rouge et le manteau est trop chaud.', why: 'Pourquoi pas le manteau ?', words: ['chemise'] }
    ],
    ani: [
      { id: 'a1', g: 1, t: 'Il fait beau ce matin. Le bol du chat est vide. Moustache miaule devant la porte de la cuisine.', q: 'Que veut Moustache ?', o: ['manger', 'dormir', 'jouer dehors'],
        ev: [1, 2], lit: { q: 'Où est Moustache ?', o: ['devant la porte de la cuisine', 'sur le lit', 'dans le jardin'] }, say: 'Il veut manger : son bol est vide.', why: 'Pourquoi miaule-t-il devant la cuisine ?', words: ['chat'] },
      { id: 'a2', g: 2, t: 'Il y a des traces de pattes sur le tapis. Le chat dort sur la chaise. Les traces vont jusqu’au panier du chien.', q: 'Qui a marché sur le tapis ?', pics: ['chien:marron', 'chat:noir', 'poisson:rouge'],
        evp: [['des traces de pattes', 1], ['jusqu’au panier du chien', 1], ['sur le tapis', 0]], lit: { q: 'Où vont les traces ?', o: ['jusqu’au panier du chien', 'jusqu’à la porte', 'jusqu’au jardin'] }, say: 'Le chien : les traces vont jusqu’à son panier.', why: 'Le chat a des pattes aussi. Quel indice change tout ?', words: ['chien'] },
      { id: 'a3', g: 0, t: 'Qui suis-je ? J’ai de longues oreilles. J’adore les carottes.', q: 'Qui suis-je ?', pics: ['lapin:blanc', 'chat:noir', 'poule'],
        evp: [['de longues oreilles', 1], ['J’adore les carottes', 1], ['Qui suis-je', 0]], lit: { q: 'Qu’est-ce que cet animal adore ?', pics: ['carotte', 'fromage', 'poisson:rouge'] }, say: 'Un lapin : de longues oreilles et des carottes.', why: 'Quel indice t’aide le plus ?', words: ['lapin'] },
      { id: 'a4', g: 0, t: 'Qui suis-je ? Je vis à la ferme. Le matin, je donne des œufs.', q: 'Qui suis-je ?', pics: ['poule', 'vache', 'chat:noir'],
        evp: [['je donne des œufs', 1], ['Je vis à la ferme', 1], ['Le matin', 0]], lit: { q: 'Où vit cet animal ?', o: ['à la ferme', 'dans la mer', 'dans la forêt'] }, say: 'Une poule : elle donne des œufs.', why: 'La vache vit à la ferme aussi. Quel indice change tout ?', words: ['poule'] },
      { id: 'a5', g: 1, t: 'Le chien de Sami tourne autour de la porte. Il tient sa laisse dans la gueule.', q: 'Que veut le chien ?', o: ['se promener', 'manger', 'dormir'],
        evp: [['autour de la porte', 1], ['sa laisse', 1], ['Le chien de Sami', 0]], lit: { q: 'Qu’est-ce que le chien tient ?', o: ['sa laisse', 'sa balle', 'son os'] }, say: 'Il veut sortir : il a sa laisse et il attend à la porte.', why: 'À quoi sert une laisse ?', words: ['chien'] },
      { id: 'a6', g: 0, t: 'Qui suis-je ? Je porte ma maison sur mon dos. Je marche très lentement.', q: 'Qui suis-je ?', pics: ['tortue', 'lapin:blanc', 'cheval'],
        evp: [['ma maison sur mon dos', 1], ['très lentement', 1], ['Qui suis-je', 0]], lit: { q: 'Comment marche cet animal ?', o: ['très lentement', 'très vite', 'en sautant'] }, say: 'Une tortue : sa maison est sur son dos.', why: 'Quel animal est très rapide ?', words: ['tortue'] },
      { id: 'a7', g: 2, t: 'Le canard nage toute la journée dans la mare. La poule passe la nuit dans le panier. Ce matin, Inès trouve un œuf dans le panier.', q: 'Quel animal a donné l’œuf ?', pics: ['poule', 'canard', 'chat:noir'],
        ev: [1, 2], lit: { q: 'Où la poule passe-t-elle la nuit ?', o: ['dans le panier', 'dans la mare', 'sous le banc'] }, say: 'La poule : elle a passé la nuit dans le panier, et l’œuf est dans le panier.', why: 'Où est le canard toute la journée ?', words: ['poule'] },
      { id: 'a8', g: 3, t: 'Sami cherche le chat partout. Le panier du chat est vide et la fenêtre est ouverte. Dans le jardin, quelque chose miaule.', q: 'Où est le chat ?', o: ['dans le jardin', 'dans son panier', 'sous le lit'],
        evp: [['la fenêtre est ouverte', 1], ['quelque chose miaule', 1], ['Sami cherche', 0]], lit: { q: 'Comment est le panier du chat ?', o: ['vide', 'plein', 'cassé'] }, say: 'Dans le jardin : la fenêtre est ouverte et quelque chose miaule dehors.', why: 'Pourquoi la fenêtre ouverte est-elle un indice ?', words: ['chat'] },
      { id: 'a9', g: 3, t: 'Le refuge a deux chiens. Le petit chien dort tout le temps. Le grand chien court tout le temps. Monsieur Karim veut un chien calme pour sa maman.', q: 'Quel chien Monsieur Karim va-t-il choisir ?', o: ['le petit chien', 'le grand chien', 'les deux chiens'],
        evp: [['un chien calme', 1], ['dort tout le temps', 1], ['Le refuge a deux chiens', 0]], lit: { q: 'Que fait le grand chien ?', o: ['Il court tout le temps.', 'Il dort tout le temps.', 'Il mange tout le temps.'] }, say: 'Le petit chien : il est calme, il dort tout le temps.', why: 'Pourquoi pas le grand chien ?', words: ['chien'] }
    ],
    nour: [
      { id: 'n1', g: 3, t: 'La liste dit : trois pommes, deux bananes et une poire. Dans le panier, il y a trois pommes et une poire.', q: 'Qu’est-ce qu’il manque dans le panier ?', o: ['deux bananes', 'trois pommes', 'une poire'],
        evp: [['deux bananes', 1], ['trois pommes et une poire', 1], ['La liste dit', 0]], lit: { q: 'Combien de pommes y a-t-il dans le panier ?', o: ['trois', 'deux', 'une'] }, say: 'Il manque les deux bananes.', why: 'Comment as-tu comparé la liste et le panier ?', words: ['banane'] },
      { id: 'n2', g: 2, t: 'Monsieur Karim range ses fruits. Il met les fruits jaunes ensemble. Il a une banane dans la main.', q: 'À côté de quel fruit va-t-il poser la banane ?', pics: ['citron', 'fraise', 'tomate'],
        ev: [1, 2], lit: { q: 'Qui range les fruits ?', o: ['Monsieur Karim', 'Sami', 'Mamie Jo'] }, say: 'À côté du citron : il est jaune comme la banane.', why: 'De quelle couleur est une banane ?', words: ['banane', 'citron'] },
      { id: 'n3', g: 2, t: 'Léo veut faire un gâteau aux fraises. Dans le frigo, il y a du lait, des œufs et du beurre.', q: 'Qu’est-ce que Léo doit acheter ?', o: ['des fraises', 'des œufs', 'du lait'],
        evp: [['un gâteau aux fraises', 1], ['du lait, des œufs et du beurre', 1], ['Léo veut', 0]], lit: { q: 'Qu’est-ce que Léo veut faire ?', o: ['un gâteau', 'une soupe', 'une salade'] }, say: 'Des fraises : il n’y en a pas dans le frigo.', why: 'Qu’est-ce qu’il a déjà ?', words: ['fraise'] },
      { id: 'n4', g: 3, t: 'C’est l’heure du goûter. Inès a quatre biscuits. Elle en donne un à Sami et un à Léo.', q: 'Combien de biscuits reste-t-il à Inès ?', o: ['deux', 'trois', 'quatre'],
        ev: [1, 2], lit: { q: 'À qui Inès donne-t-elle des biscuits ?', o: ['à Sami et à Léo', 'à Mamie Jo', 'à Moustache'] }, say: 'Deux : quatre moins deux.', why: 'Montre-moi avec tes doigts.', words: ['biscuit'] },
      { id: 'n5', g: 1, t: 'Mamie Jo veut faire une soupe orange. Au marché, elle regarde les tomates, les carottes et les citrons.', q: 'Qu’est-ce qu’elle va acheter ?', pics: ['carotte', 'tomate', 'citron'],
        evp: [['une soupe orange', 1], ['les carottes', 1], ['Au marché', 0]], lit: { q: 'Où est Mamie Jo ?', o: ['au marché', 'à la maison', 'au parc'] }, say: 'Des carottes : elles sont orange.', why: 'Et pour une soupe rouge ?', words: ['carotte'] },
      { id: 'n6', g: 0, t: 'Qui suis-je ? Je suis un fruit long et jaune. On enlève ma peau pour me manger.', q: 'Qui suis-je ?', pics: ['banane', 'citron', 'pomme'],
        evp: [['un fruit long et jaune', 1], ['On enlève ma peau', 1], ['Qui suis-je', 0]], lit: { q: 'De quelle couleur est ce fruit ?', o: ['jaune', 'rouge', 'vert'] }, say: 'Une banane : un fruit long et jaune.', why: 'Le citron est jaune aussi. Quel mot change tout ?', words: ['banane'] },
      { id: 'n7', g: 0, t: 'Qui suis-je ? Je suis orange et je pousse dans la terre. Les lapins m’adorent.', q: 'Qui suis-je ?', pics: ['carotte', 'tomate', 'pomme'],
        evp: [['je pousse dans la terre', 1], ['Les lapins m’adorent', 1], ['Qui suis-je', 0]], lit: { q: 'De quelle couleur est ce légume ?', o: ['orange', 'bleu', 'violet'] }, say: 'Une carotte : orange, elle pousse dans la terre.', why: 'Quel animal adore les carottes ?', words: ['carotte'] },
      { id: 'n8', g: 1, t: 'Inès a très soif. Sur la table, il y a du pain, du fromage et un verre d’eau.', q: 'Qu’est-ce qu’Inès va prendre ?', o: ['le verre d’eau', 'le pain', 'le fromage'],
        evp: [['très soif', 1], ['un verre d’eau', 1], ['Sur la table', 0]], lit: { q: 'Qu’est-ce qu’il y a sur la table ?', o: ['du pain, du fromage et de l’eau', 'des pommes et des poires', 'des gâteaux'] }, say: 'Le verre d’eau : elle a soif.', why: 'Et si elle avait faim ?', words: ['fromage'] }
    ],
    meteo: [
      { id: 'm1', g: 1, t: 'Sami regarde par la fenêtre. Dans la rue, les gens marchent avec des parapluies.', q: 'Quel temps fait-il ?', o: ['Il pleut.', 'Il neige.', 'Il fait chaud.'],
        evp: [['avec des parapluies', 1], ['par la fenêtre', 0], ['Sami regarde', 0]], lit: { q: 'Qui regarde par la fenêtre ?', o: ['Sami', 'Inès', 'Léo'] }, say: 'Il pleut : les gens ont des parapluies.', why: 'Quand est-ce qu’on prend un parapluie ?', words: ['parapluie'] },
      { id: 'm2', g: 1, t: 'Ce matin, tout est blanc dans le jardin. Inès met son bonnet et ses gants.', q: 'Quel temps fait-il ?', o: ['Il neige.', 'Il pleut.', 'Il fait chaud.'],
        evp: [['tout est blanc', 1], ['son bonnet et ses gants', 1], ['Ce matin', 0]], lit: { q: 'Qu’est-ce qu’Inès met ?', o: ['son bonnet et ses gants', 'son maillot', 'ses sandales'] }, say: 'Il neige : tout est blanc et elle met un bonnet.', why: 'Pourquoi met-elle des gants ?', words: ['bonnet', 'gants'] },
      { id: 'm3', g: 2, t: 'Léo prépare son sac. Il prend son maillot, sa casquette et ses lunettes de soleil.', q: 'Où va Léo ?', o: ['à la plage', 'à l’école', 'dans la neige'],
        evp: [['son maillot', 1], ['ses lunettes de soleil', 1], ['Léo prépare son sac', 0]], lit: { q: 'Qu’est-ce que Léo prépare ?', o: ['son sac', 'un gâteau', 'son lit'] }, say: 'À la plage : il prend son maillot.', why: 'Qu’est-ce qu’il mettrait dans son sac pour la neige ?', words: ['maillot', 'casquette'] },
      { id: 'm4', g: 3, t: 'Mamie Jo se promène sur la place. Le vent souffle très fort. Son chapeau n’est plus sur sa tête.', q: 'Qu’est-ce qui s’est passé ?', o: ['Le vent a emporté le chapeau.', 'Mamie Jo a rangé son chapeau.', 'Il pleut sur le chapeau.'],
        ev: [1, 2], lit: { q: 'Où est Mamie Jo ?', o: ['sur la place', 'à la maison', 'au marché'] }, say: 'Le vent a emporté son chapeau.', why: 'Où est le chapeau maintenant, à ton avis ?', words: ['chapeau'] },
      { id: 'm5', g: 0, t: 'Il fait très chaud aujourd’hui. Sami hésite entre son pull et son t-shirt.', q: 'Qu’est-ce que Sami va mettre ?', pics: ['tshirt:jaune', 'pull:rouge', 'manteau:bleu'],
        evp: [['Il fait très chaud', 1], ['son t-shirt', 1], ['Sami hésite', 0]], lit: { q: 'Quel temps fait-il ?', o: ['Il fait chaud.', 'Il neige.', 'Il pleut.'] }, say: 'Son t-shirt, parce qu’il fait très chaud.', why: 'Quand est-ce qu’on met un pull ?', words: ['tshirt', 'pull'] },
      { id: 'm6', g: 0, t: 'Il pleut. Léo ne veut pas avoir la tête mouillée.', q: 'Qu’est-ce que Léo prend ?', pics: ['parapluie:rouge', 'lunettes:noir', 'gants:bleu'],
        evp: [['Il pleut', 1], ['la tête mouillée', 1], ['Léo ne veut pas', 0]], lit: { q: 'Quel temps fait-il ?', o: ['Il pleut.', 'Il fait chaud.', 'Il neige.'] }, say: 'Son parapluie, parce qu’il pleut.', why: 'Qu’est-ce que Léo met aux pieds quand il pleut ?', words: ['parapluie'] },
      { id: 'm7', g: 2, t: 'Le ciel est tout gris et les arbres bougent beaucoup. Mamie Jo tient son chapeau avec la main.', q: 'Pourquoi Mamie Jo tient-elle son chapeau ?', o: ['Il y a du vent.', 'Son chapeau est cassé.', 'Il fait très chaud.'],
        evp: [['les arbres bougent beaucoup', 1], ['Le ciel est tout gris', 0], ['Mamie Jo tient', 0]], lit: { q: 'Que font les arbres ?', o: ['Ils bougent beaucoup.', 'Ils dorment.', 'Ils sont tout blancs.'] }, say: 'Il y a du vent : les arbres bougent beaucoup.', why: 'Comment sais-tu qu’il y a du vent sans le voir ?', words: ['chapeau'] },
      { id: 'm8', g: 3, t: 'Ce matin, Inès a mis ses lunettes de soleil. À midi, le ciel devient noir. Maintenant, elle cherche son parapluie.', q: 'Pourquoi Inès cherche-t-elle son parapluie ?', o: ['Il va pleuvoir.', 'Il fait trop chaud.', 'Elle a perdu ses lunettes.'],
        evp: [['le ciel devient noir', 1], ['ses lunettes de soleil', 0], ['Ce matin', 0]], lit: { q: 'Comment est le ciel à midi ?', o: ['noir', 'bleu', 'rose'] }, say: 'Il va pleuvoir : le ciel devient noir.', why: 'Pourquoi avait-elle ses lunettes de soleil le matin ?', words: ['parapluie'] }
    ],
    parc: [
      { id: 'p1', g: 3, t: 'Léo cache le ballon dans le parc. Le ballon n’est ni sous le banc ni derrière l’arbre. Il reste un seul endroit : le buisson.', q: 'Où est le ballon ?', o: ['dans le buisson', 'sous le banc', 'derrière l’arbre'],
        ev: [1, 2], lit: { q: 'Qui cache le ballon ?', o: ['Léo', 'Sami', 'Inès'] }, say: 'Dans le buisson : c’est le seul endroit qui reste.', why: 'Comment as-tu éliminé les autres endroits ?', words: ['ballon'] },
      { id: 'p2', g: 2, t: 'Le toboggan est tout mouillé. Inès veut garder sa robe sèche.', q: 'Est-ce qu’Inès va glisser sur le toboggan ?', o: ['Non, pas maintenant.', 'Oui, tout de suite.'],
        evp: [['tout mouillé', 1], ['garder sa robe sèche', 1], ['Le toboggan', 0]], lit: { q: 'Comment est le toboggan ?', o: ['mouillé', 'sec', 'cassé'] }, say: 'Non : le toboggan est mouillé et elle veut rester sèche.', why: 'Que peut-elle faire à la place ?', words: ['toboggan', 'robe'] },
      { id: 'p3', g: 2, t: 'C’est l’après-midi au parc. Sur le banc, Moustache voit un oiseau dans l’arbre. Il ne bouge plus et regarde vers le haut.', q: 'Que veut faire Moustache ?', o: ['attraper l’oiseau', 'dormir sur le banc', 'boire à la fontaine'],
        ev: [1, 2], lit: { q: 'Où est l’oiseau ?', o: ['dans l’arbre', 'sur le banc', 'dans la fontaine'] }, say: 'Il veut attraper l’oiseau : il le regarde sans bouger.', why: 'Pourquoi est-ce qu’il ne bouge plus ?', words: ['oiseau'] },
      { id: 'p4', g: 1, t: 'L’indice dit : cherche là où les oiseaux font leur nid. Dans le parc, il y a un banc, un arbre et une fontaine.', q: 'Où faut-il chercher ?', o: ['dans l’arbre', 'sous le banc', 'dans la fontaine'],
        evp: [['les oiseaux font leur nid', 1], ['un arbre', 1], ['un banc', 0]], lit: { q: 'Qu’est-ce qu’il y a dans le parc ?', o: ['un banc, un arbre et une fontaine', 'une école', 'une piscine'] }, say: 'Dans l’arbre : les oiseaux y font leur nid.', why: 'Où est-ce que les oiseaux font leur nid ?', words: ['arbre'] },
      { id: 'p5', g: 0, t: 'Qui suis-je ? Je suis rond. On me lance et on me tape avec le pied.', q: 'Qui suis-je ?', pics: ['ballon:rouge', 'livre', 'fleur:jaune'],
        evp: [['Je suis rond', 1], ['avec le pied', 1], ['Qui suis-je', 0]], lit: { q: 'Comment est cet objet ?', o: ['rond', 'carré', 'très long'] }, say: 'Un ballon : il est rond et on le tape avec le pied.', why: 'Quel autre jouet est rond ?', words: ['ballon'] },
      { id: 'p6', g: 0, t: 'Qui suis-je ? J’ai des plumes et je vole. Je fais mon nid dans l’arbre.', q: 'Qui suis-je ?', pics: ['oiseau', 'chat:noir', 'lapin:blanc'],
        evp: [['J’ai des plumes', 1], ['mon nid dans l’arbre', 1], ['Qui suis-je', 0]], lit: { q: 'Où est le nid de cet animal ?', o: ['dans l’arbre', 'sous le banc', 'dans la fontaine'] }, say: 'Un oiseau : il a des plumes et il vole.', why: 'Quel autre animal vit dans le parc ?', words: ['oiseau'] },
      { id: 'p7', g: 1, t: 'Il commence à pleuvoir au parc. Sami prend son ballon et court vers la maison.', q: 'Pourquoi Sami rentre-t-il ?', o: ['Il pleut.', 'Il a perdu son ballon.', 'Il fait nuit.'],
        ev: [0], lit: { q: 'Qu’est-ce que Sami prend ?', o: ['son ballon', 'son livre', 'son chat'] }, say: 'Il rentre parce qu’il pleut.', why: 'Qu’est-ce qu’il aurait pu prendre pour rester au parc ?', words: ['ballon'] },
      { id: 'p8', g: 3, t: 'Près du banc, un petit garçon pleure : il a perdu son goûter. Inès lui donne une partie de son goûter. Maintenant, il sourit.', q: 'Pourquoi le garçon sourit-il maintenant ?', o: ['Inès lui donne une partie de son goûter.', 'Il a perdu son goûter.', 'Il est près du banc.'],
        ev: [1], lit: { q: 'Pourquoi le garçon pleure-t-il ?', o: ['Il a perdu son goûter.', 'Il est tombé.', 'Il a froid.'] }, say: 'Il sourit parce qu’Inès lui donne une partie de son goûter.', why: 'Qu’est-ce qu’Inès a fait de gentil ?', words: [] }
    ],
    fete: [
      { id: 'f1', g: 3, t: 'Il y a huit invités à la fête. Sur la table, Léo compte six assiettes.', q: 'Combien d’assiettes manque-t-il ?', o: ['deux', 'six', 'huit'],
        evp: [['huit invités', 1], ['six assiettes', 1], ['Sur la table', 0]], lit: { q: 'Qui compte les assiettes ?', o: ['Léo', 'Sami', 'Mamie Jo'] }, say: 'Il en manque deux : huit moins six.', why: 'Pourquoi faut-il huit assiettes ?', words: ['assiette'] },
      { id: 'f2', g: 1, t: 'Inès cache quelque chose derrière son dos. Elle dit à Sami de fermer les yeux et de tendre les mains.', q: 'Qu’est-ce qu’Inès a pour Sami ?', o: ['une surprise', 'rien du tout', 'une question'],
        evp: [['cache quelque chose', 1], ['fermer les yeux', 1], ['Elle dit à Sami', 0]], lit: { q: 'Où Inès cache-t-elle quelque chose ?', o: ['derrière son dos', 'sous la table', 'dans le panier'] }, say: 'Une surprise : elle la cache et il ferme les yeux.', why: 'Pourquoi Sami doit-il tendre les mains ?', words: ['cadeau'] },
      { id: 'f3', g: 2, t: 'La cabane est décorée. Toutes les bougies sont allumées. Tout le monde chante pour Mamie Jo.', q: 'Qu’est-ce qu’on fête ?', o: ['l’anniversaire de Mamie Jo', 'le retour de Mamie Jo', 'la nouvelle cabane'],
        ev: [1, 2], lit: { q: 'Comment sont les bougies ?', o: ['allumées', 'cassées', 'cachées'] }, say: 'Son anniversaire : il y a des bougies et on chante pour elle.', why: 'Quand est-ce qu’on allume des bougies ?', words: ['bougie'] },
      { id: 'f4', g: 2, t: 'Mamie Jo a fait un gâteau au chocolat. Sami et Inès jouent dehors. Il y a du chocolat autour de la bouche de Léo.', q: 'Qui a goûté le gâteau ?', pics: [{ who: 'leo' }, { who: 'sami' }, { who: 'ines' }],
        evp: [['du chocolat autour de la bouche de Léo', 1], ['un gâteau au chocolat', 1], ['Mamie Jo a fait', 0]], lit: { q: 'Qui a fait le gâteau ?', o: ['Mamie Jo', 'Léo', 'Sami'] }, say: 'Léo : il a du chocolat autour de la bouche.', why: 'Comment le sais-tu ?', words: ['gateau'] },
      { id: 'f5', g: 0, t: 'Qui suis-je ? Je suis sur le gâteau. On m’allume et on souffle.', q: 'Qui suis-je ?', pics: ['bougie', 'tasse:bleu', 'crayon:rouge'],
        evp: [['sur le gâteau', 1], ['on souffle', 1], ['Qui suis-je', 0]], lit: { q: 'Où est cet objet ?', o: ['sur le gâteau', 'dans le panier', 'sous la table'] }, say: 'Une bougie : on l’allume et on souffle.', why: 'Quand est-ce qu’on souffle les bougies ?', words: ['bougie'] },
      { id: 'f6', g: 0, t: 'Qui suis-je ? Je suis dans un joli papier. On m’ouvre à la fête.', q: 'Qui suis-je ?', pics: ['cadeau:rouge', 'assiette', 'drapeau:bleu'],
        evp: [['dans un joli papier', 1], ['On m’ouvre', 1], ['Qui suis-je', 0]], lit: { q: 'Quand est-ce qu’on ouvre cet objet ?', o: ['à la fête', 'à l’école', 'au marché'] }, say: 'Un cadeau : on l’ouvre à la fête.', why: 'Qu’est-ce que tu aimerais trouver dans un cadeau ?', words: ['cadeau'] },
      { id: 'f7', g: 1, t: 'Mamie Jo pose le gâteau sur la table. Tous les enfants courent vers la table.', q: 'Pourquoi les enfants courent-ils ?', o: ['Ils veulent du gâteau.', 'Ils veulent ranger la table.', 'Ils ont peur.'],
        evp: [['le gâteau sur la table', 1], ['courent vers la table', 1], ['Mamie Jo pose', 0]], lit: { q: 'Où est le gâteau ?', o: ['sur la table', 'sous la chaise', 'dans le panier'] }, say: 'Ils veulent du gâteau : il est sur la table.', why: 'Qu’est-ce qui te fait courir, toi ?', words: ['gateau'] },
      { id: 'f8', g: 3, t: 'Pour la fête, chaque invité apporte quelque chose. Léo apporte des ballons. Inès apporte les assiettes. Sami arrive les mains vides, mais il chante très bien.', q: 'Qu’est-ce que Sami apporte à la fête ?', o: ['une chanson', 'des ballons', 'les assiettes'],
        evp: [['il chante très bien', 1], ['les mains vides', 1], ['Léo apporte des ballons', 0]], lit: { q: 'Qu’est-ce que Léo apporte ?', o: ['des ballons', 'les assiettes', 'un gâteau'] }, say: 'Une chanson : il arrive les mains vides, mais il chante très bien.', why: 'Peut-on apporter quelque chose qu’on ne tient pas dans les mains ?', words: ['ballon'] }
    ],
    /* La lune en papier, Grade 3 text of each chapter (by step id): a question that needs the MEANING of the chapter
       (cause, intention, evidence against a wrong idea), asked from ★★★★. o: the first choice is right; ev: the
       sentence(s) that prove it (first sentence = 0); hint: what to look at after a wrong answer. Below ★★★★ the
       chapter's own « pick » questions are asked (who / what / where, with their « Relis… » hint). */
    lune: {
      lire1: { q: 'Pourquoi la fille est-elle derrière le rideau ?', o: ['Elle s’occupe de la lumière.', 'Elle a peur du public.', 'Elle joue avec le bateau.'], ev: [1, 3], hint: 'Relis : de quoi s’occupe la fille ?' },
      lire2: { q: 'L’essai de la fille a-t-il marché ?', o: ['Oui : la voile est éclairée.', 'Non : la voile reste noire.', 'Non : la lampe est cassée.'], ev: [2, 3], hint: 'Relis : qu’est-ce qui apparaît sur la voile ?' },
      lire3: { q: 'Pourquoi la fille ne sait-elle pas que la boîte a penché ?', o: ['Elle fermait le rideau.', 'Elle portait le panier.', 'Elle regardait la boîte.'], ev: [3], hint: 'Relis la dernière phrase : que fait la fille à ce moment-là ?' },
      lire4: { q: 'Quel est le problème pendant le spectacle ?', o: ['La lampe n’éclaire pas la voile.', 'Le bateau ne glisse pas.', 'Le rideau ne s’ouvre pas.'], ev: [1, 3], hint: 'Le bateau glisse. Et la voile, comment est-elle ?' },
      lire5: { q: 'Sami pense que la lampe est cassée. Quel détail lui montrerais-tu pour le faire changer d’avis ?', o: ['Quand elle cache la lampe, la tache disparaît.', 'Un enfant lève la tête.', 'Il murmure que la lune est dans la salle.'], ev: [3], hint: 'Quand la fille cache la lampe, que devient la tache au plafond ?' },
      lire6: { q: 'Pourquoi la lumière va-t-elle au plafond ?', o: ['Le carton est écrasé, alors la lampe penche.', 'La fille veut éclairer le plafond.', 'La lampe est cassée.'], ev: [1, 2], hint: 'Regarde la boîte : comment est le coin du carton ?' },
      lire7: { q: 'Pourquoi la fille choisit-elle le tabouret ?', o: ['Son siège est bien plat.', 'Il est en bois.', 'Il est près du rideau.'], ev: [1], hint: 'Au chapitre d’avant, la fille cherchait un support… comment ?' },
      lire8: { q: 'Au début, la lune est apparue par accident. Pourquoi la fille la fait-elle revenir à la fin ?', o: ['Pour le petit spectateur qui cherche sa lune.', 'Parce que la boîte penche encore.', 'Pour éclairer le bateau.'], ev: [1, 2], hint: 'Qui cherche encore sa lune ?' }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
