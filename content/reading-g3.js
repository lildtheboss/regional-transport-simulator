/* GRADE 3 SHORT STORIES — the second form at each rung of the Grade 3 reading ladder (js/engine/reading.js RD.ALTS).
   The Grade 3 ladder alternates, at every rung, between its generated question (truth, count, pron2, give3, infer) and
   one question about a short story of this file, so a Grade 3 child meets five more kinds of reading:
     ★ event    recall an event (what happened before / after / when …)
     ★★ meaning  what a word means here, worked out from the story
     ★★★ cause    cause → effect (what happened because of …)
     ★★★★ support  which sentence of the story supports an idea (the choices ARE sentences of the story)
     ★★★★★ decide   a character's decision: why? then « Quels mots t’aident à comprendre ? » (the two-step format)
   Two-step questions are kept selective: every « decide », and a few « cause » questions (ev: the sentence to show).
   The right answer may use words of the story, and so do the wrong ones: a child who looks for a word of the question
   in the text is not led to the answer (tests/content-check.js checks it).
   Each story: id, t (4–5 sentences, present tense), qs: { kind: { q, o (the FIRST is right, shuffled on screen),
   ev? | evp? } }, lit (a direct question on the same story: the easier question after a miss), words (lexicon ids).
   « Quels mots t’aident à comprendre ? » (not « t’ont aidé ») so the question never agrees with the child. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  ARA.storyBank = {
    vet: [
      { id: 'g3v1', t: 'Inès doit aller à la fête de Léo. Elle met sa robe jaune, mais elle voit une tache sur la manche. Elle frotte, mais la tache reste. Alors, elle choisit sa chemise verte. Elle arrive à la fête à l’heure.', words: ['robe', 'chemise'],
        qs: {
          event: { q: 'Qu’est-ce qu’Inès fait quand elle voit la tache ?', o: ['Elle frotte la tache.', 'Elle arrive à la fête.', 'Elle met sa robe jaune.'] },
          meaning: { q: '« La tache reste. » Qu’est-ce que ça veut dire ?', o: ['La tache ne part pas.', 'La tache part.', 'Inès reste à la maison.'] },
          cause: { q: 'Qu’est-ce qui arrive quand Inès frotte la tache ?', o: ['La tache reste sur la manche.', 'La robe devient verte.', 'Inès arrive en retard.'], ev: [2] },
          support: { q: 'Quelle phrase montre qu’Inès n’est pas en retard ?', o: ['Elle arrive à la fête à l’heure.', 'Inès doit aller à la fête de Léo.', 'Alors, elle choisit sa chemise verte.'] },
          decide: { q: 'Pourquoi Inès choisit-elle sa chemise verte ?', o: ['Sa robe jaune a une tache.', 'Léo aime le vert.', 'Sa chemise est à la fête.'], evp: [['une tache sur la manche', 1], ['la tache reste', 1], ['la fête de Léo', 0]] } },
        lit: { q: 'De quelle couleur est la robe ?', o: ['jaune', 'verte', 'rouge'] } },
      { id: 'g3v2', t: 'Il fait froid ce matin. Sami cherche son bonnet partout. Mamie Jo ouvre le panier et trouve le bonnet sous les gants. Sami la remercie et met son bonnet. Puis il part à l’école avec Mamie Jo.', words: ['bonnet', 'gants'],
        qs: {
          event: { q: 'Qu’est-ce que Sami fait quand Mamie Jo trouve le bonnet ?', o: ['Il la remercie et met son bonnet.', 'Il cherche son bonnet partout.', 'Il ouvre le panier.'] },
          meaning: { q: 'Sami cherche son bonnet « partout ». Qu’est-ce que ça veut dire ?', o: ['dans tous les endroits', 'dans le panier seulement', 'sous les gants seulement'] },
          cause: { q: 'Pourquoi Sami a-t-il besoin de son bonnet ?', o: ['Il fait froid ce matin.', 'Mamie Jo ouvre le panier.', 'Le bonnet est sous les gants.'], ev: [0] },
          support: { q: 'Quelle phrase montre que Sami est poli ?', o: ['Sami la remercie et met son bonnet.', 'Sami cherche son bonnet partout.', 'Puis il part à l’école avec Mamie Jo.'] },
          decide: { q: 'Pourquoi Mamie Jo ouvre-t-elle le panier ?', o: ['Elle aide Sami à trouver son bonnet.', 'Elle veut prendre les gants.', 'Elle part à l’école.'], evp: [['Sami cherche son bonnet partout', 1], ['trouve le bonnet', 1], ['à l’école', 0]] } },
        lit: { q: 'Où est le bonnet ?', o: ['sous les gants', 'sur la table', 'dans l’armoire'] } }
    ],
    ani: [
      { id: 'g3a1', t: 'Moustache, le chat de Madame Lila, a faim. Il saute sur la table et fait tomber le bol de lait. Le lait coule par terre. Madame Lila essuie le lait avec un torchon. Puis elle donne des croquettes à Moustache.', words: ['chat'],
        qs: {
          event: { q: 'Qu’est-ce que Madame Lila fait après avoir essuyé le lait ?', o: ['Elle donne des croquettes à Moustache.', 'Elle fait tomber le bol de lait.', 'Elle saute sur la table.'] },
          meaning: { q: 'Le lait « coule » par terre. Qu’est-ce que ça veut dire ?', o: ['Le lait va partout sur le sol.', 'Le lait reste dans le bol.', 'Le lait est très froid.'] },
          cause: { q: 'Qu’est-ce qui arrive quand Moustache saute sur la table ?', o: ['Le bol de lait tombe.', 'Madame Lila donne des croquettes.', 'Moustache a faim.'], ev: [1] },
          support: { q: 'Quelle phrase montre que Moustache veut manger ?', o: ['Moustache, le chat de Madame Lila, a faim.', 'Le lait coule par terre.', 'Madame Lila essuie le lait avec un torchon.'] },
          decide: { q: 'Pourquoi Madame Lila donne-t-elle des croquettes à Moustache ?', o: ['Moustache a faim, et son lait est par terre.', 'Moustache a fait tomber le torchon.', 'Moustache n’aime pas les croquettes.'], evp: [['a faim', 1], ['Le lait coule par terre', 1], ['avec un torchon', 0]] } },
        lit: { q: 'Qu’est-ce qui tombe ?', o: ['le bol de lait', 'le torchon', 'les croquettes'] } },
      { id: 'g3a2', t: 'Léo promène le chien de Monsieur Karim au parc. Le chien voit un canard et tire fort sur la laisse. Léo lâche la laisse ! Le chien court jusqu’à l’étang. Léo l’appelle, et le chien revient tout mouillé.', words: ['chien', 'canard'],
        qs: {
          event: { q: 'Qu’est-ce que le chien fait quand il voit le canard ?', o: ['Il tire fort sur la laisse.', 'Il revient tout mouillé.', 'Il appelle Léo.'] },
          meaning: { q: 'Léo « lâche » la laisse. Qu’est-ce que ça veut dire ?', o: ['Il ne tient plus la laisse.', 'Il tire fort sur la laisse.', 'Il achète une laisse.'] },
          cause: { q: 'Pourquoi le chien est-il mouillé à la fin ?', o: ['Il est allé jusqu’à l’étang.', 'Léo l’appelle.', 'Monsieur Karim le lave.'] },
          support: { q: 'Quelle phrase montre que le chien écoute Léo ?', o: ['Léo l’appelle, et le chien revient tout mouillé.', 'Le chien court jusqu’à l’étang.', 'Le chien voit un canard et tire fort sur la laisse.'] },
          decide: { q: 'Pourquoi Léo appelle-t-il le chien ?', o: ['Le chien est parti jusqu’à l’étang.', 'Le chien a faim.', 'Léo veut voir le canard.'], evp: [['Le chien court jusqu’à l’étang', 1], ['Léo lâche la laisse', 1], ['de Monsieur Karim', 0]] } },
        lit: { q: 'Qu’est-ce que le chien voit ?', o: ['un canard', 'un chat', 'un lapin'] } }
    ],
    nour: [
      { id: 'g3n1', t: 'Monsieur Karim prépare une soupe pour ses voisins. Il coupe des carottes et des tomates. Il goûte la soupe : elle est trop salée ! Il ajoute de l’eau et goûte encore. Maintenant, la soupe est bonne, et les voisins en reprennent.', words: ['carotte', 'tomate'],
        qs: {
          event: { q: 'Qu’est-ce que Monsieur Karim fait après avoir goûté la soupe la première fois ?', o: ['Il ajoute de l’eau.', 'Il coupe des carottes.', 'Il prépare une soupe pour ses voisins.'] },
          meaning: { q: 'Les voisins « en reprennent ». Qu’est-ce que ça veut dire ?', o: ['Ils mangent encore de la soupe.', 'Ils n’aiment pas la soupe.', 'Ils coupent des tomates.'] },
          cause: { q: 'Qu’est-ce qui arrive quand Monsieur Karim ajoute de l’eau ?', o: ['La soupe devient bonne.', 'La soupe devient trop salée.', 'Les voisins partent.'], ev: [4] },
          support: { q: 'Quelle phrase montre que les voisins aiment la soupe ?', o: ['Maintenant, la soupe est bonne, et les voisins en reprennent.', 'Monsieur Karim prépare une soupe pour ses voisins.', 'Il coupe des carottes et des tomates.'] },
          decide: { q: 'Pourquoi Monsieur Karim ajoute-t-il de l’eau ?', o: ['La soupe est trop salée.', 'Les carottes sont trop grandes.', 'Les voisins ont soif.'], evp: [['trop salée', 1], ['Il goûte la soupe', 1], ['pour ses voisins', 0]] } },
        lit: { q: 'Qu’est-ce que Monsieur Karim prépare ?', o: ['une soupe', 'un gâteau', 'une salade'] } },
      { id: 'g3n2', t: 'Inès veut faire un gâteau avec Mamie Jo. Il n’y a plus d’œufs dans le frigo. Inès court à l’épicerie et achète six œufs. Sur le chemin du retour, elle marche très doucement. À la maison, tous les œufs sont entiers.', words: ['gateau'],
        qs: {
          event: { q: 'Qu’est-ce qu’Inès fait à l’épicerie ?', o: ['Elle achète six œufs.', 'Elle fait un gâteau.', 'Elle marche très doucement.'] },
          meaning: { q: 'Tous les œufs sont « entiers ». Qu’est-ce que ça veut dire ?', o: ['Aucun œuf n’est cassé.', 'Tous les œufs sont cassés.', 'Il n’y a plus d’œufs.'] },
          cause: { q: 'Qu’est-ce qui arrive parce qu’Inès marche doucement ?', o: ['Les œufs ne se cassent pas.', 'Elle arrive à l’épicerie.', 'Il n’y a plus d’œufs.'], ev: [4] },
          support: { q: 'Quelle phrase montre qu’Inès fait attention aux œufs ?', o: ['Sur le chemin du retour, elle marche très doucement.', 'Inès court à l’épicerie et achète six œufs.', 'Inès veut faire un gâteau avec Mamie Jo.'] },
          decide: { q: 'Pourquoi Inès va-t-elle à l’épicerie ?', o: ['Il n’y a plus d’œufs dans le frigo.', 'Mamie Jo veut une soupe.', 'Elle veut marcher doucement.'], evp: [['Il n’y a plus d’œufs', 1], ['faire un gâteau', 1], ['très doucement', 0]] } },
        lit: { q: 'Combien d’œufs Inès achète-t-elle ?', o: ['six', 'deux', 'dix'] } }
    ],
    meteo: [
      { id: 'g3m1', t: 'Le matin, le ciel est gris. Sami prend son parapluie, mais Léo laisse le sien à la maison. À midi, il pleut très fort. Sami partage son parapluie avec Léo. Les deux amis rentrent secs.', words: ['parapluie'],
        qs: {
          event: { q: 'Qu’est-ce qui se passe à midi ?', o: ['Il pleut très fort.', 'Le ciel est gris.', 'Les deux amis rentrent secs.'] },
          meaning: { q: 'Les deux amis rentrent « secs ». Qu’est-ce que ça veut dire ?', o: ['Ils ne sont pas mouillés.', 'Ils sont tout mouillés.', 'Ils ont très soif.'] },
          cause: { q: 'Qu’est-ce qui arrive parce que Sami partage son parapluie ?', o: ['Léo ne se mouille pas.', 'Il pleut très fort.', 'Le ciel est gris.'] },
          support: { q: 'Quelle phrase montre que Léo n’a pas de parapluie à midi ?', o: ['Sami prend son parapluie, mais Léo laisse le sien à la maison.', 'À midi, il pleut très fort.', 'Les deux amis rentrent secs.'] },
          decide: { q: 'Pourquoi Sami prend-il son parapluie le matin ?', o: ['Le ciel est gris.', 'Il pleut très fort.', 'Léo laisse le sien à la maison.'], evp: [['le ciel est gris', 1], ['À midi', 0], ['à la maison', 0]] } },
        lit: { q: 'Qui laisse son parapluie à la maison ?', o: ['Léo', 'Sami', 'Mamie Jo'] } },
      { id: 'g3m2', t: 'Il a neigé toute la nuit. Inès veut faire de la luge avec Madame Lila. Elle met son manteau, mais elle oublie ses gants. Après cinq minutes, ses mains sont gelées. Elle rentre chercher ses gants, puis elle repart sur la colline.', words: ['manteau', 'gants'],
        qs: {
          event: { q: 'Qu’est-ce qu’Inès fait quand ses mains sont gelées ?', o: ['Elle rentre chercher ses gants.', 'Elle met son manteau.', 'Elle fait de la luge.'] },
          meaning: { q: 'Ses mains sont « gelées ». Qu’est-ce que ça veut dire ?', o: ['Ses mains ont très froid.', 'Ses mains sont chaudes.', 'Ses mains sont dans les gants.'] },
          cause: { q: 'Pourquoi les mains d’Inès sont-elles gelées ?', o: ['Elle oublie ses gants.', 'Elle met son manteau.', 'Elle repart sur la colline.'], ev: [2] },
          support: { q: 'Quelle phrase montre qu’il fait très froid dehors ?', o: ['Après cinq minutes, ses mains sont gelées.', 'Inès veut faire de la luge avec Madame Lila.', 'Elle rentre chercher ses gants, puis elle repart sur la colline.'] },
          decide: { q: 'Pourquoi Inès rentre-t-elle à la maison ?', o: ['Elle veut chercher ses gants.', 'Elle a fini la luge.', 'Madame Lila l’appelle.'], evp: [['ses mains sont gelées', 1], ['elle oublie ses gants', 1], ['toute la nuit', 0]] } },
        lit: { q: 'Qu’est-ce qu’Inès oublie ?', o: ['ses gants', 'son manteau', 'sa luge'] } }
    ],
    parc: [
      { id: 'g3p1', t: 'Léo et Inès jouent au ballon au parc. Léo tape trop fort, et le ballon tombe dans l’étang. Inès trouve une longue branche sous un arbre. Avec la branche, elle pousse le ballon vers le bord. Léo attrape le ballon et dit merci.', words: ['ballon'],
        qs: {
          event: { q: 'Qu’est-ce qu’Inès fait avec la branche ?', o: ['Elle pousse le ballon vers le bord.', 'Elle tape trop fort.', 'Elle attrape le ballon.'] },
          meaning: { q: 'Inès pousse le ballon vers le « bord ». Ici, qu’est-ce que c’est ?', o: ['le côté de l’étang, près de l’herbe', 'le milieu de l’étang', 'le haut de l’arbre'] },
          cause: { q: 'Pourquoi le ballon tombe-t-il dans l’étang ?', o: ['Léo tape trop fort.', 'Inès trouve une branche.', 'Léo dit merci.'], ev: [1] },
          support: { q: 'Quelle phrase montre qu’Inès a une idée pour aider ?', o: ['Inès trouve une longue branche sous un arbre.', 'Léo et Inès jouent au ballon au parc.', 'Léo attrape le ballon et dit merci.'] },
          decide: { q: 'Pourquoi Inès prend-elle une longue branche ?', o: ['Pour aller chercher le ballon dans l’étang.', 'Pour jouer avec Léo sous l’arbre.', 'Pour taper le ballon trop fort.'], evp: [['le ballon tombe dans l’étang', 1], ['elle pousse le ballon vers le bord', 1], ['au parc', 0]] } },
        lit: { q: 'Où tombe le ballon ?', o: ['dans l’étang', 'sous un arbre', 'sur le banc'] } },
      { id: 'g3p2', t: 'Sami lit un livre sur un banc. Un oiseau se pose à côté de lui. Sami partage son pain avec l’oiseau. Le lendemain, l’oiseau revient avec deux amis. Sami sourit et apporte plus de pain.', words: ['livre', 'oiseau'],
        qs: {
          event: { q: 'Le premier jour, qu’est-ce que Sami fait après l’arrivée de l’oiseau ?', o: ['Il partage son pain avec l’oiseau.', 'Il apporte plus de pain.', 'Il revient avec deux amis.'] },
          meaning: { q: '« Le lendemain », c’est…', o: ['le jour d’après', 'le même jour', 'le jour d’avant'] },
          cause: { q: 'Qu’est-ce qui arrive parce que Sami partage son pain ?', o: ['Le lendemain, l’oiseau revient avec deux amis.', 'Sami lit un livre sur un banc.', 'Un oiseau se pose à côté de lui.'] },
          support: { q: 'Quelle phrase montre que Sami est content ?', o: ['Sami sourit et apporte plus de pain.', 'Sami lit un livre sur un banc.', 'Un oiseau se pose à côté de lui.'] },
          decide: { q: 'Pourquoi Sami apporte-t-il plus de pain ?', o: ['Il y a trois oiseaux maintenant.', 'Sami a très faim.', 'Sami lit un livre.'], evp: [['revient avec deux amis', 1], ['sur un banc', 0], ['Sami lit un livre', 0]] } },
        lit: { q: 'Où Sami lit-il ?', o: ['sur un banc', 'sous un arbre', 'dans la cabane'] } }
    ],
    fete: [
      { id: 'g3f1', t: 'C’est l’anniversaire de Mamie Jo. Léo et Inès préparent une surprise. Ils cachent le gâteau dans la cuisine. Quand Mamie Jo entre, tout le monde chante. Mamie Jo rit et souffle ses bougies.', words: ['gateau', 'bougie'],
        qs: {
          event: { q: 'Qu’est-ce que Mamie Jo fait à la fin ?', o: ['Elle souffle ses bougies.', 'Elle cache le gâteau.', 'Elle prépare une surprise.'] },
          meaning: { q: 'Ils « cachent » le gâteau. Qu’est-ce que ça veut dire ?', o: ['Ils le mettent là où Mamie Jo ne le voit pas.', 'Ils mangent le gâteau.', 'Ils montrent le gâteau à Mamie Jo.'] },
          cause: { q: 'Qu’est-ce qui arrive quand Mamie Jo entre ?', o: ['Tout le monde chante.', 'Léo cache le gâteau.', 'Inès prépare une surprise.'] },
          support: { q: 'Quelle phrase montre que Mamie Jo est contente ?', o: ['Mamie Jo rit et souffle ses bougies.', 'C’est l’anniversaire de Mamie Jo.', 'Ils cachent le gâteau dans la cuisine.'] },
          decide: { q: 'Pourquoi Léo et Inès cachent-ils le gâteau ?', o: ['Ils préparent une surprise.', 'Ils ne veulent pas partager.', 'La cuisine est fermée.'], evp: [['préparent une surprise', 1], ['l’anniversaire de Mamie Jo', 1], ['dans la cuisine', 0]] } },
        lit: { q: 'Où est le gâteau ?', o: ['dans la cuisine', 'sur le banc', 'dans le panier'] } },
      { id: 'g3f2', t: 'Pour la fête du quartier, Madame Lila accroche des drapeaux. Le vent souffle fort, et un drapeau s’envole. Sami court et l’attrape près de la fontaine. Madame Lila attache le drapeau avec une ficelle. Maintenant, il ne bouge plus.', words: ['drapeau'],
        qs: {
          event: { q: 'Qu’est-ce que Sami fait quand le drapeau s’envole ?', o: ['Il court et l’attrape.', 'Il accroche des drapeaux.', 'Il attache le drapeau avec une ficelle.'] },
          meaning: { q: 'Un drapeau « s’envole ». Qu’est-ce que ça veut dire ?', o: ['Le vent l’emporte dans l’air.', 'Il tombe dans la fontaine.', 'Il reste bien attaché.'] },
          cause: { q: 'Pourquoi un drapeau s’envole-t-il ?', o: ['Le vent souffle fort.', 'Sami court.', 'Madame Lila attache le drapeau.'], ev: [1] },
          support: { q: 'Quelle phrase montre que la ficelle tient bien le drapeau ?', o: ['Maintenant, il ne bouge plus.', 'Le vent souffle fort, et un drapeau s’envole.', 'Pour la fête du quartier, Madame Lila accroche des drapeaux.'] },
          decide: { q: 'Pourquoi Madame Lila attache-t-elle le drapeau avec une ficelle ?', o: ['Elle ne veut pas qu’il s’envole encore.', 'Elle veut jouer avec Sami.', 'Le drapeau est près de la fontaine.'], evp: [['Le vent souffle fort', 1], ['un drapeau s’envole', 1], ['près de la fontaine', 0]] } },
        lit: { q: 'Qui attrape le drapeau ?', o: ['Sami', 'Madame Lila', 'Léo'] } }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
