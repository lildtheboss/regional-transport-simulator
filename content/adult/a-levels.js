/* MON PARCOURS — tutor's own track. Levels A1 and A2.
   Each lesson: useful word groups (chunks), one "how they stack" pattern, sentence-stacking items
   (English → French), a dialogue, a short reading, fill-in-the-blanks and speaking prompts.
   The lesson player (js/ui/parcours.js) builds the steps from this data. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const AD = ARA.adult;

  AD.addLevel({ id: 'A1', place: 'cafe', title: 'Le café de la gare', en: 'Beginner: introduce yourself, order, ask, and keep a conversation going.' }, [
    {
      id: 'a1l1', title: 'Bonjour, je m’appelle…', mission: { fr: 'Tu arrives en ville. Présente-toi au café.', en: 'You arrive in town: introduce yourself at the café.' },
      canDo: 'I can greet people, say my name, where I live and where I am from.',
      chunks: [
        { id: 'a1-bonjour', fr: 'Bonjour', en: 'Hello / Good morning', ex: ['Bonjour, madame !', 'Hello, ma’am!'], note: 'Use « Bonsoir » in the evening.' },
        { id: 'a1-appelle', fr: 'je m’appelle', en: 'my name is (literally: I call myself)', ex: ['Je m’appelle Sami.', 'My name is Sami.'] },
        { id: 'a1-habite', fr: 'j’habite à', en: 'I live in (a city)', ex: ['J’habite à Montréal.', 'I live in Montreal.'], note: 'Use « à » before a city.' },
        { id: 'a1-suisde', fr: 'je suis de', en: 'I am from', ex: ['Je suis de Paris.', 'I am from Paris.'] },
        { id: 'a1-enchante', fr: 'Enchanté', en: 'Nice to meet you', ex: ['Enchanté, Madame Lila !', 'Nice to meet you, Madame Lila!'], note: 'A woman writes « Enchantée ». It sounds the same.' },
        { id: 'a1-etvous', fr: 'Et vous ?', en: 'And you? (polite)', ex: ['Je m’appelle Sami. Et vous ?', 'My name is Sami. And you?'], note: 'With a friend: « Et toi ? »' }
      ],
      pattern: { name: 'The introduction stack', en: 'Stack short blocks in this order: a greeting, then your name, then a place. Each block is a ready-made group of words; you only change the last word.',
        slots: [['g', 'Greeting'], ['n', 'Name block'], ['p', 'Place block'], ['q', 'Return question']],
        ex: [{ parts: [['Bonjour,', 'g'], ['je m’appelle Inès.', 'n'], ['J’habite à Montréal.', 'p'], ['Et vous ?', 'q']], en: 'Hello, my name is Inès. I live in Montreal. And you?' },
          { parts: [['Bonsoir,', 'g'], ['je m’appelle Léo.', 'n'], ['Je suis de Lyon.', 'p']], en: 'Good evening, my name is Léo. I am from Lyon.' }] },
      stacks: [
        { en: 'Hello, my name is Karim.', tiles: ['Bonjour,', 'je m’appelle', 'Karim.'], why: 'Greeting first, then the name block « je m’appelle + name ».' },
        { en: 'I live in Paris.', tiles: ['J’habite', 'à', 'Paris.'], distract: ['de'], why: '« habiter à » + city.' },
        { en: 'My name is Sami. And you?', tiles: ['Je m’appelle', 'Sami.', 'Et vous ?'], why: 'The return question goes last.' },
        { en: 'Good evening, I am from Toronto.', tiles: ['Bonsoir,', 'je suis', 'de Toronto.'], distract: ['à Toronto.'], why: '« Je suis de » = I am from; « à » would mean “at/in”.' }
      ],
      dialogue: { with: 'karim', lines: [
        { t: 'Bonjour ! Je m’appelle Karim. Et vous ?', en: 'Hello! My name is Karim. And you?', r: [['Bonjour ! Je m’appelle Sam.', 1], ['Bonjour ! J’habite Sam.', 0, '« J’habite » means “I live”. Use « Je m’appelle » for your name.'], ['Au revoir, Karim.', 0, 'That means “goodbye”: it ends the conversation.']] },
        { t: 'Enchanté ! Vous habitez à Montréal ?', en: 'Nice to meet you! Do you live in Montreal?', r: [['Oui, j’habite à Montréal.', 1], ['Oui, je m’appelle Montréal.', 0, 'You would be saying your name is Montreal.'], ['Oui, j’habite de Montréal.', 0, 'With habiter, use « à » before a city.']] }
      ] },
      read: { title: 'Au café', text: 'Bonjour ! Je m’appelle Inès. Je suis de Montréal, mais j’habite à Paris. Je suis étudiante. Le matin, je vais au café de la gare.', qs: [
        { q: 'Where does Inès live now?', o: ['Paris', 'Montréal', 'at the station'], a: 0, why: '« J’habite à Paris » = I live in Paris.' },
        { q: 'What does « mais » mean here?', o: ['but', 'and', 'because'], a: 0, why: '« mais » = but: she is from Montreal BUT lives in Paris.' }] },
      cloze: [
        { fr: '___ Sam. Et vous ?', o: ['Je m’appelle', 'J’habite', 'Je suis de'], a: 0, en: 'My name is Sam. And you?', why: 'Name → « je m’appelle ».' },
        { fr: 'J’habite ___ Lyon.', o: ['à', 'de', 'en'], a: 0, en: 'I live in Lyon.', why: '« habiter à » + city.' },
        { fr: 'Je suis ___ Montréal.', o: ['de', 'à', 'le'], a: 0, en: 'I am from Montreal.', why: '« être de » + city = to be from.' }
      ],
      speak: [['Introduce yourself: greeting, name, city.', 'Bonjour, je m’appelle Sam. J’habite à Toronto.'], ['Ask the other person their name politely.', 'Et vous ? Comment vous appelez-vous ?'], ['Say “Nice to meet you”.', 'Enchanté !']]
    },
    {
      id: 'a1l2', title: 'Je voudrais un café', mission: { fr: 'Commande au comptoir et paie.', en: 'Order at the counter and pay.' },
      canDo: 'I can order food and drink politely and ask for the price and the bill.',
      chunks: [
        { id: 'a1-voudrais', fr: 'Je voudrais', en: 'I would like', ex: ['Je voudrais un thé.', 'I would like a tea.'], note: 'More polite than « Je veux » (I want).' },
        { id: 'a1-svp', fr: 's’il vous plaît', en: 'please (polite)', ex: ['Un café, s’il vous plaît.', 'A coffee, please.'], note: 'With a friend: « s’il te plaît ».' },
        { id: 'a1-combien', fr: 'C’est combien ?', en: 'How much is it?', ex: ['Le croissant, c’est combien ?', 'How much is the croissant?'] },
        { id: 'a1-addition', fr: 'L’addition, s’il vous plaît.', en: 'The bill, please.', ex: ['Monsieur, l’addition, s’il vous plaît.', 'Sir, the bill, please.'] },
        { id: 'a1-avec', fr: 'avec du lait', en: 'with milk', ex: ['Un café avec du lait.', 'A coffee with milk.'], note: '« du » = some (masculine). « sans » = without.' },
        { id: 'a1-merci', fr: 'Merci beaucoup', en: 'Thank you very much', ex: ['Merci beaucoup, monsieur !', 'Thank you very much, sir!'] }
      ],
      pattern: { name: 'The polite order stack', en: 'Request block + what you want (article + noun) + optional extra + politeness. The article must match the noun: un café (m), une tarte (f).',
        slots: [['r', 'Request'], ['t', 'Thing (un / une + noun)'], ['x', 'Extra'], ['p', 'Politeness']],
        ex: [{ parts: [['Je voudrais', 'r'], ['un café', 't'], ['avec du lait,', 'x'], ['s’il vous plaît.', 'p']], en: 'I would like a coffee with milk, please.' },
          { parts: [['Je voudrais', 'r'], ['une tarte aux pommes,', 't'], ['s’il vous plaît.', 'p']], en: 'I would like an apple tart, please.' }] },
      stacks: [
        { en: 'I would like a tea, please.', tiles: ['Je voudrais', 'un thé,', 's’il vous plaît.'], why: 'Request → thing → politeness.' },
        { en: 'A coffee with milk, please.', tiles: ['Un café', 'avec du lait,', 's’il vous plaît.'], why: 'The extra (« avec du lait ») follows the thing it describes.' },
        { en: 'How much is the croissant?', tiles: ['Le croissant,', 'c’est', 'combien ?'], why: 'Name the thing first, then « c’est combien ? ».' },
        { en: 'I would like a croissant and a coffee, please.', tiles: ['Je voudrais', 'un croissant', 'et un café,', 's’il vous plaît.'], why: '« et » joins two things inside the same order.' }
      ],
      dialogue: { with: 'karim', lines: [
        { t: 'Bonjour ! Qu’est-ce que vous désirez ?', en: 'Hello! What would you like?', r: [['Je voudrais un café, s’il vous plaît.', 1], ['Je voudrais un café, merci beaucoup.', 0, 'Grammatically fine, but you thank after receiving. Use « s’il vous plaît » when asking.'], ['Je suis un café.', 0, '« Je suis » = I am. You just said you are a coffee!']] },
        { t: 'Avec du lait ?', en: 'With milk?', r: [['Oui, avec du lait, merci.', 1], ['Oui, je m’appelle du lait.', 0, 'That mixes the name block into an order.'], ['C’est combien, du lait ?', 0, 'Possible, but it does not answer the question.']] },
        { t: 'Voilà ! Ça fait deux euros cinquante.', en: 'Here you go! That comes to two euros fifty (the coffee with milk on the menu).', r: [['Merci beaucoup !', 1], ['L’addition, s’il vous plaît.', 0, 'He just told you the price; the bill is for table service.'], ['Bonjour !', 0, 'You already greeted him.']] }
      ] },
      read: { title: 'Le menu', text: 'Café : deux euros. Thé : deux euros. Croissant : un euro cinquante. Tarte aux pommes : trois euros. Le café avec du lait coûte deux euros cinquante.', qs: [
        { q: 'How much is a coffee with milk?', o: ['2.50 €', '2 €', '3 €'], a: 0, why: '« deux euros cinquante » = 2.50 €.' },
        { q: 'What is « une tarte aux pommes »?', o: ['an apple tart', 'a pear tart', 'an apple juice'], a: 0, why: '« aux pommes » = with apples.' }] },
      cloze: [
        { fr: 'Je voudrais ___ tarte, s’il vous plaît.', o: ['une', 'un', 'des'], a: 0, en: 'I would like a tart, please.', why: '« tarte » is feminine → une.' },
        { fr: 'Un thé ___ du lait, s’il vous plaît.', o: ['avec', 'avec le', 'et'], a: 0, en: 'A tea with milk, please.', why: '« avec du lait » = with (some) milk.' },
        { fr: 'Le croissant, c’est ___ ?', o: ['combien', 'comment', 'où'], a: 0, en: 'How much is the croissant?', why: '« combien » = how much.' }
      ],
      speak: [['Order a tea with milk politely.', 'Je voudrais un thé avec du lait, s’il vous plaît.'], ['Ask how much the tart is.', 'La tarte, c’est combien ?'], ['Ask for the bill.', 'L’addition, s’il vous plaît.']]
    },
    {
      id: 'a1l3', title: 'Est-ce que je peux… ?', mission: { fr: 'Pose des questions pour te débrouiller au café.', en: 'Ask questions to get by at the café.' },
      canDo: 'I can ask simple questions and ask permission.',
      chunks: [
        { id: 'a1-estce', fr: 'Est-ce que', en: '(turns a sentence into a yes/no question)', ex: ['Est-ce que c’est libre ?', 'Is it free?'], note: 'Put it in front of any statement.' },
        { id: 'a1-jepeux', fr: 'je peux', en: 'I can / may', ex: ['Je peux payer ?', 'Can I pay?'], note: 'Followed by an infinitive: je peux + payer.' },
        { id: 'a1-carte', fr: 'payer par carte', en: 'to pay by card', ex: ['Je peux payer par carte ?', 'Can I pay by card?'] },
        { id: 'a1-ilya', fr: 'il y a', en: 'there is / there are', ex: ['Est-ce qu’il y a du wifi ?', 'Is there wifi?'] },
        { id: 'a1-ou', fr: 'Où sont', en: 'Where are', ex: ['Où sont les toilettes ?', 'Where are the restrooms?'], note: 'Singular: « Où est… ? »' },
        { id: 'a1-libre', fr: 'C’est libre ?', en: 'Is this (seat) free?', ex: ['Pardon, c’est libre ?', 'Excuse me, is this seat free?'] }
      ],
      pattern: { name: 'The question stack', en: 'Est-ce que + a normal statement + ? turns anything into a question. Inside, « je peux » takes an infinitive (the -er/-ir/-re form), never a conjugated verb.',
        slots: [['q', 'Question starter'], ['s', 'Subject + pouvoir'], ['v', 'Infinitive'], ['c', 'Complement']],
        ex: [{ parts: [['Est-ce que', 'q'], ['je peux', 's'], ['payer', 'v'], ['par carte ?', 'c']], en: 'Can I pay by card?' },
          { parts: [['Est-ce qu’', 'q'], ['il y a', 's'], ['du wifi ?', 'c']], en: 'Is there wifi?' }] },
      stacks: [
        { en: 'Can I pay by card?', tiles: ['Est-ce que', 'je peux', 'payer', 'par carte ?'], distract: ['paie'], why: 'After « je peux », the verb stays in the infinitive (payer).' },
        { en: 'Is there wifi?', tiles: ['Est-ce qu’', 'il y a', 'du wifi ?'], why: '« que » becomes « qu’ » before a vowel: est-ce qu’il.' },
        { en: 'Where are the restrooms?', tiles: ['Où sont', 'les toilettes ?'], why: '« Où sont » for plural things.' },
        { en: 'Excuse me, can I sit here?', tiles: ['Pardon,', 'est-ce que', 'je peux', 'm’asseoir', 'ici ?'], why: 'Infinitive after « je peux »; « m’asseoir » = to sit (myself) down.' }
      ],
      dialogue: { with: 'lila', lines: [
        { t: 'Oui, bonjour ?', en: 'Yes, hello?', r: [['Pardon, c’est libre ?', 1], ['Pardon, c’est combien libre ?', 0, '« combien » asks a price; it does not fit here.'], ['Je voudrais libre.', 0, 'This does not mean anything.']] },
        { t: 'Oui, c’est libre. Asseyez-vous !', en: 'Yes, it is free. Sit down!', r: [['Merci ! Est-ce qu’il y a du wifi ?', 1], ['Merci ! Est-ce qu’il y a wifi ?', 0, 'You need « du »: il y a du wifi (some wifi).'], ['Merci ! Est-ce que je peux le wifi ?', 0, '« je peux » needs a verb after it.']] }
      ] },
      read: { title: 'Petit panneau', text: 'Bienvenue ! Il y a du wifi gratuit. Vous pouvez payer par carte. Les toilettes sont au fond, à droite.', qs: [
        { q: 'Where are the restrooms?', o: ['at the back, on the right', 'at the front, on the left', 'there are none'], a: 0, why: '« au fond » = at the back; « à droite » = on the right.' },
        { q: '« gratuit » means…', o: ['free (no cost)', 'fast', 'free (available seat)'], a: 0, why: '« gratuit » = free of charge; a free seat is « libre ».' }] },
      cloze: [
        { fr: 'Est-ce que je peux ___ par carte ?', o: ['payer', 'paie', 'payé'], a: 0, en: 'Can I pay by card?', why: 'Infinitive after pouvoir.' },
        { fr: '___ il y a du wifi ?', o: ['Est-ce qu’', 'Est-ce que', 'Où'], a: 0, en: 'Is there wifi?', why: 'Before a vowel: est-ce qu’.' },
        { fr: 'Où ___ les toilettes ?', o: ['sont', 'est', 'il y a'], a: 0, en: 'Where are the restrooms?', why: '« les toilettes » is plural → sont.' }
      ],
      speak: [['Ask if you can pay by card.', 'Est-ce que je peux payer par carte ?'], ['Ask if the seat is free.', 'Pardon, c’est libre ?'], ['Ask where the restrooms are.', 'Où sont les toilettes, s’il vous plaît ?']]
    },
    {
      id: 'a1l4', title: 'Je ne comprends pas', mission: { fr: 'Garde la conversation quand tu ne comprends pas.', en: 'Keep the conversation going when you don’t understand.' },
      canDo: 'I can say I don’t understand, ask someone to repeat or slow down, and ask what a word means.',
      chunks: [
        { id: 'a1-necomprends', fr: 'Je ne comprends pas', en: 'I don’t understand', ex: ['Pardon, je ne comprends pas.', 'Sorry, I don’t understand.'] },
        { id: 'a1-repeter', fr: 'Pouvez-vous répéter ?', en: 'Can you repeat?', ex: ['Pouvez-vous répéter, s’il vous plaît ?', 'Can you repeat, please?'] },
        { id: 'a1-lentement', fr: 'plus lentement', en: 'more slowly', ex: ['Plus lentement, s’il vous plaît.', 'More slowly, please.'] },
        { id: 'a1-veutdire', fr: 'Qu’est-ce que ça veut dire ?', en: 'What does that mean?', ex: ['« Gratuit » ? Qu’est-ce que ça veut dire ?', '“Gratuit”? What does that mean?'] },
        { id: 'a1-commentdit', fr: 'Comment dit-on… en français ?', en: 'How do you say… in French?', ex: ['Comment dit-on “receipt” en français ?', 'How do you say “receipt” in French?'] },
        { id: 'a1-neparlepas', fr: 'Je ne parle pas bien français', en: 'I don’t speak French well', ex: ['Désolé, je ne parle pas bien français.', 'Sorry, I don’t speak French well.'] }
      ],
      pattern: { name: 'The negation sandwich', en: '« ne » and « pas » wrap around the conjugated verb like bread around a filling. Before a vowel, « ne » becomes « n’ ». Extra words like « bien » go after « pas ».',
        slots: [['s', 'Subject'], ['n', 'ne'], ['v', 'Conjugated verb'], ['p', 'pas'], ['r', 'Rest']],
        ex: [{ parts: [['Je', 's'], ['ne', 'n'], ['comprends', 'v'], ['pas.', 'p']], en: 'I don’t understand.' },
          { parts: [['Je', 's'], ['ne', 'n'], ['parle', 'v'], ['pas', 'p'], ['bien français.', 'r']], en: 'I don’t speak French well.' },
          { parts: [['Je', 's'], ['n’', 'n'], ['habite', 'v'], ['pas', 'p'], ['à Paris.', 'r']], en: 'I don’t live in Paris.' }] },
      stacks: [
        { en: 'I don’t understand.', tiles: ['Je', 'ne', 'comprends', 'pas.'], why: 'ne + verb + pas.' },
        { en: 'I don’t live in Lyon.', tiles: ['Je', 'n’', 'habite', 'pas', 'à Lyon.'], distract: ['ne'], why: '« ne » → « n’ » before the vowel of habite.' },
        { en: 'Can you repeat more slowly, please?', tiles: ['Pouvez-vous', 'répéter', 'plus lentement,', 's’il vous plaît ?'], why: '« Pouvez-vous » + infinitive, then the extra.' },
        { en: 'I don’t speak French well.', tiles: ['Je', 'ne', 'parle', 'pas', 'bien', 'français.'], why: '« bien » comes after the sandwich.' }
      ],
      dialogue: { with: 'paul', lines: [
        { t: 'Le train pour Lyon part du quai numéro trois dans dix minutes.', en: 'The train to Lyon leaves from platform three in ten minutes.', r: [['Pardon, je ne comprends pas. Plus lentement, s’il vous plaît.', 1], ['Pardon, je comprends ne pas.', 0, 'Wrong order: ne + verb + pas.'], ['Je voudrais un quai.', 0, 'You don’t want to order a platform!']] },
        { t: 'Le train… part… du quai trois.', en: 'The train… leaves… from platform three.', r: [['Merci ! « Quai », qu’est-ce que ça veut dire ?', 1], ['Merci ! Comment dit-on quai ?', 0, 'You would ask how to say it in French, but « quai » already is French.'], ['Merci, je ne suis pas quai.', 0, 'This does not make sense.']] }
      ] },
      read: { title: 'Un message', text: 'Salut ! Je ne suis pas au café. Je suis à la gare. Le train ne part pas à midi, il part à une heure. À plus tard !', qs: [
        { q: 'Where is the writer?', o: ['at the station', 'at the café', 'on the train'], a: 0, why: '« Je ne suis pas au café. Je suis à la gare. »' },
        { q: 'When does the train leave?', o: ['at one o’clock', 'at noon', 'at two'], a: 0, why: '« il part à une heure ».' }] },
      cloze: [
        { fr: 'Je ___ comprends pas.', o: ['ne', 'n’', 'pas'], a: 0, en: 'I don’t understand.', why: 'Before a consonant: ne.' },
        { fr: 'Je n’habite ___ ici.', o: ['pas', 'ne', 'plus lentement'], a: 0, en: 'I don’t live here.', why: 'The second half of the sandwich: pas.' },
        { fr: '___ répéter, s’il vous plaît ?', o: ['Pouvez-vous', 'Je peux vous', 'Est-ce vous'], a: 0, en: 'Can you repeat, please?', why: '« Pouvez-vous » + infinitive.' }
      ],
      speak: [['Say you don’t understand and ask them to slow down.', 'Je ne comprends pas. Plus lentement, s’il vous plaît.'], ['Ask what “gratuit” means.', '« Gratuit », qu’est-ce que ça veut dire ?'], ['Ask how to say “receipt” in French.', 'Comment dit-on “receipt” en français ?']]
    }
  ]);

  AD.addLevel({ id: 'A2', place: 'appart', title: 'L’appartement', en: 'Elementary: talk about likes, your weekend, plans, and use small pronouns.' }, [
    {
      id: 'a2l1', title: 'J’aime, je préfère', mission: { fr: 'Fais connaissance avec tes voisins : ce que tu aimes et ce que tu n’aimes pas.', en: 'Get to know your neighbours: what you like and don’t like.' },
      canDo: 'I can say what I like, prefer and dislike, and ask others.',
      chunks: [
        { id: 'a2-aime', fr: 'J’aime', en: 'I like / I love', ex: ['J’aime le chocolat.', 'I like chocolate.'], note: 'After aimer, use le / la / les (the general sense).' },
        { id: 'a2-adore', fr: 'J’adore', en: 'I love', ex: ['J’adore lire le soir.', 'I love reading in the evening.'] },
        { id: 'a2-prefere', fr: 'Je préfère', en: 'I prefer', ex: ['Je préfère le thé.', 'I prefer tea.'] },
        { id: 'a2-pastrop', fr: 'Je n’aime pas trop', en: 'I don’t really like', ex: ['Je n’aime pas trop le froid.', 'I don’t really like the cold.'] },
        { id: 'a2-plait', fr: 'Ça me plaît', en: 'I like it (it pleases me)', ex: ['Le quartier ? Ça me plaît beaucoup !', 'The neighbourhood? I like it a lot!'] },
        { id: 'a2-ettoi', fr: 'Et toi, qu’est-ce que tu aimes ?', en: 'And you, what do you like?', ex: ['J’aime le jazz. Et toi, qu’est-ce que tu aimes ?', 'I like jazz. And you, what do you like?'] }
      ],
      pattern: { name: 'The taste stack', en: 'Feeling verb + either an infinitive (an activity) or le / la / les + noun (a thing in general). French needs the article where English has none: « J’aime le café » = I like coffee.',
        slots: [['f', 'Feeling'], ['a', 'Infinitive OR le/la/les + noun'], ['x', 'Extra']],
        ex: [{ parts: [['J’adore', 'f'], ['lire', 'a'], ['le soir.', 'x']], en: 'I love reading in the evening.' },
          { parts: [['Je n’aime pas trop', 'f'], ['la pluie.', 'a']], en: 'I don’t really like rain.' }] },
      stacks: [
        { en: 'I like coffee.', tiles: ['J’aime', 'le café.'], distract: ['un café.'], why: 'General taste → definite article: le café.' },
        { en: 'I prefer reading.', tiles: ['Je préfère', 'lire.'], why: 'Activity → infinitive.' },
        { en: 'I don’t really like the cold.', tiles: ['Je', 'n’aime', 'pas', 'trop', 'le froid.'], why: 'The negation sandwich wraps « aime »; « trop » softens it.' },
        { en: 'I love cooking. And you, what do you like?', tiles: ['J’adore', 'cuisiner.', 'Et toi,', 'qu’est-ce que', 'tu aimes ?'], why: 'Return question: et toi + qu’est-ce que + tu aimes.' }
      ],
      dialogue: { with: 'sami', lines: [
        { t: 'Salut ! Tu aimes le quartier ?', en: 'Hi! Do you like the neighbourhood?', r: [['Oui, ça me plaît beaucoup !', 1], ['Oui, j’aime quartier.', 0, 'You need the article: j’aime le quartier.'], ['Oui, je préfère.', 0, 'Prefer what? It needs a complement.']] },
        { t: 'Moi, j’adore le marché. Et toi, qu’est-ce que tu aimes ?', en: 'Me, I love the market. And you, what do you like?', r: [['J’aime lire au parc.', 1], ['J’aime de lire au parc.', 0, 'No « de » after aimer: j’aime lire.'], ['Je n’aime pas.', 0, 'Not what? It needs a complement.']] }
      ] },
      read: { title: 'Sur la porte du voisin', text: 'Bonjour ! Je m’appelle Léo. J’adore la musique, mais je n’aime pas trop le bruit le soir. Je préfère le calme après dix heures. Merci !', qs: [
        { q: 'What does Léo prefer after 10 p.m.?', o: ['quiet', 'music', 'noise'], a: 0, why: '« Je préfère le calme après dix heures ».' },
        { q: 'Why might he have written this note?', o: ['to ask neighbours to be quiet late', 'to invite people to a concert', 'to sell a piano'], a: 0, why: 'He doesn’t like noise in the evening.' }] },
      cloze: [
        { fr: 'J’aime ___ thé.', o: ['le', 'un', 'de'], a: 0, en: 'I like tea.', why: 'General taste → le.' },
        { fr: 'Je préfère ___ le soir.', o: ['lire', 'je lis', 'lis'], a: 0, en: 'I prefer reading in the evening.', why: 'Infinitive after préférer.' },
        { fr: 'Je n’aime pas ___ le froid.', o: ['trop', 'pas', 'ne'], a: 0, en: 'I don’t really like the cold.', why: '« pas trop » = not really / not too much.' }
      ],
      speak: [['Say two things you love and one you don’t really like.', 'J’adore le café et la musique, mais je n’aime pas trop le froid.'], ['Ask a friend what they like.', 'Et toi, qu’est-ce que tu aimes ?'], ['Say you like the neighbourhood.', 'Le quartier ? Ça me plaît beaucoup.']]
    },
    {
      id: 'a2l2', title: 'Le week-end dernier', mission: { fr: 'Raconte ton week-end à une voisine.', en: 'Tell a neighbour about your weekend.' },
      canDo: 'I can tell what I did using the passé composé, with avoir and être.',
      chunks: [
        { id: 'a2-dernier', fr: 'le week-end dernier', en: 'last weekend', ex: ['Le week-end dernier, j’ai cuisiné.', 'Last weekend, I cooked.'] },
        { id: 'a2-jaifait', fr: 'j’ai fait', en: 'I did / I made', ex: ['J’ai fait une promenade.', 'I went for a walk.'] },
        { id: 'a2-suisalle', fr: 'je suis allé', en: 'I went', ex: ['Je suis allé au cinéma.', 'I went to the cinema.'], note: 'A woman writes « je suis allée ». Same sound.' },
        { id: 'a2-onamange', fr: 'on a mangé', en: 'we ate', ex: ['On a mangé au restaurant.', 'We ate at the restaurant.'], note: '« on » = we in everyday speech.' },
        { id: 'a2-cetait', fr: 'c’était super', en: 'it was great', ex: ['Le film ? C’était super !', 'The film? It was great!'] },
        { id: 'a2-ensuite', fr: 'ensuite', en: 'then / next', ex: ['Ensuite, on est rentrés.', 'Then we went home.'] }
      ],
      pattern: { name: 'The past-event stack', en: 'Time marker + subject + auxiliary (avoir, or être for movement verbs) + past participle + rest. With être, the participle agrees: elle est allée. Then add a reaction with « c’était… ».',
        slots: [['t', 'When'], ['s', 'Subject'], ['a', 'avoir / être'], ['p', 'Participle'], ['r', 'Rest']],
        ex: [{ parts: [['Samedi,', 't'], ['je', 's'], ['suis', 'a'], ['allé', 'p'], ['au marché.', 'r']], en: 'On Saturday, I went to the market.' },
          { parts: [['Ensuite,', 't'], ['on', 's'], ['a', 'a'], ['mangé', 'p'], ['au restaurant.', 'r']], en: 'Then we ate at the restaurant.' }] },
      stacks: [
        { en: 'Last weekend, I went to the cinema.', tiles: ['Le week-end dernier,', 'je suis', 'allé', 'au cinéma.'], distract: ['j’ai'], why: 'aller is a movement verb → être.' },
        { en: 'We ate at the restaurant.', tiles: ['On', 'a', 'mangé', 'au restaurant.'], why: 'manger → avoir.' },
        { en: 'She went to the park.', tiles: ['Elle', 'est', 'allée', 'au parc.'], distract: ['allé'], why: 'With être, add -e for a feminine subject.' },
        { en: 'Then I cooked. It was great!', tiles: ['Ensuite,', 'j’ai', 'cuisiné.', 'C’était', 'super !'], why: 'Sequence word first; the reaction uses c’était.' }
      ],
      dialogue: { with: 'lila', lines: [
        { t: 'Alors, qu’est-ce que tu as fait le week-end dernier ?', en: 'So, what did you do last weekend?', r: [['Je suis allé au marché et j’ai cuisiné.', 1], ['J’ai allé au marché.', 0, 'aller takes être: je suis allé.'], ['Je vais au marché.', 0, 'That is the present (I go / I’m going).']] },
        { t: 'Et c’était bien ?', en: 'And was it good?', r: [['Oui, c’était super !', 1], ['Oui, c’est super hier.', 0, 'For a past reaction, use « c’était ».'], ['Oui, j’ai été bien.', 0, 'Not natural here; say « c’était bien ».']] }
      ] },
      read: { title: 'Le carnet de Mamie Jo', text: 'Samedi, je suis allée à la médiathèque. J’ai lu deux livres. Ensuite, Inès est venue chez moi et nous avons fait un gâteau. C’était délicieux !', qs: [
        { q: 'Why is it « allée » with an extra -e?', o: ['the writer is a woman', 'it is plural', 'it is the future'], a: 0, why: 'With être, the participle agrees with the subject (Mamie Jo).' },
        { q: 'What did they make?', o: ['a cake', 'a book', 'a coffee'], a: 0, why: '« nous avons fait un gâteau ».' }] },
      cloze: [
        { fr: 'Hier, je ___ allée au parc.', o: ['suis', 'ai', 'vais'], a: 0, en: 'Yesterday I went to the park.', why: 'aller → être.' },
        { fr: 'Nous ___ mangé une pizza.', o: ['avons', 'sommes', 'allons'], a: 0, en: 'We ate a pizza.', why: 'manger → avoir.' },
        { fr: 'Le concert ? ___ génial !', o: ['C’était', 'C’est été', 'Il a été'], a: 0, en: 'The concert? It was great!', why: 'Past reaction → c’était.' }
      ],
      speak: [['Tell two things you did last weekend.', 'Le week-end dernier, je suis allé au parc et j’ai lu un livre.'], ['Say it was great.', 'C’était super !'], ['Ask a friend what they did.', 'Et toi, qu’est-ce que tu as fait ?']]
    },
    {
      id: 'a2l3', title: 'Je vais… / Je viens de…', mission: { fr: 'Fais des projets avec Sami pour ce soir.', en: 'Make plans with Sami for tonight.' },
      canDo: 'I can talk about the near future and something I just did, and suggest plans.',
      chunks: [
        { id: 'a2-vais', fr: 'je vais', en: 'I’m going to (+ verb)', ex: ['Je vais préparer le dîner.', 'I’m going to make dinner.'] },
        { id: 'a2-viensde', fr: 'je viens de', en: 'I have just (+ verb)', ex: ['Je viens de rentrer.', 'I’ve just got home.'] },
        { id: 'a2-cesoir', fr: 'ce soir', en: 'tonight / this evening', ex: ['Ce soir, on va au cinéma.', 'Tonight we’re going to the cinema.'] },
        { id: 'a2-pourrait', fr: 'On pourrait', en: 'We could', ex: ['On pourrait manger ensemble.', 'We could eat together.'] },
        { id: 'a2-tuveux', fr: 'Tu veux', en: 'Do you want to (+ verb)', ex: ['Tu veux venir ?', 'Do you want to come?'] },
        { id: 'a2-dacc', fr: 'D’accord, à ce soir !', en: 'OK, see you tonight!', ex: ['D’accord, à ce soir !', 'OK, see you tonight!'] }
      ],
      pattern: { name: 'The plan stack', en: 'A small verb (aller, venir de, pouvoir, vouloir) carries the person and the time; the main idea stays in the infinitive. Swap the small verb to change the meaning: je vais manger (future) / je viens de manger (just did).',
        slots: [['s', 'Subject'], ['h', 'Helper verb'], ['i', 'Infinitive'], ['r', 'Rest']],
        ex: [{ parts: [['Je', 's'], ['vais', 'h'], ['préparer', 'i'], ['le dîner.', 'r']], en: 'I’m going to make dinner.' },
          { parts: [['Je', 's'], ['viens de', 'h'], ['finir', 'i'], ['mon travail.', 'r']], en: 'I’ve just finished my work.' }] },
      stacks: [
        { en: 'I’m going to cook tonight.', tiles: ['Je', 'vais', 'cuisiner', 'ce soir.'], distract: ['cuisine'], why: 'aller + infinitive.' },
        { en: 'I’ve just got home.', tiles: ['Je', 'viens de', 'rentrer.'], why: 'venir de + infinitive = just did.' },
        { en: 'We could go to the park.', tiles: ['On', 'pourrait', 'aller', 'au parc.'], why: 'pouvoir (conditional) + infinitive = suggestion.' },
        { en: 'Do you want to come tonight?', tiles: ['Tu veux', 'venir', 'ce soir ?'], why: 'vouloir + infinitive.' }
      ],
      dialogue: { with: 'sami', lines: [
        { t: 'Qu’est-ce que tu fais ce soir ?', en: 'What are you doing tonight?', r: [['Je vais regarder un film. Tu veux venir ?', 1], ['Je vais regarde un film.', 0, 'After « je vais », use the infinitive: regarder.'], ['Je viens de regarder un film ce soir.', 0, '« venir de » is the recent past; it clashes with « ce soir ».']] },
        { t: 'Oui ! Mais je viens de manger, alors pas de pizza pour moi.', en: 'Yes! But I’ve just eaten, so no pizza for me.', r: [['D’accord, à ce soir !', 1], ['D’accord, je vais de manger.', 0, 'Mixed helpers: « je vais manger » or « je viens de manger ».'], ['Non, je ne suis pas pizza.', 0, 'This does not make sense.']] }
      ] },
      read: { title: 'Un texto', text: 'Je viens de finir le travail. Je vais passer au marché, puis je vais préparer une soupe. On pourrait manger ensemble à huit heures ?', qs: [
        { q: 'What has the writer just done?', o: ['finished work', 'made soup', 'gone to the market'], a: 0, why: '« Je viens de finir le travail ».' },
        { q: 'What is the suggestion?', o: ['eat together at 8', 'go to the market at 8', 'work together'], a: 0, why: '« On pourrait manger ensemble à huit heures ? »' }] },
      cloze: [
        { fr: 'Demain, je ___ visiter le musée.', o: ['vais', 'viens de', 'suis'], a: 0, en: 'Tomorrow I’m going to visit the museum.', why: 'Future plan → aller + infinitive.' },
        { fr: 'Elle ___ partir, tu l’as manquée.', o: ['vient de', 'va', 'veut'], a: 0, en: 'She’s just left, you missed her.', why: 'Just happened → venir de.' },
        { fr: 'On pourrait ___ au cinéma.', o: ['aller', 'va', 'allé'], a: 0, en: 'We could go to the cinema.', why: 'Infinitive after pourrait.' }
      ],
      speak: [['Say what you’re going to do tonight.', 'Ce soir, je vais lire un livre.'], ['Say you’ve just eaten.', 'Je viens de manger.'], ['Suggest going to the park together.', 'On pourrait aller au parc ensemble ?']]
    },
    {
      id: 'a2l4', title: 'Je le vois, je lui parle', mission: { fr: 'Aide un voisin à retrouver ses clés sans répéter les noms.', en: 'Help a neighbour find his keys without repeating every noun.' },
      canDo: 'I can replace nouns with small pronouns (le, la, les, lui, leur) in the right place.',
      chunks: [
        { id: 'a2-levois', fr: 'je le vois', en: 'I see it / him', ex: ['Le chat ? Je le vois !', 'The cat? I see it!'] },
        { id: 'a2-lalai', fr: 'je l’ai', en: 'I have it', ex: ['Ta clé ? Je l’ai.', 'Your key? I have it.'] },
        { id: 'a2-luiparle', fr: 'je lui parle', en: 'I talk to him / her', ex: ['Léo ? Je lui parle demain.', 'Léo? I’ll talk to him tomorrow.'] },
        { id: 'a2-leurdonne', fr: 'je leur donne', en: 'I give (to) them', ex: ['Je leur donne les clés.', 'I give them the keys.'] },
        { id: 'a2-lesaispas', fr: 'je ne le sais pas', en: 'I don’t know (it)', ex: ['Où il est ? Je ne le sais pas.', 'Where is he? I don’t know.'] },
        { id: 'a2-laivu', fr: 'je l’ai vu', en: 'I saw it / him', ex: ['Ton sac ? Je l’ai vu sur la table.', 'Your bag? I saw it on the table.'] }
      ],
      pattern: { name: 'Where small pronouns sit', en: 'Object pronouns sit right BEFORE the verb (or before the auxiliary in the passé composé). Negation wraps the pronoun and the verb together: je ne le vois pas. le/la = the thing/person directly; lui/leur = to him/her/them.',
        slots: [['s', 'Subject'], ['n', '(ne)'], ['o', 'Pronoun'], ['v', 'Verb / auxiliary'], ['p', '(pas)'], ['r', 'Rest']],
        ex: [{ parts: [['Je', 's'], ['le', 'o'], ['vois', 'v'], ['sur la table.', 'r']], en: 'I see it on the table.' },
          { parts: [['Je', 's'], ['ne', 'n'], ['lui', 'o'], ['parle', 'v'], ['pas.', 'p']], en: 'I don’t talk to him.' },
          { parts: [['Je', 's'], ['l’', 'o'], ['ai', 'v'], ['vu', 'r'], ['hier.', 'r']], en: 'I saw it yesterday.' }] },
      stacks: [
        { en: 'The keys? I see them.', tiles: ['Les clés ?', 'Je', 'les', 'vois.'], why: 'Pronoun before the verb.' },
        { en: 'I don’t see it.', tiles: ['Je', 'ne', 'le', 'vois', 'pas.'], why: 'ne + pronoun + verb + pas.' },
        { en: 'I talk to her every day.', tiles: ['Je', 'lui', 'parle', 'tous les jours.'], distract: ['la'], why: 'parler À quelqu’un → lui (to her).' },
        { en: 'Your bag? I saw it on the table.', tiles: ['Ton sac ?', 'Je', 'l’ai', 'vu', 'sur la table.'], why: 'In the passé composé, the pronoun goes before the auxiliary.' }
      ],
      dialogue: { with: 'paul', lines: [
        { t: 'Je cherche mes clés. Tu les vois ?', en: 'I’m looking for my keys. Do you see them?', r: [['Oui, je les vois ! Elles sont sur le banc.', 1], ['Oui, je vois les.', 0, 'The pronoun goes before the verb: je les vois.'], ['Oui, je lui vois.', 0, '« voir » takes a direct object → les, not lui.']] },
        { t: 'Merci ! Et tu as parlé à Léo ?', en: 'Thanks! And did you talk to Léo?', r: [['Oui, je lui ai parlé ce matin.', 1], ['Oui, je l’ai parlé ce matin.', 0, 'parler à → lui (indirect).'], ['Oui, je ai lui parlé.', 0, 'Order: je lui ai parlé.']] }
      ] },
      read: { title: 'Un mot sur le frigo', text: 'Les clés de la voiture ? Je les ai mises dans le tiroir. Ta sœur a appelé : je lui ai dit de rappeler ce soir. Le chat ? Je ne l’ai pas vu.', qs: [
        { q: 'Where are the car keys?', o: ['in the drawer', 'with the sister', 'under the cat'], a: 0, why: '« Je les ai mises dans le tiroir ».' },
        { q: 'In « je lui ai dit », who is « lui »?', o: ['the sister', 'the cat', 'the keys'], a: 0, why: 'lui = to her (ta sœur).' }] },
      cloze: [
        { fr: 'Le livre ? Je ___ lis ce soir.', o: ['le', 'lui', 'la'], a: 0, en: 'The book? I’m reading it tonight.', why: 'le livre (m), direct → le.' },
        { fr: 'Inès ? Je ___ téléphone demain.', o: ['lui', 'la', 'le'], a: 0, en: 'Inès? I’ll call her tomorrow.', why: 'téléphoner À quelqu’un → lui.' },
        { fr: 'Je ne ___ vois pas.', o: ['les', 'pas', 'lui ne'], a: 0, en: 'I don’t see them.', why: 'ne + pronoun + verb + pas.' }
      ],
      speak: [['Your friend asks about their phone: say you see it.', 'Ton téléphone ? Je le vois, il est sur la table.'], ['Say you talked to her yesterday.', 'Je lui ai parlé hier.'], ['Say you don’t know.', 'Je ne le sais pas.']]
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
