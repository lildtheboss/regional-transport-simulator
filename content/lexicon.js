/* LANGUAGE DATA — verified word forms used everywhere in the game.
   Edit here to add words. Every adjective lists all four forms explicitly
   (m. sing., f. sing., m. plur., f. plur.) so nothing is guessed.
   tier: 0 = familiar, 1 = expanding, 2 = extended (see "vocabulary familiarity"). */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const L = ARA.lex = {};

  // ---------- COLOURS ----------
  // Compound colours (bleu clair…) and noun-colours (marron, orange, turquoise) are invariable.
  L.colors = {
    rouge:      { m: 'rouge', f: 'rouge', mp: 'rouges', fp: 'rouges', hex: '#e53935', tier: 0, en: 'red' },
    bleu:       { m: 'bleu', f: 'bleue', mp: 'bleus', fp: 'bleues', hex: '#1f5fd6', tier: 0, en: 'blue' },
    jaune:      { m: 'jaune', f: 'jaune', mp: 'jaunes', fp: 'jaunes', hex: '#ffd21a', tier: 0, en: 'yellow' },
    vert:       { m: 'vert', f: 'verte', mp: 'verts', fp: 'vertes', hex: '#2e9e44', tier: 0, en: 'green' },
    orange:     { m: 'orange', f: 'orange', mp: 'orange', fp: 'orange', hex: '#ff8a00', tier: 0, en: 'orange' },
    noir:       { m: 'noir', f: 'noire', mp: 'noirs', fp: 'noires', hex: '#262626', tier: 0, en: 'black' },
    blanc:      { m: 'blanc', f: 'blanche', mp: 'blancs', fp: 'blanches', hex: '#fbfbf7', tier: 0, en: 'white' },
    rose:       { m: 'rose', f: 'rose', mp: 'roses', fp: 'roses', hex: '#ff7eb9', tier: 1, en: 'pink' },
    violet:     { m: 'violet', f: 'violette', mp: 'violets', fp: 'violettes', hex: '#8a3fd1', tier: 1, en: 'purple' },
    gris:       { m: 'gris', f: 'grise', mp: 'gris', fp: 'grises', hex: '#9aa0a6', tier: 1, en: 'grey' },
    marron:     { m: 'marron', f: 'marron', mp: 'marron', fp: 'marron', hex: '#7a4a24', tier: 1, en: 'brown' },
    beige:      { m: 'beige', f: 'beige', mp: 'beiges', fp: 'beiges', hex: '#e6cf9f', tier: 2, en: 'beige' },
    turquoise:  { m: 'turquoise', f: 'turquoise', mp: 'turquoise', fp: 'turquoise', hex: '#17c3b2', tier: 2, en: 'turquoise' },
    bleu_clair: { m: 'bleu clair', f: 'bleu clair', mp: 'bleu clair', fp: 'bleu clair', hex: '#8fc8ff', tier: 2, en: 'light blue', base: 'bleu', shade: 'clair' },
    bleu_fonce: { m: 'bleu foncé', f: 'bleu foncé', mp: 'bleu foncé', fp: 'bleu foncé', hex: '#0d2b73', tier: 2, en: 'dark blue', base: 'bleu', shade: 'foncé' },
    vert_clair: { m: 'vert clair', f: 'vert clair', mp: 'vert clair', fp: 'vert clair', hex: '#9fe07a', tier: 2, en: 'light green', base: 'vert', shade: 'clair' },
    vert_fonce: { m: 'vert foncé', f: 'vert foncé', mp: 'vert foncé', fp: 'vert foncé', hex: '#155c27', tier: 2, en: 'dark green', base: 'vert', shade: 'foncé' },
    rose_clair: { m: 'rose clair', f: 'rose clair', mp: 'rose clair', fp: 'rose clair', hex: '#ffc9e3', tier: 2, en: 'light pink', base: 'rose', shade: 'clair' },
    gris_fonce: { m: 'gris foncé', f: 'gris foncé', mp: 'gris foncé', fp: 'gris foncé', hex: '#4d5359', tier: 2, en: 'dark grey', base: 'gris', shade: 'foncé' }
  };
  L.colorTiers = [
    ['rouge', 'bleu', 'jaune', 'vert', 'orange', 'noir', 'blanc'],
    ['rouge', 'bleu', 'jaune', 'vert', 'orange', 'noir', 'blanc', 'rose', 'violet', 'gris', 'marron'],
    ['rouge', 'bleu', 'jaune', 'vert', 'orange', 'noir', 'blanc', 'rose', 'violet', 'gris', 'marron', 'beige', 'turquoise', 'bleu_clair', 'bleu_fonce', 'vert_clair', 'vert_fonce']
  ];

  // Other adjectives (all four forms). pre: true = goes before the noun.
  L.adjs = {
    petit:  { m: 'petit', f: 'petite', mp: 'petits', fp: 'petites', pre: true, en: 'small' },
    grand:  { m: 'grand', f: 'grande', mp: 'grands', fp: 'grandes', pre: true, en: 'big' },
    long:   { m: 'long', f: 'longue', mp: 'longs', fp: 'longues', en: 'long' },
    court:  { m: 'court', f: 'courte', mp: 'courts', fp: 'courtes', en: 'short' }
  };

  // ---------- NOUNS ----------
  // v: starts with a vowel sound that elides (l', mon…). ha: h aspiré (no elision: le hérisson).
  // pair: pictured as a pair, so the default noun phrase is plural (des chaussures).
  // plOnly: only plural exists (des lunettes de soleil). head: words after the noun that
  // stay before the adjective (maillot de bain bleu).
  const N = L.nouns = {};
  function n(id, sg, pl, g, extra) { N[id] = Object.assign({ id: id, sg: sg, pl: pl, g: g }, extra || {}); }

  // Clothing (cat vet). slot = where it goes on a character.
  n('pull', 'pull', 'pulls', 'm', { cat: 'vet', slot: 'top', tier: 0, en: 'sweater', weather: ['froid', 'frais'] });
  n('tshirt', 't-shirt', 't-shirts', 'm', { cat: 'vet', slot: 'top', tier: 0, en: 'T-shirt', weather: ['chaud', 'soleil'] });
  n('chemise', 'chemise', 'chemises', 'f', { cat: 'vet', slot: 'top', tier: 1, en: 'shirt', weather: ['frais', 'soleil'] });
  n('robe', 'robe', 'robes', 'f', { cat: 'vet', slot: 'full', tier: 0, en: 'dress', weather: ['chaud', 'soleil'] });
  n('jupe', 'jupe', 'jupes', 'f', { cat: 'vet', slot: 'bottom', tier: 0, en: 'skirt', weather: ['chaud', 'soleil'] });
  n('pantalon', 'pantalon', 'pantalons', 'm', { cat: 'vet', slot: 'bottom', tier: 0, en: 'pants', weather: ['froid', 'frais', 'pluie', 'neige'] });
  n('short', 'short', 'shorts', 'm', { cat: 'vet', slot: 'bottom', tier: 1, en: 'shorts', weather: ['chaud', 'soleil'] });
  n('manteau', 'manteau', 'manteaux', 'm', { cat: 'vet', slot: 'outer', tier: 0, en: 'coat', weather: ['froid', 'neige'] });
  n('impermeable', 'imperméable', 'imperméables', 'm', { v: true, cat: 'vet', slot: 'outer', tier: 1, en: 'raincoat', weather: ['pluie'] });
  n('chaussures', 'chaussure', 'chaussures', 'f', { cat: 'vet', slot: 'feet', pair: true, tier: 0, en: 'shoes', weather: ['frais', 'soleil', 'chaud'] });
  n('bottes', 'botte', 'bottes', 'f', { cat: 'vet', slot: 'feet', pair: true, tier: 0, en: 'boots', weather: ['pluie', 'neige', 'froid'] });
  n('sandales', 'sandale', 'sandales', 'f', { cat: 'vet', slot: 'feet', pair: true, tier: 1, en: 'sandals', weather: ['chaud', 'soleil'] });
  n('chaussettes', 'chaussette', 'chaussettes', 'f', { cat: 'vet', slot: 'socks', pair: true, tier: 1, en: 'socks', weather: ['froid', 'frais'] });
  n('chapeau', 'chapeau', 'chapeaux', 'm', { cat: 'vet', slot: 'head', tier: 0, en: 'hat', weather: ['soleil', 'chaud'] });
  n('bonnet', 'bonnet', 'bonnets', 'm', { cat: 'vet', slot: 'head', tier: 1, en: 'winter hat', weather: ['froid', 'neige'] });
  n('casquette', 'casquette', 'casquettes', 'f', { cat: 'vet', slot: 'head', tier: 1, en: 'cap', weather: ['soleil', 'chaud'] });
  n('echarpe', 'écharpe', 'écharpes', 'f', { v: true, cat: 'vet', slot: 'neck', tier: 1, en: 'scarf', weather: ['froid', 'neige'] });
  n('gants', 'gant', 'gants', 'm', { cat: 'vet', slot: 'hands', pair: true, tier: 1, en: 'gloves', weather: ['froid', 'neige'] });
  n('lunettes', 'lunettes de soleil', 'lunettes de soleil', 'f', { cat: 'vet', slot: 'face', plOnly: true, pair: true, tier: 1, en: 'sunglasses', weather: ['soleil'], headSg: 'lunettes de soleil' });
  n('maillot', 'maillot de bain', 'maillots de bain', 'm', { cat: 'vet', slot: 'full', tier: 1, en: 'swimsuit', weather: ['chaud'] });
  n('sacados', 'sac à dos', 'sacs à dos', 'm', { cat: 'vet', slot: 'back', tier: 1, en: 'backpack' });
  n('parapluie', 'parapluie', 'parapluies', 'm', { cat: 'vet', slot: 'hand', tier: 1, en: 'umbrella', weather: ['pluie'] });
  // the shop's clothes (tier 2: words to meet on the character, not lesson targets)
  n('salopette', 'salopette', 'salopettes', 'f', { cat: 'vet', slot: 'bottom', tier: 2, en: 'overalls' });
  n('capuche', 'pull à capuche', 'pulls à capuche', 'm', { cat: 'vet', slot: 'top', tier: 2, en: 'hoodie', weather: ['frais'] });
  n('gilet', 'gilet', 'gilets', 'm', { cat: 'vet', slot: 'outer', tier: 2, en: 'cardigan', weather: ['frais'] });
  n('couronne', 'couronne', 'couronnes', 'f', { cat: 'vet', slot: 'head', tier: 2, en: 'crown' });   // also a seasonal picture (content/seasonal.js keeps the slot)
  n('noeud', 'nœud', 'nœuds', 'm', { cat: 'vet', slot: 'head', tier: 2, en: 'hair bow' });
  n('baskets', 'basket', 'baskets', 'f', { cat: 'vet', slot: 'feet', pair: true, tier: 2, en: 'sneakers', weather: ['frais', 'soleil'] });
  n('cape', 'cape', 'capes', 'f', { cat: 'vet', slot: 'back', tier: 2, en: 'cape' });

  n('_paire', 'paire', 'paires', 'f', { cat: 'gram', tier: 0, en: 'pair' });
  // Animal accessories
  n('ruban', 'ruban', 'rubans', 'm', { cat: 'acc', tier: 0, en: 'ribbon' });
  n('collier', 'collier', 'colliers', 'm', { cat: 'acc', tier: 0, en: 'collar' });

  // Animals. legs = legs shown in the picture; hab = sensible habitats (several allowed).
  n('chat', 'chat', 'chats', 'm', { cat: 'ani', tier: 0, en: 'cat', hab: ['maison'], legs: 4, colors: ['noir', 'blanc', 'gris', 'marron'], parts: ['moustaches', 'queue', 'oreilles'], move: 'marche', need: 'croquettes' });
  n('chien', 'chien', 'chiens', 'm', { cat: 'ani', tier: 0, en: 'dog', hab: ['maison'], legs: 4, colors: ['marron', 'noir', 'blanc', 'gris', 'beige'], parts: ['queue', 'oreilles'], move: 'court', need: 'os' });
  n('lapin', 'lapin', 'lapins', 'm', { cat: 'ani', tier: 0, en: 'rabbit', hab: ['maison', 'ferme'], legs: 4, colors: ['blanc', 'gris', 'marron', 'noir'], parts: ['longues oreilles', 'queue'], move: 'saute', need: 'carotte' });
  n('poisson', 'poisson', 'poissons', 'm', { cat: 'ani', tier: 0, en: 'fish', hab: ['maison', 'mare'], legs: 0, colors: ['bleu', 'jaune', 'vert', 'violet'], parts: ['nageoires', 'queue'], move: 'nage' });
  n('souris', 'souris', 'souris', 'f', { cat: 'ani', tier: 1, en: 'mouse', hab: ['maison', 'foret'], legs: 4, colors: ['gris', 'blanc', 'marron'], parts: ['moustaches', 'longue queue'], move: 'court' });
  n('oiseau', 'oiseau', 'oiseaux', 'm', { v: true, cat: 'ani', tier: 0, en: 'bird', hab: ['foret', 'maison'], legs: 2, colors: ['bleu', 'jaune', 'rouge', 'vert'], parts: ['ailes', 'bec', 'plumes'], move: 'vole', need: 'graines' });
  n('vache', 'vache', 'vaches', 'f', { cat: 'ani', tier: 0, en: 'cow', hab: ['ferme'], legs: 4, parts: ['cornes', 'queue'], move: 'marche' });
  n('cochon', 'cochon', 'cochons', 'm', { cat: 'ani', tier: 0, en: 'pig', hab: ['ferme'], legs: 4, parts: ['groin', 'queue'], move: 'marche' });
  n('mouton', 'mouton', 'moutons', 'm', { cat: 'ani', tier: 0, en: 'sheep', hab: ['ferme'], legs: 4, colors: ['blanc', 'noir'], parts: ['laine'], move: 'marche' });
  n('poule', 'poule', 'poules', 'f', { cat: 'ani', tier: 0, en: 'hen', hab: ['ferme'], legs: 2, colors: ['blanc', 'marron'], parts: ['ailes', 'bec', 'plumes'], move: 'marche', need: 'graines' });
  n('canard', 'canard', 'canards', 'm', { cat: 'ani', tier: 0, en: 'duck', hab: ['ferme', 'mare'], legs: 2, colors: ['blanc', 'jaune'], parts: ['ailes', 'bec', 'plumes'], move: 'nage' });
  n('cheval', 'cheval', 'chevaux', 'm', { cat: 'ani', tier: 0, en: 'horse', hab: ['ferme'], legs: 4, colors: ['marron', 'noir', 'blanc', 'gris'], parts: ['crinière', 'queue'], move: 'court', need: 'pomme' });
  n('renard', 'renard', 'renards', 'm', { cat: 'ani', tier: 1, en: 'fox', hab: ['foret'], legs: 4, parts: ['queue', 'oreilles'], move: 'court' });
  n('ecureuil', 'écureuil', 'écureuils', 'm', { v: true, cat: 'ani', tier: 1, en: 'squirrel', hab: ['foret'], legs: 4, parts: ['queue'], move: 'grimpe', need: 'noisette' });
  n('herisson', 'hérisson', 'hérissons', 'm', { ha: true, cat: 'ani', tier: 2, en: 'hedgehog', hab: ['foret'], legs: 4, parts: ['piquants'], move: 'marche' });
  n('hibou', 'hibou', 'hiboux', 'm', { ha: true, cat: 'ani', tier: 2, en: 'owl', hab: ['foret'], legs: 2, parts: ['ailes', 'bec', 'plumes'], move: 'vole' });
  n('ours', 'ours', 'ours', 'm', { v: true, cat: 'ani', tier: 1, en: 'bear', hab: ['foret'], legs: 4, parts: ['oreilles'], move: 'marche' });
  n('tortue', 'tortue', 'tortues', 'f', { cat: 'ani', tier: 1, en: 'turtle', hab: ['mare', 'maison'], legs: 4, parts: ['carapace'], move: 'marche' });
  n('grenouille', 'grenouille', 'grenouilles', 'f', { cat: 'ani', tier: 1, en: 'frog', hab: ['mare'], legs: 4, parts: ['pattes'], move: 'saute' });
  n('perroquet', 'perroquet', 'perroquets', 'm', { cat: 'ani', tier: 2, en: 'parrot', hab: ['maison'], legs: 2, colors: ['vert', 'rouge'], parts: ['ailes', 'bec', 'plumes'], move: 'vole' });

  // Food (cat nour) and everyday objects (cat obj)
  n('pomme', 'pomme', 'pommes', 'f', { cat: 'nour', group: 'fruit', tier: 0, en: 'apple', colors: ['rouge', 'vert', 'jaune'] });
  n('banane', 'banane', 'bananes', 'f', { cat: 'nour', group: 'fruit', tier: 0, en: 'banana' });
  n('fraise', 'fraise', 'fraises', 'f', { cat: 'nour', group: 'fruit', tier: 0, en: 'strawberry' });
  n('poire', 'poire', 'poires', 'f', { cat: 'nour', group: 'fruit', tier: 1, en: 'pear' });
  n('citron', 'citron', 'citrons', 'm', { cat: 'nour', group: 'fruit', tier: 1, en: 'lemon' });
  n('orangeF', 'orange', 'oranges', 'f', { v: true, cat: 'nour', group: 'fruit', tier: 0, en: 'orange (fruit)' });
  n('carotte', 'carotte', 'carottes', 'f', { cat: 'nour', group: 'legume', tier: 0, en: 'carrot' });
  n('tomate', 'tomate', 'tomates', 'f', { cat: 'nour', group: 'legume', tier: 0, en: 'tomato' });
  n('oeuf', 'œuf', 'œufs', 'm', { v: true, cat: 'nour', group: 'autre', tier: 1, en: 'egg' });
  n('baguette', 'baguette', 'baguettes', 'f', { cat: 'nour', group: 'autre', tier: 0, en: 'baguette (bread)' });
  n('fromage', 'fromage', 'fromages', 'm', { cat: 'nour', group: 'autre', tier: 1, en: 'cheese' });
  n('gateau', 'gâteau', 'gâteaux', 'm', { cat: 'nour', group: 'fete', tier: 0, en: 'cake' });
  n('biscuit', 'biscuit', 'biscuits', 'm', { cat: 'nour', group: 'autre', tier: 1, en: 'cookie' });
  n('noisette', 'noisette', 'noisettes', 'f', { cat: 'nour', group: 'animal', tier: 2, en: 'hazelnut' });
  n('os', 'os', 'os', 'm', { v: true, cat: 'obj', group: 'animal', tier: 1, en: 'bone' });
  n('graines', 'graine', 'graines', 'f', { cat: 'nour', group: 'animal', tier: 2, en: 'seeds' });
  n('croquettes', 'croquette', 'croquettes', 'f', { cat: 'nour', group: 'animal', tier: 2, en: 'pet food' });

  n('crayon', 'crayon', 'crayons', 'm', { cat: 'obj', group: 'classe', tier: 0, en: 'pencil', colors: ['rouge', 'bleu', 'jaune', 'vert', 'orange', 'violet', 'rose', 'noir', 'bleu_clair', 'bleu_fonce', 'marron', 'gris'] });
  n('livre', 'livre', 'livres', 'm', { cat: 'obj', group: 'classe', tier: 0, en: 'book', colors: ['rouge', 'bleu', 'jaune', 'vert', 'violet', 'orange'] });
  n('cahier', 'cahier', 'cahiers', 'm', { cat: 'obj', group: 'classe', tier: 1, en: 'notebook', colors: ['rouge', 'bleu', 'jaune', 'vert'] });
  n('balle', 'balle', 'balles', 'f', { cat: 'obj', group: 'jeu', tier: 0, en: 'ball', colors: ['rouge', 'bleu', 'jaune', 'vert', 'orange', 'violet', 'rose'] });
  n('ballon', 'ballon', 'ballons', 'm', { cat: 'obj', group: 'fete', tier: 0, en: 'balloon', colors: ['rouge', 'bleu', 'jaune', 'vert', 'orange', 'violet', 'rose', 'turquoise'] });
  n('bougie', 'bougie', 'bougies', 'f', { cat: 'obj', group: 'fete', tier: 1, en: 'candle', colors: ['rouge', 'bleu', 'jaune', 'vert', 'rose', 'violet'] });
  n('drapeau', 'drapeau', 'drapeaux', 'm', { cat: 'obj', group: 'fete', tier: 1, en: 'small flag', colors: ['rouge', 'bleu', 'jaune', 'vert', 'orange', 'violet', 'rose'] });
  n('cadeau', 'cadeau', 'cadeaux', 'm', { cat: 'obj', group: 'fete', tier: 0, en: 'present', colors: ['rouge', 'bleu', 'jaune', 'vert', 'violet', 'rose'] });
  n('tasse', 'tasse', 'tasses', 'f', { cat: 'obj', group: 'maison', tier: 1, en: 'cup', colors: ['rouge', 'bleu', 'jaune', 'vert', 'blanc'] });
  n('assiette', 'assiette', 'assiettes', 'f', { v: true, cat: 'obj', group: 'maison', tier: 1, en: 'plate', colors: ['rouge', 'bleu', 'jaune', 'vert', 'blanc'] });
  n('cuillere', 'cuillère', 'cuillères', 'f', { cat: 'obj', group: 'maison', tier: 2, en: 'spoon' });
  n('couverture', 'couverture', 'couvertures', 'f', { cat: 'obj', group: 'animal', tier: 2, en: 'blanket', colors: ['rouge', 'bleu', 'jaune', 'vert', 'violet', 'rose'] });
  n('bol', 'bol', 'bols', 'm', { cat: 'obj', group: 'animal', tier: 1, en: 'bowl', colors: ['rouge', 'bleu', 'jaune', 'vert'] });
  n('fleur', 'fleur', 'fleurs', 'f', { cat: 'obj', group: 'fete', tier: 0, en: 'flower', colors: ['rouge', 'jaune', 'rose', 'violet', 'blanc', 'orange', 'bleu'] });
  n('guirlande', 'guirlande', 'guirlandes', 'f', { cat: 'obj', group: 'fete', tier: 2, en: 'garland', colors: ['rouge', 'bleu', 'jaune', 'vert', 'violet', 'rose'] });
  n('invitation', 'invitation', 'invitations', 'f', { v: true, cat: 'obj', group: 'fete', tier: 1, en: 'invitation' });

  // Places / landmarks (cat lieu)
  n('banc', 'banc', 'bancs', 'm', { cat: 'lieu', tier: 0, en: 'bench', colors: ['vert', 'rouge', 'bleu', 'jaune', 'marron'] });
  n('arbre', 'arbre', 'arbres', 'm', { v: true, cat: 'lieu', tier: 0, en: 'tree' });
  n('table', 'table', 'tables', 'f', { cat: 'lieu', tier: 0, en: 'table', colors: ['marron', 'bleu', 'rouge', 'jaune', 'vert'] });
  n('chaise', 'chaise', 'chaises', 'f', { cat: 'lieu', tier: 0, en: 'chair', colors: ['rouge', 'bleu', 'jaune', 'vert'] });
  n('fontaine', 'fontaine', 'fontaines', 'f', { cat: 'lieu', tier: 1, en: 'fountain' });
  n('boite', 'boîte', 'boîtes', 'f', { cat: 'lieu', tier: 0, en: 'box', colors: ['rouge', 'bleu', 'jaune', 'vert', 'marron'] });
  n('panier', 'panier', 'paniers', 'm', { cat: 'lieu', tier: 0, en: 'basket' });
  n('buisson', 'buisson', 'buissons', 'm', { cat: 'lieu', tier: 1, en: 'bush' });
  n('toboggan', 'toboggan', 'toboggans', 'm', { cat: 'lieu', tier: 1, en: 'slide' });
  n('kiosque', 'kiosque', 'kiosques', 'm', { cat: 'lieu', tier: 2, en: 'bandstand' });
  n('mare', 'mare', 'mares', 'f', { cat: 'lieu', tier: 2, en: 'pond' });
  n('niche', 'niche', 'niches', 'f', { cat: 'lieu', tier: 1, en: 'dog house' });
  n('balancoire', 'balançoire', 'balançoires', 'f', { cat: 'lieu', tier: 1, en: 'swing' });
  n('jardin', 'jardin', 'jardins', 'm', { cat: 'lieu', tier: 1, en: 'flower garden' });

  // Positions (prepositions). de: uses "de + article" (à côté du banc).
  L.positions = {
    sur: { fr: 'sur', en: 'on', tier: 0 },
    sous: { fr: 'sous', en: 'under', tier: 0 },
    dans: { fr: 'dans', en: 'in', tier: 0 },
    devant: { fr: 'devant', en: 'in front of', tier: 1 },
    derriere: { fr: 'derrière', en: 'behind', tier: 1 },
    cote: { fr: 'à côté', en: 'next to', de: true, tier: 1 },
    entre: { fr: 'entre', en: 'between', two: true, tier: 2 }
  };

  // Habitats and weather labels used by sorting bins
  L.habitats = {
    maison: { fr: 'à la maison', label: 'La maison', en: 'pets at home' },
    ferme: { fr: 'à la ferme', label: 'La ferme', en: 'the farm' },
    foret: { fr: 'dans la forêt', label: 'La forêt', en: 'the forest' },
    mare: { fr: 'à la mare', label: 'La mare', en: 'the pond' }
  };
  L.weather = {
    soleil: { fr: 'Il fait beau.', label: 'Il fait beau', en: 'sunny, nice' },
    chaud: { fr: 'Il fait chaud.', label: 'Il fait chaud', en: 'hot' },
    froid: { fr: 'Il fait froid.', label: 'Il fait froid', en: 'cold' },
    pluie: { fr: 'Il pleut.', label: 'Il pleut', en: 'raining' },
    neige: { fr: 'Il neige.', label: 'Il neige', en: 'snowing' },
    frais: { fr: 'Il fait frais.', label: 'Il fait frais', en: 'cool' }
  };
  // What each weather calls for, as the weather lessons (unit 4) teach it: the right answer of a « Il pleut. » question
  // is always one of these (the pants also go in the rain, but they are not what the rain calls for).
  L.wear = { pluie: ['parapluie', 'impermeable', 'bottes'], neige: ['bonnet', 'gants', 'echarpe', 'manteau', 'bottes'],
    froid: ['manteau', 'bonnet', 'echarpe', 'gants', 'pull'], chaud: ['short', 'sandales', 'tshirt', 'maillot', 'robe'],
    soleil: ['lunettes', 'casquette', 'chapeau'], frais: ['pull'] };
  L.foodGroups = {
    fruit: { label: 'Les fruits', en: 'fruit' },
    legume: { label: 'Les légumes', en: 'vegetables' },
    autre: { label: 'Les autres aliments', en: 'other food' },
    classe: { label: 'Pour la classe', en: 'school things' },
    fete: { label: 'Pour la fête', en: 'party things' },
    jeu: { label: 'Pour jouer', en: 'toys' },
    maison: { label: 'Pour la cuisine', en: 'kitchen things' },
    animal: { label: 'Pour les animaux', en: 'animal supplies' }
  };

  // Body parts as complete noun phrases after "Il a / Elle a"
  L.parts = {
    moustaches: 'des moustaches', queue: 'une queue', oreilles: 'des oreilles', 'longues oreilles': 'de longues oreilles',
    nageoires: 'des nageoires', ailes: 'des ailes', bec: 'un bec', plumes: 'des plumes', cornes: 'des cornes', groin: 'un groin',
    laine: 'de la laine', 'crinière': 'une crinière', piquants: 'des piquants', carapace: 'une carapace', pattes: 'de grandes pattes',
    'longue queue': 'une longue queue'
  };
  // Movement verbs (3rd person singular), used with "Il / Elle …"
  L.moves = { saute: { fr: 'saute', en: 'hops' }, vole: { fr: 'vole', en: 'flies' }, nage: { fr: 'nage', en: 'swims' }, court: { fr: 'court', en: 'runs' }, marche: { fr: 'marche', en: 'walks' }, grimpe: { fr: 'grimpe', en: 'climbs' } };
  // Places as phrases: "Je vais au parc", "à la boutique"
  L.places = {
    boutique: { at: 'à la boutique', label: 'La boutique', bg: 'boutique' }, refuge: { at: 'au refuge', label: 'Le refuge', bg: 'refuge' },
    marche: { at: 'au marché', label: 'Le marché', bg: 'marche' }, place: { at: 'sur la place', label: 'La place', bg: 'place' },
    parc: { at: 'au parc', label: 'Le parc', bg: 'parc' }, cabane: { at: 'à la cabane à histoires', label: 'La cabane à histoires', bg: 'cabane' }
  };
})(typeof window !== 'undefined' ? window : globalThis);
