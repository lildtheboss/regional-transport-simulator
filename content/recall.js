/* STORY RECALL (2.10): at the end of every story the passage is hidden and the child puts short event cards from THAT
   story in order (js/activities/basic.js, W.recall). One routine for every category that tells a story:
     missions          « La fin de l’histoire » (the 30 mission recaps of content/quests.js), before the retelling
     seasonal          « Jour de neige », « L’Halloween du quartier », « Mardi gras »: the whole adventure the child read
     La lune en papier the two story quizzes (chapters 1–4, then 5–8)
     unit 7            « Mamie Jo va sortir » (u7l1), « Qu’est-ce qui s’est passé ? » (u7l4), « La journée d’Inès » (u7l5)
     short stories     « Bienvenue au refuge ! » (u2l1, Grade 3), the alternate story of each version where there is one
   Card text: « caption [picture] » with « | » between the cards, IN THE ORDER OF THE STORY (the app shuffles them).
     K   two illustrated events (the tutor reads the prompt aloud)
     G1  three familiar actions with short captions
     G2  beginning, middle and end, with details of the passage
     G3  the events that matter (three or four); sometimes a follow-up « Quel événement a permis à … de … ? »
   Rules checked by tests/content-check.js: every card is drawn from a different sentence of the text the child read,
   in increasing order (one defensible order); no « d’abord / ensuite / enfin / à la fin » on a card; the follow-up
   answer is a card. Child-facing French only; nothing agrees with « tu ». */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const CUR = ARA.curriculum;
  const RC = ARA.recallData = {};
  const pic = (x) => ARA.characters && ARA.characters[x] ? { person: x } : x;
  const cards = (s) => s.split('|').map(x => { const m = x.trim().match(/^(.*?)\s*\[([^\]]+)\]$/); return m ? { cap: m[1], pic: pic(m[2]) } : { cap: x.trim() }; });
  // R(prompt, cards, extra) → one recall; extra: { why: [question, index of the card], from: step id read before }
  const R = (p, c, x) => { const r = { p: p, cards: cards(c) }; if (x && x.why) r.why = { q: x.why[0], ans: x.why[1] }; if (x && x.from) r.from = x.from; return r; };

  // ======================================================= MISSIONS: « La fin de l’histoire »
  // K: the recap is exactly the two cards (content/quests.js keeps the same two sentences)
  const M = (id, p, o) => { RC[id] = { k: R(p, o.k), g1: R(p, o.g1), g2: R(p, o.g2), g3: R(p, o.g3, o.why ? { why: o.why } : null) }; };

  M('u1l1', 'Te souviens-tu de la boîte de vêtements ?', {
    k: 'La boîte de Madame Lila tombe. [boite]|Tu ranges les pulls. [pull:rouge]',
    g1: 'Une boîte tombe à la boutique.|Tu ranges les pulls, les robes et les chapeaux.|La boutique ouvre.',
    g2: 'Une grande boîte de vêtements tombe.|Tu ranges chaque vêtement sur la bonne étagère.|Madame Lila tourne le panneau.',
    g3: 'Une grande boîte de vêtements arrive à la boutique.|La boîte tombe et les couleurs se mélangent.|Tu ranges chaque vêtement sur la bonne étagère.|Madame Lila tourne le panneau : OUVERT !',
    why: ['Quel événement a permis à Madame Lila d’ouvrir la boutique ?', 2] });
  M('u1l2', 'Te souviens-tu des commandes de la boutique ?', {
    k: 'Le téléphone de Madame Lila sonne. [lila]|Tu trouves la robe rose. [robe:rose]',
    g1: 'Le téléphone sonne.|Madame Lila écrit les commandes.|Tu lis les papiers et tu trouves les vêtements.',
    g2: 'Le téléphone sonne encore et encore.|Tu lis les papiers et tu prépares les vêtements.|Chaque client reçoit sa commande.',
    g3: 'Le téléphone de la boutique sonne sans arrêt.|Madame Lila écrit chaque commande sur un petit papier.|Tu lis la couleur, le vêtement et le nombre.|Madame Lila sourit.' });
  M('u1l3', 'Te souviens-tu de la lettre mystère ?', {
    k: 'Une lettre arrive à la boutique. [i:envelope]|Inès vient chercher sa tenue. [ines]',
    g1: 'Une lettre arrive à la boutique.|Tu prépares la tenue.|Inès arrive à la boutique.',
    g2: 'Une lettre glisse sous la porte.|Tu prépares la tenue avec tous les détails.|Inès entre dans la boutique.',
    g3: 'Une lettre glisse sous la porte de la boutique.|Tu lis chaque détail et tu prépares la tenue.|Inès entre et demande sa tenue.' });
  M('u1l4', 'Te souviens-tu du défilé de Madame Lila ?', {
    k: 'Tu crées une tenue pour Sami. [pull:bleu]|Sami marche au défilé de Madame Lila. [sami]',
    g1: 'Madame Lila fait un défilé sur la place.|Tu crées les tenues.|Tout le monde marche au défilé.',
    g2: 'Madame Lila organise un défilé sur la place.|Tu lis les fiches et tu crées une tenue.|Chaque mannequin marche au défilé.',
    g3: 'Madame Lila organise un petit défilé sur la place.|Tu choisis les couleurs et tu crées une tenue.|Le défilé commence.' });

  M('u2l1', 'Te souviens-tu des animaux arrivés au refuge ?', {
    k: 'Un renard arrive au refuge. [renard]|Tu aides Léo à ranger les animaux. [leo]',
    g1: 'Un camion arrive au refuge.|Tu ranges chaque animal.|Léo dit merci.',
    g2: 'Un camion arrive avec de nouveaux animaux.|Tu ranges chaque animal : la ferme, la forêt, la mare ou la maison.|Le soir, le refuge est calme.',
    g3: 'Un camion s’arrête devant le refuge.|Un renard, une tortue et un hibou descendent.|Tu ranges chaque animal là où il vit.|Léo écrit de nouvelles étiquettes.' });
  M('u2l2', 'Te souviens-tu du repas des animaux ?', {
    k: 'Léo a mal au poignet. [leo]|Tu donnes une carotte au lapin. [carotte]',
    g1: 'Léo a mal au poignet.|Tu lis le tableau et tu prépares les bols.|Le lapin saute de joie.',
    g2: 'Léo a mal au poignet.|Tu lis le tableau des repas et tu remplis chaque bol.|Tous les animaux mangent.',
    g3: 'Léo a mal au poignet.|Il te montre le tableau des repas.|Tu remplis chaque bol.|Tous les animaux mangent.',
    why: ['Quel événement a permis à Léo de te faire préparer les repas sans porter les sacs ?', 1] });
  M('u2l3', 'Te souviens-tu de Pompon, le lapin d’Inès ?', {
    k: 'Inès perd son lapin. [ines]|Tu trouves Pompon. [lapin:blanc+ruban:bleu]',
    g1: 'Inès perd son lapin, Pompon.|Pompon a un ruban bleu.|Tu trouves Pompon.',
    g2: 'Inès laisse un petit mot au refuge.|Tu lis le mot : Pompon a un ruban bleu.|Inès serre Pompon dans ses bras.',
    g3: 'Léo trouve un petit mot sur la porte.|Tu trouves le bon lapin.|Inès serre Pompon dans ses bras.',
    why: ['Quel événement a permis à Inès de serrer Pompon dans ses bras ?', 1] });
  M('u2l4', 'Te souviens-tu de la journée des devinettes ?', {
    k: 'Mamie Jo visite le refuge. [mamiejo]|Tu écris une devinette sur le chien. [chien:marron]',
    g1: 'Le refuge ouvre ses portes.|Les visiteurs veulent jouer aux devinettes.|Tu écris une devinette.',
    g2: 'Le refuge ouvre ses portes.|Tu lis des devinettes, puis tu écris la tienne.|La boîte à devinettes est pleine.',
    g3: 'Le refuge ouvre ses portes aux visiteurs.|Tu lis quelques devinettes.|Tu écris la tienne avec des détails.|Les visiteurs devinent tous les animaux.' });

  M('u3l1', 'Te souviens-tu du jour de marché ?', {
    k: 'Monsieur Karim ouvre son camion au marché. [i:truck]|Tu ranges les pommes. [pomme:rouge]',
    g1: 'Les fruits et les légumes sont mélangés.|Tu ranges les caisses.|Tu comptes chaque chose.',
    g2: 'Monsieur Karim ouvre son camion.|Tu ranges chaque caisse et tu écris le bon nombre.|Les clients arrivent.',
    g3: 'Monsieur Karim ouvre son camion et soupire.|Tu tries chaque chose dans la bonne caisse.|Les clients arrivent.' });
  M('u3l2', 'Te souviens-tu de la soupe de Mamie Jo ?', {
    k: 'Mamie Jo fait une soupe. [mamiejo]|Tu achètes des carottes. [carotte]',
    g1: 'Mamie Jo fait une soupe.|Elle te donne une liste.|Tu remplis le panier.',
    g2: 'Mamie Jo te donne sa liste et un panier.|Tu demandes poliment à Monsieur Karim.|Le panier est exactement comme la liste.',
    g3: 'Mamie Jo écrit une liste précise.|Tu lis chaque ligne.|Tu demandes poliment à Monsieur Karim.|Toute la rue sent la soupe.' });
  M('u3l3', 'Te souviens-tu des courses d’Inès ?', {
    k: 'Tu trouves les carottes d’Inès. [carotte]|Pompon mange les carottes. [lapin:blanc+ruban:bleu]',
    g1: 'Inès fait les courses pour Pompon.|Tu compares le panier et la liste.|Tu trouves ce qui manque.',
    g2: 'Inès fait les courses pour Pompon.|Tu compares le panier et la liste.|Pompon mange ses carottes.',
    g3: 'Inès vide son panier sur la table.|Elle relit sa liste.|Tu trouves ce qui manque.|Inès retourne au marché.',
    why: ['Quel événement a permis à Inès de savoir quoi acheter au marché ?', 2] });
  M('u3l4', 'Te souviens-tu de l’étal de Monsieur Karim ?', {
    k: 'Monsieur Karim part. [karim]|Tu vends les pommes. [pomme:rouge]',
    g1: 'Monsieur Karim doit partir.|Il te donne son étal.|Tu vends les fruits.',
    g2: 'Monsieur Karim doit partir une heure.|Il te confie son étal.|Tu sers les clients et tu comptes les pièces.',
    g3: 'Monsieur Karim te confie son étal et sa caisse.|Tu sers les clients et tu comptes les pièces.|Monsieur Karim revient et sourit.|Ta liste va dans la bibliothèque.' });

  M('u4l1', 'Te souviens-tu de la semaine de Sami ?', {
    k: 'Il pleut. [parapluie:bleu]|Sami prend un parapluie. [sami]',
    g1: 'Sami veut jouer dehors.|Lundi, il pleut.|Mardi, il neige.',
    g2: 'Sami veut jouer dehors toute la semaine.|Tu lis la météo.|Sami est prêt pour la pluie, la neige et le soleil.',
    g3: 'Sami regarde la météo sur la place.|Tu tries la pile de vêtements.|Sami joue dehors.' });
  M('u4l2', 'Te souviens-tu du sac de Sami ?', {
    k: 'Sami va à la piscine. [sami]|Tu mets son maillot dans le sac. [maillot:bleu]',
    g1: 'Tu lis la liste de Sami.|Tu remplis le sac.|Sami est prêt.',
    g2: 'Sami oublie toujours quelque chose.|Tu lis les listes et tu remplis les deux sacs.|Les amis partent à l’heure.',
    g3: 'Sami a une liste.|Tu vérifies ce qui manque dans chaque sac.|Les deux amis partent à l’heure.' });
  M('u4l3', 'Te souviens-tu de la journée d’Inès ?', {
    k: 'La neige tombe. [flocon]|Inès met un bonnet. [bonnet:rouge]',
    g1: 'Inès a une journée chargée.|Tu choisis ses vêtements.|Elle reste au sec.',
    g2: 'Inès colle la météo et son programme sur le frigo.|Tu l’aides à choisir ses vêtements.|Inès sort bien habillée.',
    g3: 'Inès colle la météo et son programme sur le frigo.|Tu lis la météo de chaque moment.|Tu choisis des vêtements pour tout le programme.|Inès sort et reste au chaud.' });
  M('u4l4', 'Te souviens-tu de la carte pour Mamie Jo ?', {
    k: 'Tu écris une carte pour Mamie Jo. [i:envelope]|Mamie Jo accroche ta carte. [mamiejo]',
    g1: 'Mamie Jo a des cartes postales sur son mur.|Tu écris une carte.|La carte va sur le mur.',
    g2: 'Mamie Jo collectionne les cartes postales.|Tu lis les cartes des amis.|Mamie Jo accroche ta carte sur le mur.',
    g3: 'Tu lis les cartes de Sami et d’Inès.|Tu écris ta carte avec une raison.|Mamie Jo accroche ta carte au milieu du mur.',
    why: ['Quel événement a permis à Mamie Jo d’accrocher ta carte ?', 1] });

  M('u5l1', 'Te souviens-tu de Moustache, le chat de Monsieur Paul ?', {
    k: 'Monsieur Paul cherche son chat. [paul]|Tu trouves Moustache dans l’arbre. [chat:noir]',
    g1: 'Monsieur Paul cherche son chat.|Tu lis les indices.|Tu trouves Moustache.',
    g2: 'Monsieur Paul cherche son chat noir.|Tu lis chaque indice et tu places Moustache.|Moustache dort sous le banc.',
    g3: 'Moustache quitte la maison de Monsieur Paul.|Monsieur Paul trouve des indices dans le parc.|Tu lis chaque indice.|Moustache fait la sieste sous le banc.' });
  M('u5l2', 'Te souviens-tu du grand vent dans le parc ?', {
    k: 'Le vent souffle sur le parc. [arbre]|Tu ranges les balles de Monsieur Paul. [balle:rouge]',
    g1: 'Il y a eu du vent.|Tu lis les consignes.|Tu ranges le parc.',
    g2: 'Le vent souffle dans le parc.|Monsieur Paul écrit des consignes.|Tu reçois un badge de jardinier.',
    g3: 'Un grand vent souffle sur le parc.|Monsieur Paul écrit des consignes précises.|Tu remets tout à sa place.|Monsieur Paul te donne un badge.',
    why: ['Quel événement a permis à Monsieur Paul de te donner un badge ?', 2] });
  M('u5l3', 'Te souviens-tu de la surprise de Monsieur Paul ?', {
    k: 'Monsieur Paul cache un panier. [paul]|Tu trouves le panier. [panier]',
    g1: 'Monsieur Paul cache une surprise.|Tu suis le chemin.|Tu trouves un panier avec une invitation.',
    g2: 'Monsieur Paul cache une surprise dans le parc.|Tu suis le bon chemin.|Tu trouves une invitation dans le panier.',
    g3: 'Monsieur Paul te donne le premier indice.|Tu relis les détails pour choisir le bon banc.|Tu trouves un panier de pique-nique.' });
  M('u5l4', 'Te souviens-tu de la chasse au hérisson ?', {
    k: 'Tu caches le hérisson. [herisson]|Les enfants de Monsieur Paul trouvent le hérisson. [paul]',
    g1: 'Les petits-enfants de Monsieur Paul veulent jouer.|Tu caches le hérisson.|Tu écris un indice.',
    g2: 'Les petits-enfants de Monsieur Paul visitent le parc.|Tu caches le hérisson.|Ton jeu de piste va dans la bibliothèque.',
    g3: 'Les petits-enfants de Monsieur Paul arrivent au parc.|Tu caches le hérisson et tu écris des indices.|Ils trouvent tout.' });

  M('u6l1', 'Te souviens-tu des invitations de Mamie Jo ?', {
    k: 'Mamie Jo prépare la fête. [mamiejo]|Tu ranges les invitations. [invitation]',
    g1: 'Mamie Jo écrit des invitations.|Tu ranges les boîtes.|Tous les voisins sont invités.',
    g2: 'Mamie Jo lit l’invitation trouvée au parc.|Tu lis les invitations et tu ranges les boîtes.|Tout le monde va venir.',
    g3: 'Mamie Jo ouvre le panier de la chasse au trésor.|Tu lis les invitations.|Tu ranges les fournitures.|Chaque voisin a son invitation.' });
  M('u6l2', 'Te souviens-tu de la place décorée ?', {
    k: 'Mamie Jo dessine un plan. [mamiejo]|Tu accroches une guirlande. [guirlande]',
    g1: 'Mamie Jo a un plan.|Tu mets les guirlandes et les ballons.|La place est belle.',
    g2: 'Le plan de Mamie Jo mélange les nombres et les couleurs.|Tu installes chaque décoration.|La place est décorée.',
    g3: 'Mamie Jo dessine un plan plein de détails.|Tu prépares les décorations.|Tu les places une par une.|À midi, la place est comme sur le plan.' });
  M('u6l3', 'Te souviens-tu des problèmes de la fête ?', {
    k: 'Pompon arrive à la fête. [lapin:blanc+ruban:bleu]|Tu partages le gâteau. [gateau]',
    g1: 'La fête commence.|Tu lis les petits mots.|Tu aides chaque invité.',
    g2: 'Les invités arrivent.|Tu lis les petits mots et tu trouves la preuve.|La fête continue.',
    g3: 'Les invités arrivent les uns après les autres.|Tu lis chaque petit mot.|Tu partages le goûter en parts égales.|Chaque invité repart content.' });
  M('u6l4', 'Te souviens-tu du livre de la fête ?', {
    k: 'Mamie Jo prend des photos de la fête. [mamiejo]|Tu fais un livre avec les photos. [livre]',
    g1: 'Mamie Jo regarde ses photos.|Tu les remets en ordre.|Tu écris un livre.',
    g2: 'Mamie Jo veut se souvenir de la fête.|Tu remets les photos dans l’ordre.|Le livre rejoint la bibliothèque.',
    g3: 'Mamie Jo étale ses photos sur la table.|Tu regardes les indices sur chaque photo.|Tu écris l’histoire.|Mamie Jo relit souvent ton livre.',
    why: ['Quel événement a permis de remettre les photos dans l’ordre ?', 1] });

  M('u7l1', 'Te souviens-tu du manteau de Mamie Jo ?', {
    k: 'Mamie Jo cherche son manteau. [mamiejo]|Elle trouve le manteau sous le chat. [chat:noir]',
    g1: 'Mamie Jo veut sortir.|Elle cherche son manteau rouge.|Elle peut sortir.',
    g2: 'Mamie Jo veut sortir dans la neige.|Tu cherches chaque chose.|Mamie Jo met son manteau et sort.',
    g3: 'Mamie Jo veut aller au marché.|Tu cherches chaque chose dans la cabane.|Tu trouves le manteau sous Moustache.|Mamie Jo sort dans la neige.' });
  M('u7l2', 'Te souviens-tu de Biscuit, le chien de Sami ?', {
    k: 'Sami perd son chien, Biscuit. [chien:marron]|Sami retrouve Biscuit. [sami]',
    g1: 'Sami va au parc avec Biscuit.|Biscuit court après un écureuil.|Tu guides Sami jusqu’à la mare.',
    g2: 'Biscuit court après un écureuil.|Monsieur Paul voit Biscuit près de la mare.|Tu guides Sami.',
    g3: 'Biscuit voit un écureuil et part en courant.|Monsieur Paul laisse un mot à Sami.|Sami tourne au bon endroit et retrouve Biscuit.',
    why: ['Quel événement a permis à Sami de savoir où chercher ?', 1] });
  M('u7l3', 'Te souviens-tu du marché de Monsieur Karim ?', {
    k: 'Tu aides Monsieur Karim. [karim]|Il te donne une pomme. [pomme:rouge]',
    g1: 'Monsieur Karim est tout seul.|Tu l’aides poliment.|Il te donne une pomme.',
    g2: 'Monsieur Karim ne peut pas tout faire.|Tu prépares chaque commande.|Il te donne une belle pomme.',
    g3: 'Monsieur Karim essaie de servir, de compter et de porter.|Tu demandes poliment : « Je peux t’aider ? »|Vous préparez chaque commande.|Il choisit sa plus belle pomme pour toi.' });
  M('u7l4', 'Te souviens-tu de l’enquête de Léo ?', {
    k: 'La peinture de Léo tombe. [boite:bleu]|Tu trouves le chat gris. [chat:gris]',
    g1: 'Léo arrive au refuge.|Il y a des pattes bleues partout.|Tu trouves le petit chat gris.',
    g2: 'Léo arrive au refuge.|Tu remets les indices dans l’ordre.|Tu racontes toute l’histoire.',
    g3: 'Léo veut peindre la niche du chien.|Léo trouve le pot renversé.|Tu mènes l’enquête.|Tu trouves le petit chat gris.',
    why: ['Quel événement a permis à Léo de voir les traces bleues ?', 1] });
  M('u7l5', 'Te souviens-tu du matin d’Inès ?', {
    k: 'Le réveil sonne. [i:clock]|Inès se lève vite. [ines]',
    g1: 'Le réveil sonne.|Inès se rendort.|Elle se prépare très vite.',
    g2: 'Le réveil sonne à sept heures.|Inès se rendort.|Elle se prépare très vite.',
    g3: 'Le réveil sonne à sept heures.|Inès se rendort.|Elle se lave, s’habille et déjeune.|Elle arrive à l’école.' });
  M('u7l6', 'Te souviens-tu du journal de Madame Lila ?', {
    k: 'Madame Lila écrit le journal. [lila]|Tu poses des questions avec un micro. [i:mic]',
    g1: 'Madame Lila écrit le journal.|Tu poses des questions aux voisins.|Tu es reporter.',
    g2: 'Les voisins répondent seulement oui ou non.|Tu poses une autre question.|Le journal est plein de vraies histoires.',
    g3: 'Madame Lila te donne un micro.|Les voisins répondent seulement oui ou non.|Tu poses une deuxième question.|Le journal se remplit de vraies histoires.',
    why: ['Quel événement a permis au journal de se remplir de vraies histoires ?', 2] });

  // ======================================================= OTHER STORIES (a recall at the end of the questions step)
  // key 'lesson:step' → { band: R or [R per version of the text] (null = that version is not a story) }
  RC['u2l1:fin'] = {
    g3: [R('Te souviens-tu des animaux qui sortent du camion ?', 'Léo ouvre la porte du camion.|Un petit renard sort en premier.|Une famille de canards marche vers la mare.|Un vieux cheval descend lentement.'),
      R('Te souviens-tu de la soirée au refuge ?', 'Le hibou ouvre les yeux.|Il vole jusqu’au grand arbre.')] };
  RC['u7l1:lecture'] = {
    k: R('Te souviens-tu du manteau rouge ?', 'Le manteau est rouge. [manteau:rouge]|Le chat dort sur le manteau. [chat:noir]'),
    g1: R('Te souviens-tu de ce que Mamie Jo a cherché ?', 'Mamie Jo cherche son manteau.|Il n’est pas sur la chaise.|Il est sous le chat.'),
    g2: R('Te souviens-tu de ce que Mamie Jo a fait avant de sortir ?', 'Mamie Jo veut sortir.|Elle met son bonnet bleu et son écharpe verte.|Son manteau n’est pas dans l’armoire.'),
    g3: R('Te souviens-tu de ce que Mamie Jo a fait avant de sortir ?', 'Mamie Jo met son bonnet bleu et son écharpe verte.|Elle cherche son manteau rouge.|Moustache dort sur quelque chose de rouge.|Mamie Jo met son manteau et ses gants noirs.', { why: ['Quel événement a permis à Mamie Jo de trouver son manteau ?', 2] }) };
  // u7l4 « Dans quel ordre ? » and u7l5 « Le matin d’Inès »: the recall of the story just read (step.from)
  RC['u7l4:ordre'] = {
    k: R('Te souviens-tu de ce que le chat a fait ?', 'Le chat saute. [chat:gris]|Le pot tombe. [boite:bleu]'),
    g1: R('Te souviens-tu de ce que le chat a fait ?', 'Le chat a sauté sur la table.|Le pot est tombé.|Le chat a marché dans la peinture.'),
    g2: R('Te souviens-tu de ce que le chat a fait ?', 'Le chat a sauté sur la table.|Le pot de peinture est tombé.|Le chat a marché dans la peinture.'),
    g3: R('Te souviens-tu de ce qui s’est passé pendant la nuit ?', 'Le petit chat a sauté sur la table.|Le pot est tombé par terre.|Le chat a marché dans la peinture.|Il est allé se cacher sous la chaise.', { why: ['Quel événement a permis au chat d’avoir des pattes bleues ?', 2] }) };
  RC['u7l5:ordre'] = {
    k: R('Te souviens-tu du matin d’Inès ?', 'Inès se lève. [i:clock]|Elle mange une pomme. [pomme:rouge]'),
    g1: R('Te souviens-tu du lundi d’Inès ?', 'Inès se lève à sept heures.|Elle mange une pomme.|Elle met son manteau.'),
    g2: R('Te souviens-tu du lundi d’Inès ?', 'Inès se lève à sept heures.|Elle se lave les mains et la figure.|Elle mange deux tartines.|Elle met son manteau et part à l’école.'),
    g3: R('Te souviens-tu du samedi d’Inès ?', 'Inès se réveille à neuf heures.|Elle prend son petit-déjeuner avec son papa.|Elle met son pantalon et son pull vert.|Elle va au parc avec Sami.', { why: ['Quel événement a permis à Inès d’être prête pour sortir ?', 2] }) };

  // ======================================================= LA LUNE EN PAPIER (the two story quizzes)
  RC['u8l1:quiz1'] = {
    k: R('Te souviens-tu de la lampe de la fille ?', 'La fille allume la lampe. La lumière est sur le bateau. [x:lampe]|Le panier touche la boîte. [x:panier]'),
    g1: R('Te souviens-tu de ce que la fille a fait avec sa lampe ?', 'La fille met la lampe sur une boîte.|Le panier touche la boîte.|Le bateau avance sur la scène.'),
    g2: R('Te souviens-tu de ce qui est arrivé à la lampe ?', 'La fille pose la lampe sur une boîte.|Le panier touche la boîte.|La fille ferme le rideau.|La voile reste noire.'),
    g3: R('Te souviens-tu de ce qui est arrivé à la lampe ?', 'La fille fait un essai avec sa lampe.|Le panier touche la boîte en passant.|La fille ferme le rideau et ne voit rien.|La voile reste sombre.', { why: ['Quel événement a fait pencher la boîte ?', 1] }) };
  RC['u8l2:quiz2'] = {
    k: R('Te souviens-tu de la lune ?', 'La fille trouve un tabouret. [x:tabouret]|La lune revient. [x:lune]'),
    g1: R('Te souviens-tu de ce que la fille a fait ?', 'La fille cache la lampe avec sa main.|Elle met la lampe sur le tabouret.|La lune revient.'),
    g2: R('Te souviens-tu de ce que la fille a fait ?', 'La fille voit un rond jaune au plafond.|Elle trouve un tabouret en bois.|La voile brille.|La lune revient.'),
    g3: R('Te souviens-tu de ce que la fille a fait ?', 'La fille découvre une tache ronde au plafond.|Elle trouve un tabouret en bois.|La voile brille devant le public.|Le rond lumineux revient au plafond.', { why: ['Quel événement a permis à la voile de briller ?', 1] }) };

  // ======================================================= SEASONAL ADVENTURES (the whole adventure the child read)
  RC['neige:lecture'] = {
    k: R('Te souviens-tu du bonhomme de Sami ?', 'Sami fait un bonhomme. [bonhomme]|Sami met une carotte pour le nez. [carotte]', { from: 'bonhomme' }),
    g1: R('Te souviens-tu de ce que Sami a fait dans la neige ?', 'Sami fait un bonhomme de neige.|Il met une carotte pour le nez.|Sami glisse dans le parc avec sa luge.', { from: 'bonhomme' }),
    g2: R('Te souviens-tu de la journée de Sami ?', 'Sami fait un gros bonhomme de neige.|Il donne son écharpe au bonhomme.|Mamie Jo appelle Sami.|Sami court à la cabane.', { from: 'bonhomme' }),
    g3: R('Te souviens-tu de la journée de Sami ?', 'Sami roule trois grosses boules de neige.|Il donne son écharpe rouge au bonhomme.|Monsieur Karim prend une photo.|Le soleil sort et le bonhomme commence à fondre.', { from: 'bonhomme' }) };
  RC['halloween:lecture'] = {
    k: R('Te souviens-tu de ce que Lina a fait avec la citrouille ?', 'Lina dessine les yeux. [citrouille]|Monsieur Karim donne des bonbons. [bonbon:rouge]', { from: 'citrouille' }),
    g1: R('Te souviens-tu de ce que Lina a fait avec la citrouille ?', 'Lina choisit une grosse citrouille.|Elle dessine les yeux et la bouche.|Lina frappe à la porte.', { from: 'citrouille' }),
    g2: R('Te souviens-tu de la soirée de Lina ?', 'Lina choisit la plus grosse citrouille du marché.|Mamie Jo met une petite bougie dedans.|Lina et ses amis vont de porte en porte.|Monsieur Karim donne une pomme à chaque enfant.', { from: 'citrouille' }),
    g3: R('Te souviens-tu de la soirée de Lina ?', 'Lina choisit la plus grosse citrouille du marché.|Mamie Jo met une petite bougie dedans.|Un gros chat noir ouvre la porte.|Léo donne deux bonbons à chaque enfant.', { from: 'citrouille', why: ['Quel événement a permis à la citrouille de briller devant la porte ?', 1] }) };
  RC['mardigras:lecture'] = {
    k: R('Te souviens-tu des crêpes de Mamie Jo ?', 'Mamie Jo casse un œuf. [oeuf]|Tout le monde mange une crêpe. [crepe]', { from: 'crepes' }),
    g1: R('Te souviens-tu de ce que Mamie Jo a fait ?', 'Mamie Jo casse les œufs.|Elle mélange dans un grand bol.|Sami mange trois crêpes.', { from: 'crepes' }),
    g2: R('Te souviens-tu de la journée de Mardi gras ?', 'Mamie Jo casse trois œufs.|Elle fait sauter la crêpe dans la poêle.|Les enfants portent des masques au défilé.', { from: 'crepes' }),
    g3: R('Te souviens-tu de la journée de Mardi gras ?', 'Mamie Jo se lève tôt pour faire des crêpes.|Chaque voisin fait sauter sa crêpe.|Une crêpe reste collée au plafond.|Le défilé commence avec les masques.', { why: ['Quel événement a fait rire tout le monde ?', 2] }) };

  /* ---------- wiring ---------- */
  ARA.recallFor = function (key) { return RC[key] || null; };
  const allL = (CUR.lessons || []).concat(CUR.adventures || []);
  allL.forEach(L => L.steps.forEach(st => {
    const key = L.id + ':' + st.id;
    if (st.id === 'histoire' && RC[L.id] && st.texts) Object.keys(st.texts).forEach(b => { const v = st.texts[b]; (Array.isArray(v) ? v : [v]).forEach(t => { t.recall = RC[L.id][b]; }); });
    else if (st.type === 'questions' && RC[key]) st.recall = RC[key];
    else if (st.type === 'sequence' && RC[key]) st.events = RC[key];
    else if (st.type === 'sequence' && st.events && !st.events.k.p) {
      // an ordering step without a text (u6l4: the photos of the party the child prepared in unit 6): the same routine
      const ev = st.events, p = st.prompt || 'Te souviens-tu de la fête ?';
      // K: two pictures (the first and the last); Grade 1: three (the first two and the last)
      const cut = (b, l) => b === 'k' ? [l[0], l[l.length - 1]] : b === 'g1' && l.length > 3 ? [l[0], l[1], l[l.length - 1]] : l;
      Object.keys(ev).forEach(b => { const v = ev[b]; ev[b] = (Array.isArray(v[0]) ? v : [v]).map(list => ({ p: p, cards: cut(b, list) })); });
    }
  }));
})(typeof window !== 'undefined' ? window : globalThis);
