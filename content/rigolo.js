/* « MON HISTOIRE RIGOLOTE » — a short story with words missing. The child picks the missing nouns, colour adjectives
   and verbs, and the story is written with their words. The engine (js/activities/rigolo.js) builds the noun phrase
   so it agrees (une pomme verte, des chats roses, trois poules blanches), and conjugates the verb with its subject
   (le chat danse, les chats dansent). Every combination is correct French. Many of them are silly, and that is the idea.

   A story belongs to a mission place (L.loc): two stories per place, four levels each (K, G1, G2, G3 by Reading level).
   Each level is a real little story (a beginning, something happens, an ending); the child's words make it silly, but
   every sentence still makes sense, because each blank offers only words that fit there (o.opts / V(p, opts)).
   Text tokens: {1} = slot 1 with its own determiner; {1:le} = slot 1 again with the definite article (a second mention:
   « un chat… Le chat… »). A slot is
     N(det, pool, o): a noun blank. det 'un' | 'des' | 'qty3' (trois…) | 'son' (son parapluie, ses bottes).
                      o.opts: the nouns offered (else every noun of pool 'any' | 'ani' | 'nour' | 'obj' | 'vet').
                      o.fix: the noun is given (« un bol ») and only its colour is a blank.
                      o.c: a colour blank goes with it (it agrees with the noun); then only nouns whose picture
                      takes the colour are offered (the picture always matches the words). o.sg: the noun must be singular (a
                      singular verb follows), so pairs and plural-only nouns (des chaussures, des lunettes) are left out.
                      o.wear: the character wears it in the picture (a hat on Madame Lila's head, Inès's umbrella).
                      o.at: where the picture puts it: 'head' (on the character's head), 'near' (beside them), 'sky' (falling).
     V(p, opts): a verb blank, conjugated for p 'il' (one subject) or 'ils' (more than one); opts: the verbs that fit.
   Template rules (content-check enforces them): no token straight after « de » / « à » (no du / au contractions);
   no pronoun that refers back to a chosen noun (its gender is unknown); the child is never the subject of an adjective. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const RG = ARA.rigolo = ARA.rigolo || {};

  const N = (det, pool, o) => Object.assign({ k: 'n', det: det, pool: pool }, o || {});
  const V = (p, opts) => ({ k: 'v', p: p, opts: opts });
  const T = (id, loc, who, title, lv) => ({ id: id, loc: loc, who: who, title: title, lv: lv });

  RG.POOLS = { ani: ['ani'], nour: ['nour'], obj: ['obj'], vet: ['vet'], any: ['ani', 'nour', 'obj', 'vet', 'saison'] };
  RG.COLOURS = ['rouge', 'bleu', 'jaune', 'vert', 'orange', 'noir', 'blanc', 'rose', 'violet', 'gris', 'marron'];
  // the 13 actions of the pictogram set (js/art/actions.js), conjugated for one subject and for more than one
  RG.VERBS = {
    sauter: ['saute', 'sautent'], danser: ['danse', 'dansent'], tourner: ['tourne', 'tournent'],
    taper: ['tape des mains', 'tapent des mains'], marcher: ['marche', 'marchent'], courir: ['court', 'courent'],
    chanter: ['chante', 'chantent'], manger: ['mange', 'mangent'], boire: ['boit', 'boivent'], dormir: ['dort', 'dorment'],
    lire: ['lit', 'lisent'], dessiner: ['dessine', 'dessinent'], nager: ['nage', 'nagent']
  };
  RG.LABEL = {   // the blank's name on the child's screen: K–G1 a plain word, G2–G3 the word class
    n: ['une chose', 'une chose', 'un nom', 'un nom'], c: ['une couleur', 'une couleur', 'un adjectif', 'un adjectif'],
    v: ['une action', 'une action', 'un verbe', 'un verbe']
  };
  RG.ASK = {
    n: ['Choisis une chose !', 'Choisis une chose !', 'Choisis un nom !', 'Choisis un nom !'],
    c: ['Choisis une couleur !', 'Choisis une couleur !', 'Choisis un adjectif de couleur !', 'Choisis un adjectif de couleur !'],
    v: ['Choisis une action !', 'Choisis une action !', 'Choisis un verbe !', 'Choisis un verbe !']
  };

  /* Word lists for the blanks: each one is chosen so that every word makes the sentence a real (if silly) story. */
  const HEAD = ['chapeau', 'bonnet', 'casquette', 'noeud', 'fleur', 'bol', 'couronne'];
  const HEADC = ['chapeau', 'bonnet', 'casquette', 'noeud', 'fleur', 'bol', 'assiette'];
  const HAT = ['chapeau', 'bonnet', 'casquette', 'bol', 'panier', 'boite'];
  const HATC = ['chapeau', 'bonnet', 'casquette', 'bol', 'boite', 'tasse'];
  const SMALL = ['chat', 'souris', 'lapin', 'oiseau', 'grenouille', 'herisson', 'ecureuil', 'tortue'];
  const SMALLC = ['chat', 'souris', 'lapin', 'oiseau', 'poule', 'canard', 'perroquet', 'chien'];
  const PETS = ['chat', 'chien', 'lapin', 'cochon', 'mouton', 'poule', 'canard', 'tortue', 'herisson', 'cheval'];
  const PETSC = ['chat', 'chien', 'lapin', 'souris', 'poule', 'canard', 'cheval', 'perroquet', 'oiseau'];
  const WINDOW = ['robe', 'chapeau', 'manteau', 'pull', 'echarpe', 'jupe', 'parapluie', 'chemise'];
  const FEET = ['chaussures', 'bottes', 'sandales', 'gants', 'chaussettes', 'baskets'];
  const FRUIT = ['pomme', 'banane', 'fraise', 'poire', 'citron', 'orangeF', 'carotte', 'tomate'];
  const SNACK = ['pomme', 'banane', 'gateau', 'baguette', 'fromage', 'poire', 'biscuit', 'oeuf'];
  const FOOD = ['croquettes', 'carotte', 'pomme', 'biscuit', 'fraise', 'graines', 'fromage', 'noisette'];
  const BONE = ['os', 'pomme', 'carotte', 'biscuit', 'gateau', 'banane', 'fromage', 'oeuf'];
  const STALL = ['fleur', 'ballon', 'bougie', 'tasse', 'assiette', 'bol', 'crayon', 'cahier'];
  const SOUP = ['carotte', 'tomate', 'pomme', 'banane', 'fraise', 'citron', 'poire', 'fromage'];
  const RAIN = ['fleur', 'bonbon', 'pomme', 'fraise', 'ballon', 'flocon', 'banane', 'biscuit'];
  const RAINC = ['fleur', 'bonbon', 'ballon', 'pomme', 'balle', 'noeud', 'cadeau', 'bougie'];
  const WATER = ['poisson', 'canard', 'grenouille', 'tortue', 'balle', 'ballon', 'chapeau', 'livre'];
  const SWIM = ['canard', 'chien', 'poisson', 'grenouille', 'tortue', 'cheval', 'chat', 'cochon'];
  const SWIMC = ['canard', 'chien', 'poisson', 'cheval', 'chat', 'lapin', 'poule', 'perroquet'];
  const TOSS = ['balle', 'ballon', 'chapeau', 'casquette', 'bonnet', 'livre', 'drapeau'];
  const PLAY = ['balle', 'ballon', 'chien', 'chat', 'lapin', 'livre', 'drapeau'];
  const CLIMB = ['chat', 'ecureuil', 'souris', 'perroquet', 'hibou', 'chien', 'herisson', 'cochon'];
  const CLIMBC = ['chat', 'souris', 'perroquet', 'chien', 'lapin', 'oiseau', 'poule', 'cheval'];
  const DECO = ['guirlande', 'ballon', 'drapeau', 'fleur', 'bougie', 'noeud', 'ruban'];
  const CAKE = ['gateau', 'crepe', 'baguette', 'fromage', 'biscuit', 'pomme', 'banane', 'poire'];
  const WOOD = ['ours', 'renard', 'hibou', 'lapin', 'herisson', 'ecureuil', 'tortue', 'grenouille'];
  const HOME = ['niche', 'panier', 'boite', 'buisson', 'arbre', 'jardin'];
  const COSY = ['couverture', 'livre', 'balle', 'bougie', 'bol', 'fleur', 'ballon'];
  const GIFT = ['couverture', 'balle', 'ballon', 'bol', 'livre', 'cadeau', 'fleur'];
  // verbs that fit the place where the action happens
  const ON = ['sauter', 'danser', 'chanter', 'dormir', 'tourner', 'manger', 'taper'];   // sur la tête, sur la table, sur la couverture
  const MOVE = ['sauter', 'courir', 'danser', 'tourner', 'marcher', 'chanter'];          // partout, autour de la table, dans la forêt
  const NIGHT = ['dormir', 'danser', 'sauter', 'chanter', 'tourner', 'dessiner', 'lire'];// dans la vitrine, la nuit
  const PARTY = ['danser', 'chanter', 'taper', 'sauter', 'tourner', 'manger'];          // à la fête
  const POOL = ['nager', 'sauter', 'danser', 'tourner', 'courir', 'marcher'];           // dans la fontaine

  RG.stories = [
    // ---------------- la boutique (Madame Lila) ----------------
    T('boutique-1', 'boutique', 'lila', 'Le chapeau de Madame Lila', [
      { text: 'Aujourd’hui, Madame Lila met {1} sur sa tête. Tout le monde rit !', s: [N('un', null, { sg: true, wear: true, opts: HEAD })] },
      { text: 'C’est la fête de la boutique ! Madame Lila met {1} sur sa tête. Les clients disent : « C’est joli ! »',
        s: [N('un', null, { sg: true, c: true, wear: true, opts: HEADC })] },
      { text: 'C’est le défilé de la boutique. Madame Lila met {1} sur sa tête. Mais {2} se cache dedans ! {2:le} {3} sur la tête de Madame Lila. Tout le monde rit.',
        s: [N('un', null, { sg: true, c: true, wear: true, opts: HATC }), N('un', null, { sg: true, at: 'head', opts: SMALL }), V('il', ON)] },
      { text: 'C’est le défilé de la boutique. Madame Lila met {1} sur sa tête. Mais {2} se cachent dedans ! {2:le} {3} sur la tête de Madame Lila. À la fin, Madame Lila donne {4} aux animaux. Tout le monde applaudit !',
        s: [N('un', null, { sg: true, c: true, wear: true, opts: HATC }), N('qty3', null, { c: true, at: 'head', opts: SMALLC }), V('ils', ON), N('des', null, { opts: FOOD })] }
    ]),
    T('boutique-2', 'boutique', 'lila', 'La vitrine', [
      { text: 'Madame Lila décore sa vitrine. Elle met {1} dans la vitrine. C’est beau !', s: [N('un', null, { opts: WINDOW.concat(['bottes']) })] },
      { text: 'Madame Lila décore sa vitrine. Elle met {1} et {2}. Les passants disent : « C’est beau ! »',
        s: [N('un', null, { c: true, opts: WINDOW }), N('des', null, { opts: FEET })] },
      { text: 'Le soir, Madame Lila ferme la boutique. Dans la vitrine, il y a {1}. La nuit, {2} entre par la fenêtre. {2:le} {3} dans la vitrine ! Le matin, Madame Lila rit.',
        s: [N('un', null, { c: true, opts: WINDOW }), N('un', null, { sg: true, opts: PETS }), V('il', NIGHT)] },
      { text: 'Le soir, Madame Lila ferme la boutique. Dans la vitrine, il y a {1} et {2}. La nuit, {3} entrent par la fenêtre. {3:le} {4} dans la vitrine ! Le matin, Madame Lila dit : « Bonjour, les amis ! »',
        s: [N('un', null, { c: true, opts: WINDOW }), N('des', null, { c: true, opts: FEET }), N('qty3', null, { opts: PETS }), V('ils', NIGHT)] }
    ]),
    // ---------------- le refuge (Léo) ----------------
    T('refuge-1', 'refuge', 'leo', 'Le repas du refuge', [
      { text: 'C’est l’heure du repas au refuge. Léo donne {1} au chien. Miam !', s: [N('un', null, { sg: true, opts: BONE })] },
      { text: 'C’est l’heure du repas au refuge. Léo prend {1}. Il met {2} dedans. Le chien est content !',
        s: [N('un', null, { fix: 'bol', c: true }), N('des', null, { opts: FOOD })] },
      { text: 'C’est l’heure du repas au refuge. Léo met {1} dans {2} pour le chien. Mais {3} arrive en premier ! {3:le} mange tout. Puis {3:le} {4} sur le tapis. Le chien attend encore son repas !',
        s: [N('des', null, { opts: FOOD }), N('un', null, { fix: 'bol', c: true }), N('un', null, { sg: true, opts: PETS }), V('il', ['dormir', 'danser', 'sauter', 'tourner', 'chanter', 'marcher'])] },
      { text: 'C’est l’heure du repas au refuge. Léo met {1} dans {2} pour les chiens. Mais {3} arrivent en premier ! {3:le} mangent tout. Puis {3:le} {4} sur le tapis. Les chiens attendent encore leur repas !',
        s: [N('des', null, { opts: FOOD }), N('des', null, { fix: 'bol', c: true }), N('qty3', null, { c: true, opts: PETSC }), V('ils', ['dormir', 'danser', 'sauter', 'tourner', 'chanter', 'marcher'])] }
    ]),
    T('refuge-2', 'refuge', 'leo', 'Un nouvel ami', [
      { text: 'Un camion arrive au refuge. Dedans, il y a {1} ! Léo dit : « Bienvenue ! »', s: [N('un', null, { opts: PETS })] },
      { text: 'Un camion arrive au refuge. Dedans, il y a {1}. Léo lui donne {2}. Bienvenue !',
        s: [N('un', null, { c: true, opts: PETSC }), N('un', null, { opts: GIFT })] },
      { text: 'Un camion arrive au refuge. Léo ouvre la porte. Oh ! {1} sort du camion. {1:le} {2} partout dans le refuge ! Léo lui donne {3}. Bienvenue !',
        s: [N('un', null, { sg: true, c: true, opts: PETSC }), V('il', MOVE), N('un', null, { opts: GIFT })] },
      { text: 'Un camion arrive au refuge. Léo ouvre la porte. Oh ! {1} sortent du camion. {1:le} {2} partout dans le refuge ! Léo leur donne {3} et {4}. Le soir, tout le monde dort.',
        s: [N('qty3', null, { c: true, opts: PETSC }), V('ils', MOVE), N('des', null, { c: true, opts: GIFT.filter(x => x !== 'cadeau') }), N('des', null, { opts: FOOD })] }
    ]),
    // ---------------- le marché (Monsieur Karim, Mamie Jo) ----------------
    T('marche-1', 'marche', 'karim', 'Le stand de Monsieur Karim', [
      { text: 'Au marché, Monsieur Karim vend {1}. Les clients achètent tout !', s: [N('des', null, { opts: FRUIT })] },
      { text: 'Au marché, Monsieur Karim vend {1} et {2}. Les clients disent : « Merci ! »',
        s: [N('des', null, { c: true, opts: STALL }), N('des', null, { opts: FRUIT })] },
      { text: 'Au marché, Monsieur Karim vend {1}. Tout à coup, {2} saute sur la table ! {2:le} {3} entre {1:le}. Monsieur Karim rit.',
        s: [N('des', null, { c: true, opts: STALL }), N('un', null, { sg: true, opts: ['chat', 'chien', 'poule', 'canard', 'lapin', 'ecureuil', 'perroquet', 'grenouille'] }), V('il', ['danser', 'tourner', 'courir', 'marcher', 'manger', 'dormir', 'chanter'])] },
      { text: 'Au marché, Monsieur Karim vend {1} et {2}. Tout à coup, {3} sautent sur la table ! {3:le} {4} entre les fruits. Monsieur Karim rit et donne une fraise à chaque animal.',
        s: [N('des', null, { c: true, opts: STALL }), N('des', null, { opts: FRUIT }), N('qty3', null, { c: true, opts: CLIMBC }), V('ils', ['danser', 'tourner', 'courir', 'marcher', 'manger', 'dormir', 'chanter'])] }
    ]),
    T('marche-2', 'marche', 'mamiejo', 'La soupe de Mamie Jo', [
      { text: 'Au marché, Mamie Jo fait une soupe avec {1}. Miam !', s: [N('des', null, { opts: SOUP })] },
      { text: 'Au marché, Mamie Jo fait une soupe avec {1}. Elle met la soupe dans {2}. Miam !',
        s: [N('des', null, { opts: SOUP }), N('un', null, { fix: 'bol', c: true })] },
      { text: 'Au marché, Mamie Jo fait une soupe avec {1}. Elle met la soupe dans {2}. Mais {3} arrive ! {3:le} {4} autour de la table. Mamie Jo dit : « Tu veux goûter ? »',
        s: [N('des', null, { opts: SOUP }), N('un', null, { fix: 'bol', c: true }), N('un', null, { sg: true, opts: PETS }), V('il', MOVE)] },
      { text: 'Au marché, Mamie Jo fait une soupe avec {1}. Elle met la soupe dans {2}. Mais {3} arrivent ! {3:le} {4} autour de la table. Mamie Jo dit : « Vous voulez goûter ? » Tout le monde mange.',
        s: [N('des', null, { opts: SOUP }), N('un', null, { fix: 'bol', c: true }), N('qty3', null, { c: true, opts: PETSC }), V('ils', MOVE)] }
    ]),
    // ---------------- la place (Inès, Sami) ----------------
    T('place-1', 'place', 'ines', 'Une drôle de pluie', [
      { text: 'Sur la place, il pleut {1} ! Inès rit.', s: [N('des', null, { at: 'sky', opts: RAIN })] },
      { text: 'Sur la place, il pleut {1} ! Vite, Inès ouvre {2}.', s: [N('des', null, { at: 'sky', opts: RAIN }), N('son', null, { fix: 'parapluie', c: true, wear: true })] },
      { text: 'Sur la place, il pleut {1} ! Vite, Inès ouvre {2}. Sous le parapluie, il y a {3}. {3:le} {4} avec Inès. Quelle drôle de pluie !',
        s: [N('des', null, { at: 'sky', opts: RAIN }), N('son', null, { fix: 'parapluie', c: true, wear: true }), N('un', null, { sg: true, at: 'near', opts: SMALL }), V('il', ['danser', 'chanter', 'sauter', 'tourner', 'marcher', 'taper'])] },
      { text: 'Sur la place, il pleut {1} ! Vite, Inès ouvre {2}. Sous le parapluie, il y a {3}. {3:le} {4} avec Inès. Puis la pluie s’arrête, et tout le monde ramasse {1:le} !',
        s: [N('des', null, { c: true, at: 'sky', opts: RAINC }), N('son', null, { fix: 'parapluie', c: true, wear: true }), N('qty3', null, { c: true, at: 'near', opts: SMALLC }), V('ils', ['danser', 'chanter', 'sauter', 'tourner', 'marcher', 'taper'])] }
    ]),
    T('place-2', 'place', 'sami', 'La fontaine', [
      { text: 'Sami regarde dans la fontaine. Il voit {1} dans l’eau !', s: [N('un', null, { opts: WATER })] },
      { text: 'Sami joue près de la fontaine avec {1}. Plouf ! {1:le} tombe dans l’eau.', s: [N('un', null, { sg: true, c: true, opts: TOSS })] },
      { text: 'Sami joue près de la fontaine avec {1}. Plouf ! {1:le} tombe dans l’eau. Mais {2} arrive. {2:le} {3} dans la fontaine et rapporte {1:le} à Sami. Merci !',
        s: [N('un', null, { sg: true, c: true, opts: TOSS }), N('un', null, { sg: true, opts: SWIM }), V('il', POOL)] },
      { text: 'Sami joue près de la fontaine avec {1}. Plouf ! {1:le} tombe dans l’eau. Mais {2} arrivent. {2:le} {3} dans la fontaine et rapportent {1:le} à Sami. Pour dire merci, Sami leur donne {4}.',
        s: [N('un', null, { sg: true, c: true, opts: TOSS }), N('qty3', null, { c: true, opts: SWIMC }), V('ils', POOL), N('des', null, { opts: FOOD })] }
    ]),
    // ---------------- le parc (Monsieur Paul) ----------------
    T('parc-1', 'parc', 'paul', 'Le pique-nique', [
      { text: 'Au parc, Monsieur Paul fait un pique-nique. Il mange {1}. Miam !', s: [N('un', null, { sg: true, opts: SNACK })] },
      { text: 'Au parc, Monsieur Paul fait un pique-nique. Il met {1} sur l’herbe. Il mange {2}. Miam !',
        s: [N('un', null, { fix: 'couverture', c: true }), N('un', null, { sg: true, opts: SNACK })] },
      { text: 'Au parc, Monsieur Paul fait un pique-nique. Il met {1} sur l’herbe. Il mange {2}. Mais {3} arrive ! {3:le} {4} sur la couverture. Monsieur Paul partage son repas.',
        s: [N('un', null, { fix: 'couverture', c: true }), N('un', null, { sg: true, opts: SNACK }), N('un', null, { sg: true, opts: PETS }), V('il', ON)] },
      { text: 'Au parc, Monsieur Paul fait un pique-nique. Il met {1} sur l’herbe. Il apporte {2}. Mais {3} arrivent ! {3:le} {4} sur la couverture. Monsieur Paul partage son repas avec tout le monde.',
        s: [N('un', null, { fix: 'couverture', c: true }), N('des', null, { opts: SNACK }), N('qty3', null, { c: true, opts: PETSC }), V('ils', ON)] }
    ]),
    T('parc-2', 'parc', 'paul', 'Dans l’arbre', [
      { text: 'Au parc, Monsieur Paul joue avec {1}. Youpi !', s: [N('un', null, { opts: PLAY })] },
      { text: 'Au parc, Monsieur Paul lance {1} très haut. Oh non ! {1:le} tombe dans l’arbre.', s: [N('un', null, { sg: true, c: true, opts: TOSS })] },
      { text: 'Au parc, Monsieur Paul lance {1} très haut. Oh non ! {1:le} tombe dans l’arbre. Alors {2} grimpe dans l’arbre. {2:le} {3} sur une branche, puis rapporte {1:le}. Bravo !',
        s: [N('un', null, { sg: true, c: true, opts: TOSS }), N('un', null, { sg: true, opts: CLIMB }), V('il', ['danser', 'sauter', 'chanter', 'tourner', 'dormir', 'marcher'])] },
      { text: 'Au parc, Monsieur Paul lance {1} très haut. Oh non ! {1:le} tombent dans l’arbre. Alors {2} grimpent dans l’arbre. {2:le} {3} sur une branche, puis rapportent {1:le}. Monsieur Paul leur donne {4}. Bravo !',
        s: [N('des', null, { c: true, opts: TOSS }), N('qty3', null, { c: true, opts: CLIMBC }), V('ils', ['danser', 'sauter', 'chanter', 'tourner', 'dormir', 'marcher']), N('des', null, { opts: FOOD })] }
    ]),
    // ---------------- la cabane (Mamie Jo) ----------------
    T('cabane-1', 'cabane', 'mamiejo', 'La fête dans la cabane', [
      { text: 'C’est la fête dans la cabane ! Mamie Jo décore la cabane avec {1}.', s: [N('des', null, { opts: DECO })] },
      { text: 'C’est la fête dans la cabane ! Mamie Jo décore la cabane avec {1}. Sur la table, il y a {2}. Les amis arrivent !',
        s: [N('des', null, { c: true, opts: DECO }), N('un', null, { sg: true, opts: CAKE })] },
      { text: 'C’est la fête dans la cabane ! Mamie Jo décore la cabane avec {1}. Les amis arrivent avec {2}. Tout le monde {3} !',
        s: [N('des', null, { c: true, opts: DECO }), N('un', null, { fix: 'cadeau', c: true }), V('il', PARTY)] },
      { text: 'C’est la fête dans la cabane ! Mamie Jo décore la cabane avec {1}. Sur la table, il y a {2}. Mais qui frappe à la porte ? Ce sont {3} ! {3:le} {4} avec tout le monde. Quelle fête !',
        s: [N('des', null, { c: true, opts: DECO }), N('un', null, { sg: true, opts: CAKE }), N('qty3', null, { c: true, opts: PETSC }), V('ils', PARTY)] }
    ]),
    T('cabane-2', 'cabane', 'mamiejo', 'L’histoire du soir', [
      { text: 'Le soir, Mamie Jo lit une histoire. Dans l’histoire, il y a {1}. Bonne nuit !', s: [N('un', null, { opts: WOOD })] },
      { text: 'Le soir, Mamie Jo lit une histoire. Dans l’histoire, il y a {1}. {1:le} cherche une maison. Bonne nuit !',
        s: [N('un', null, { sg: true, c: true, opts: PETSC })] },
      { text: 'Le soir, Mamie Jo lit une histoire. Dans l’histoire, {1} cherche une maison. {1:le} {2} dans la forêt. Enfin, {1:le} trouve {3}. C’est sa nouvelle maison ! Fin.',
        s: [N('un', null, { sg: true, c: true, opts: PETSC }), V('il', MOVE), N('un', null, { opts: HOME })] },
      { text: 'Le soir, Mamie Jo lit une histoire. Dans l’histoire, {1} cherchent une maison. {1:le} {2} dans la forêt. Enfin, {1:le} trouvent {3}. Dedans, il y a {4}. C’est leur nouvelle maison ! Fin.',
        s: [N('qty3', null, { c: true, opts: PETSC }), V('ils', MOVE), N('un', null, { opts: HOME }), N('des', null, { c: true, opts: COSY })] }
    ])
  ];
  RG.byId = {};
  RG.stories.forEach(t => { RG.byId[t.id] = t; });
  RG.forLoc = (loc) => RG.stories.filter(t => t.loc === loc);

  /* In every mission: one « Mon histoire rigolote » step before the end-of-story recall (« histoire »), else before
     the last reading moment. 5 minutes, taken from the longest steps so the mission keeps its length. Not on the
     short route (it is a bonus for a full session). */
  RG.weave = function (L) {
    if (!L || L.steps.some(st => st.type === 'rigolo') || !RG.forLoc(L.loc).length) return;
    const step = { id: 'rigolo', type: 'rigolo', title: 'Mon histoire rigolote', min: 5, core: false, woven: true, skill: 'lecture',
      goal: 'Choose the missing words (nouns, colour adjectives, verbs) to make a silly story, then read it aloud.' };
    const iEnd = L.steps.findIndex(st => st.id === 'histoire');
    const iLis = L.steps.findIndex(st => st.id === 'lis2');
    const at = iEnd >= 0 ? iEnd : iLis >= 0 ? iLis : L.steps.length;
    L.steps.splice(at, 0, step);
    let debt = step.min;
    for (let round = 0; round < 4 && debt > 0; round++) L.steps.filter(st => !st.woven).sort((a, b) => b.min - a.min).forEach(st => { if (debt > 0 && st.min >= 5) { st.min--; debt--; } });
  };
  (ARA.curriculum ? ARA.curriculum.lessons : []).forEach(RG.weave);
})(typeof window !== 'undefined' ? window : globalThis);
