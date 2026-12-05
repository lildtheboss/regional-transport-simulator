/* UNIT 8 — Lire à deux : « La lune en papier ». A read-together story in eight chapters (two missions), brought into
   Mon petit quartier from the tutor's reading game. The story is written at FOUR READING LEVELS (K, Gr 1, Gr 2, Gr 3 =
   the original text); the child gets the level set in Tutor settings › Levels › Reading. Each chapter has its own
   📖 reading step (the whole paragraph, tap a sentence to read it up close), then a sentence-by-sentence activity step
   (sounds, short questions, voice, acting) and a partner replay. Then evidence questions and a quiz, also levelled,
   with short answers made of words the child has just read. The girl in charge of the light is drawn as the child's
   own character. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const A = ARA.art, X = ARA.art.story;
  const S = (id, type, title, min, o) => Object.assign({ id, type, title, min }, o || {});
  /* THE STORY AT FOUR READING LEVELS. Each chapter has the same events at every level; only the French changes:
       k  (K)     3 very short sentences, everyday verbs (a, est, met, allume, voit, trouve, cherche), every answer has a picture
       g1 (Gr 1)  4 short sentences, everyday verbs, « et / mais »
       g2 (Gr 2)  4 longer sentences, a few story words (le rideau, le plafond, appuyer, s’occuper de), « puis / alors / mais »
       g3 (Gr 3)  the original text, word for word
     The child gets the level set in Tutor settings › Levels › Reading (or the drawer, just for today).
     Every question has SHORT answers made of words the child just read: « Que fait le garçon ? » → « Il porte un panier. »
     Tasks:  ['sound', word, pattern with __, 'right|wrong|wrong', hint]   find the missing letter group
             ['pick',  question, 'right|wrong|wrong', hint]             short answer (a picture when every choice has one)
             ['voice', prompt, how]  read with expression   ·   ['act', prompt, how]  act it out (the tutor watches) */
  const ch = [
    { title: 'Avant le spectacle', icon: '🎭',
      k: { lines: ['Ce soir, c’est le spectacle.', 'La fille a une lampe.', 'Sur la scène, il y a un bateau.'],
        tasks: [['voice', 'Lis avec une grande voix !', 'Annonce le spectacle : « Ce soir, c’est le spectacle ! »'],
          ['pick', 'Qu’est-ce que la fille a ?', 'la lampe|le bateau|le panier', 'Relis : « La fille a une… »'],
          ['pick', 'Qu’est-ce qu’il y a sur la scène ?', 'le bateau|la lune|le tabouret', 'Relis la phrase. Sur la scène, il y a…']] },
      g1: { lines: ['Ce soir, les enfants font un spectacle.', 'Une fille a une lampe.', 'Sur la scène, il y a un petit bateau en papier.', 'La fille doit allumer la lampe au bon moment.'],
        tasks: [['voice', 'Lis comme pour annoncer le spectacle.', 'Fais une petite pause après « Ce soir ».'],
          ['pick', 'Qui a une lampe ?', 'la fille|le garçon|le bateau', 'Relis : « Une fille a… »'],
          ['sound', 'bateau', 'bat__', 'eau|on|in', 'Les lettres eau font « o », comme dans bateau.'],
          ['pick', 'Que doit faire la fille ?', 'Allumer la lampe.|Manger.|Porter le panier.', 'Relis la phrase : la fille doit…']] },
      g2: { lines: ['Ce soir, les enfants jouent un spectacle à l’école.', 'Une fille s’occupe de la lampe derrière le rideau.', 'Sur la scène, il y a un petit bateau en papier.', 'Elle doit allumer la lampe au bon moment.'],
        tasks: [['voice', 'Lis comme si tu annonçais le spectacle.', 'Fais une petite pause après « Ce soir ». Puis annonce le spectacle à ton tour.'],
          ['sound', 'rideau', 'rid__', 'eau|on|in', 'Les lettres eau font le son de la fin du mot rideau. Redis ri, puis deau, puis le mot entier.'],
          ['pick', 'Où est le bateau ?', 'sur la scène|dans le panier|sous la table', 'Relis le début de la phrase.'],
          ['act', 'Mime le travail de la fille.', 'Fais un rond de lumière avec tes mains. Vise le bateau. Redis « J’allume la lampe ».']] },
      g3: { lines: ['Ce soir, les enfants jouent un spectacle à l’école.', 'Une fille s’occupe de la lumière derrière le rideau.', 'Sur la scène, un petit bateau en papier attend.', 'La fille doit éclairer le bateau au bon moment.'],
        tasks: [['voice', 'Lis comme si tu annonçais le spectacle.', 'Fais une petite pause après « Ce soir ». Puis annonce le spectacle à ton tour.'],
          ['sound', 'rideau', 'rid__', 'eau|on|in', 'Les lettres eau font le son de la fin du mot rideau. Redis ri, puis deau, puis le mot entier.'],
          ['pick', 'Où est le bateau ?', 'sur la scène|dans le panier|sous la table', 'Relis le début de la phrase.'],
          ['act', 'Mime le travail de la fille.', 'Fais un cercle de lumière avec tes mains. Vise le bateau. Redis « J’éclaire le bateau ».']] },
      replay: { k: 'Joue la fille avec la lampe. Ton partenaire joue le bateau.', g1: 'L’un joue la fille, l’autre joue le bateau. Puis changez !',
        g2: 'À tour de rôle, jouez la fille et le bateau. Relisez le paragraphe pour placer chacun au bon endroit.', g3: 'À tour de rôle, jouez la fille et le bateau. Relisez le paragraphe pour placer chacun au bon endroit.' } },

    { title: 'La ronde de lumière', icon: '💡',
      k: { lines: ['La lampe est sur la boîte.', 'La fille allume la lampe.', 'La lumière est sur le bateau.'],
        tasks: [['pick', 'Où est la lampe ?', 'sur la boîte|dans le panier|sous la table', 'Relis : « La lampe est… »'],
          ['pick', 'Que fait la fille ?', 'Elle allume la lampe.|Elle mange.|Elle dort.', 'Relis la phrase. La fille…'],
          ['sound', 'bateau', 'bat__', 'eau|on|in', 'Les lettres eau font « o ».']] },
      g1: { lines: ['Avant le spectacle, la fille essaie sa lampe.', 'Elle met la lampe sur une boîte.', 'Il y a un rond de lumière sur la voile.', 'Tout est prêt !'],
        tasks: [['pick', 'Que fait la fille ?', 'Elle essaie sa lampe.|Elle mange.|Elle ferme le rideau.', 'Relis la phrase. La fille…'],
          ['pick', 'Où est la lampe ?', 'sur la boîte|sous la boîte|dans le panier', 'Relis : « Elle met la lampe… »'],
          ['sound', 'voile', 'v__le', 'oi|ou|on', 'Les lettres oi font « wa », comme dans voile.'],
          ['voice', 'Lis avec une voix contente.', 'Tout est prêt ! Dis-le comme quelqu’un qui a réussi.']] },
      g2: { lines: ['Avant le spectacle, la fille essaie sa lampe.', 'Elle pose la lampe sur une boîte et appuie sur le bouton.', 'Un rond de lumière apparaît sur la voile blanche.', 'Tout est prêt pour le bateau.'],
        tasks: [['pick', 'Que fait la fille avant le spectacle ?', 'Elle essaie sa lampe.|Elle range le bateau.|Elle ferme le rideau.', 'Relis la première phrase.'],
          ['pick', 'Où est la lampe ?', 'sur une boîte|sur la scène|dans le panier', 'Relis : « Elle pose la lampe… »'],
          ['sound', 'voile', 'v__le', 'oi|ou|on', 'Fais glisser ton doigt de v à oi puis à le. Relis « la voile blanche ».'],
          ['voice', 'Relis avec une voix contente.', 'Prends la voix de quelqu’un qui vient de réussir son essai.']] },
      g3: { lines: ['Avant le spectacle, la fille fait un essai avec sa lampe.', 'Elle la pose sur une boîte et appuie sur le bouton.', 'Un rond de lumière apparaît sur la voile blanche.', 'Tout est prêt pour le départ du bateau.'],
        tasks: [['pick', 'Que fait la fille avant le spectacle ?', 'Elle fait un essai.|Elle fait un dessin.|Elle fait un gâteau.', 'Relis la première phrase.'],
          ['pick', 'Qu’est-ce qu’elle pose sur la boîte ?', 'la lampe|la voile|le panier', 'Relis la phrase d’avant : « avec sa lampe ».'],
          ['sound', 'voile', 'v__le', 'oi|ou|on', 'Fais glisser ton doigt de v à oi puis à le. Relis « la voile blanche ».'],
          ['voice', 'Relis avec une voix satisfaite.', 'Prends la voix de quelqu’un qui vient de réussir son essai. Puis redis la phrase avec tes mots.']] },
      replay: { k: 'Fais un rond de lumière avec tes mains. Mets-le sur le bateau.', g1: 'Une main est la lampe, l’autre est la voile. Refaites l’essai ensemble.',
        g2: 'Avec une main pour la lampe et l’autre pour la voile, refaites l’essai ensemble. Décrivez où tombe la lumière.', g3: 'Avec une main pour la lampe et l’autre pour la voile, refaites l’essai ensemble. Décrivez où tombe la lumière.' } },

    { title: 'Un petit choc', icon: '🧺',
      k: { lines: ['Le garçon a un panier.', 'Le panier touche la boîte.', 'La boîte penche.'],
        tasks: [['pick', 'Qui a un panier ?', 'le garçon|la fille|le bateau', 'Relis : « Le garçon a… »'],
          ['act', 'Une main est le panier. L’autre est la boîte.', 'Le panier touche la boîte !'],
          ['sound', 'penche', 'p__che', 'en|ou|oi', 'Les lettres en font « an ». Penche ta main !']] },
      g1: { lines: ['Un garçon porte un grand panier.', 'Le panier touche la boîte.', 'La boîte penche !', 'La fille ne voit pas la boîte.'],
        tasks: [['pick', 'Que fait le garçon ?', 'Il porte un panier.|Il allume la lampe.|Il dort.', 'Relis la phrase. Le garçon…'],
          ['act', 'Joue le panier et la boîte.', 'Une main est la boîte, l’autre est le panier. Elles se touchent doucement.'],
          ['sound', 'penche', 'p__che', 'en|ou|oi', 'Les lettres en font « an ». Redis « penche » en penchant ta main.'],
          ['pick', 'Est-ce que la fille voit la boîte ?', 'Non.|Oui.', 'Relis : « La fille ne voit pas… »']] },
      g2: { lines: ['Derrière la scène, un garçon porte un grand panier.', 'Le panier touche la boîte.', 'La boîte penche un peu, mais le garçon ne s’arrête pas.', 'La fille ferme le rideau, alors elle ne voit rien.'],
        tasks: [['pick', 'Que fait le garçon ?', 'Il porte un panier.|Il allume la lampe.|Il ferme le rideau.', 'Relis la première phrase.'],
          ['act', 'Joue le passage du panier.', 'Une main représente la boîte, l’autre le panier. Fais-les se toucher doucement.'],
          ['sound', 'penche', 'p__che', 'en|ou|oi', 'Prononce lentement « penche ». Fais pencher ta main pendant que tu redis le mot.'],
          ['pick', 'Que fait la fille ?', 'Elle ferme le rideau.|Elle porte le panier.|Elle regarde la boîte.', 'Relis la dernière phrase.']] },
      g3: { lines: ['Dans les coulisses, un garçon transporte un grand panier.', 'Le panier touche la boîte en passant.', 'La boîte penche un peu, puis le garçon continue son chemin.', 'La fille, occupée à fermer le rideau, ne voit rien.'],
        tasks: [['pick', 'Que fait le garçon ?', 'Il transporte un panier.|Il allume la lampe.|Il ferme le rideau.', 'Relis la première phrase.'],
          ['act', 'Joue le passage du panier.', 'Une main représente la boîte, l’autre le panier. Fais-les se toucher doucement.'],
          ['sound', 'penche', 'p__che', 'en|ou|oi', 'Prononce lentement « penche ». Fais pencher ta main pendant que tu redis le mot.'],
          ['pick', 'Que fait la fille ?', 'Elle ferme le rideau.|Elle porte le panier.|Elle regarde la boîte.', 'Relis la dernière phrase : « occupée à… »']] },
      replay: { k: 'Une main est le panier, l’autre est la boîte. Le panier touche la boîte !', g1: 'L’un porte le panier, l’autre ferme le rideau. Puis changez !',
        g2: 'Vous êtes deux témoins. L’un mime le panier, l’autre ferme le rideau. Changez de rôle et racontez ce que chacun pouvait voir.', g3: 'Vous êtes deux témoins. L’un mime le panier, l’autre ferme le rideau. Changez de rôle et racontez ce que chacun pouvait voir.' } },

    { title: 'Le bateau dans le noir', icon: '⛵',
      k: { lines: ['Le bateau avance.', 'La fille allume la lampe.', 'Le bateau est dans le noir !'],
        tasks: [['pick', 'Qu’est-ce qui avance ?', 'le bateau|la boîte|la lune', 'Relis : « Le… avance. »'],
          ['pick', 'Que fait la fille ?', 'Elle allume la lampe.|Elle porte le panier.|Elle chante.', 'Relis la phrase. La fille…'],
          ['voice', 'Lis avec une voix triste.', 'Oh non ! Le bateau est dans le noir !']] },
      g1: { lines: ['Le rideau s’ouvre.', 'Le bateau avance sur la scène.', 'La fille allume la lampe, mais le bateau est dans le noir.', 'Oh non !'],
        tasks: [['sound', 'rideau', 'rid__', 'eau|on|in', 'Les lettres eau font « o ».'],
          ['pick', 'Qu’est-ce qui avance ?', 'le bateau|la boîte|le panier', 'Relis : « Le… avance sur la scène. »'],
          ['pick', 'Que fait la fille ?', 'Elle allume la lampe.|Elle porte le panier.|Elle chante.', 'Relis la phrase. La fille…'],
          ['voice', 'Lis avec une voix triste.', 'Oh non ! Montre avec ta voix que c’est un problème.']] },
      g2: { lines: ['Le rideau s’ouvre et le bateau glisse sur la scène.', 'La fille allume la lampe, mais la voile reste noire.', 'Elle appuie encore sur le bouton.', 'Le bateau avance toujours dans le noir.'],
        tasks: [['sound', 'bateau', 'bat__', 'eau|ou|on', 'Écoute la fin de bateau. Lis ensuite « le bateau » puis la phrase entière.'],
          ['pick', 'Comment est la voile ?', 'Elle est noire.|Elle brille.|Elle est rouge.', 'Relis : « mais la voile reste… »'],
          ['pick', 'Qui appuie sur le bouton ?', 'la fille|la voile|le bateau', 'Qui peut appuyer sur un bouton ?'],
          ['voice', 'Fais entendre que le problème continue.', 'Appuie un peu sur « toujours ».']] },
      g3: { lines: ['Le rideau s’ouvre et le bateau glisse sur la scène.', 'La fille allume la lampe, mais la voile reste sombre.', 'Elle appuie encore une fois sur le bouton.', 'Le bateau avance toujours dans le noir.'],
        tasks: [['sound', 'bateau', 'bat__', 'eau|ou|on', 'Écoute la fin de bateau. Lis ensuite « le bateau » puis la phrase entière.'],
          ['pick', 'Comment est la voile ?', 'Elle est sombre.|Elle brille.|Elle est rouge.', 'Relis : « mais la voile reste… »'],
          ['pick', 'Qui appuie sur le bouton ?', 'la fille|la voile|la lampe', 'Trouve la personne qui peut appuyer sur le bouton.'],
          ['voice', 'Fais entendre que le problème continue.', 'Appuie un peu sur « toujours ». Redis la scène avec « encore dans le noir ».']] },
      replay: { k: 'Fais avancer le bateau dans le noir. Ferme les yeux !', g1: 'L’un joue la fille, l’autre joue le bateau. Rejouez la scène tout doucement.',
        g2: 'Rejouez la scène au ralenti. Le premier lecteur dit ce que fait la fille. Le deuxième montre ce qui arrive au bateau.', g3: 'Rejouez la scène au ralenti. Le premier lecteur dit ce que fait la fille. Le deuxième montre ce qui arrive au bateau.' } },

    { title: 'Une lune de travers', icon: '🌙',
      k: { lines: ['Le petit garçon regarde en haut.', 'Il voit une lune !', 'La fille cache la lampe.'],
        tasks: [['pick', 'Qui regarde en haut ?', 'le petit garçon|la fille|le bateau', 'Relis : « Le petit… regarde en haut. »'],
          ['pick', 'Qu’est-ce qu’il voit ?', 'la lune|le panier|la boîte', 'Relis : « Il voit une… »'],
          ['act', 'Cache la lampe avec ta main.', 'Ton poing est la lampe. Mets ton autre main devant !']] },
      g1: { lines: ['Un petit garçon regarde en haut.', 'Il voit une lune au plafond.', 'La fille cache la lampe avec sa main.', 'La lune disparaît !'],
        tasks: [['pick', 'Que fait le petit garçon ?', 'Il regarde en haut.|Il porte un panier.|Il dort.', 'Relis la première phrase.'],
          ['pick', 'Qu’est-ce qu’il voit ?', 'la lune|le bateau|la boîte', 'Relis : « Il voit une… »'],
          ['act', 'Cache la lampe avec ta main.', 'Ton poing est la lampe. Mets ton autre main devant.'],
          ['voice', 'Lis avec une voix surprise.', 'La lune disparaît ! Ouvre grand les yeux.']] },
      g2: { lines: ['Au premier rang, un petit garçon lève la tête.', 'Il dit tout bas que la lune est dans la salle.', 'La fille regarde en haut et voit un rond jaune au plafond.', 'Elle cache la lampe avec sa main, et le rond disparaît.'],
        tasks: [['pick', 'Que fait le petit garçon ?', 'Il lève la tête.|Il porte un panier.|Il dort.', 'Relis la première phrase.'],
          ['voice', 'Dis-le tout bas à ton partenaire.', 'Dis doucement « La lune est dans la salle ! »'],
          ['sound', 'plafond', 'plaf__d', 'on|ou|oi', 'La dernière lettre d reste muette. Écoute la fin de plafond, puis montre le plafond.'],
          ['act', 'Fais l’expérience du rond.', 'Ton partenaire dessine un rond en l’air. Cache la lampe avec ta main : le rond disparaît.']] },
      g3: { lines: ['Au premier rang, un enfant lève la tête.', 'Il murmure que la lune est dans la salle.', 'La fille suit son regard et découvre une tache ronde au plafond.', 'Quand elle cache la lampe avec sa main, la tache disparaît.'],
        tasks: [['pick', 'Que fait l’enfant ?', 'Il lève la tête.|Il porte un panier.|Il ferme le rideau.', 'Relis la première phrase.'],
          ['voice', 'Murmure la nouvelle à ton partenaire.', 'Dis doucement « La lune est dans la salle ! » Puis relis la phrase avec la voix du narrateur.'],
          ['sound', 'plafond', 'plaf__d', 'on|ou|oi', 'La dernière lettre d reste muette. Écoute la fin de plafond, puis montre le plafond.'],
          ['act', 'Fais l’expérience de la tache.', 'Ton partenaire dessine un rond en l’air. Cache la lampe imaginaire avec ta main : le rond disparaît. Relisez la phrase en jouant.']] },
      replay: { k: 'Regarde en haut et montre la lune !', g1: 'L’un regarde en haut et dit « La lune ! ». L’autre cache la lampe.',
        g2: 'Dessinez le trajet de la lumière dans l’air, de la lampe au plafond. Relisez la dernière phrase pendant que votre partenaire refait le geste.', g3: 'Dessinez le trajet de la lumière dans l’air, de la lampe au plafond. Relisez la dernière phrase pendant que votre partenaire refait le geste.' } },

    { title: 'Le coin écrasé', icon: '📦',
      k: { lines: ['La boîte est cassée.', 'La lampe penche.', 'La lumière est en haut.'],
        tasks: [['pick', 'Qu’est-ce qui est cassé ?', 'la boîte|le bateau|la lampe', 'Relis : « La… est cassée. »'],
          ['act', 'Penche ta main comme la lampe.', 'Ta main penche… la lumière va en haut !'],
          ['pick', 'Où est la lumière ?', 'en haut|en bas|dans le panier', 'Relis : « La lumière est… »']] },
      g1: { lines: ['La fille regarde la boîte.', 'La boîte est cassée.', 'La lampe penche.', 'La lumière va au plafond.'],
        tasks: [['act', 'Regarde la boîte comme la fille.', 'Regarde en haut, puis baisse les yeux vers la boîte.'],
          ['pick', 'Comment est la boîte ?', 'Elle est cassée.|Elle est bleue.|Elle est neuve.', 'Relis : « La boîte est… »'],
          ['pick', 'Qu’est-ce qui penche ?', 'la lampe|le bateau|le garçon', 'Relis : « La… penche. »'],
          ['sound', 'plafond', 'plaf__d', 'on|ou|oi', 'Les lettres o et n font le son « on ». Le d est muet.']] },
      g2: { lines: ['La fille regarde la boîte.', 'Un coin de la boîte est écrasé.', 'La lampe penche, alors la lumière va au plafond.', 'La fille cherche quelque chose de plat.'],
        tasks: [['act', 'Suis le regard de la fille.', 'Regarde en haut, puis baisse les yeux vers la boîte.'],
          ['sound', 'coin', 'c__', 'oin|ou|on', 'Dans coin, les trois lettres o-i-n forment un seul groupe à entendre. Redis « un coin ».'],
          ['pick', 'Où va la lumière ?', 'au plafond|sur le bateau|sous la boîte', 'Relis la fin de la phrase.'],
          ['pick', 'Que cherche la fille ?', 'quelque chose de plat|un panier|la lune', 'Relis : « La fille cherche… »']] },
      g3: { lines: ['La fille baisse les yeux vers la boîte.', 'Un coin du carton est écrasé.', 'La lampe penche avec la boîte et éclaire le plafond.', 'La fille cherche un support bien plat.'],
        tasks: [['act', 'Suis le regard de la fille.', 'Regarde en haut, puis baisse les yeux. Montre la boîte imaginaire en relisant la phrase.'],
          ['sound', 'coin', 'c__', 'oin|ou|on', 'Dans coin, les trois lettres o-i-n forment un seul groupe à entendre. Redis « un coin ».'],
          ['pick', 'Où va la lumière ?', 'au plafond|sur le bateau|sous la boîte', 'Relis la fin de la phrase.'],
          ['pick', 'Que cherche la fille ?', 'un support plat|un panier|la lune', 'Relis : « La fille cherche… »']] },
      replay: { k: 'Penche ta main comme la lampe. Puis mets-la bien à plat.', g1: 'Montrez une main qui penche, puis une main bien plate.',
        g2: 'Comparez une main inclinée et une main à plat. À tour de rôle, décrivez la boîte puis la surface que cherche la fille.', g3: 'Comparez une main inclinée et une main à plat. À tour de rôle, décrivez la boîte puis la surface que cherche la fille.' } },

    { title: 'Juste à temps', icon: '🪑',
      k: { lines: ['La fille trouve un tabouret.', 'La lampe est sur le tabouret.', 'Le bateau brille !'],
        tasks: [['pick', 'Qu’est-ce que la fille trouve ?', 'le tabouret|le panier|la boîte', 'Relis : « La fille trouve un… »'],
          ['pick', 'Où est la lampe ?', 'sur le tabouret|sous le tabouret|dans le panier', 'Relis : « La lampe est… »'],
          ['voice', 'Lis avec une voix joyeuse !', 'Le bateau brille ! Bravo !']] },
      g1: { lines: ['La fille trouve un tabouret.', 'Elle met la lampe sur le tabouret.', 'Elle tourne la lampe vers le bateau.', 'La voile brille !'],
        tasks: [['pick', 'Qu’est-ce que la fille trouve ?', 'le tabouret|le panier|la boîte', 'Relis : « La fille trouve un… »'],
          ['pick', 'Où est la lampe ?', 'sur le tabouret|sous le tabouret|dans le panier', 'Relis : « Elle met la lampe… »'],
          ['sound', 'tourne', 't__rne', 'ou|on|oi', 'Fais durer le son ou. Redis « tourne ».'],
          ['voice', 'Lis avec une voix joyeuse.', 'La voile brille ! Tu as réussi !']] },
      g2: { lines: ['Près du rideau, la fille trouve un tabouret en bois.', 'Elle pose la lampe sur le tabouret bien plat.', 'Puis elle tourne la lampe vers le bateau.', 'Cette fois, la voile brille !'],
        tasks: [['pick', 'Qu’est-ce que la fille trouve ?', 'le tabouret|le panier|la boîte', 'Relis la première phrase.'],
          ['voice', 'Lis et ajoute un geste.', 'Sur « pose », pose doucement une lampe imaginaire. Sur « bien plat », montre la surface.'],
          ['sound', 'tourne', 't__rne', 'ou|on|oi', 'Fais durer le son ou. Redis « tourne » puis « elle tourne la lampe ».'],
          ['pick', 'Comment est la voile maintenant ?', 'Elle brille.|Elle est noire.|Elle est cassée.', 'Relis la dernière phrase.']] },
      g3: { lines: ['Près du rideau, la fille trouve un tabouret en bois.', 'Elle pose la lampe sur le siège bien plat.', 'Puis elle tourne la lampe vers le petit bateau.', 'Cette fois, la voile brille devant le public.'],
        tasks: [['pick', 'Qu’est-ce que la fille trouve ?', 'le tabouret|le panier|la boîte', 'Relis la première phrase.'],
          ['voice', 'Lis et ajoute un geste précis.', 'Sur « pose », dépose doucement la lampe imaginaire. Sur « bien plat », montre la surface.'],
          ['sound', 'tourne', 't__rne', 'ou|on|oi', 'Fais durer le son ou. Redis « tourne » puis « elle tourne la lampe ».'],
          ['pick', 'Comment est la voile maintenant ?', 'Elle brille.|Elle est sombre.|Elle est cassée.', 'Relis la dernière phrase.']] },
      replay: { k: 'Pose la lampe sur le tabouret. Le bateau brille !', g1: 'Montrez la réparation en trois gestes : trouve, pose, tourne.',
        g2: 'Reconstituez la réparation en trois gestes. Dites « D’abord… », « Puis… », « Enfin… ». Recommencez en échangeant les rôles.', g3: 'Reconstituez la réparation en trois gestes. Dites « D’abord… », « Puis… », « Enfin… ». Recommencez en échangeant les rôles.' } },

    { title: 'Une lune pour la fin', icon: '👏',
      k: { lines: ['Le petit garçon cherche la lune.', 'La fille tourne la lampe.', 'La lune revient !'],
        tasks: [['pick', 'Qui cherche la lune ?', 'le petit garçon|la fille|le bateau', 'Relis : « Le petit… cherche la lune. »'],
          ['pick', 'Que fait la fille ?', 'Elle tourne la lampe.|Elle ferme le rideau.|Elle chante.', 'Relis la phrase. La fille…'],
          ['act', 'Tape des mains !', 'La lune revient ! Tape des mains comme le petit garçon.']] },
      g1: { lines: ['Le bateau arrive.', 'Le petit garçon cherche sa lune.', 'La fille tourne la lampe vers le plafond.', 'La lune revient et le garçon tape des mains.'],
        tasks: [['act', 'Fais arriver le bateau.', 'Ta main est le bateau. Elle arrive au bout de la table.'],
          ['pick', 'Que fait le petit garçon ?', 'Il cherche sa lune.|Il porte un panier.|Il dort.', 'Relis la phrase. Le petit garçon…'],
          ['pick', 'Où va la lumière ?', 'au plafond|sur le bateau|dans le panier', 'Relis : « vers le… »'],
          ['act', 'Tape des mains !', 'Tape des mains comme le petit garçon.']] },
      g2: { lines: ['Le bateau arrive au port et les enfants saluent.', 'Au premier rang, le petit garçon cherche encore sa lune.', 'Alors la fille tourne la lampe vers le plafond.', 'La lune revient et le petit garçon applaudit très fort.'],
        tasks: [['act', 'Joue les deux actions de la phrase.', 'Fais arriver ton bateau, puis salue le public.'],
          ['pick', 'Que fait le petit garçon ?', 'Il cherche sa lune.|Il porte un panier.|Il dort.', 'Relis la deuxième phrase.'],
          ['pick', 'Où la fille tourne-t-elle la lampe ?', 'vers le plafond|vers le panier|vers la porte', 'Relis la fin de la phrase.'],
          ['voice', 'Lis la fin avec une voix joyeuse.', 'La lune revient ! Fais entendre « très fort ».']] },
      g3: { lines: ['Le bateau arrive au port et les enfants saluent le public.', 'Au premier rang, le petit spectateur cherche encore sa lune.', 'Alors la fille dirige la lampe vers le plafond une dernière fois.', 'Le rond lumineux revient et l’enfant applaudit de toutes ses forces.'],
        tasks: [['act', 'Joue les deux actions de la phrase.', 'Fais arriver ton bateau, puis salue le public. Relis en marquant une petite pause avant « et ».'],
          ['pick', 'Que fait le petit spectateur ?', 'Il cherche sa lune.|Il porte un panier.|Il dort.', 'Relis la deuxième phrase.'],
          ['voice', 'Lis le dernier geste de la fille.', 'Fais entendre « une dernière fois ». Mime ce geste doucement pendant que ton partenaire relit.'],
          ['sound', 'lumineux', 'lumin__x', 'eu|ou|oi', 'La lettre x reste muette. Relis « le rond lumineux » puis « le rond lumineux revient ».']] },
      replay: { k: 'Tape des mains comme le petit garçon !', g1: 'L’un joue la fille, l’autre joue le petit garçon. Faites revenir la lune !',
        g2: 'Racontez la fin de deux façons : avec la voix de la fille, puis avec celle du petit garçon.', g3: 'Racontez la fin de deux façons : avec la voix de la fille, puis avec celle de l’enfant du premier rang.' } }
  ];
  const BANDS = ['k', 'g1', 'g2', 'g3'];
  const atLevel = (c, lv) => c[lv] || c.g3;
  const textOf = (from, to, lv) => ch.slice(from, to).map(c => atLevel(c, lv).lines.join(' ')).join(' ');

  /* QUESTIONS — short answers the child can read: the right answer is written first here, then moved to a fixed,
     varied position. pics: true → the choices are pictures with their word (K). ev: [chapter 0|1 of the pair, line]. */
  const place = (o, k) => { const n = o.length, at = k % n, out = o.slice(1); out.splice(at, 0, o[0]); return { opts: out, ans: at }; };
  const mkQ = (lv, list, offset) => list.map((q, k) => {
    if (q.ev) return { q: q.q || 'Touche la phrase qui le montre.', kind: 'evidence', ev: q.ev, say: q.say };
    if (q.vf != null) return { q: q.q, kind: 'vf', ans: q.vf, say: q.say };
    const p = place(q.o, k + (offset || 0));
    const out = { q: q.q, kind: q.kind || 'lit', ans: p.ans, say: q.say };
    if (q.pics) out.pics = p.opts.map(x => 'x:' + x); else out.opts = p.opts;
    return out;
  });
  // Evidence steps: one per pair of chapters; the ev line is turned into the sentence number in that level's text.
  const evid = [
    { k: [{ q: 'Qui a la lampe ?', o: ['la fille', 'le garçon', 'le bateau'], pics: true, say: 'La fille a une lampe.' }, { q: 'Où est la lampe ? Touche la phrase.', ev: [1, 0], say: 'La lampe est sur la boîte.' }],
      g1: [{ q: 'Que doit faire la fille ?', o: ['Allumer la lampe.', 'Porter le panier.', 'Dormir.'], say: 'La fille doit allumer la lampe au bon moment.' }, { ev: [0, 3] },
        { q: 'Où est le rond de lumière ?', o: ['Sur la voile.', 'Sur le panier.', 'Au plafond.'], say: 'Il y a un rond de lumière sur la voile.' }, { ev: [1, 2] }],
      g2: [{ q: 'Que doit faire la fille ?', o: ['Allumer la lampe.', 'Porter le bateau.', 'Fermer la porte.'], say: 'Elle doit allumer la lampe au bon moment.' }, { ev: [0, 3] },
        { q: 'Comment sait-on que l’essai marche ?', o: ['Un rond apparaît sur la voile.', 'Le public applaudit.', 'Le bouton tombe.'], kind: 'inference', say: 'Un rond de lumière apparaît sur la voile blanche.' }, { ev: [1, 2] }],
      g3: [{ q: 'Que doit faire la fille ?', o: ['Éclairer le bateau.', 'Porter le bateau.', 'Dessiner un rideau.'], say: 'Elle a un travail précis à faire au bon moment.' }, { ev: [0, 3] },
        { q: 'Comment sait-on que l’essai marche ?', o: ['Un rond apparaît sur la voile.', 'Le public applaudit.', 'Le bouton tombe.'], kind: 'inference', say: 'Cherche ce qui change sur la voile.' }, { ev: [1, 2] }] },
    { k: [{ q: 'Qu’est-ce qui touche la boîte ?', o: ['le panier', 'le bateau', 'la lune'], pics: true, say: 'Le panier touche la boîte.' }, { q: 'Le bateau est dans le noir. Touche la phrase.', ev: [1, 2], say: 'Le bateau est dans le noir !' }],
      g1: [{ q: 'Est-ce que la fille voit la boîte ?', o: ['Non.', 'Oui.'], say: 'La fille ne voit pas la boîte.' }, { ev: [0, 3] },
        { q: 'Où est le bateau ?', o: ['Dans le noir.', 'Dans le panier.', 'Sur la lune.'], say: 'Le bateau est dans le noir.' }, { ev: [1, 2] }],
      g2: [{ q: 'Pourquoi la fille ne voit rien ?', o: ['Elle ferme le rideau.', 'Elle dort.', 'Elle porte le panier.'], kind: 'inference', say: 'La fille ferme le rideau, alors elle ne voit rien.' }, { ev: [0, 3] },
        { q: 'Quel est le problème ?', o: ['Le bateau est dans le noir.', 'Le rideau est fermé.', 'Le bateau est cassé.'], kind: 'inference', say: 'Le bateau avance toujours dans le noir.' }, { ev: [1, 3] }],
      g3: [{ q: 'Pourquoi la fille ne voit pas la boîte bouger ?', o: ['Elle ferme le rideau.', 'Elle est dans le public.', 'Elle porte le panier.'], kind: 'inference', say: 'Regarde ce que la fille fait pendant le passage du garçon.' }, { ev: [0, 3] },
        { q: 'Quel est le problème ?', o: ['Le bateau reste dans le noir.', 'Le bateau n’avance pas.', 'Le rideau reste fermé.'], kind: 'inference', say: 'Lis la toute dernière phrase. Le bateau avance, mais…' }, { ev: [1, 3] }] },
    { k: [{ q: 'Qu’est-ce qu’il voit ?', o: ['la lune', 'le panier', 'le bateau'], pics: true, say: 'Il voit une lune !' }, { q: 'La boîte est cassée. Touche la phrase.', ev: [1, 0], say: 'La boîte est cassée.' }],
      g1: [{ q: 'Que fait la fille avec sa main ?', o: ['Elle cache la lampe.', 'Elle porte le panier.', 'Elle dort.'], say: 'La fille cache la lampe avec sa main.' }, { ev: [0, 2] },
        { q: 'Pourquoi la lumière va au plafond ?', o: ['La lampe penche.', 'Le garçon chante.', 'Le bateau avance.'], kind: 'inference', say: 'La lampe penche.' }, { ev: [1, 2] }],
      g2: [{ q: 'Que fait la fille avec sa main ?', o: ['Elle cache la lampe.', 'Elle ferme le rideau.', 'Elle prend le panier.'], say: 'Elle cache la lampe avec sa main, et le rond disparaît.' }, { ev: [0, 3] },
        { q: 'Pourquoi la lumière va au plafond ?', o: ['La lampe penche.', 'Le bateau est petit.', 'La fille la tient en l’air.'], kind: 'inference', say: 'La lampe penche, alors la lumière va au plafond.' }, { ev: [1, 2] }],
      g3: [{ q: 'Que fait la fille avec sa main ?', o: ['Elle cache la lampe.', 'Elle lève la tête.', 'Elle prend le panier.'], say: 'Qu’arrive-t-il au rond quand elle met sa main devant la lampe ?' }, { ev: [0, 3] },
        { q: 'Pourquoi la lampe éclaire vers le haut ?', o: ['Elle penche avec la boîte.', 'La fille la tient en l’air.', 'Le bateau est au plafond.'], kind: 'inference', say: 'Observe les deux objets qui penchent ensemble.' }, { ev: [1, 2] }] },
    { k: [{ q: 'Où est la lampe ?', o: ['sur le tabouret', 'dans le panier', 'sous la table'], say: 'La lampe est sur le tabouret.' }, { q: 'Qui cherche la lune ? Touche la phrase.', ev: [1, 0], say: 'Le petit garçon cherche la lune.' }],
      g1: [{ q: 'Comment est la voile maintenant ?', o: ['Elle brille.', 'Elle est noire.', 'Elle est cassée.'], say: 'La voile brille !' }, { ev: [0, 3] },
        { q: 'Que cherche le petit garçon ?', o: ['Sa lune.', 'Son panier.', 'Son chat.'], say: 'Le petit garçon cherche sa lune.' }, { ev: [1, 1] }],
      g2: [{ q: 'Comment sait-on que la réparation marche ?', o: ['La voile brille.', 'Le public part.', 'Le rideau tombe.'], kind: 'inference', say: 'Cette fois, la voile brille !' }, { ev: [0, 3] },
        { q: 'Pourquoi la fille refait la lune ?', o: ['Le petit garçon la cherche.', 'La boîte penche.', 'Le bateau arrive.'], kind: 'inference', say: 'Le petit garçon cherche encore sa lune.' }, { ev: [1, 1] }],
      g3: [{ q: 'Comment sait-on que la réparation marche ?', o: ['La voile brille enfin.', 'Le rideau est près du tabouret.', 'Le public part.'], kind: 'inference', say: 'Cherche ce qui arrive à la voile cette fois.' }, { ev: [0, 3] },
        { q: 'Pourquoi la fille refait la lune ?', o: ['L’enfant cherche encore sa lune.', 'Le bateau arrive au port.', 'Les enfants saluent.'], kind: 'inference', say: 'Cherche ce que fait le petit spectateur juste avant le dernier geste de la fille.' }, { ev: [1, 1] }] }
  ];
  // Story quizzes (« Les questions »): one per mission, at each level.
  const quizzes = [
    { k: [{ q: 'Qui a la lampe ?', o: ['la fille', 'le garçon', 'le bateau'], pics: true, say: 'La fille a une lampe.' },
        { q: 'Où est la lampe ?', o: ['sur la boîte', 'dans le panier', 'sous la table'], say: 'La lampe est sur la boîte.' },
        { q: 'Qui a le panier ?', o: ['le garçon', 'la fille', 'le bateau'], pics: true, say: 'Le garçon a un panier.' },
        { q: 'Qu’est-ce qui penche ?', o: ['la boîte', 'le bateau', 'la lune'], pics: true, say: 'La boîte penche.' },
        { q: 'Le bateau est dans le noir.', vf: true, say: 'Le bateau est dans le noir !' }],
      g1: [{ q: 'Qui a une lampe ?', o: ['La fille.', 'Le garçon.', 'Le bateau.'], say: 'Une fille a une lampe.' },
        { q: 'Où est la lampe ?', o: ['Sur une boîte.', 'Dans le panier.', 'Sous la scène.'], say: 'Elle met la lampe sur une boîte.' },
        { q: 'Que fait le garçon ?', o: ['Il porte un panier.', 'Il allume la lampe.', 'Il dort.'], say: 'Un garçon porte un grand panier.' },
        { q: 'Qu’est-ce que le panier touche ?', o: ['La boîte.', 'La lune.', 'Le bateau.'], say: 'Le panier touche la boîte.' },
        { q: 'Le bateau est dans le noir.', vf: true, say: 'La fille allume la lampe, mais le bateau est dans le noir.' }],
      g2: [{ q: 'Que fait la fille pendant le spectacle ?', o: ['Elle s’occupe de la lampe.', 'Elle chante.', 'Elle porte le panier.'], say: 'Une fille s’occupe de la lampe derrière le rideau.' },
        { q: 'Pendant l’essai, où est le rond de lumière ?', o: ['Sur la voile.', 'Sur le panier.', 'Au plafond.'], say: 'Un rond de lumière apparaît sur la voile blanche.' },
        { q: 'Que fait le garçon ?', o: ['Il porte un panier.', 'Il ferme le rideau.', 'Il allume la lampe.'], say: 'Un garçon porte un grand panier.' },
        { q: 'Pourquoi la fille ne voit rien ?', o: ['Elle ferme le rideau.', 'Elle dort.', 'Elle mange.'], kind: 'inference', say: 'La fille ferme le rideau, alors elle ne voit rien.' },
        { q: 'Quand le spectacle commence, comment est la voile ?', o: ['Elle est noire.', 'Elle brille.', 'Elle est rouge.'], say: 'La fille allume la lampe, mais la voile reste noire.' }],
      g3: [{ q: 'De quoi la fille s’occupe-t-elle ?', o: ['De la lumière.', 'De la musique.', 'Du public.'], say: 'Elle doit éclairer le bateau au bon moment.' },
        { q: 'Au premier essai, où est le rond de lumière ?', o: ['Sur la voile.', 'Sur le panier.', 'Au plafond.'], say: 'La voile blanche reçoit la lumière pendant l’essai.' },
        { q: 'Quel objet touche la boîte ?', o: ['Le panier.', 'Le tabouret.', 'Le bateau.'], say: 'Le garçon passe avec son panier et celui-ci touche la boîte.' },
        { q: 'Pourquoi la fille ne voit-elle pas le choc ?', o: ['Elle ferme le rideau.', 'Elle regarde la lune.', 'Elle dort.'], kind: 'inference', say: 'Elle est occupée à fermer le rideau quand le garçon passe.' },
        { q: 'Quand le spectacle commence, comment est la voile ?', o: ['Elle est sombre.', 'Elle brille.', 'Elle est rouge.'], say: 'La fille allume la lampe, mais la voile reste sombre.' }] },
    { k: [{ q: 'Qui voit la lune ?', o: ['le petit garçon', 'la fille', 'le bateau'], pics: true, say: 'Le petit garçon voit une lune.' },
        { q: 'Qu’est-ce qui est cassé ?', o: ['la boîte', 'le bateau', 'la lampe'], pics: true, say: 'La boîte est cassée.' },
        { q: 'Qu’est-ce que la fille trouve ?', o: ['le tabouret', 'le panier', 'la lune'], pics: true, say: 'La fille trouve un tabouret.' },
        { q: 'Où est la lampe ?', o: ['sur le tabouret', 'dans le panier', 'sous la table'], say: 'La lampe est sur le tabouret.' },
        { q: 'La lune revient.', vf: true, say: 'La lune revient !' }],
      g1: [{ q: 'Qu’est-ce que le petit garçon voit ?', o: ['La lune.', 'Le panier.', 'Un chat.'], say: 'Il voit une lune au plafond.' },
        { q: 'Comment est la boîte ?', o: ['Elle est cassée.', 'Elle est bleue.', 'Elle est neuve.'], say: 'La boîte est cassée.' },
        { q: 'Qu’est-ce que la fille trouve ?', o: ['Un tabouret.', 'Un panier.', 'Une lune.'], say: 'La fille trouve un tabouret.' },
        { q: 'Où est la lampe ?', o: ['Sur le tabouret.', 'Dans la boîte.', 'Sous la scène.'], say: 'Elle met la lampe sur le tabouret.' },
        { q: 'Que fait le petit garçon à la fin ?', o: ['Il tape des mains.', 'Il dort.', 'Il porte un panier.'], say: 'La lune revient et le garçon tape des mains.' }],
      g2: [{ q: 'Que voit le petit garçon ?', o: ['La lune au plafond.', 'Un chat sur la scène.', 'Un panier.'], say: 'Il dit tout bas que la lune est dans la salle.' },
        { q: 'Que fait la fille avec sa main ?', o: ['Elle cache la lampe.', 'Elle ferme le rideau.', 'Elle porte le panier.'], say: 'Elle cache la lampe avec sa main, et le rond disparaît.' },
        { q: 'Pourquoi la lumière va au plafond ?', o: ['La boîte est écrasée.', 'Le bateau est petit.', 'Le spectacle est fini.'], kind: 'inference', say: 'Un coin de la boîte est écrasé. La lampe penche.' },
        { q: 'Qu’est-ce que la fille trouve ?', o: ['Un tabouret.', 'Un panier.', 'Une boîte.'], say: 'Près du rideau, la fille trouve un tabouret en bois.' },
        { q: 'Pourquoi la fille refait la lune à la fin ?', o: ['Pour le petit garçon.', 'Pour trouver le panier.', 'Parce que la boîte penche.'], kind: 'inference', say: 'Le petit garçon cherche encore sa lune.' },
        { q: 'Que fait le petit garçon à la fin ?', o: ['Il applaudit.', 'Il dort.', 'Il pleure.'], say: 'La lune revient et le petit garçon applaudit très fort.' }],
      g3: [{ q: 'Quand l’enfant dit « la lune », de quoi parle-t-il ?', o: ['Du rond au plafond.', 'Du bouton.', 'D’un dessin.'], say: 'Il regarde en haut et la fille découvre une tache ronde au plafond.' },
        { q: 'Que fait la fille pour comprendre ?', o: ['Elle cache la lampe.', 'Elle prend le panier.', 'Elle ouvre le rideau.'], say: 'La main bloque la lumière. Au même moment, le rond disparaît.' },
        { q: 'Pourquoi la lumière va-t-elle au plafond ?', o: ['La boîte est écrasée.', 'Le bateau est petit.', 'Le spectacle est fini.'], kind: 'inference', say: 'Un coin du carton est écrasé. La lampe penche avec la boîte.' },
        { q: 'Qu’est-ce qu’« un support » ici ?', o: ['Un objet pour poser la lampe.', 'Un enfant.', 'Un rideau.'], kind: 'inference', say: 'La fille cherche une surface bien plate pour sa lampe.' },
        { q: 'Qu’est-ce que la fille trouve ?', o: ['Un tabouret.', 'Un panier.', 'Une boîte.'], say: 'Près du rideau, la fille trouve un tabouret en bois.' },
        { q: 'Pourquoi la fille refait la lune à la fin ?', o: ['Pour le petit spectateur.', 'La boîte penche encore.', 'Pour trouver le panier.'], kind: 'inference', say: 'L’enfant cherche sa lune. La fille la fait revenir, puis il applaudit.' },
        { q: 'Que fait l’enfant à la fin ?', o: ['Il applaudit.', 'Il dort.', 'Il pleure.'], say: 'L’enfant applaudit de toutes ses forces.' }] }
  ];
  // the neighbourhood show (lesson u8l3): Lina runs the hall, the child helps
  const SHOW = {
    start: { bg: 'spectacle', svg: X.boat(560, 412, false) + X.box(300, 420, true, -7) + X.lamp(292, 362, -28), people: [{ who: 'lina', x: 150, h: 250, expr: 'inquiet' }, { who: 'self', x: 820, h: 240, expr: 'sourire' }] },
    lamp: { bg: 'spectacle', svg: X.box(300, 420) + X.lamp(292, 364, 0) + X.boat(600, 412, false), people: [{ who: 'lina', x: 150, h: 250, expr: 'sourire' }] },
    ceiling: { bg: 'spectacle', svg: X.beam(330, 340, 470, 120, 50) + X.boat(620, 412, false) + X.box(300, 420, true, -7) + X.lamp(292, 362, -28), people: [{ who: 'lina', x: 150, h: 250, expr: 'inquiet' }] },
    out: { bg: 'spectacle', svg: X.stool(300, 420) + X.beam(342, 344, 600, 338, 40) + X.lamp(292, 358, 0) + X.boat(600, 412, true), people: [{ who: 'lina', x: 150, h: 250, expr: 'joie' }, { who: 'self', x: 840, h: 240, expr: 'joie' }] }
  };
  const sentCount = (from, lv) => atLevel(ch[from], lv).lines.length;
  const evTexts = (p) => { const o = {}; BANDS.forEach(lv => {
    const first = p * 2;
    o[lv] = { title: ch[first].title + ' · ' + ch[first + 1].title, text: textOf(first, first + 2, lv),
      qs: mkQ(lv, evid[p][lv].map(q => q.ev ? Object.assign({}, q, { ev: (q.ev[0] ? sentCount(first, lv) : 0) + q.ev[1] }) : q), p) };
  }); return o; };
  const quizTexts = (m) => { const o = {}; BANDS.forEach(lv => { o[lv] = { title: 'La lune en papier', text: m ? textOf(4, 8, lv) : textOf(0, 4, lv), qs: mkQ(lv, quizzes[m][lv], m) }; }); return o; };
  const textBands = (from, to) => { const o = {}; BANDS.forEach(lv => { o[lv] = [textOf(from, to, lv)]; }); return o; };

  // eight stage scenes in the game's style (the girl = the child's own character)
  const sc = [
    { bg: 'spectacle', svg: X.boat(520, 412, false) + X.box(270, 420) + X.lamp(262, 364, 0), people: [{ who: 'self', x: 150, h: 250, expr: 'sourire' }] },
    { bg: 'spectacle', svg: X.boat(520, 412, true) + X.box(270, 420) + X.beam(310, 344, 560, 340, 40) + X.lamp(262, 364, 0), people: [{ who: 'self', x: 150, h: 250, expr: 'joie' }] },
    { bg: 'spectacle', svg: X.boat(560, 412, false) + X.box(270, 420, false, -7) + X.lamp(262, 362, -14), people: [{ who: 'self', x: 110, h: 240, expr: 'sourire' }, { who: 'sami', x: 360, h: 250, expr: 'sourire' }], items: [{ spec: 'panier', x: 330, y: 340, w: 90 }] },
    { bg: 'spectacle', svg: X.beam(300, 340, 470, 120, 50) + X.boat(600, 412, false) + X.box(270, 420, true, -7) + X.lamp(262, 362, -28), people: [{ who: 'self', x: 150, h: 250, expr: 'inquiet' }] },
    { bg: 'spectacle', svg: X.beam(300, 340, 520, 110, 46) + X.moon(540, 110) + X.boat(640, 412, false) + X.box(270, 420, true, -7) + X.lamp(262, 362, -28), people: [{ who: 'self', x: 150, h: 250, expr: 'surpris' }, { who: 'leo', x: 760, y: 572, h: 150, expr: 'surpris' }] },
    { bg: 'spectacle', svg: X.moon(540, 110) + X.boat(640, 412, false) + X.box(300, 420, true, -7) + X.lamp(292, 362, -28), people: [{ who: 'self', x: 180, h: 240, expr: 'inquiet' }] },
    { bg: 'spectacle', svg: X.stool(270, 420) + X.beam(312, 344, 600, 338, 40) + X.lamp(262, 358, 0) + X.boat(580, 412, true), people: [{ who: 'self', x: 150, h: 250, expr: 'joie' }] },
    { bg: 'spectacle', svg: X.stool(270, 420) + X.beam(300, 340, 520, 110, 46) + X.moon(540, 110) + X.lamp(262, 358, -28) + X.boat(760, 412, true), people: [{ who: 'self', x: 150, h: 250, expr: 'joie' }, { who: 'leo', x: 560, y: 572, h: 150, expr: 'joie' }] }
  ];
  // one chapter = a 📖 reading step (the paragraph at the child's level) + an activity step (one task per sentence, then a replay)
  const LIRE = (n) => S('lire' + (n + 1), 'lirechap', '📖 ' + ch[n].title, 3, { core: true, chapter: ch[n], scene: sc[n], skill: 'lecture',
    goal: 'Paragraph ' + (n + 1) + ': read the whole paragraph at the child’s reading level.',
    tutor: { fr: 'Lis tout le paragraphe. Touche une phrase pour la lire de près.', en: 'About 3 minutes. The paragraph is at the child’s reading level (K: three very short sentences · Gr 1: four short sentences · Gr 2: longer sentences · Gr 3: the original text). The story events are the same at every level, so you can move a child up or down between chapters (drawer › levels, just for today). Let the child read it all; tap a sentence to read it up close with sound colours or silent letters, and tap a word for help.', answers: [], easier: 'Read each sentence first, then the child reads it back. Or lower the reading level in the drawer (just for today).', harder: 'Raise the reading level in the drawer: the same events with longer sentences and new verbs.' } });
  const CH1 = (n, min) => S('ch' + (n + 1), 'chapitre', ch[n].title, min, { core: true, chapter: ch[n], scene: sc[n], skill: 'lecture',
    goal: 'Paragraph ' + (n + 1) + ': one activity per sentence, then a partner replay.',
    tutor: { fr: 'Phrase par phrase.', en: 'About 6 minutes on the sentence cards (the child reads, you model if needed, the child does the activity and reads again), then the partner replay and a minute on what the paragraph means. The answers are short, using words the child has just read. Let them explain in English first when they need to, then help them say a short sentence in French.', follow: 'Qu’est-ce qui se passe dans ce paragraphe ?',
      easier: 'Read the sentence to her first, then she reads it back. For sound cards, say the word and let her find the letters.', harder: 'She reads the paragraph without help, then retells it in French with « D’abord… Puis… ».', why: 'Tap a sentence: the focus reader shows the sound colours, a key of the sounds in it, and the word workshop (tap a word).' } });
  const CH = (n, min) => [LIRE(n), CH1(n, (min || 9) - 3)];
  const EV = (id, p, min) => S(id, 'questions', 'Les indices', min, { core: true, texts: evTexts(p), goal: 'Meaning check + find the sentence that proves it.',
    tutor: { fr: 'Comment est-ce que tu le sais ? Montre la phrase.', en: 'Let her answer on her own first. For the evidence question she taps the sentence that proves it; ask her to read it aloud.' } });
  const QZ = (id, title, m, min) => S(id, 'questions', title, min, { core: true, texts: quizTexts(m), goal: 'Story questions (first attempts are recorded).',
    tutor: { fr: 'Lis la question. Tu peux relire l’histoire.', en: 'Let her answer alone first. « Relire le texte » shows the story again for a targeted reread. For two answers, ask her to point to the words that helped.' } });
  const common = {
    story: { start: 'Tonight the children put on a show at school; a girl is in charge of the light.', problem: 'Her lamp lights the ceiling instead of the paper boat: a box was knocked and now it tilts.', outcome: 'She finds a flat stool, lights the boat just in time, then gives the little spectator his moon.' },
    reading: 'A real story, read together: sound colours and silent letters on every word; one activity per sentence; evidence questions.',
    featured: { fr: 'Les sons : eau, oi, on, ou, an, in… et les lettres muettes', en: 'Letter groups and silent letters' },
    review: ['reading in sentences', 'sound families', 'positions (sur, derrière…)'],
    hands: 'A torch or a phone light, a small box, a paper boat (fold one together!), a stool or a book to make a flat support.'
  };
  ARA.curriculum.addUnit({
    n: 8, loc: 'cabane', host: 'mamiejo', open: true, story: true, title: 'Lire à deux', place: 'La cabane à histoires', en: 'Read together',
    goal: 'Read a real story together, sentence by sentence, with the sounds in colour and the silent letters crossed out. Activities on sounds, meaning and acting, then questions with evidence.',
    school: 'Grade 2–3 reading in French immersion: decoding letter groups (eau, oi, on, ou, an, in), silent letters, fluency and expression, literal and inferential comprehension with evidence, retelling in order.'
  }, [
    Object.assign({
      id: 'u8l1', story: true, purpose: 'read', title: 'La lune en papier (1)', mission: { fr: 'Le spectacle commence ! Lis l’histoire de la fille qui s’occupe de la lumière.', en: 'Paragraphs 1–4: the show, the light test, a small bump backstage, and a boat left in the dark.' },
      speaking: { en: 'Say what happens, then read with expression.', frames: ['La lumière !', 'La fille éclaire le bateau.', 'La fille éclaire le bateau, mais la voile reste sombre.', 'D’abord, la fille fait un essai. Puis, le panier touche la boîte…'] },
      newWords: ['le rideau', 'les coulisses', 'éclairer', 'la voile', 'faire un essai'],
      endCheck: 'Answers the story questions for paragraphs 1–4 and shows the sentence that proves an answer.',
      outcome: { scene: sc[1], cap: { all: ['La voile brille… pour le moment !'] } },
      steps: [
        S('warm', 'speak', 'Le spectacle', 5, { core: true, scene: { bg: 'spectacle', svg: X.boat(520, 412, true) + X.box(270, 420) + X.lamp(262, 364, 0), people: [{ who: 'self', x: 150, h: 250 }] },
          frames: { 0: 'Un bateau !', 1: 'Je vois un bateau.', 2: 'Je vois un bateau en papier sur la scène.', 3: 'Sur la scène, il y a un bateau en papier et une lampe.' },
          tutor: { fr: 'Tu es déjà allé·e au spectacle ? Qu’est-ce que tu vois sur la scène ?', en: 'Warm-up: talk about shows at school. Teach « la scène », « le rideau », « la lumière » with gestures. Fold a paper boat together if you have time.', answers: ['Je vois un bateau.', 'Il y a une lampe.'], easier: 'Point and name: « Un bateau ! »', harder: 'Describe the whole picture with sur / derrière.' } }),
        ...CH(0, 9), ...CH(1, 9),
        EV('ind1', 0, 6),
        ...CH(2, 9), ...CH(3, 9),
        EV('ind2', 1, 6),
        S('lampe', 'offscreen', 'La lampe magique', 5, { icon: 'objets', title: 'La lampe magique', student: 'Prends une lampe et une boîte. Éclaire un bateau… puis le plafond !',
          tutor: { fr: 'Éclaire le bateau ! … Penche la boîte. Où va la lumière ?', en: 'With a torch on a small box, light a paper boat. Tilt the box: the light climbs to the ceiling. She narrates: « La lumière va sur le plafond ! »', answers: ['La lumière est sur la voile.', 'La lumière va au plafond.'] } }),
        QZ('quiz1', 'Les questions (1)', 0, 8)
      ],
      short: ['warm', 'lire1', 'ch1', 'lire2', 'ch2', 'lire3', 'ch3', 'lire4', 'ch4', 'quiz1'],
      extensions: [
        S('x-relire', 'story', 'Relire les paragraphes 1 à 4', 5, { cap: textBands(0, 4), scene: sc[3], tutor: { en: 'Reread for fluency: she reads, you echo; then swap.' } }),
        S('x-ombres', 'offscreen', 'Théâtre d’ombres', 8, { icon: 'objets', title: 'Théâtre d’ombres', student: 'Avec une lampe, fais une ombre de bateau sur le mur !', tutor: { en: 'Shadow theatre with a torch: she tells you where to aim the light (sur, au-dessus de, à côté de).', answers: ['Éclaire le mur !', 'La lumière est au-dessus du bateau.'] } })
      ]
    }, common),
    Object.assign({
      id: 'u8l2', story: true, purpose: 'read', title: 'La lune en papier (2)', mission: { fr: 'Une lune apparaît dans la salle ! Aide la fille à comprendre et à réparer.', en: 'Paragraphs 5–8: a moon on the ceiling, the crushed corner, the stool just in time, and a moon for the end.' },
      speaking: { en: 'Retell the story in three parts.', frames: ['La lune !', 'La lumière est au plafond.', 'La boîte penche, alors la lampe éclaire le plafond.', 'Au début…, puis il y a un problème…, à la fin…'] },
      newWords: ['le premier rang', 'le plafond', 'un support', 'un tabouret', 'un spectateur'],
      endCheck: 'Answers the story questions for paragraphs 5–8 and retells the problem, the discovery and the surprise.',
      outcome: { scene: sc[7], cap: { all: ['Bravo ! La voile brille et la lune revient pour le petit spectateur.'] } },
      steps: [
        S('warm', 'speak', 'Qu’est-ce qui s’est passé ?', 4, { core: true, scene: sc[3],
          frames: { 0: 'Le noir !', 1: 'Le bateau est dans le noir.', 2: 'La lampe est allumée, mais la voile reste sombre.', 3: 'Le panier a touché la boîte, alors la lampe penche.' },
          tutor: { fr: 'Tu te souviens ? Qu’est-ce qui s’est passé ?', en: 'Recall paragraphs 1–4 before reading on. Accept English first, then help her say it in French.', answers: ['Le bateau avance dans le noir.', 'Le panier touche la boîte.'] } }),
        ...CH(4, 9), ...CH(5, 9),
        EV('ind3', 2, 6),
        ...CH(6, 9), ...CH(7, 9),
        EV('ind4', 3, 6),
        QZ('quiz2', 'Les questions (2)', 1, 10),
        S('raconte', 'speak', 'À toi de raconter !', 5, { core: true, scene: sc[7],
          frames: { 0: 'La lune !', 1: 'La fille répare la lampe.', 2: 'Au début, la voile reste sombre. À la fin, la voile brille.', 3: 'Au début…, puis il y a un problème…, à la fin…' },
          tutor: { fr: 'Raconte : au début… puis il y a un problème… à la fin…', en: 'Retell in three parts: the problem, the discovery, the surprise. Then swap roles and let her correct your retelling (make a mistake on purpose!).', answers: ['Au début, la voile reste sombre.', 'Puis la fille découvre que la boîte penche.', 'À la fin, la lune revient et l’enfant applaudit.'] } }),
        S('billet', 'offscreen', 'Mon billet de spectacle', 4, { icon: 'dessin', title: 'Mon billet de spectacle', student: 'Dessine ton billet : clair de lune 🌙, voyage en bateau ⛵ ou rideau rouge 🎭.', tutor: { fr: 'Quel décor est-ce que tu choisis ?', en: 'Her reward from the story: draw a show ticket with one of three designs. Add it to her bookshelf photo or keep it on paper.', answers: ['Je choisis le clair de lune.'] } })
      ],
      short: ['warm', 'lire5', 'ch5', 'lire6', 'ch6', 'lire7', 'ch7', 'lire8', 'ch8', 'quiz2', 'raconte'],
      extensions: [
        S('x-relire', 'story', 'Relire les paragraphes 5 à 8', 5, { cap: textBands(4, 8), scene: sc[7], tutor: { en: 'Reread for fluency, then compare the two moons (paragraphs 5 and 8): why is the first one a problem and the second one a gift?' } }),
        S('x-reparer', 'offscreen', 'Apprends-moi la réparation', 8, { icon: 'objets', title: 'Apprends-moi la réparation', student: 'Avec trois objets, montre comment la fille répare la lampe.', tutor: { en: 'Give her three objects (box, torch, book as a stool). She teaches you the repair in French: « D’abord…, puis…, enfin… ».', answers: ['D’abord, je trouve un tabouret. Puis, je pose la lampe. Enfin, je tourne la lampe vers le bateau.'] } })
      ]
    }, common),
    /* LE SPECTACLE DU QUARTIER — math in the neighbourhood. After « La lune en papier », the whole neighbourhood puts on
       its own show and the child helps Lina get it ready. Every activity solves one piece of her problem (the seats,
       the decor, the ribbon, the tarts); the exit ticket is a fresh problem of the same kind, done alone. The math level
       follows the child's number range (Tutor › Levels), the reading follows the reading level. */
    {
      id: 'u8l3', purpose: 'math', title: 'Le spectacle du quartier',
      mission: { fr: 'Ce soir, le quartier fait un spectacle ! Aide Lina à tout préparer.', en: 'Math in the neighbourhood: help Lina get the show ready. K: one star per chair, how many are missing; shapes for the decor. Gr 1: chairs arrive (make ten); shapes by their sides and corners. Gr 2: the missing length of ribbon on a ruler; tarts in equal parts. Gr 3: rows of chairs (arrays); is an eighth bigger than a quarter?' },
      story: { start: 'Tonight the neighbourhood puts on a show; Lina is in charge of the hall.', problem: 'Nothing is ready: seats are missing, the decor is not finished, the lamp lights the ceiling.', outcome: 'Each solved problem fixes one piece; at the end the audience sits down and the show begins.' },
      speaking: { en: 'Say how you solved it.', frames: ['Il manque…', 'Il y a ___ chaises maintenant.', 'Il manque ___ cm, parce que…', 'Il faut ajouter ___ parce que ___.'] },
      reading: 'Band texts: K a two-sentence text with a picture answer and the letter l · Gr 1 two instructions to read and follow · Gr 2 who « elle » and « la » stand for · Gr 3 cause, evidence and a better solution.',
      featured: { fr: 'Il manque… · en tout · une rangée · des parts égales', en: 'Math words in French' },
      newWords: ['il manque', 'en tout', 'une rangée', 'une longueur', 'des parts égales'],
      review: ['counting', 'positions (sur, sous, près de)', 'reading a short text'],
      endCheck: 'Solves a fresh problem of the same kind alone (exit ticket) and says how they know.',
      hands: 'Real chairs or cushions and paper stars; a ribbon and a ruler or a tape measure; paper plates cut in equal parts.',
      outcome: { scene: SHOW.out, cap: { all: ['Tout est prêt. Le spectacle du quartier commence !'] } },
      steps: [
        S('warm', 'speak', 'Un spectacle !', 5, { core: true, scene: SHOW.start,
          frames: { 0: 'Un spectacle !', 1: 'Je vois une scène.', 2: 'Je vois une scène, des chaises et une lampe.', 3: 'Pour un spectacle, il faut des chaises, un décor et de la lumière.' },
          tutor: { fr: 'Qu’est-ce qu’il faut pour un spectacle ?', en: 'Warm-up: what does a show need? Name things in French with gestures: la scène, les chaises, la lumière, le décor. Accept single words and recast in a sentence.', answers: ['Il faut des chaises.', 'Il faut de la lumière.', 'Il faut un décor.'] } }),
        S('probleme', 'story', 'Rien n’est prêt !', 5, { core: true, scene: SHOW.start,
          cap: { k: ['Ce soir, c’est le spectacle du quartier. Lina est inquiète. Rien n’est prêt !'],
            g1: ['Ce soir, le quartier fait un spectacle. Lina prépare la salle. Mais il manque des chaises et des étoiles !'],
            g2: ['Ce soir, tout le quartier vient au spectacle. Lina doit préparer la salle, le décor et la lumière. Mais rien n’est prêt, et le spectacle commence bientôt !'],
            g3: ['Ce soir, tout le quartier vient voir le spectacle. Lina s’occupe de la salle : il faut des places pour tout le monde, un décor et une bonne lumière. Le spectacle commence dans une heure, et rien n’est prêt !'] },
          ask: { g2: [{ q: 'Pourquoi Lina est-elle pressée ?', o: ['Le spectacle commence bientôt.', 'Elle a perdu sa lampe.', 'Le spectacle est fini.'], ev: [2] }],
            g3: [{ q: 'Qu’est-ce que Lina doit préparer ?', o: ['Les places, le décor et la lumière.', 'Un gâteau pour la fête.', 'Les costumes des enfants.'], ev: [1] }] },
          tutor: { fr: 'Quel est le problème de Lina ?', en: 'The opening problem of the lesson: everything the child does next fixes one piece of it. Ask the child to say the problem in their own words.' } }),
        S('lire', 'questions', 'La liste de Lina', 8, { core: true, skill: 'lecture',
          texts: {
            k: { title: 'La lampe', pic: SHOW.lamp, text: 'Lina cherche sa lampe. La lampe est sur la boîte.', qs: [
              { q: 'Qu’est-ce que Lina cherche ?', pics: ['x:la lampe', 'x:le bateau', 'x:la boîte'], ans: 0, hint: 'Relis : « Lina cherche sa… »', say: 'Lina cherche sa lampe.' },
              { q: 'Où est la lampe ?', pics: ['x:le panier', 'x:la boîte', 'x:le tabouret'], ans: 1, hint: 'Relis la deuxième phrase : « La lampe est sur… »', say: 'La lampe est sur la boîte.' },
              { q: 'Touche le mot qui commence par la lettre l.', opts: ['boîte', 'lampe', 'cherche'], ans: 1, hint: 'Cherche le mot qui commence comme « Lina ».', say: 'Lampe commence par la lettre l.' }] },
            g1: { title: 'La liste de Lina', pic: SHOW.lamp, text: 'Voici la liste de Lina. Pose la lampe sur la boîte. Cherche le panier sous la table.', qs: [
              { q: 'Où faut-il poser la lampe ?', opts: ['sous la table', 'sur la boîte', 'dans le panier'], ans: 1, hint: 'Relis la phrase avec le mot « lampe ».', say: 'Il faut poser la lampe sur la boîte.' },
              { q: 'Où est le panier ?', opts: ['sur la boîte', 'sur la chaise', 'sous la table'], ans: 2, hint: 'Relis la phrase avec le mot « panier ».', say: 'Le panier est sous la table.' },
              { kind: 'evidence', q: 'Montre la phrase qui dit où est le panier.', ev: 2 }] },
            g2: { title: 'La lampe de Lina', pic: SHOW.lamp, text: 'Lina prend la lampe. Elle la pose près du rideau. Puis, elle appuie sur le bouton.', qs: [
              { q: 'Dans « Elle la pose », qui est « Elle » ?', opts: ['la lampe', 'Lina', 'le rideau'], ans: 1, hint: '« Elle » remplace une personne. Qui prend la lampe dans la phrase d’avant ?', say: '« Elle », c’est Lina.' },
              { q: 'Et « la », qu’est-ce que c’est ?', opts: ['la lampe', 'le rideau', 'Lina'], ans: 0, hint: '« la » remplace une chose. Qu’est-ce que Lina prend ?', say: '« la », c’est la lampe.' },
              { q: 'Où est la lampe maintenant ?', opts: ['sur la scène', 'dans le panier', 'près du rideau'], ans: 2, hint: 'Relis la deuxième phrase.', say: 'La lampe est près du rideau.' },
              { kind: 'evidence', q: 'Montre la phrase qui le dit.', ev: 1 }] },
            g3: { title: 'La lumière', pic: SHOW.ceiling, text: 'Lina allume la lampe, mais la lumière tombe sur le plafond. La lampe est posée sur une boîte écrasée, alors elle penche. Lina veut éclairer la voile du bateau, pas le plafond.', qs: [
              { q: 'Pourquoi la lumière tombe-t-elle sur le plafond ?', opts: ['La lampe est éteinte.', 'La boîte est écrasée.', 'Le rideau est fermé.'], ans: 1, kind: 'inference', hint: 'Cherche la phrase qui parle de la boîte.', say: 'La boîte est écrasée, alors la lampe penche.' },
              { kind: 'evidence', q: 'Montre la phrase qui le dit.', ev: 1 },
              { q: 'Comment pourrait-elle éclairer la voile de nouveau ?', opts: ['Allumer une autre lampe.', 'Fermer le rideau.', 'Utiliser un support stable.'], ans: 2, kind: 'inference', hint: 'Le problème, c’est la boîte écrasée. Qu’est-ce qui peut régler ce problème ?', say: 'Elle peut poser la lampe sur un support stable et la tourner vers la voile.' },
              { q: 'Que veut faire Lina ?', opts: ['Éclairer la voile du bateau.', 'Éteindre la lumière.', 'Ranger les chaises.'], ans: 0, hint: 'Relis la dernière phrase.', say: 'Elle veut éclairer la voile du bateau.' }] } },
          tutor: { fr: 'Lis le texte. Puis, réponds aux questions.', en: 'Band reading: K picture answers and the letter l · Gr 1 read two instructions and find where things go · Gr 2 trace « elle » and « la » back to what they replace · Gr 3 cause, evidence, a better solution, Lina’s intention. A wrong answer shows a hint about where to look.' } }),
        S('salle', 'math', 'Préparer la salle', 10, { core: true, problems: { k: ['etoiles'], g1: ['chaises'], g2: ['ruban'], g3: ['rangees'] },
          goal: 'The main problem at the child’s math level. Work on the picture, choose an answer, then say how you know.',
          done: 'Bravo ! La salle est prête.',
          tutor: { hands: 'Act it out: real chairs or cushions with paper stars (K), two rows of ten (Gr 1), a ribbon on a tape measure (Gr 2), rows of cups as chairs (Gr 3).' } }),
        S('bouge', 'offscreen', 'On bouge !', 4, { icon: 'bouge', title: 'On bouge !', student: 'Fais un saut pour chaque chaise. Puis, assieds-toi comme un spectateur !',
          tutor: { fr: 'Saute et compte avec moi !', en: 'Movement break with counting: K jump once per chair; Gr 1 jump to 10, then 3 more; Gr 2 hop along a pretend ruler by tens; Gr 3 clap rows: 4 rows of 6 claps.', answers: ['Un, deux, trois…', 'Dix, onze, douze, treize !'] } }),
        S('decor', 'math', 'Le décor et les tartes', 9, { core: true, problems: { k: ['formes:0'], g1: ['formes:1'], g2: ['parts'], g3: ['tartes'] },
          goal: 'A second strand: geometry (K–1) or fractions (2–3).', done: 'Bravo ! Le décor est prêt, et les tartes aussi.',
          tutor: { hands: 'Cut paper shapes (K–1) or paper plates in equal parts (2–3).' } }),
        S('sortie', 'math', 'Billet de sortie', 5, { core: true, problems: { k: ['etoiles'], g1: ['chaises'], g2: ['ruban'], g3: ['rangees'] },
          goal: 'Exit ticket: a fresh problem of the same kind as « Préparer la salle », done alone.', done: 'Bravo ! Tu as réussi le billet de sortie.',
          tutor: { fr: 'À toi, tout·e seul·e !', en: 'Exit ticket: new numbers, same kind of problem. Do not help: watch how the child solves it. A hint on the screen is fine.' } }),
        S('dire', 'speak', 'Raconte ton problème', 5, { core: true, scene: SHOW.out, bank: ['chaise', 'ruban:violet', 'gateau'],
          frames: { 0: 'Il manque…', 1: 'Il y a ___ chaises maintenant.', 2: 'Il manquait ___. J’ai trouvé ___ parce que ___.', 3: 'Il faut ajouter ___ parce que ___. D’abord, ___. Puis, ___.' },
          tutor: { fr: 'Comment as-tu aidé Lina ? Explique.', en: 'Oral explanation with the sentence frame (Gr 2–3: two steps, « parce que »). Then the child writes the sentence on paper or a whiteboard if you like.', answers: ['Il manque une étoile.', 'Il y a 13 chaises maintenant.', 'Il faut ajouter une rangée parce qu’il manque 6 places.'] } })
      ],
      short: ['warm', 'probleme', 'salle', 'decor', 'sortie'],
      extensions: [
        S('x-math', 'math', 'Encore un problème', 5, { problems: { k: ['etoiles'], g1: ['chaises'], g2: ['ruban'], g3: ['tartes'] }, tutor: { en: 'One more problem for practice.' } }),
        S('x-salle', 'offscreen', 'Notre salle de spectacle', 8, { icon: 'objets', title: 'Notre salle de spectacle', student: 'Avec des coussins ou des chaises, prépare une salle pour tes peluches !',
          tutor: { fr: 'Combien de places ? Combien de rangées ?', en: 'Build a real hall with cushions or chairs for stuffed animals. Ask how many seats, how many rows, how many are missing.', answers: ['Il y a deux rangées de trois.', 'Il manque une place.'] } })
      ]
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
