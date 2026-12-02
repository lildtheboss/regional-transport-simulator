/* MON PARCOURS — levels C1 and C2. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const AD = ARA.adult;

  AD.addLevel({ id: 'C1', place: 'theatre', title: 'Le théâtre municipal', en: 'Advanced: nuance, register, emphasis, and formal argument.' }, [
    {
      id: 'c1l1', title: 'Nuancer son propos', mission: { fr: 'Après la pièce, discute avec le metteur en scène sans être catégorique.', en: 'After the play, discuss it with the director without sounding blunt.' },
      canDo: 'I can hedge, qualify and nuance a statement.',
      chunks: [
        { id: 'c1-semble', fr: 'Il me semble que', en: 'It seems to me that', ex: ['Il me semble que la fin est un peu longue.', 'It seems to me that the ending is a little long.'] },
        { id: 'c1-mesure', fr: 'dans une certaine mesure', en: 'to some extent', ex: ['Je suis d’accord, dans une certaine mesure.', 'I agree, to some extent.'] },
        { id: 'c1-quoiquil', fr: 'Quoi qu’il en soit', en: 'Be that as it may / In any case', ex: ['Quoi qu’il en soit, la mise en scène est brillante.', 'In any case, the staging is brilliant.'] },
        { id: 'c1-tantque', fr: 'ce n’est pas tant… que…', en: 'it’s not so much… as…', ex: ['Ce n’est pas tant le texte que le rythme qui me gêne.', 'It’s not so much the text as the pace that bothers me.'] },
        { id: 'c1-plutot', fr: 'plutôt', en: 'rather / fairly', ex: ['C’est plutôt réussi.', 'It’s fairly successful.'] },
        { id: 'c1-avouer', fr: 'Je dois avouer que', en: 'I must admit that', ex: ['Je dois avouer que j’ai été surpris.', 'I must admit I was surprised.'] }
      ],
      pattern: { name: 'The softening stack', en: 'Wrap a strong claim in softeners: a hedging opener + a moderated adjective (plutôt, assez, un peu) + a limiter (dans une certaine mesure). Use « ce n’est pas tant X que Y » to shift the focus precisely.',
        slots: [['h', 'Hedge'], ['c', 'Claim'], ['m', 'Moderator'], ['l', 'Limiter']],
        ex: [{ parts: [['Il me semble que', 'h'], ['la fin', 'c'], ['est un peu longue,', 'm'], ['dans une certaine mesure.', 'l']], en: 'It seems to me that the ending is a little long, to some extent.' }] },
      stacks: [
        { en: 'It seems to me that the actors were tired.', tiles: ['Il me semble que', 'les acteurs', 'étaient', 'fatigués.'], why: '« il me semble que » + indicative.' },
        { en: 'It’s not so much the text as the music that bothers me.', tiles: ['Ce n’est pas tant', 'le texte', 'que', 'la musique', 'qui me gêne.'], why: 'The frame « pas tant… que… » contrasts two elements.' },
        { en: 'In any case, it’s fairly successful.', tiles: ['Quoi qu’il en soit,', 'c’est', 'plutôt', 'réussi.'], why: 'Fixed concessive chunk + moderated claim.' },
        { en: 'I must admit that I laughed a lot.', tiles: ['Je dois avouer', 'que', 'j’ai', 'beaucoup', 'ri.'], why: '« beaucoup » sits between auxiliary and participle.' }
      ],
      dialogue: { with: 'lila', lines: [
        { t: 'Alors, vous avez détesté, n’est-ce pas ?', en: 'So you hated it, didn’t you?', r: [['Pas du tout ! Il me semble simplement que la fin est un peu longue.', 1], ['Oui, c’est nul.', 0, 'Too blunt for this context.'], ['Il me semble que la fin soit longue.', 0, '« il me semble que » takes the indicative in standard use.']] },
        { t: 'Et la musique ?', en: 'And the music?', r: [['Ce n’est pas tant la musique que le volume qui m’a gêné.', 1], ['Ce n’est pas tant la musique.', 0, 'The frame is incomplete.'], ['La musique, plutôt.', 0, 'Unclear.']] }
      ] },
      read: { title: 'Critique', text: 'La pièce est, dans une certaine mesure, une réussite. Il me semble toutefois que le deuxième acte manque de rythme. Ce n’est pas tant le jeu des acteurs que la longueur des dialogues qui pose problème. Quoi qu’il en soit, le public a applaudi longuement.', qs: [
        { q: 'What does the critic see as the main problem?', o: ['the length of the dialogues', 'the actors’ performance', 'the audience'], a: 0, why: '« Ce n’est pas tant le jeu… que la longueur des dialogues ».' },
        { q: 'Overall the review is…', o: ['positive with reservations', 'very negative', 'neutral'], a: 0, why: '« une réussite » + reservations.' }] },
      cloze: [
        { fr: '___, la soirée était agréable.', o: ['Quoi qu’il en soit', 'Quoique', 'Pour que'], a: 0, en: 'In any case, the evening was pleasant.', why: 'Fixed chunk.' },
        { fr: 'Ce n’est pas tant le prix ___ la qualité.', o: ['que', 'comme', 'mais'], a: 0, en: 'It’s not so much the price as the quality.', why: 'tant… que…' },
        { fr: 'C’est ___ réussi.', o: ['plutôt', 'tant', 'mesure'], a: 0, en: 'It’s fairly successful.', why: '« plutôt » moderates the adjective.' }
      ],
      speak: [['Give a nuanced opinion about a film.', 'Il me semble que le film est plutôt réussi, dans une certaine mesure.'], ['Contrast two aspects with “pas tant… que…”.', 'Ce n’est pas tant l’histoire que les acteurs qui m’ont plu.'], ['Admit something.', 'Je dois avouer que j’ai été surpris.']]
    },
    {
      id: 'c1l2', title: 'Changer de registre', mission: { fr: 'Passe du ton des coulisses au discours officiel du directeur.', en: 'Switch from backstage chat to the director’s formal speech.' },
      canDo: 'I can recognise and switch between familiar, standard and formal French.',
      chunks: [
        { id: 'c1-tinquiete', fr: 'T’inquiète', en: 'Don’t worry (very informal)', ex: ['T’inquiète, j’arrive !', 'Don’t worry, I’m coming!'], note: 'Formal: « Ne vous inquiétez pas ».' },
        { id: 'c1-inquietez', fr: 'Ne vous inquiétez pas', en: 'Don’t worry (formal)', ex: ['Ne vous inquiétez pas, tout est prêt.', 'Don’t worry, everything is ready.'] },
        { id: 'c1-cagene', fr: 'Ça me gêne', en: 'It bothers me (standard)', ex: ['Ça me gêne un peu.', 'It bothers me a little.'], note: 'Formal: « Cela me dérange ».' },
        { id: 'c1-celadérange', fr: 'Cela me dérange', en: 'That disturbs me (formal)', ex: ['Cela ne me dérange pas du tout.', 'That doesn’t bother me at all.'] },
        { id: 'c1-convient', fr: 'Il convient de', en: 'It is appropriate to (formal)', ex: ['Il convient de remercier les bénévoles.', 'We should thank the volunteers.'] },
        { id: 'c1-nousverrons', fr: 'Nous nous verrons', en: 'We will see each other (formal)', ex: ['Nous nous verrons à la première.', 'We will see each other at the premiere.'], note: 'Familiar: « On se voit ».' }
      ],
      pattern: { name: 'Three registers', en: 'Same idea, three layers: familiar (on, ça, dropped « ne »), standard (ne…pas, ça), formal (nous, cela, inversion, il convient de). Keep one register per message.',
        slots: [['f', 'Familiar'], ['s', 'Standard'], ['o', 'Formal']],
        ex: [{ parts: [['On se voit demain ?', 'f'], ['On se voit demain ?', 's'], ['Nous verrons-nous demain ?', 'o']], en: 'Shall we see each other tomorrow? (three registers)' },
          { parts: [['Ça me gêne pas.', 'f'], ['Ça ne me gêne pas.', 's'], ['Cela ne me dérange pas.', 'o']], en: 'It doesn’t bother me. (three registers)' }] },
      stacks: [
        { en: 'Don’t worry, everything is ready. (formal)', tiles: ['Ne vous inquiétez pas,', 'tout', 'est', 'prêt.'], distract: ['T’inquiète,'], why: 'Formal register → vous + full negation.' },
        { en: 'We should thank the technicians. (formal)', tiles: ['Il convient de', 'remercier', 'les techniciens.'], why: '« il convient de » + infinitive.' },
        { en: 'That doesn’t disturb me at all. (formal)', tiles: ['Cela', 'ne me dérange', 'pas', 'du tout.'], why: 'cela + full negation.' },
        { en: 'We will see each other at the premiere. (formal)', tiles: ['Nous', 'nous verrons', 'à la première.'], why: '« nous » instead of « on ».' }
      ],
      dialogue: { with: 'karim', lines: [
        { t: 'Le directeur vous demande d’annoncer le retard au public.', en: 'The director asks you to announce the delay to the audience.', r: [['Mesdames et messieurs, nous vous prions de nous excuser : le spectacle commencera avec dix minutes de retard.', 1], ['Bon, les gens, ça commence dans dix minutes, t’inquiète.', 0, 'Far too informal for an announcement.'], ['Mesdames et messieurs, t’inquiète.', 0, 'Mixed registers.']] }
      ] },
      read: { title: 'Deux messages', text: 'Texto de Sami : « T’inquiète, j’ai les clés, on se voit à huit heures. » Message officiel : « Les membres de l’équipe sont priés de se présenter à dix-neuf heures. Il convient de vérifier le matériel avant l’ouverture des portes. »', qs: [
        { q: 'What does « T’inquiète » show?', o: ['an informal register', 'a formal register', 'anger'], a: 0, why: 'Dropped « ne » and tu-form = familiar.' },
        { q: '« sont priés de se présenter » means…', o: ['are asked to arrive', 'are praying', 'are presenting a show'], a: 0, why: 'Formal: être prié de + infinitive = to be asked to.' }] },
      cloze: [
        { fr: '(formel) ___ ne me dérange pas.', o: ['Cela', 'Ça', 'On'], a: 0, en: 'That doesn’t bother me.', why: 'Formal register → cela.' },
        { fr: '(formel) Il convient ___ réserver à l’avance.', o: ['de', 'que', 'à'], a: 0, en: 'One should book in advance.', why: 'il convient de + infinitive.' },
        { fr: '(familier) ___, je m’en occupe !', o: ['T’inquiète', 'Ne vous inquiétez pas', 'Il convient'], a: 0, en: 'Don’t worry, I’ll handle it!', why: 'Familiar register.' }
      ],
      speak: [['Tell a friend not to worry (familiar).', 'T’inquiète, je m’en occupe !'], ['Say the same thing to a client (formal).', 'Ne vous inquiétez pas, je m’en occupe.'], ['Open a formal announcement.', 'Mesdames et messieurs, il convient de vous informer que le spectacle commencera en retard.']]
    },
    {
      id: 'c1l3', title: 'Ce qui m’a frappé, c’est…', mission: { fr: 'Écris une critique de la pièce pour le journal du théâtre.', en: 'Write a review of the play for the theatre newsletter.' },
      canDo: 'I can highlight and emphasise ideas with cleft sentences and evaluative language.',
      chunks: [
        { id: 'c1-cequimafrappe', fr: 'Ce qui m’a frappé, c’est', en: 'What struck me was', ex: ['Ce qui m’a frappé, c’est la lumière.', 'What struck me was the lighting.'] },
        { id: 'c1-cequejai', fr: 'Ce que j’ai apprécié, c’est', en: 'What I appreciated was', ex: ['Ce que j’ai apprécié, c’est l’humour.', 'What I appreciated was the humour.'] },
        { id: 'c1-cestlui', fr: 'C’est lui qui', en: 'He’s the one who', ex: ['C’est lui qui a écrit la pièce.', 'He’s the one who wrote the play.'] },
        { id: 'c1-bemol', fr: 'Le seul bémol', en: 'The only drawback', ex: ['Le seul bémol, c’est la durée.', 'The only drawback is the length.'] },
        { id: 'c1-vivement', fr: 'Je le recommande vivement', en: 'I highly recommend it', ex: ['C’est drôle et émouvant : je le recommande vivement.', 'It’s funny and moving: I highly recommend it.'] },
        { id: 'c1-aussi', fr: 'à la fois… et…', en: 'both… and…', ex: ['C’est à la fois drôle et émouvant.', 'It’s both funny and moving.'] }
      ],
      pattern: { name: 'The spotlight stack (mise en relief)', en: 'Move what matters into a frame: « Ce qui… (subject), c’est… » / « Ce que… (object), c’est… » / « C’est X qui/que… ». Choose « qui » when the highlighted part is the subject, « que » when it is the object.',
        slots: [['f', 'Frame'], ['v', 'Verb'], ['c', 'c’est'], ['h', 'Highlighted element']],
        ex: [{ parts: [['Ce qui', 'f'], ['m’a frappé,', 'v'], ['c’est', 'c'], ['la lumière.', 'h']], en: 'What struck me was the lighting.' },
          { parts: [['C’est', 'c'], ['Lila', 'h'], ['qui', 'f'], ['a joué le rôle principal.', 'v']], en: 'Lila is the one who played the lead role.' }] },
      stacks: [
        { en: 'What I appreciated was the humour.', tiles: ['Ce que', 'j’ai apprécié,', 'c’est', 'l’humour.'], distract: ['Ce qui'], why: '« apprécier » has a subject (je) → the highlighted part is its object → ce que.' },
        { en: 'What struck me was the silence.', tiles: ['Ce qui', 'm’a frappé,', 'c’est', 'le silence.'], why: 'The highlighted element is the subject of « frapper » → ce qui.' },
        { en: 'She’s the one who wrote the music.', tiles: ['C’est', 'elle', 'qui', 'a écrit', 'la musique.'], why: 'C’est + person + qui.' },
        { en: 'The only drawback is the price; I highly recommend it.', tiles: ['Le seul bémol,', 'c’est le prix ;', 'je le recommande', 'vivement.'], why: 'Evaluative chunks.' }
      ],
      dialogue: { with: 'mamiejo', lines: [
        { t: 'Alors, cette pièce ? Qu’est-ce qui vous a plu ?', en: 'So, this play? What did you like?', r: [['Ce qui m’a plu, c’est la mise en scène, à la fois simple et inventive.', 1], ['Ce que m’a plu, c’est la mise en scène.', 0, 'The highlighted element is the subject of « plaire » → ce qui.'], ['C’est la mise en scène que m’a plu.', 0, 'Subject → qui: c’est la mise en scène qui m’a plu.']] }
      ] },
      read: { title: 'Dans le journal', text: 'Ce qui frappe d’abord, c’est la sobriété du décor. C’est pourtant la comédienne principale qui porte le spectacle : elle est à la fois drôle et bouleversante. Le seul bémol tient à la durée, un peu excessive. Je le recommande néanmoins vivement.', qs: [
        { q: 'Who “carries” the show?', o: ['the lead actress', 'the set designer', 'the director'], a: 0, why: '« C’est… la comédienne principale qui porte le spectacle ».' },
        { q: 'What is the drawback?', o: ['it is a bit too long', 'the set is too simple', 'the actress is too funny'], a: 0, why: '« la durée, un peu excessive ».' }] },
      cloze: [
        { fr: '___ m’a surpris, c’est la fin.', o: ['Ce qui', 'Ce que', 'Qui'], a: 0, en: 'What surprised me was the ending.', why: 'Subject of « surprendre » → ce qui.' },
        { fr: '___ je préfère, c’est le deuxième acte.', o: ['Ce que', 'Ce qui', 'Que'], a: 0, en: 'What I prefer is the second act.', why: 'Object of « préférer » → ce que.' },
        { fr: 'C’est Sami ___ a fait les décors.', o: ['qui', 'que', 'dont'], a: 0, en: 'Sami is the one who made the sets.', why: 'Subject → qui.' }
      ],
      speak: [['Say what struck you about a recent film.', 'Ce qui m’a frappé, c’est la musique.'], ['Say what you appreciated.', 'Ce que j’ai apprécié, c’est l’humour.'], ['Recommend it with one drawback.', 'Le seul bémol, c’est la durée, mais je le recommande vivement.']]
    },
    {
      id: 'c1l4', title: 'Je me permets de…', mission: { fr: 'Écris une lettre formelle à la mairie pour défendre le théâtre.', en: 'Write a formal letter to the town hall to defend the theatre.' },
      canDo: 'I can write a formal, argued letter with appropriate formulas.',
      chunks: [
        { id: 'c1-permets', fr: 'Je me permets de', en: 'I take the liberty of / I am writing to', ex: ['Je me permets de vous écrire au sujet du théâtre.', 'I am writing to you about the theatre.'] },
        { id: 'c1-comptetenu', fr: 'Compte tenu de', en: 'Given / In view of', ex: ['Compte tenu de son succès, le théâtre doit rester ouvert.', 'Given its success, the theatre must stay open.'] },
        { id: 'c1-neanmoins', fr: 'néanmoins', en: 'nevertheless', ex: ['Le budget est serré ; néanmoins, des solutions existent.', 'The budget is tight; nevertheless, solutions exist.'] },
        { id: 'c1-sansdoute', fr: 'sans doute', en: 'probably', ex: ['Ce choix est sans doute difficile.', 'This choice is probably difficult.'], note: 'Careful: « sans aucun doute » = without any doubt.' },
        { id: 'c1-sauraisgre', fr: 'Je vous saurais gré de', en: 'I would be grateful if you would', ex: ['Je vous saurais gré de bien vouloir examiner ce dossier.', 'I would be grateful if you would kindly examine this file.'] },
        { id: 'c1-veuillez', fr: 'Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.', en: 'Yours faithfully (formal closing)', ex: ['Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.', 'Yours faithfully.'] }
      ],
      pattern: { name: 'The formal letter stack', en: 'Opening formula → context (compte tenu de…) → argument (néanmoins / sans doute) → request (je vous saurais gré de + infinitive) → closing formula. Formulas are fixed; learn them as single blocks.',
        slots: [['o', 'Opening'], ['c', 'Context'], ['a', 'Argument'], ['r', 'Request'], ['z', 'Closing']],
        ex: [{ parts: [['Je me permets de vous écrire', 'o'], ['compte tenu de la fermeture annoncée du théâtre.', 'c'], ['Ce lieu est néanmoins essentiel pour le quartier.', 'a'], ['Je vous saurais gré de bien vouloir réexaminer ce projet.', 'r'], ['Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.', 'z']], en: 'I am writing given the announced closure of the theatre. The venue is nevertheless essential to the neighbourhood. I would be grateful if you would kindly reconsider this plan. Yours faithfully.' }] },
      stacks: [
        { en: 'I am writing to you about the closure.', tiles: ['Je me permets', 'de vous écrire', 'au sujet de', 'la fermeture.'], why: 'Opening formula + au sujet de.' },
        { en: 'Given the costs, the choice is probably difficult.', tiles: ['Compte tenu', 'des coûts,', 'le choix', 'est sans doute', 'difficile.'], why: '« compte tenu de » + les → des.' },
        { en: 'Nevertheless, the theatre attracts many visitors.', tiles: ['Néanmoins,', 'le théâtre', 'attire', 'de nombreux visiteurs.'], why: 'Concessive connector opens the argument.' },
        { en: 'I would be grateful if you would reply to me.', tiles: ['Je vous saurais gré', 'de bien vouloir', 'me répondre.'], why: 'Formal request formula + infinitive.' }
      ],
      dialogue: { with: 'paul', lines: [
        { t: 'Comment commencerais-tu la lettre au maire ?', en: 'How would you start the letter to the mayor?', r: [['Monsieur le Maire, je me permets de vous écrire au sujet du théâtre municipal.', 1], ['Salut monsieur le Maire, ça va ?', 0, 'Far too informal.'], ['Je me permets de te écrire.', 0, 'Use vous; and « te » would elide to « t’ ».']] }
      ] },
      read: { title: 'Extrait de lettre', text: 'Monsieur le Maire, je me permets de vous écrire au nom des habitants du quartier. Compte tenu de la fréquentation du théâtre, sa fermeture serait sans doute une perte importante. Nous comprenons néanmoins les contraintes budgétaires. Je vous saurais gré de bien vouloir nous recevoir afin d’en discuter.', qs: [
        { q: 'What does the writer request?', o: ['a meeting to discuss it', 'more money', 'a ticket'], a: 0, why: '« bien vouloir nous recevoir afin d’en discuter ».' },
        { q: 'What concession does the writer make?', o: ['they understand budget constraints', 'the theatre is empty', 'the mayor is right'], a: 0, why: '« Nous comprenons néanmoins les contraintes budgétaires ».' }] },
      cloze: [
        { fr: 'Je me permets ___ vous contacter.', o: ['de', 'à', 'pour'], a: 0, en: 'I am taking the liberty of contacting you.', why: 'se permettre de + infinitive.' },
        { fr: '___ de la situation, nous reportons la réunion.', o: ['Compte tenu', 'Néanmoins', 'Sans doute'], a: 0, en: 'Given the situation, we are postponing the meeting.', why: 'compte tenu de + noun.' },
        { fr: 'Je vous saurais gré de bien vouloir ___ ce dossier.', o: ['examiner', 'examinez', 'examiné'], a: 0, en: 'I would be grateful if you would examine this file.', why: 'Infinitive after « bien vouloir ».' }
      ],
      speak: [['Open a formal letter to a director.', 'Madame la Directrice, je me permets de vous écrire au sujet de mon inscription.'], ['Make a formal request.', 'Je vous saurais gré de bien vouloir me répondre rapidement.'], ['Close formally.', 'Veuillez agréer, Madame, l’expression de mes salutations distinguées.']]
    }
  ]);

  AD.addLevel({ id: 'C2', place: 'edition', title: 'La maison d’édition', en: 'Mastery: literary tenses, idioms, stylistic inversion and precise rephrasing.' }, [
    {
      id: 'c2l1', title: 'Il ouvrit la porte', mission: { fr: 'Relis un manuscrit écrit au passé simple.', en: 'Proof-read a manuscript written in the passé simple.' },
      canDo: 'I can read and understand literary narration in the passé simple and recognise its forms.',
      chunks: [
        { id: 'c2-iletait', fr: 'Il était une fois', en: 'Once upon a time', ex: ['Il était une fois un vieil éditeur.', 'Once upon a time there was an old publisher.'] },
        { id: 'c2-ouvrit', fr: 'il ouvrit la porte', en: 'he opened the door (passé simple)', ex: ['Il ouvrit la porte et sourit.', 'He opened the door and smiled.'] },
        { id: 'c2-regarderent', fr: 'ils se regardèrent', en: 'they looked at each other', ex: ['Ils se regardèrent sans un mot.', 'They looked at each other without a word.'] },
        { id: 'c2-comprit', fr: 'elle comprit que', en: 'she understood that', ex: ['Elle comprit qu’il était trop tard.', 'She understood that it was too late.'] },
        { id: 'c2-soudain', fr: 'soudain', en: 'suddenly', ex: ['Soudain, la lumière s’éteignit.', 'Suddenly the light went out.'] },
        { id: 'c2-fut', fr: 'ce fut', en: 'it was (passé simple of être)', ex: ['Ce fut une longue nuit.', 'It was a long night.'] }
      ],
      pattern: { name: 'Literary narration', en: 'In written narration, the passé simple replaces the passé composé for events, while the imparfait still paints the background. Learn to recognise the endings: -a / -èrent (-er verbs), -it / -irent, -ut / -urent; irregulars: fut, eut, fit, vint, prit.',
        slots: [['b', 'Background (imparfait)'], ['e', 'Event (passé simple)']],
        ex: [{ parts: [['Il pleuvait depuis le matin.', 'b'], ['Soudain, on frappa à la porte.', 'e']], en: 'It had been raining since the morning. Suddenly someone knocked at the door.' },
          { parts: [['La maison était silencieuse.', 'b'], ['Elle ouvrit la lettre et comprit tout.', 'e']], en: 'The house was silent. She opened the letter and understood everything.' }] },
      stacks: [
        { en: 'Suddenly, he opened the door.', tiles: ['Soudain,', 'il', 'ouvrit', 'la porte.'], distract: ['ouvrait'], why: 'A single event in literary narration → passé simple.' },
        { en: 'They looked at each other and smiled.', tiles: ['Ils', 'se regardèrent', 'et', 'sourirent.'], why: 'Two events, both in the passé simple.' },
        { en: 'It was raining when she arrived.', tiles: ['Il', 'pleuvait', 'quand', 'elle', 'arriva.'], why: 'Background imparfait + passé simple event.' },
        { en: 'It was a long night.', tiles: ['Ce', 'fut', 'une longue nuit.'], why: 'être → fut.' }
      ],
      dialogue: { with: 'mamiejo', lines: [
        { t: 'Dans ce manuscrit, l’auteur écrit « il a ouvert la porte ». Tu corriges ?', en: 'In this manuscript the author writes « il a ouvert la porte ». Would you correct it?', r: [['Dans un récit littéraire, je mettrais « il ouvrit la porte ».', 1], ['Je mettrais « il ouvrait la porte ».', 0, 'Imparfait would describe an ongoing action, not the event.'], ['Je mettrais « il ouvra la porte ».', 0, 'ouvrir → ouvrit (it conjugates like an -ir verb in the passé simple).']] }
      ] },
      read: { title: 'Extrait', text: 'La nuit tombait sur la ville. Marie attendait depuis une heure lorsqu’on frappa à la porte. Elle hésita, puis elle ouvrit. Un homme se tenait là, trempé. Ils se regardèrent longtemps. Ce fut lui qui parla le premier.', qs: [
        { q: 'Which verbs are background (imparfait)?', o: ['tombait, attendait, se tenait', 'frappa, hésita, ouvrit', 'regardèrent, parla'], a: 0, why: 'Imparfait = setting.' },
        { q: 'Who spoke first?', o: ['the man', 'Marie', 'nobody'], a: 0, why: '« Ce fut lui qui parla le premier ».' }] },
      cloze: [
        { fr: 'Il ___ la lettre et partit.', o: ['lut', 'lisait', 'lit'], a: 0, en: 'He read the letter and left.', why: 'Event → passé simple of lire.' },
        { fr: 'Ils ___ dans la nuit.', o: ['disparurent', 'disparaissaient', 'disparu'], a: 0, en: 'They disappeared into the night.', why: 'Event, 3rd plural passé simple.' },
        { fr: 'Elle ___ que tout était fini.', o: ['comprit', 'comprenait', 'comprend'], a: 0, en: 'She understood that it was all over.', why: 'Sudden realisation = event.' }
      ],
      speak: [['Read aloud: “Soudain, il ouvrit la porte.”', 'Soudain, il ouvrit la porte.'], ['Start a tale.', 'Il était une fois une petite maison d’édition.'], ['Say “They looked at each other” in literary style.', 'Ils se regardèrent.']]
    },
    {
      id: 'c2l2', title: 'Poser un lapin', mission: { fr: 'Choisis les bonnes expressions pour un roman vivant.', en: 'Choose the right idioms for a lively novel.' },
      canDo: 'I can understand and use common idiomatic expressions appropriately.',
      chunks: [
        { id: 'c2-lapin', fr: 'poser un lapin', en: 'to stand someone up', ex: ['Il m’a posé un lapin hier soir.', 'He stood me up last night.'] },
        { id: 'c2-cafard', fr: 'avoir le cafard', en: 'to feel down', ex: ['Depuis son départ, j’ai le cafard.', 'Since she left, I’ve been feeling down.'] },
        { id: 'c2-yeux', fr: 'coûter les yeux de la tête', en: 'to cost an arm and a leg', ex: ['Ce manuscrit ancien coûte les yeux de la tête.', 'This old manuscript costs an arm and a leg.'] },
        { id: 'c2-pommes', fr: 'tomber dans les pommes', en: 'to faint', ex: ['Avec la chaleur, il est tombé dans les pommes.', 'With the heat, he fainted.'] },
        { id: 'c2-grain', fr: 'mettre son grain de sel', en: 'to put in one’s two cents', ex: ['Elle met toujours son grain de sel.', 'She always puts in her two cents.'] },
        { id: 'c2-oignons', fr: 'ce ne sont pas tes oignons', en: 'it’s none of your business', ex: ['Ce ne sont pas tes oignons !', 'It’s none of your business!'] }
      ],
      pattern: { name: 'Idioms are fixed blocks', en: 'An idiom is a frozen block: change the subject and tense of the verb, but never the words inside (« poser un lapin », not « poser une lapine »). The possessive adjusts to the subject: mettre SON grain de sel → je mets MON grain de sel.',
        slots: [['s', 'Subject'], ['v', 'Conjugated verb'], ['i', 'Frozen block']],
        ex: [{ parts: [['Il', 's'], ['m’a posé', 'v'], ['un lapin.', 'i']], en: 'He stood me up.' },
          { parts: [['Je', 's'], ['mets', 'v'], ['mon grain de sel.', 'i']], en: 'I put in my two cents.' }] },
      stacks: [
        { en: 'She stood me up.', tiles: ['Elle', 'm’a posé', 'un lapin.'], why: 'Conjugate « poser », keep « un lapin ».' },
        { en: 'I’m feeling down today.', tiles: ['J’ai', 'le cafard', 'aujourd’hui.'], why: 'avoir le cafard.' },
        { en: 'This book cost an arm and a leg.', tiles: ['Ce livre', 'a coûté', 'les yeux de la tête.'], why: 'Frozen block after the verb.' },
        { en: 'I always put in my two cents.', tiles: ['Je', 'mets toujours', 'mon grain de sel.'], distract: ['son grain de sel.'], why: 'The possessive follows the subject: je → mon.' }
      ],
      dialogue: { with: 'sami', lines: [
        { t: 'Tu es triste ? Qu’est-ce qui se passe ?', en: 'You’re sad? What’s going on?', r: [['Oui, j’ai un peu le cafard : mon ami m’a posé un lapin.', 1], ['Oui, j’ai le cafard : mon ami m’a posé une lapine.', 0, 'Idioms are frozen: « un lapin ».'], ['Oui, je tombe dans les pommes de tristesse.', 0, '« tomber dans les pommes » means to faint.']] }
      ] },
      read: { title: 'Extrait de roman', text: 'Julien attendait devant le café depuis une heure : Clara lui avait posé un lapin. Il rentra chez lui avec le cafard. Sa voisine, qui mettait toujours son grain de sel partout, lui demanda ce qui n’allait pas. « Ce ne sont pas vos oignons », répondit-il poliment.', qs: [
        { q: 'Why was Julien sad?', o: ['Clara stood him up', 'he fainted', 'the café was expensive'], a: 0, why: '« Clara lui avait posé un lapin ».' },
        { q: 'What did he mean by « Ce ne sont pas vos oignons » ?', o: ['It’s none of your business', 'I don’t have onions', 'I’m crying'], a: 0, why: 'Idiom.' }] },
      cloze: [
        { fr: 'Avec cette chaleur, j’ai failli tomber dans les ___.', o: ['pommes', 'poires', 'oignons'], a: 0, en: 'With this heat, I almost fainted.', why: 'Frozen idiom.' },
        { fr: 'Ce voyage nous a coûté les yeux de la ___.', o: ['tête', 'main', 'mer'], a: 0, en: 'This trip cost us an arm and a leg.', why: 'Frozen idiom.' },
        { fr: 'Nous mettons toujours ___ grain de sel.', o: ['notre', 'son', 'leur'], a: 0, en: 'We always put in our two cents.', why: 'nous → notre.' }
      ],
      speak: [['Say someone stood you up.', 'Mon ami m’a posé un lapin.'], ['Say you’re feeling down.', 'J’ai un peu le cafard.'], ['Say something cost a fortune.', 'Ça m’a coûté les yeux de la tête.']]
    },
    {
      id: 'c2l3', title: 'Peut-être viendra-t-il', mission: { fr: 'Donne un style soutenu à une préface.', en: 'Give a preface an elevated literary style.' },
      canDo: 'I can use stylistic inversion and the expletive « ne » in formal writing.',
      chunks: [
        { id: 'c2-peutetre', fr: 'Peut-être viendra-t-il', en: 'Perhaps he will come', ex: ['Peut-être viendra-t-il demain.', 'Perhaps he will come tomorrow.'] },
        { id: 'c2-sansdoute', fr: 'Sans doute a-t-elle raison', en: 'She is probably right', ex: ['Sans doute a-t-elle raison.', 'She is probably right.'] },
        { id: 'c2-apeine', fr: 'À peine… que…', en: 'Hardly… when…', ex: ['À peine était-il arrivé que tout le monde applaudit.', 'Hardly had he arrived when everyone applauded.'] },
        { id: 'c2-crains', fr: 'je crains qu’il ne', en: 'I fear that he (+ expletive ne)', ex: ['Je crains qu’il ne pleuve.', 'I fear it may rain.'], note: 'This « ne » is not negative.' },
        { id: 'c2-avantquene', fr: 'avant qu’il ne', en: 'before he (formal)', ex: ['Partez avant qu’il ne soit trop tard.', 'Leave before it’s too late.'] },
        { id: 'c2-ainsi', fr: 'Ainsi', en: 'Thus / In this way', ex: ['Ainsi s’achève notre histoire.', 'Thus ends our story.'] }
      ],
      pattern: { name: 'Stylistic inversion', en: 'After certain adverbs at the start of a sentence (peut-être, sans doute, à peine, aussi), formal French inverts subject and verb: verb-subject with a hyphen (and -t- between vowels). Expletive « ne » after craindre que, avant que, à moins que adds formality, not negation.',
        slots: [['a', 'Adverb'], ['v', 'Verb'], ['s', '-subject'], ['r', 'Rest']],
        ex: [{ parts: [['Peut-être', 'a'], ['viendra', 'v'], ['-t-il', 's'], ['demain.', 'r']], en: 'Perhaps he will come tomorrow.' },
          { parts: [['Sans doute', 'a'], ['a', 'v'], ['-t-elle', 's'], ['raison.', 'r']], en: 'She is probably right.' }] },
      stacks: [
        { en: 'Perhaps he will understand.', tiles: ['Peut-être', 'comprendra-t-il.'], distract: ['il comprendra-t-il.'], why: 'Inversion after initial peut-être.' },
        { en: 'She is probably right.', tiles: ['Sans doute', 'a-t-elle', 'raison.'], why: '-t- between two vowels.' },
        { en: 'I fear that he may be late.', tiles: ['Je crains', 'qu’il ne', 'soit', 'en retard.'], why: 'craindre que + expletive ne + subjunctive.' },
        { en: 'Hardly had she left when it started to rain.', tiles: ['À peine', 'était-elle partie', 'qu’il', 'se mit à pleuvoir.'], why: 'À peine + inversion … que …' }
      ],
      dialogue: { with: 'mamiejo', lines: [
        { t: 'Comment rendre cette phrase plus littéraire : « Il viendra peut-être » ?', en: 'How do you make « Il viendra peut-être » more literary?', r: [['Peut-être viendra-t-il.', 1], ['Peut-être il viendra-t-il.', 0, 'Don’t repeat the subject: viendra-t-il.'], ['Peut-être viendra-il.', 0, 'Add -t- between two vowels: viendra-t-il.']] }
      ] },
      read: { title: 'Préface', text: 'À peine l’auteur avait-il terminé son manuscrit qu’il le jeta au feu. Sans doute craignait-il qu’on ne le comprenne mal. Peut-être aurait-il préféré le silence. Ainsi s’explique la rareté de ses œuvres.', qs: [
        { q: 'What did the author do just after finishing?', o: ['he threw the manuscript into the fire', 'he published it', 'he gave it to a friend'], a: 0, why: '« il le jeta au feu ».' },
        { q: 'Is « qu’on ne le comprenne mal » negative?', o: ['No, it is an expletive ne', 'Yes, it means no one understood', 'Yes, it is a double negative'], a: 0, why: 'After craindre que, « ne » is expletive.' }] },
      cloze: [
        { fr: 'Peut-être ___ raison.', o: ['a-t-il', 'il a-t-il', 'a-il'], a: 0, en: 'Perhaps he is right.', why: 'Inversion with -t-.' },
        { fr: 'Je crains qu’elle ___ parte trop tôt.', o: ['ne', 'pas', 'ne pas'], a: 0, en: 'I fear she may leave too early.', why: 'Expletive ne, no pas.' },
        { fr: 'À peine étions-nous sortis ___ l’orage éclata.', o: ['que', 'quand', 'lorsque'], a: 0, en: 'Hardly had we gone out when the storm broke.', why: 'À peine… que…' }
      ],
      speak: [['Say “She is probably right” formally.', 'Sans doute a-t-elle raison.'], ['Say “I fear it may rain” formally.', 'Je crains qu’il ne pleuve.'], ['Make “Il comprendra peut-être” literary.', 'Peut-être comprendra-t-il.']]
    },
    {
      id: 'c2l4', title: 'Autrement dit', mission: { fr: 'Reformule un texte compliqué pour la quatrième de couverture.', en: 'Rephrase a complex text for the back cover.' },
      canDo: 'I can rephrase precisely, using relative pronouns dont / lequel and reformulation markers.',
      chunks: [
        { id: 'c2-autrement', fr: 'Autrement dit', en: 'In other words', ex: ['Autrement dit, le livre est un succès.', 'In other words, the book is a success.'] },
        { id: 'c2-ensagit', fr: 'Il s’agit de', en: 'It is about / It concerns', ex: ['Il s’agit d’un roman historique.', 'It is a historical novel.'] },
        { id: 'c2-dont', fr: 'ce dont j’ai besoin', en: 'what I need', ex: ['Ce dont j’ai besoin, c’est d’un bon titre.', 'What I need is a good title.'], note: 'avoir besoin DE → dont.' },
        { id: 'c2-lequel', fr: 'la raison pour laquelle', en: 'the reason why', ex: ['C’est la raison pour laquelle j’ai choisi ce livre.', 'That is the reason why I chose this book.'] },
        { id: 'c2-enfait', fr: 'En d’autres termes', en: 'In other terms', ex: ['En d’autres termes, il faut couper.', 'In other terms, we need to cut.'] },
        { id: 'c2-cestadire', fr: 'c’est-à-dire', en: 'that is to say', ex: ['Le roman est court, c’est-à-dire deux cents pages.', 'The novel is short, that is to say two hundred pages.'] }
      ],
      pattern: { name: 'Precise relatives', en: 'Choose the relative pronoun from the verb’s construction: verbs with « de » (parler de, avoir besoin de) → dont; after a preposition (pour, avec, sans, dans) → lequel / laquelle / lesquels / lesquelles; subject → qui; direct object → que.',
        slots: [['n', 'Noun / ce'], ['p', 'Relative pronoun'], ['c', 'Clause']],
        ex: [{ parts: [['Le livre', 'n'], ['dont', 'p'], ['je parle', 'c'], ['est épuisé.', 'c']], en: 'The book I’m talking about is sold out.' },
          { parts: [['La raison', 'n'], ['pour laquelle', 'p'], ['je l’ai choisi', 'c'], ['est simple.', 'c']], en: 'The reason I chose it is simple.' }] },
      stacks: [
        { en: 'The author I’m talking about is Canadian.', tiles: ['L’auteur', 'dont', 'je parle', 'est canadien.'], distract: ['que'], why: 'parler DE → dont.' },
        { en: 'What I need is time.', tiles: ['Ce dont', 'j’ai besoin,', 'c’est', 'du temps.'], why: 'avoir besoin de → ce dont.' },
        { en: 'The pen with which I write is old.', tiles: ['Le stylo', 'avec lequel', 'j’écris', 'est vieux.'], why: 'Preposition + lequel (masculine singular).' },
        { en: 'In other words, it’s a love story.', tiles: ['Autrement dit,', 'il s’agit', 'd’une histoire', 'd’amour.'], why: 'Reformulation marker + il s’agit de.' }
      ],
      dialogue: { with: 'lila', lines: [
        { t: 'Le résumé est trop long. Tu peux le dire plus simplement ?', en: 'The summary is too long. Can you say it more simply?', r: [['Autrement dit, il s’agit d’une femme qui retrouve sa sœur.', 1], ['Autrement dit, il s’agit une femme que retrouve sa sœur.', 0, 'il s’agit DE; subject → qui.'], ['En d’autres termes que c’est une femme.', 0, 'Broken structure.']] }
      ] },
      read: { title: 'Quatrième de couverture', text: 'Il s’agit d’un roman dont on parle beaucoup cette année. L’héroïne, à laquelle les lecteurs s’attachent immédiatement, cherche la maison dans laquelle elle est née. Autrement dit, c’est une quête des origines.', qs: [
        { q: 'What is the heroine looking for?', o: ['the house where she was born', 'her lost sister', 'a publisher'], a: 0, why: '« la maison dans laquelle elle est née ».' },
        { q: 'Why « à laquelle »?', o: ['s’attacher À quelqu’un, feminine', 'parler DE quelqu’un', 'it is the subject'], a: 0, why: 's’attacher à + héroïne (f) → à laquelle.' }] },
      cloze: [
        { fr: 'C’est le film ___ je t’ai parlé.', o: ['dont', 'que', 'lequel'], a: 0, en: 'It’s the film I told you about.', why: 'parler de → dont.' },
        { fr: 'La table sur ___ j’écris est en bois.', o: ['laquelle', 'lequel', 'dont'], a: 0, en: 'The table I write on is wooden.', why: 'Preposition + feminine → laquelle.' },
        { fr: '___, il faut tout réécrire.', o: ['Autrement dit', 'Dont', 'Laquelle'], a: 0, en: 'In other words, everything must be rewritten.', why: 'Reformulation marker.' }
      ],
      speak: [['Rephrase with “autrement dit”.', 'Autrement dit, le projet est terminé.'], ['Say what you need, using “ce dont”.', 'Ce dont j’ai besoin, c’est d’un café.'], ['Explain the reason why, using “la raison pour laquelle”.', 'C’est la raison pour laquelle je suis venu.']]
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
