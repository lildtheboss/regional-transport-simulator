/* TYCOON + PROGRESS DATA — shops to upgrade, learning areas, and which lessons practise each area.
   Edit freely: costs and rates are in js/engine/progress.js (PR.cost, PR.rates). */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  // Four stations per location. `deco` = pictures added to the shop as it levels up.
  ARA.tycoon = {
    stations: {
      boutique: [
        { id: 'etageres', fr: 'Les étagères', icon: '🧺', deco: ['pull:rouge', 'robe:bleu', 'chapeau:jaune', 'jupe:violet', 'tshirt:vert'] },
        { id: 'cabine', fr: 'La cabine d’essayage', icon: '🚪', deco: ['chaussures:noir', 'bottes:rose', 'echarpe:turquoise'] },
        { id: 'vitrine', fr: 'La vitrine', icon: '🪟', deco: ['robe:violet', 'manteau:bleu', 'casquette:orange'] },
        { id: 'caisse', fr: 'La caisse', icon: '💰', deco: ['cadeau:rose', 'cadeau:bleu'] }
      ],
      refuge: [
        { id: 'enclos', fr: 'Les enclos', icon: '🏡', deco: ['lapin:blanc', 'chat:gris', 'chien:marron', 'cochon', 'mouton:blanc'] },
        { id: 'cuisine', fr: 'La cuisine des animaux', icon: '🥕', deco: ['carotte', 'os', 'bol:bleu', 'graines'] },
        { id: 'infirmerie', fr: 'L’infirmerie', icon: '🩹', deco: ['couverture:rouge', 'couverture:bleu'] },
        { id: 'jardin', fr: 'Le jardin', icon: '🌻', deco: ['tortue', 'canard:jaune', 'herisson', 'fleur:jaune'] }
      ],
      marche: [
        { id: 'etals', fr: 'Les étals', icon: '🍎', deco: ['pomme#3', 'banane#2', 'fraise#4', 'carotte#3', 'tomate#2'] },
        { id: 'balance', fr: 'La balance', icon: '⚖️', deco: ['citron#2', 'poire#2', 'orangeF#3'] },
        { id: 'camion', fr: 'Le camion', icon: '🚚', deco: ['boite:marron', 'panier'] },
        { id: 'enseigne', fr: 'L’enseigne', icon: '🪧', deco: ['drapeau:rouge', 'drapeau:vert', 'drapeau:jaune'] }
      ],
      place: [
        { id: 'meteo', fr: 'Le panneau météo', icon: '🌦️', deco: ['parapluie:rouge', 'bonnet:bleu', 'lunettes:noir'] },
        { id: 'fontaine', fr: 'La fontaine', icon: '⛲', deco: ['fleur:rose', 'fleur:violet', 'fleur:blanc'] },
        { id: 'bancs', fr: 'Les bancs', icon: '🪑', deco: ['banc:bleu', 'banc:rouge'] },
        { id: 'lampions', fr: 'Les lampions', icon: '🏮', deco: ['ballon:rouge', 'ballon:jaune', 'ballon:bleu', 'guirlande:vert'] }
      ],
      parc: [
        { id: 'arbres', fr: 'Les arbres', icon: '🌳', deco: ['arbre', 'buisson'] },
        { id: 'jeux', fr: 'Les jeux', icon: '🛝', deco: ['toboggan', 'balancoire', 'balle:rouge'] },
        { id: 'mare', fr: 'La mare', icon: '🦆', deco: ['canard:blanc', 'grenouille', 'poisson:jaune'] },
        { id: 'fleurs', fr: 'Le jardin de fleurs', icon: '🌷', deco: ['fleur:rouge', 'fleur:jaune', 'fleur:orange', 'jardin'] }
      ],
      cabane: [
        { id: 'livres', fr: 'La bibliothèque', icon: '📚', deco: ['livre:rouge', 'livre:bleu', 'livre:jaune', 'livre:vert', 'livre:violet'] },
        { id: 'tapis', fr: 'Le coin lecture', icon: '🛋️', deco: ['couverture:violet', 'tasse:rouge'] },
        { id: 'lampe', fr: 'Les lumières', icon: '💡', deco: ['bougie:jaune', 'bougie:rose'] },
        { id: 'scene', fr: 'La petite scène', icon: '🎭', deco: ['drapeau:violet', 'cadeau:vert', 'gateau'] }
      ],
      // ----- Mon parcours: « Ce qu’on veut dire », lesson 5 (the other five use the children’s places) -----
      maison: [
        { id: 'cuisine', fr: 'La cuisine', icon: '🍳', deco: ['bol:jaune', 'tasse:bleu', 'baguette'] },
        { id: 'chambre', fr: 'La chambre', icon: '🛏️', deco: ['couverture:bleu', 'livre:rouge'] },
        { id: 'entree', fr: 'L’entrée', icon: '🧥', deco: ['manteau:rouge', 'bonnet:jaune', 'bottes:vert'] },
        { id: 'jardin', fr: 'Le jardin', icon: '🌼', deco: ['fleur:jaune', 'arbre', 'ballon:rouge'] }
      ],
      // ----- Mon parcours (the tutor's own town, CEFR A1 → C2) -----
      cafe: [
        { id: 'comptoir', fr: 'Le comptoir', icon: '☕', deco: ['tasse:blanc', 'tasse:rouge', 'tasse:bleu'] },
        { id: 'vitrine', fr: 'La vitrine à gâteaux', icon: '🥐', deco: ['gateau', 'baguette', 'fromage'] },
        { id: 'terrasse', fr: 'La terrasse', icon: '🪑', deco: ['chaise:rouge', 'table:marron', 'chaise:bleu'] },
        { id: 'fleurs', fr: 'Les fleurs', icon: '🌷', deco: ['fleur:rose', 'fleur:jaune', 'fleur:rouge'] }
      ],
      appart: [
        { id: 'salon', fr: 'Le salon', icon: '🛋️', deco: ['couverture:bleu', 'chaise:vert', 'table:marron'] },
        { id: 'cuisine', fr: 'La cuisine', icon: '🍳', deco: ['assiette:bleu', 'bol:rouge', 'cuillere'] },
        { id: 'balcon', fr: 'Le balcon', icon: '🌿', deco: ['fleur:violet', 'fleur:blanc', 'buisson'] },
        { id: 'chambre', fr: 'La chambre', icon: '🛏️', deco: ['couverture:rose', 'livre:bleu'] }
      ],
      bureau: [
        { id: 'postes', fr: 'Les postes de travail', icon: '💻', deco: ['cahier:bleu', 'crayon:rouge', 'cahier:vert'] },
        { id: 'reunion', fr: 'La salle de réunion', icon: '📋', deco: ['table:marron', 'chaise:bleu', 'chaise:vert'] },
        { id: 'pause', fr: 'Le coin pause', icon: '🍵', deco: ['tasse:vert', 'biscuit', 'tasse:jaune'] },
        { id: 'courrier', fr: 'Le courrier', icon: '✉️', deco: ['invitation', 'boite:marron', 'cadeau:bleu'] }
      ],
      mediatheque: [
        { id: 'rayons', fr: 'Les rayons', icon: '📚', deco: ['livre:rouge', 'livre:vert', 'livre:jaune', 'livre:violet'] },
        { id: 'lecture', fr: 'Le coin lecture', icon: '🛋️', deco: ['couverture:violet', 'chaise:jaune'] },
        { id: 'expo', fr: 'L’exposition', icon: '🖼️', deco: ['drapeau:bleu', 'drapeau:jaune'] },
        { id: 'jardin', fr: 'Le jardin de lecture', icon: '🌳', deco: ['arbre', 'banc:vert', 'fleur:orange'] }
      ],
      theatre: [
        { id: 'scene', fr: 'La scène', icon: '🎭', deco: ['drapeau:rouge', 'bougie:jaune'] },
        { id: 'fauteuils', fr: 'Les fauteuils', icon: '💺', deco: ['chaise:rouge', 'chaise:rouge', 'chaise:rouge'] },
        { id: 'loges', fr: 'Les loges', icon: '🪞', deco: ['chapeau:noir', 'echarpe:rouge', 'lunettes:noir'] },
        { id: 'affiches', fr: 'Les affiches', icon: '🎟️', deco: ['invitation', 'drapeau:violet'] }
      ],
      edition: [
        { id: 'manuscrits', fr: 'Les manuscrits', icon: '📜', deco: ['cahier:jaune', 'cahier:rouge', 'crayon:bleu'] },
        { id: 'imprimerie', fr: 'L’imprimerie', icon: '🖨️', deco: ['livre:bleu', 'livre:rouge', 'boite:marron'] },
        { id: 'salon', fr: 'Le salon des auteurs', icon: '🖋️', deco: ['tasse:rouge', 'bougie:rose', 'fleur:blanc'] },
        { id: 'prix', fr: 'Le mur des prix', icon: '🏆', deco: ['drapeau:jaune', 'cadeau:violet'] }
      ]
    },
    locUnit: { boutique: 1, refuge: 2, marche: 3, place: 4, parc: 5, cabane: 6 }
  };

  // Learning areas shown in the progress report. `lessons` = where to practise more.
  ARA.areas = {
    couleurs: { fr: 'Les couleurs', en: 'Colours (incl. clair / foncé)', lessons: ['u1l1', 'u1l2'] },
    vetements: { fr: 'Les vêtements', en: 'Clothing words', lessons: ['u1l3', 'u4l1'] },
    animaux: { fr: 'Les animaux', en: 'Animal words & body parts', lessons: ['u2l1', 'u2l4'] },
    habitats: { fr: 'Où vivent les animaux', en: 'Animal habitats', lessons: ['u2l1'] },
    nourriture: { fr: 'La nourriture et les objets', en: 'Food & everyday objects', lessons: ['u3l1', 'u3l2'] },
    nombres: { fr: 'Les nombres', en: 'Counting & number words', lessons: ['u3l1', 'u3l2', 'u2l2'] },
    donnees: { fr: 'Les diagrammes', en: 'Bar graphs & comparing', lessons: ['u3l1', 'u3l3'] },
    positions: { fr: 'Les positions', en: 'Positions (sur, sous, devant…)', lessons: ['u5l1', 'u5l2'] },
    meteo: { fr: 'La météo', en: 'Weather & what to wear', lessons: ['u4l1', 'u4l3'] },
    accord: { fr: 'L’accord', en: 'Gender & number agreement', lessons: ['u1l3', 'u6l2'] },
    details: { fr: 'Lire les détails', en: 'Reading for every detail', lessons: ['u2l3', 'u1l3'] },
    comprehension: { fr: 'Comprendre un texte', en: 'Literal comprehension', lessons: ['u1l3', 'u2l1'] },
    inference: { fr: 'Deviner avec le texte', en: 'Inference', lessons: ['u4l3', 'u6l3'] },
    preuve: { fr: 'Trouver la preuve', en: 'Finding evidence in a text', lessons: ['u6l3', 'u5l3'] },
    phrases: { fr: 'Les phrases', en: 'Building sentences', lessons: ['u1l1', 'u2l4'] },
    sequence: { fr: 'L’ordre de l’histoire', en: 'Sequencing & retelling', lessons: ['u6l4', 'u5l3'] },
    consignes: { fr: 'Suivre des consignes', en: 'Following multi-step directions', lessons: ['u5l2', 'u5l3'] },
    creation: { fr: 'Créer', en: 'Creating (clues, lists, books)', lessons: ['u1l4', 'u6l4'] },
    parole: { fr: 'Parler', en: 'Speaking (your marks)', lessons: [] }
  };
})(typeof window !== 'undefined' ? window : globalThis);
