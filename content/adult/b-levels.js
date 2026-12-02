/* MON PARCOURS — levels B1 and B2. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const AD = ARA.adult;

  AD.addLevel({ id: 'B1', place: 'bureau', title: 'Le bureau', en: 'Intermediate: tell stories, give opinions, imagine, and write a clear email.' }, [
    {
      id: 'b1l1', title: 'Quand j’étais petit…', mission: { fr: 'Raconte un souvenir à tes collègues pendant la pause.', en: 'Tell your colleagues a memory during the break.' },
      canDo: 'I can tell a story in the past, separating background (imparfait) from events (passé composé).',
      chunks: [
        { id: 'b1-quandjetais', fr: 'Quand j’étais petit', en: 'When I was little', ex: ['Quand j’étais petit, j’habitais à la campagne.', 'When I was little, I lived in the countryside.'], note: 'A woman says « petite ».' },
        { id: 'b1-dhabitude', fr: 'd’habitude', en: 'usually', ex: ['D’habitude, je prenais le bus.', 'Usually I took the bus.'] },
        { id: 'b1-toutacoup', fr: 'tout à coup', en: 'suddenly', ex: ['Tout à coup, il a commencé à pleuvoir.', 'Suddenly it started to rain.'] },
        { id: 'b1-pendantque', fr: 'pendant que', en: 'while', ex: ['Pendant que je lisais, le téléphone a sonné.', 'While I was reading, the phone rang.'] },
        { id: 'b1-cestpourca', fr: 'c’est pour ça que', en: 'that’s why', ex: ['C’est pour ça que j’aime la mer.', 'That’s why I love the sea.'] },
        { id: 'b1-ilfaisait', fr: 'il faisait beau', en: 'the weather was nice', ex: ['Il faisait beau et nous étions au jardin.', 'The weather was nice and we were in the garden.'] }
      ],
      pattern: { name: 'Background + event', en: 'Imparfait paints the scene (what was going on, habits, weather, feelings). Passé composé moves the story (what happened). Markers help: d’habitude / pendant que → imparfait; tout à coup / un jour → passé composé.',
        slots: [['b', 'Background (imparfait)'], ['m', 'Marker'], ['e', 'Event (passé composé)']],
        ex: [{ parts: [['Je lisais dans le jardin', 'b'], ['quand', 'm'], ['le téléphone a sonné.', 'e']], en: 'I was reading in the garden when the phone rang.' },
          { parts: [['Il faisait beau.', 'b'], ['Tout à coup,', 'm'], ['il a commencé à pleuvoir.', 'e']], en: 'The weather was nice. Suddenly it started to rain.' }] },
      stacks: [
        { en: 'When I was little, I lived in the countryside.', tiles: ['Quand j’étais petit,', 'j’habitais', 'à la campagne.'], distract: ['j’ai habité'], why: 'A long-lasting situation → imparfait.' },
        { en: 'While I was reading, the phone rang.', tiles: ['Pendant que', 'je lisais,', 'le téléphone', 'a sonné.'], why: 'Ongoing action (imparfait) interrupted by an event (passé composé).' },
        { en: 'Suddenly, the cat jumped onto the table.', tiles: ['Tout à coup,', 'le chat', 'a sauté', 'sur la table.'], distract: ['sautait'], why: '« tout à coup » → a single event → passé composé.' },
        { en: 'Usually we ate at noon; that’s why I was hungry.', tiles: ['D’habitude,', 'nous mangions', 'à midi ;', 'c’est pour ça que', 'j’avais faim.'], why: 'Habit and states → imparfait.' }
      ],
      dialogue: { with: 'lila', lines: [
        { t: 'Tu as toujours aimé la mer ?', en: 'Have you always loved the sea?', r: [['Oui ! Quand j’étais petit, j’allais à la plage tous les étés.', 1], ['Oui ! Quand j’ai été petit, je suis allé à la plage tous les étés.', 0, 'Childhood and repeated habits → imparfait (j’étais, j’allais).'], ['Oui ! Je vais à la plage quand j’étais petit.', 0, 'Tense mismatch: present + past.']] },
        { t: 'Et un souvenir précis ?', en: 'And a specific memory?', r: [['Un jour, il faisait beau et tout à coup j’ai vu un dauphin !', 1], ['Un jour, il a fait beau et tout à coup je voyais un dauphin.', 0, 'Swap them: weather = background (faisait); seeing it once = event (j’ai vu).'], ['Un jour, je vois un dauphin.', 0, 'A past story needs past tenses.']] }
      ] },
      read: { title: 'Un souvenir', text: 'Quand j’avais dix ans, j’habitais près d’une gare. D’habitude, je regardais les trains depuis ma fenêtre. Un soir, pendant que je faisais mes devoirs, un train s’est arrêté devant la maison. Un monsieur est descendu et il m’a fait un signe. C’est pour ça que j’adore les trains.', qs: [
        { q: 'Which verbs show habits or background?', o: ['avais, habitais, regardais, faisais', 's’est arrêté, est descendu, a fait', 'adore'], a: 0, why: 'Imparfait = background and habits.' },
        { q: 'Why does the writer love trains?', o: ['because of a memory from childhood', 'because they work at the station', 'because trains are fast'], a: 0, why: '« C’est pour ça que » links back to the story.' }] },
      cloze: [
        { fr: 'Il ___ froid quand nous sommes partis.', o: ['faisait', 'a fait', 'fait'], a: 0, en: 'It was cold when we left.', why: 'Weather as background → imparfait.' },
        { fr: 'Pendant que je cuisinais, Sami ___.', o: ['est arrivé', 'arrivait', 'arrive'], a: 0, en: 'While I was cooking, Sami arrived.', why: 'The interrupting event → passé composé.' },
        { fr: '___, je me levais à sept heures.', o: ['D’habitude', 'Tout à coup', 'Un jour'], a: 0, en: 'Usually, I got up at seven.', why: 'A habit marker goes with the imparfait.' }
      ],
      speak: [['Describe where you lived as a child.', 'Quand j’étais petit, j’habitais à Chicago.'], ['Tell one surprising event with “tout à coup”.', 'Tout à coup, le chien a sauté dans la piscine !'], ['Explain why you like something, using “c’est pour ça que”.', 'Ma grand-mère cuisinait bien, c’est pour ça que j’aime cuisiner.']]
    },
    {
      id: 'b1l2', title: 'À mon avis…', mission: { fr: 'Donne ton avis en réunion sans vexer personne.', en: 'Give your opinion in a meeting without offending anyone.' },
      canDo: 'I can give, justify and nuance an opinion, agree and disagree politely.',
      chunks: [
        { id: 'b1-amonavis', fr: 'À mon avis', en: 'In my opinion', ex: ['À mon avis, c’est une bonne idée.', 'In my opinion, it’s a good idea.'] },
        { id: 'b1-jepenseque', fr: 'Je pense que', en: 'I think that', ex: ['Je pense que nous avons besoin de temps.', 'I think we need time.'] },
        { id: 'b1-pasdaccord', fr: 'Je ne suis pas d’accord', en: 'I don’t agree', ex: ['Je ne suis pas tout à fait d’accord.', 'I don’t quite agree.'] },
        { id: 'b1-parcontre', fr: 'par contre', en: 'on the other hand / however', ex: ['Le projet est bon. Par contre, il est cher.', 'The project is good. However, it’s expensive.'] },
        { id: 'b1-cestvraimais', fr: 'C’est vrai, mais', en: 'That’s true, but', ex: ['C’est vrai, mais il faut réfléchir.', 'That’s true, but we need to think about it.'] },
        { id: 'b1-parceque', fr: 'parce que', en: 'because', ex: ['Je préfère mardi parce que je suis libre.', 'I prefer Tuesday because I’m free.'] }
      ],
      pattern: { name: 'The opinion stack', en: 'Opinion opener + claim + reason (parce que) + contrast (par contre / mais). Softeners like « tout à fait » or « un peu » make disagreement polite.',
        slots: [['o', 'Opener'], ['c', 'Claim'], ['r', 'Reason'], ['x', 'Contrast']],
        ex: [{ parts: [['À mon avis,', 'o'], ['c’est une bonne idée', 'c'], ['parce que c’est simple.', 'r'], ['Par contre, c’est cher.', 'x']], en: 'In my opinion it’s a good idea because it’s simple. However, it’s expensive.' }] },
      stacks: [
        { en: 'In my opinion, it’s a good idea.', tiles: ['À mon avis,', 'c’est', 'une bonne idée.'], why: 'Opener, then the claim.' },
        { en: 'I think we need more time.', tiles: ['Je pense que', 'nous avons besoin', 'de plus de temps.'], why: '« penser que » + indicative.' },
        { en: 'That’s true, but it’s too expensive.', tiles: ['C’est vrai,', 'mais', 'c’est', 'trop cher.'], why: 'Agree first, then contrast.' },
        { en: 'I don’t quite agree because it’s risky.', tiles: ['Je ne suis pas', 'tout à fait', 'd’accord', 'parce que', 'c’est risqué.'], why: 'The softener sits inside the negation.' }
      ],
      dialogue: { with: 'karim', lines: [
        { t: 'Je propose de commencer le projet lundi. Qu’est-ce que vous en pensez ?', en: 'I suggest starting the project on Monday. What do you think?', r: [['À mon avis, c’est un peu tôt parce que l’équipe n’est pas prête.', 1], ['À mon avis que c’est tôt.', 0, '« À mon avis » is not followed by « que ».'], ['Je pense que c’est tôt parce que.', 0, 'A reason must follow « parce que ».']] },
        { t: 'C’est vrai. Mardi, alors ?', en: 'True. Tuesday, then?', r: [['D’accord pour mardi. Par contre, je préfère l’après-midi.', 1], ['Je ne suis pas d’accord pour d’accord.', 0, 'Confusing.'], ['Par contre mardi.', 0, 'Incomplete.']] }
      ] },
      read: { title: 'Un e-mail interne', text: 'Bonjour à tous, je pense que la nouvelle salle est très pratique. Par contre, elle est souvent trop bruyante. À mon avis, nous pourrions réserver la petite salle pour les appels. Qu’en pensez-vous ?', qs: [
        { q: 'What is the problem with the new room?', o: ['it is often too noisy', 'it is too small', 'it is expensive'], a: 0, why: '« Par contre, elle est souvent trop bruyante ».' },
        { q: 'What does the writer suggest?', o: ['booking the small room for calls', 'closing the new room', 'buying headphones'], a: 0, why: '« nous pourrions réserver la petite salle pour les appels ».' }] },
      cloze: [
        { fr: '___ mon avis, c’est trop tard.', o: ['À', 'De', 'Pour'], a: 0, en: 'In my opinion, it’s too late.', why: 'Fixed chunk: à mon avis.' },
        { fr: 'Le plan est bon. ___, il est long.', o: ['Par contre', 'Parce que', 'C’est pour ça que'], a: 0, en: 'The plan is good. However, it’s long.', why: 'Contrast → par contre.' },
        { fr: 'Je ne suis pas ___ d’accord.', o: ['tout à fait', 'tout à coup', 'd’habitude'], a: 0, en: 'I don’t quite agree.', why: '« pas tout à fait » = not quite.' }
      ],
      speak: [['Give your opinion about remote work with a reason.', 'À mon avis, le télétravail est pratique parce que je gagne du temps.'], ['Agree partly, then contrast.', 'C’est vrai, mais par contre on se voit moins.'], ['Disagree politely.', 'Je ne suis pas tout à fait d’accord.']]
    },
    {
      id: 'b1l3', title: 'Si j’avais le temps…', mission: { fr: 'Imagine avec ton équipe ce que vous feriez avec un jour libre.', en: 'Imagine with your team what you would do with a free day.' },
      canDo: 'I can imagine situations, give advice and make polite requests with the conditional.',
      chunks: [
        { id: 'b1-sijavais', fr: 'Si j’avais', en: 'If I had', ex: ['Si j’avais le temps, je voyagerais.', 'If I had the time, I would travel.'] },
        { id: 'b1-jeferais', fr: 'je ferais', en: 'I would do / make', ex: ['Je ferais une longue promenade.', 'I would take a long walk.'] },
        { id: 'b1-ceserait', fr: 'ce serait', en: 'it would be', ex: ['Ce serait génial !', 'That would be great!'] },
        { id: 'b1-tudevrais', fr: 'tu devrais', en: 'you should', ex: ['Tu devrais te reposer.', 'You should rest.'] },
        { id: 'b1-pourriezvous', fr: 'Pourriez-vous', en: 'Could you (polite)', ex: ['Pourriez-vous m’aider ?', 'Could you help me?'] },
        { id: 'b1-voudraisbien', fr: 'je voudrais bien', en: 'I’d really like (to)', ex: ['Je voudrais bien venir.', 'I’d really like to come.'] }
      ],
      pattern: { name: 'The “if” stack', en: 'Si + imparfait, then the result in the conditional (future stem + -ais endings). Never put the conditional right after « si ». The two halves can swap places: Je voyagerais si j’avais le temps.',
        slots: [['s', 'Si + imparfait'], ['r', 'Result (conditional)']],
        ex: [{ parts: [['Si j’avais le temps,', 's'], ['je voyagerais.', 'r']], en: 'If I had the time, I would travel.' },
          { parts: [['Si nous étions riches,', 's'], ['nous achèterions une maison.', 'r']], en: 'If we were rich, we would buy a house.' }] },
      stacks: [
        { en: 'If I had the time, I would read more.', tiles: ['Si j’avais', 'le temps,', 'je lirais', 'plus.'], distract: ['j’aurais'], why: 'si + imparfait → conditional.' },
        { en: 'That would be great!', tiles: ['Ce', 'serait', 'génial !'], why: 'être → ser- + -ait.' },
        { en: 'You should rest.', tiles: ['Tu', 'devrais', 'te reposer.'], why: 'devoir in the conditional = should.' },
        { en: 'Could you send me the file, please?', tiles: ['Pourriez-vous', 'm’envoyer', 'le fichier,', 's’il vous plaît ?'], why: 'Polite request: conditional + infinitive.' }
      ],
      dialogue: { with: 'leo', lines: [
        { t: 'Si tu avais un jour libre demain, qu’est-ce que tu ferais ?', en: 'If you had a free day tomorrow, what would you do?', r: [['Je ferais une longue promenade au parc.', 1], ['Si je ferais une promenade.', 0, 'No conditional after si; and this answers nothing.'], ['Je fais une promenade si j’avais le temps.', 0, 'Mismatch: use je ferais with si j’avais.']] },
        { t: 'Moi, je suis fatigué en ce moment…', en: 'Me, I’m tired at the moment…', r: [['Tu devrais te reposer ce week-end.', 1], ['Tu dois te reposer si tu serais fatigué.', 0, 'No conditional after si.'], ['Tu devrais reposer.', 0, 'The verb is reflexive: te reposer.']] }
      ] },
      read: { title: 'Le sondage du bureau', text: 'Question : si vous pouviez changer une chose au bureau, qu’est-ce que vous changeriez ? Sami : J’installerais des plantes. Inès : Nous aurions une vraie cuisine. Léo : Ce serait bien d’avoir une salle calme.', qs: [
        { q: 'What would Sami do?', o: ['install plants', 'build a kitchen', 'create a quiet room'], a: 0, why: '« J’installerais des plantes ».' },
        { q: 'Which form is « changeriez »?', o: ['conditional', 'future', 'imperfect'], a: 0, why: 'Future stem changer- + imperfect ending -iez = conditional.' }] },
      cloze: [
        { fr: 'Si j’___ une voiture, je partirais.', o: ['avais', 'aurais', 'ai'], a: 0, en: 'If I had a car, I would leave.', why: 'si + imparfait.' },
        { fr: 'Ce ___ parfait !', o: ['serait', 'sera', 'était'], a: 0, en: 'That would be perfect!', why: 'Conditional of être.' },
        { fr: '___-vous fermer la porte ?', o: ['Pourriez', 'Pouvriez', 'Pourrez'], a: 0, en: 'Could you close the door?', why: 'pouvoir → pourr- + -iez.' }
      ],
      speak: [['Say what you would do if you had a million.', 'Si j’avais un million, je voyagerais partout.'], ['Give advice to a tired friend.', 'Tu devrais dormir plus.'], ['Ask politely for help.', 'Pourriez-vous m’aider, s’il vous plaît ?']]
    },
    {
      id: 'b1l4', title: 'Je vous écris pour…', mission: { fr: 'Écris un e-mail professionnel au service client.', en: 'Write a professional email to customer service.' },
      canDo: 'I can write a short formal email with a clear purpose, request and closing.',
      chunks: [
        { id: 'b1-madame', fr: 'Madame, Monsieur,', en: 'Dear Sir or Madam,', ex: ['Madame, Monsieur, je vous écris au sujet de ma commande.', 'Dear Sir or Madam, I am writing about my order.'] },
        { id: 'b1-ecrispour', fr: 'je vous écris pour', en: 'I am writing to', ex: ['Je vous écris pour demander un remboursement.', 'I am writing to ask for a refund.'] },
        { id: 'b1-ausujet', fr: 'au sujet de', en: 'about / regarding', ex: ['au sujet de la facture', 'regarding the invoice'] },
        { id: 'b1-remercie', fr: 'Je vous remercie de', en: 'Thank you for (formal)', ex: ['Je vous remercie de votre réponse.', 'Thank you for your reply.'] },
        { id: 'b1-attente', fr: 'Dans l’attente de votre réponse,', en: 'Looking forward to your reply,', ex: ['Dans l’attente de votre réponse, je vous prie d’agréer mes salutations.', 'Looking forward to your reply, yours faithfully.'] },
        { id: 'b1-cordialement', fr: 'Cordialement', en: 'Kind regards', ex: ['Cordialement, Sam Martin', 'Kind regards, Sam Martin'] }
      ],
      pattern: { name: 'The email stack', en: 'Formal French emails are built from fixed blocks: greeting → purpose (je vous écris pour + infinitive) → details (au sujet de…) → request (pourriez-vous…) → thanks → closing. Use « vous » throughout.',
        slots: [['g', 'Greeting'], ['p', 'Purpose'], ['d', 'Details'], ['r', 'Request'], ['c', 'Closing']],
        ex: [{ parts: [['Madame, Monsieur,', 'g'], ['je vous écris pour signaler un problème', 'p'], ['au sujet de ma commande.', 'd'], ['Pourriez-vous me répondre rapidement ?', 'r'], ['Cordialement,', 'c']], en: 'Dear Sir or Madam, I am writing to report a problem regarding my order. Could you reply quickly? Kind regards,' }] },
      stacks: [
        { en: 'I am writing to ask for information.', tiles: ['Je vous écris', 'pour', 'demander', 'des informations.'], why: 'pour + infinitive gives the purpose.' },
        { en: 'regarding my order', tiles: ['au sujet de', 'ma commande'], why: 'Fixed formal chunk.' },
        { en: 'Thank you for your quick reply.', tiles: ['Je vous remercie', 'de', 'votre réponse', 'rapide.'], why: 'remercier de + noun.' },
        { en: 'Could you send me a new invoice?', tiles: ['Pourriez-vous', 'm’envoyer', 'une nouvelle facture ?'], why: 'Pronoun « m’ » before the infinitive.' }
      ],
      dialogue: { with: 'lila', lines: [
        { t: '(Réponse du magasin) Bonjour, pouvez-vous préciser le numéro de votre commande ?', en: 'Hello, can you specify your order number?', r: [['Bonjour, il s’agit de la commande numéro 4521. Je vous remercie de votre aide.', 1], ['Salut, c’est la 4521, merci !', 0, 'Too informal for a customer-service email.'], ['Je vous écris pour la 4521.', 0, 'Incomplete and repeats the opening block.']] }
      ] },
      read: { title: 'Un e-mail', text: 'Madame, Monsieur, je vous écris au sujet de la facture reçue le 3 mars. Le montant ne correspond pas à ma commande. Pourriez-vous vérifier et m’envoyer une facture corrigée ? Je vous remercie de votre attention. Cordialement, Sam Martin', qs: [
        { q: 'What is the problem?', o: ['the amount doesn’t match the order', 'the order never arrived', 'the invoice is late'], a: 0, why: '« Le montant ne correspond pas à ma commande ».' },
        { q: 'What does Sam ask for?', o: ['a corrected invoice', 'a refund', 'a phone call'], a: 0, why: '« m’envoyer une facture corrigée ».' }] },
      cloze: [
        { fr: 'Je vous écris ___ annuler ma réservation.', o: ['pour', 'de', 'au sujet'], a: 0, en: 'I am writing to cancel my booking.', why: 'Purpose → pour + infinitive.' },
        { fr: 'Je vous remercie ___ votre aide.', o: ['de', 'pour de', 'à'], a: 0, en: 'Thank you for your help.', why: 'remercier de.' },
        { fr: '___, Sam Martin', o: ['Cordialement', 'Bisous', 'Salut'], a: 0, en: 'Kind regards, Sam Martin', why: 'Formal closing.' }
      ],
      speak: [['Say the opening of a formal email about a delivery.', 'Madame, Monsieur, je vous écris au sujet de ma livraison.'], ['Ask politely for a refund.', 'Pourriez-vous me rembourser, s’il vous plaît ?'], ['Close the email.', 'Je vous remercie de votre réponse. Cordialement.']]
    }
  ]);

  AD.addLevel({ id: 'B2', place: 'mediatheque', title: 'La médiathèque', en: 'Upper-intermediate: subjunctive triggers, y / en, arguments and reported speech.' }, [
    {
      id: 'b2l1', title: 'Il faut que…', mission: { fr: 'Prépare l’atelier de la médiathèque : qui doit faire quoi ?', en: 'Organise the library workshop: who has to do what?' },
      canDo: 'I can express necessity, wishes and purpose with the subjunctive.',
      chunks: [
        { id: 'b2-ilfautque', fr: 'Il faut que', en: 'It is necessary that / … has to', ex: ['Il faut que tu viennes à neuf heures.', 'You have to come at nine.'] },
        { id: 'b2-jeveuxque', fr: 'Je veux que', en: 'I want (someone) to', ex: ['Je veux que vous lisiez ce texte.', 'I want you to read this text.'] },
        { id: 'b2-pourque', fr: 'pour que', en: 'so that', ex: ['Je parle lentement pour que tout le monde comprenne.', 'I speak slowly so that everyone understands.'] },
        { id: 'b2-bienque', fr: 'bien que', en: 'although', ex: ['Bien qu’il soit tard, nous continuons.', 'Although it’s late, we carry on.'] },
        { id: 'b2-avantque', fr: 'avant que', en: 'before (+ subject)', ex: ['Range la salle avant que le public arrive.', 'Tidy the room before the audience arrives.'] },
        { id: 'b2-jesuiscontent', fr: 'je suis content que', en: 'I’m glad that', ex: ['Je suis content que tu sois là.', 'I’m glad you’re here.'] }
      ],
      pattern: { name: 'Trigger + que + new subject + subjunctive', en: 'Certain openers (necessity, will, emotion, purpose, concession) trigger the subjunctive — but only when the subject changes. Same subject → infinitive: Je veux partir / Je veux que tu partes.',
        slots: [['t', 'Trigger'], ['q', 'que'], ['s', 'New subject'], ['v', 'Subjunctive verb'], ['r', 'Rest']],
        ex: [{ parts: [['Il faut', 't'], ['que', 'q'], ['tu', 's'], ['viennes', 'v'], ['à neuf heures.', 'r']], en: 'You have to come at nine.' },
          { parts: [['Je parle lentement pour', 't'], ['que', 'q'], ['tout le monde', 's'], ['comprenne.', 'v']], en: 'I speak slowly so that everyone understands.' }] },
      stacks: [
        { en: 'You have to finish the posters.', tiles: ['Il faut', 'que', 'tu', 'finisses', 'les affiches.'], distract: ['finis'], why: 'il faut que → subjunctive (finisses).' },
        { en: 'I want you to be on time.', tiles: ['Je veux', 'que', 'vous', 'soyez', 'à l’heure.'], why: 'être → soyez in the subjunctive.' },
        { en: 'Although it is raining, we are going out.', tiles: ['Bien qu’', 'il', 'pleuve,', 'nous sortons.'], why: 'bien que → subjunctive (pleuve).' },
        { en: 'I want to leave.', tiles: ['Je veux', 'partir.'], distract: ['que je parte.'], why: 'Same subject → infinitive, not que + subjunctive.' }
      ],
      dialogue: { with: 'mamiejo', lines: [
        { t: 'L’atelier commence à dix heures. Qu’est-ce qu’il faut préparer ?', en: 'The workshop starts at ten. What needs preparing?', r: [['Il faut que nous installions les chaises avant que le public arrive.', 1], ['Il faut que nous installons les chaises.', 0, 'Subjunctive needed: installions.'], ['Il faut installer que nous les chaises.', 0, 'Word order is broken.']] },
        { t: 'Et Sami ?', en: 'And Sami?', r: [['Je voudrais qu’il fasse les affiches.', 1], ['Je voudrais qu’il fait les affiches.', 0, 'faire → fasse in the subjunctive.'], ['Je voudrais lui faire les affiches.', 0, 'That means you would make the posters for him.']] }
      ] },
      read: { title: 'Consignes pour les bénévoles', text: 'Pour que l’atelier se passe bien, il faut que chaque bénévole arrive un quart d’heure en avance. Bien que la salle soit grande, nous voulons que les enfants restent près des tables. Il est important que personne ne parte avant que les parents soient là.', qs: [
        { q: 'When should volunteers arrive?', o: ['15 minutes early', 'at the start', 'when the parents arrive'], a: 0, why: '« un quart d’heure en avance ».' },
        { q: 'Why is « soit » used after « bien que »?', o: ['bien que always takes the subjunctive', 'it is the future', 'the room is plural'], a: 0, why: 'Concession with bien que → subjunctive.' }] },
      cloze: [
        { fr: 'Il faut que tu ___ patient.', o: ['sois', 'es', 'seras'], a: 0, en: 'You have to be patient.', why: 'être → sois.' },
        { fr: 'Je parle fort pour que vous m’___.', o: ['entendiez', 'entendez', 'entendrez'], a: 0, en: 'I speak loudly so that you hear me.', why: 'pour que → subjunctive.' },
        { fr: 'J’espère que tu ___ demain.', o: ['viendras', 'viennes', 'venais'], a: 0, en: 'I hope you’ll come tomorrow.', why: 'espérer que is NOT a trigger → indicative.' }
      ],
      speak: [['Tell a colleague what they have to do today.', 'Il faut que tu appelles le client ce matin.'], ['Say you’re glad your friend is here.', 'Je suis content que tu sois là.'], ['Use “bien que” about the weather.', 'Bien qu’il fasse froid, on va au parc.']]
    },
    {
      id: 'b2l2', title: 'J’y vais, j’en ai deux', mission: { fr: 'Range la réserve de la médiathèque en parlant vite et bien.', en: 'Sort the library storeroom, speaking quickly and naturally.' },
      canDo: 'I can use y and en and stack several pronouns in the right order.',
      chunks: [
        { id: 'b2-jyvais', fr: 'J’y vais', en: 'I’m going (there) / I’m off', ex: ['La réserve ? J’y vais.', 'The storeroom? I’m going there.'] },
        { id: 'b2-jenai', fr: 'j’en ai deux', en: 'I have two (of them)', ex: ['Des stylos ? J’en ai deux.', 'Pens? I have two.'] },
        { id: 'b2-ilyena', fr: 'il y en a', en: 'there is/are some', ex: ['Des chaises ? Il y en a dix.', 'Chairs? There are ten.'] },
        { id: 'b2-menoccupe', fr: 'je m’en occupe', en: 'I’ll take care of it', ex: ['Les affiches ? Je m’en occupe.', 'The posters? I’ll take care of it.'] },
        { id: 'b2-tenfais', fr: 'Ne t’en fais pas', en: 'Don’t worry', ex: ['Ne t’en fais pas, on a le temps.', 'Don’t worry, we have time.'] },
        { id: 'b2-donnelemoi', fr: 'Donne-le-moi', en: 'Give it to me', ex: ['Le carton ? Donne-le-moi.', 'The box? Give it to me.'] }
      ],
      pattern: { name: 'The pronoun queue', en: 'When several pronouns stack before the verb, they queue in this order: me/te/se/nous/vous → le/la/les → lui/leur → y → en. « y » replaces à + place/thing; « en » replaces de + noun or a quantity. In affirmative commands they go after the verb: Donne-le-moi.',
        slots: [['a', 'me / te / se / nous / vous'], ['b', 'le / la / les'], ['c', 'lui / leur'], ['d', 'y'], ['e', 'en'], ['v', 'Verb']],
        ex: [{ parts: [['Je', 'v'], ['te', 'a'], ['le', 'b'], ['donne.', 'v']], en: 'I give it to you.' },
          { parts: [['Je', 'v'], ['lui', 'c'], ['en', 'e'], ['parle.', 'v']], en: 'I talk to him about it.' },
          { parts: [['Il', 'v'], ['y', 'd'], ['en', 'e'], ['a', 'v'], ['trois.', 'v']], en: 'There are three of them.' }] },
      stacks: [
        { en: 'Books? I have ten (of them).', tiles: ['Des livres ?', 'J’en', 'ai', 'dix.'], why: 'en replaces « des livres » with a quantity.' },
        { en: 'I give it to you.', tiles: ['Je', 'te', 'le', 'donne.'], distract: ['lui'], why: 'te before le.' },
        { en: 'I talk to her about it.', tiles: ['Je', 'lui', 'en', 'parle.'], why: 'lui before en.' },
        { en: 'The box? Give it to me.', tiles: ['Le carton ?', 'Donne-le-moi.'], distract: ['Me le donne.'], why: 'Affirmative command → after the verb, with hyphens.' }
      ],
      dialogue: { with: 'leo', lines: [
        { t: 'Il nous faut des cartons. Tu en as ?', en: 'We need boxes. Do you have any?', r: [['Oui, j’en ai trois. Je te les apporte.', 1], ['Oui, j’ai en trois.', 0, 'en goes before the verb: j’en ai.'], ['Oui, je les te apporte.', 0, 'Order: te before les.']] },
        { t: 'Super. Et tu peux aller à la réserve ?', en: 'Great. And can you go to the storeroom?', r: [['J’y vais tout de suite !', 1], ['Je vais y tout de suite.', 0, 'y goes before the conjugated verb here: j’y vais.'], ['J’en vais.', 0, '« en » does not replace a place you go to.']] }
      ] },
      read: { title: 'Message de Léo', text: 'J’ai trouvé les cartons dans la réserve. Il y en a six. J’en garde deux pour les livres anciens et je te donne les autres. Les clés ? Je les ai laissées à Mamie Jo ; demande-les-lui.', qs: [
        { q: 'How many boxes does Léo give away?', o: ['four', 'two', 'six'], a: 0, why: 'Six boxes, he keeps two.' },
        { q: 'In « demande-les-lui », what is « les »?', o: ['the keys', 'the boxes', 'the books'], a: 0, why: 'les = les clés; lui = Mamie Jo.' }] },
      cloze: [
        { fr: 'Des chaises ? Il y ___ a vingt.', o: ['en', 'y', 'les'], a: 0, en: 'Chairs? There are twenty.', why: 'Quantity → en.' },
        { fr: 'Le livre ? Je ___ donne demain.', o: ['te le', 'le te', 'lui te'], a: 0, en: 'The book? I’ll give it to you tomorrow.', why: 'te before le.' },
        { fr: 'Paris ? J’___ vais en juin.', o: ['y', 'en', 'le'], a: 0, en: 'Paris? I’m going there in June.', why: 'à + place → y.' }
      ],
      speak: [['Your friend asks for coffee: say you have some and will bring it to them.', 'Du café ? J’en ai, je te l’apporte.'], ['Reassure someone.', 'Ne t’en fais pas, je m’en occupe.'], ['Ask someone to give you the keys.', 'Les clés ? Donne-les-moi, s’il te plaît.']]
    },
    {
      id: 'b2l3', title: 'D’un côté… de l’autre', mission: { fr: 'Anime un débat : faut-il interdire les téléphones à la médiathèque ?', en: 'Lead a debate: should phones be banned in the library?' },
      canDo: 'I can build a balanced argument with concessions, contrasts and a conclusion.',
      chunks: [
        { id: 'b2-duncote', fr: 'D’un côté', en: 'On the one hand', ex: ['D’un côté, les téléphones sont utiles.', 'On the one hand, phones are useful.'] },
        { id: 'b2-delautre', fr: 'de l’autre', en: 'on the other (hand)', ex: ['De l’autre, ils font du bruit.', 'On the other, they make noise.'] },
        { id: 'b2-enrevanche', fr: 'En revanche', en: 'On the other hand / By contrast', ex: ['En revanche, la salle d’étude doit rester calme.', 'By contrast, the study room must stay quiet.'] },
        { id: 'b2-ilestvrai', fr: 'Il est vrai que', en: 'It is true that', ex: ['Il est vrai que c’est pratique.', 'It is true that it’s convenient.'] },
        { id: 'b2-cependant', fr: 'cependant', en: 'however', ex: ['C’est utile ; cependant, c’est bruyant.', 'It’s useful; however, it’s noisy.'] },
        { id: 'b2-enconclusion', fr: 'En conclusion', en: 'In conclusion', ex: ['En conclusion, il faut une règle simple.', 'In conclusion, we need a simple rule.'] }
      ],
      pattern: { name: 'The argument stack', en: 'Concede (il est vrai que / d’un côté) → contrast (de l’autre / cependant / en revanche) → conclude (en conclusion / c’est pourquoi). Each connector opens a new block; keep each block one clear idea.',
        slots: [['c', 'Concession'], ['x', 'Contrast'], ['z', 'Conclusion']],
        ex: [{ parts: [['Il est vrai que les téléphones sont utiles ;', 'c'], ['cependant, ils dérangent les lecteurs.', 'x'], ['En conclusion, il faut une zone silencieuse.', 'z']], en: 'It is true that phones are useful; however, they disturb readers. In conclusion, we need a quiet zone.' }] },
      stacks: [
        { en: 'On the one hand, it’s practical; on the other, it’s noisy.', tiles: ['D’un côté,', 'c’est pratique ;', 'de l’autre,', 'c’est bruyant.'], why: 'Paired connectors frame the two sides.' },
        { en: 'It is true that it costs a lot.', tiles: ['Il est vrai que', 'cela', 'coûte', 'cher.'], why: 'il est vrai que + indicative.' },
        { en: 'However, the children love it.', tiles: ['Cependant,', 'les enfants', 'adorent', 'ça.'], why: 'Contrast connector first.' },
        { en: 'In conclusion, we need a clear rule.', tiles: ['En conclusion,', 'il nous faut', 'une règle', 'claire.'], why: 'Conclusion block.' }
      ],
      dialogue: { with: 'karim', lines: [
        { t: 'Moi, je pense qu’il faut interdire les téléphones. Point final.', en: 'I think phones should be banned. Full stop.', r: [['Il est vrai qu’ils sont bruyants ; cependant, ils servent aussi à chercher des livres.', 1], ['Cependant, il est vrai que, d’un côté.', 0, 'Connectors without content.'], ['Non.', 0, 'Too abrupt for a debate.']] }
      ] },
      read: { title: 'Le règlement', text: 'D’un côté, la médiathèque veut accueillir tout le monde, y compris les étudiants qui travaillent sur leur téléphone. De l’autre, de nombreux lecteurs se plaignent du bruit. C’est pourquoi, à partir de lundi, les appels seront interdits au premier étage, mais autorisés dans le hall.', qs: [
        { q: 'What is the new rule?', o: ['no calls on the first floor, calls allowed in the hall', 'no phones anywhere', 'phones only for students'], a: 0, why: 'Last sentence.' },
        { q: 'Which connector introduces the decision?', o: ['C’est pourquoi', 'D’un côté', 'De l’autre'], a: 0, why: '« C’est pourquoi » = that is why.' }] },
      cloze: [
        { fr: '___, le projet est intéressant ; de l’autre, il est cher.', o: ['D’un côté', 'En conclusion', 'Cependant'], a: 0, en: 'On the one hand the project is interesting; on the other it is expensive.', why: 'Pairs with « de l’autre ».' },
        { fr: 'C’est rapide ; ___, ce n’est pas fiable.', o: ['cependant', 'parce que', 'pour que'], a: 0, en: 'It is fast; however, it is not reliable.', why: 'Contrast.' },
        { fr: '___, nous gardons la règle actuelle.', o: ['En conclusion', 'D’un côté', 'Il est vrai que'], a: 0, en: 'In conclusion, we keep the current rule.', why: 'Concluding connector.' }
      ],
      speak: [['Concede one point about phones.', 'Il est vrai que les téléphones sont utiles.'], ['Add a contrast.', 'Cependant, ils dérangent les autres.'], ['Conclude.', 'En conclusion, il faut une zone silencieuse.']]
    },
    {
      id: 'b2l4', title: 'Il m’a dit que…', mission: { fr: 'Rapporte à l’équipe ce qu’ont dit les lecteurs.', en: 'Report to the team what the readers said.' },
      canDo: 'I can report what someone said or asked, shifting tenses correctly.',
      chunks: [
        { id: 'b2-ilmadit', fr: 'Il m’a dit que', en: 'He told me that', ex: ['Il m’a dit qu’il était malade.', 'He told me he was ill.'] },
        { id: 'b2-demande', fr: 'Elle m’a demandé si', en: 'She asked me if', ex: ['Elle m’a demandé si la salle était libre.', 'She asked me if the room was free.'] },
        { id: 'b2-ilparait', fr: 'Il paraît que', en: 'Apparently', ex: ['Il paraît que la bibliothèque va fermer.', 'Apparently the library is going to close.'] },
        { id: 'b2-selonlui', fr: 'Selon lui', en: 'According to him', ex: ['Selon lui, c’est trop cher.', 'According to him, it’s too expensive.'] },
        { id: 'b2-dapres', fr: 'D’après', en: 'According to', ex: ['D’après le journal, il va neiger.', 'According to the paper, it’s going to snow.'] },
        { id: 'b2-ilaajoute', fr: 'Il a ajouté que', en: 'He added that', ex: ['Il a ajouté qu’il viendrait demain.', 'He added that he would come tomorrow.'] }
      ],
      pattern: { name: 'The reported-speech shift', en: 'When the reporting verb is in the past (il a dit que…), the reported verb moves one step back: présent → imparfait, futur → conditionnel, passé composé → plus-que-parfait. Yes/no questions use « si »; « je » becomes « il / elle ».',
        slots: [['r', 'Reporting block'], ['s', 'Subject (changed)'], ['v', 'Shifted verb'], ['x', 'Rest']],
        ex: [{ parts: [['Il m’a dit que', 'r'], ['il', 's'], ['viendrait', 'v'], ['demain.', 'x']], en: 'He told me he would come tomorrow. (He said: « Je viendrai demain. »)' },
          { parts: [['Elle m’a demandé si', 'r'], ['la salle', 's'], ['était', 'v'], ['libre.', 'x']], en: 'She asked me if the room was free. (She asked: « La salle est libre ? »)' }] },
      stacks: [
        { en: 'He told me he was tired. (« Je suis fatigué. »)', tiles: ['Il m’a dit', 'qu’il', 'était', 'fatigué.'], distract: ['est'], why: 'présent → imparfait.' },
        { en: 'She asked me if I was coming.', tiles: ['Elle m’a demandé', 'si', 'je', 'venais.'], why: 'Yes/no question → si + imparfait.' },
        { en: 'He said he would call back. (« Je rappellerai. »)', tiles: ['Il a dit', 'qu’il', 'rappellerait.'], why: 'futur → conditionnel.' },
        { en: 'Apparently the shop is closing.', tiles: ['Il paraît que', 'le magasin', 'ferme.'], why: '« Il paraît que » is not a past report: no shift.' }
      ],
      dialogue: { with: 'mamiejo', lines: [
        { t: 'Qu’est-ce que Monsieur Paul a dit au téléphone ?', en: 'What did Monsieur Paul say on the phone?', r: [['Il a dit qu’il arriverait en retard.', 1], ['Il a dit qu’il arrivera en retard.', 0, 'With a past reporting verb, futur → conditionnel (arriverait).'], ['Il a dit que je arrive en retard.', 0, 'Pronoun and tense not shifted.']] },
        { t: 'Et Inès ?', en: 'And Inès?', r: [['Elle m’a demandé si l’atelier commençait à dix heures.', 1], ['Elle m’a demandé que l’atelier commence.', 0, 'A yes/no question is reported with « si ».'], ['Elle m’a demandé si l’atelier commencera.', 0, 'Shift needed: commençait.']] }
      ] },
      read: { title: 'Compte rendu', text: 'Plusieurs lecteurs nous ont dit qu’ils aimaient les nouveaux horaires. Une dame a demandé si nous pourrions ouvrir le dimanche. D’après Monsieur Paul, la ville financerait le projet. Il a ajouté qu’il en parlerait au maire.', qs: [
        { q: 'What did a lady ask?', o: ['whether the library could open on Sundays', 'if the hours were new', 'who the mayor was'], a: 0, why: '« Une dame a demandé si nous pourrions ouvrir le dimanche ».' },
        { q: 'What did Monsieur Paul originally say? « Je … au maire. »', o: ['en parlerai', 'en parlerais', 'en parlais'], a: 0, why: 'Reported conditional ← original future.' }] },
      cloze: [
        { fr: 'Elle m’a dit qu’elle ___ malade. (« Je suis malade. »)', o: ['était', 'est', 'sera'], a: 0, en: 'She told me she was ill.', why: 'présent → imparfait.' },
        { fr: 'Il m’a demandé ___ j’avais faim.', o: ['si', 'que', 'quoi'], a: 0, en: 'He asked me if I was hungry.', why: 'Yes/no question → si.' },
        { fr: 'Ils ont dit qu’ils ___ demain. (« Nous viendrons. »)', o: ['viendraient', 'viendront', 'venaient'], a: 0, en: 'They said they would come tomorrow.', why: 'futur → conditionnel.' }
      ],
      speak: [['Report: your friend said « Je suis en retard ».', 'Il m’a dit qu’il était en retard.'], ['Report the question « Tu viens ? ».', 'Elle m’a demandé si je venais.'], ['Share a rumour with “il paraît que”.', 'Il paraît que le café va fermer.']]
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
