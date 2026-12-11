/* « TROUVE CE QU’IL TE FAUT » (Find out what you need) — the second recurring speaking lesson: ask the question that
   gets the missing information, listen to the answer, then use it.
   K: « Où est le chat ? » / « Ici ! » (a hidden card) · Grade 1: « qui, où, quand » (a person, a place, a time)
   Grade 2: « pourquoi, comment, combien de » (planning a picnic, a recipe, the market)
   Grade 3: « quel, quelle, quels, quelles » and « est-ce que », then an unscripted follow-up question.
   Same item format and engine as « Raconte la suite » (content/parler.js, js/engine/parler.js). `ctx` lists the
   mission places where a prompt fits the story best; the picker serves those first among unseen prompts. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const P = ARA.parler;
  const I = (id, step, kind, o) => Object.assign({ id: 'cherche-' + id, step: step, kind: kind }, o);
  const sc = (bg, o) => ({ scene: Object.assign({ bg: bg }, o || {}) });
  const place = (t, pos, land) => ({ scene: { bg: 'cabane', landmarks: [{ id: 'L0', t: land, c: land === 'chaise' ? 'bleu' : 'vert', x: 500 }], objects: [{ id: 'o', spec: { t: t }, pos: pos, land: 'L0' }] } });

  // =========================== KINDERGARTEN: « Où est… ? » / « Ici ! » ===========================
  const K = [
    // ★ hear the question, touch what it asks about
    I('k1a', 1, 'animal', { prompt: 'Écoute. Touche !', line: true, say: 'Où est le chat ?', model: 'Où est le chat ?', ctx: ['parc'],
      choose: { opts: [{ pics: ['chat:gris'] }, { pics: ['chien:marron'] }], ans: 0 },
      crit: 'Touches the cat. Then they say « Ici ! » as they touch it.', hint: { fr: 'Le chat… miaou ! Où est le chat ?', en: 'Meow as a cue.' } }),
    I('k1b', 1, 'animal', { prompt: 'Écoute. Touche !', line: true, say: 'Où est le lapin ?', model: 'Où est le lapin ?', ctx: ['refuge'],
      choose: { opts: [{ pics: ['poisson:orange'] }, { pics: ['lapin:blanc'] }, { pics: ['souris:gris'] }], ans: 1 },
      crit: 'Touches the rabbit among three animals, and says « Ici ! ».', hint: { fr: 'Le lapin a de grandes oreilles.', en: 'Make rabbit ears with your fingers.' } }),
    I('k1c', 1, 'food', { prompt: 'Écoute. Touche !', line: true, say: 'Où est la pomme ?', model: 'Où est la pomme ?', ctx: ['marche'],
      choose: { opts: [{ pics: ['banane'] }, { pics: ['pomme:rouge'] }, { pics: ['fraise'] }], ans: 1 },
      crit: 'Touches the apple and says « Ici ! ».', hint: { fr: 'La pomme est rouge.', en: 'Point to something red in the room.' } }),
    I('k1d', 1, 'place', { prompt: 'Écoute. Touche la bonne image.', line: true, say: 'Où est le chat ? Le chat est sous la chaise !', model: 'Le chat est sous la chaise.', ctx: ['parc', 'cabane'],
      choose: { opts: [{ pics: [place('chat', 'sous', 'chaise')] }, { pics: [place('chat', 'sur', 'table')] }], ans: 0 },
      crit: 'Touches the cat UNDER the chair (understands the answer to « Où est… ? »).', hint: { fr: 'Sous… en bas !', en: 'Put your hand under a real chair.' } }),
    // ★★ ask with the frame (a real card is hidden under a cup or behind your back)
    I('k2a', 2, 'hide', { prompt: 'Le canard se cache ! Demande.', say: 'Cache une carte « canard ». Wait for the question.', frame: 'Où est le ___ ?', model: 'Où est le canard ?', show: { pics: ['canard', '?'] }, ctx: ['parc'],
      crit: 'Asks « Où est le canard ? » with the frame. Then you show where: they touch it and say « Ici ! ».', hint: { fr: 'Où est le… ?', en: 'Quack as a cue.' } }),
    I('k2b', 2, 'hide', { prompt: 'La souris se cache ! Demande.', say: 'Cache une carte « souris ».', frame: 'Où est la ___ ?', model: 'Où est la souris ?', show: { pics: ['souris:gris', '?'] }, ctx: ['refuge'],
      crit: 'Asks with « la » (la souris).', hint: { fr: 'Où est la… ?', en: 'Squeak as a cue.' } }),
    I('k2c', 2, 'toy', { prompt: 'Le ballon a disparu ! Demande.', say: 'Cache le ballon.', frame: 'Où est ___ ?', model: 'Où est le ballon ?', show: { pics: ['ballon:rouge', '?'] }, ctx: ['parc', 'cabane'],
      crit: 'Fills in the article and the noun: « le ballon ».', hint: { fr: 'Où est le…', en: 'Say « le… » and wait.' } }),
    I('k2d', 2, 'answer', { prompt: 'Où est le chien ? Montre et dis !', say: 'Où est le chien ?', frame: '___ !', model: 'Ici !', alt: ['Là !', 'Il est ici !'], ctx: ['parc'],
      show: sc('parc', { items: [{ spec: 'chien:marron', x: 640, y: 300, w: 200 }] }),
      crit: 'Touches the dog in the picture and says « Ici ! ».', hint: { fr: 'Montre avec ton doigt : ici !', en: 'Model pointing and saying « Ici ! ».' } }),
    // ★★★ ask alone, about something they choose
    I('k3a', 3, 'animal', { prompt: 'Choisis un animal. Demande où il est !', say: 'Choisis un animal. Je le cache.', model: 'Où est le hibou ?', alt: ['Où est le chat ?', 'Où est le lapin ?'], show: { pics: ['chat:gris', 'hibou', 'lapin:blanc'] }, ctx: ['refuge'],
      crit: 'Asks « Où est le… ? » with no frame, about the animal they chose.', hint: { fr: 'Où est… ?', en: 'Start « Où… » and wait.' } }),
    I('k3b', 3, 'food', { prompt: 'Choisis un fruit. Demande où il est !', say: 'Choisis un fruit. Je le cache.', model: 'Où est la fraise ?', alt: ['Où est la pomme ?', 'Où est la banane ?'], show: { pics: ['pomme:rouge', 'banane', 'fraise'] }, ctx: ['marche'],
      crit: 'Asks with the right article: « la banane », « la pomme », « la fraise ».', hint: { fr: 'Où est la… ?', en: 'Point to their fruit.' } }),
    I('k3c', 3, 'clothes', { prompt: 'Le chapeau de Madame Lila a disparu ! Demande.', say: 'Mon chapeau ! Il a disparu !', model: 'Où est le chapeau ?', alt: ['Où est ton chapeau ?'], show: { who: 'lila', pics: ['chapeau:violet'] }, ctx: ['boutique'],
      crit: 'Asks where the hat is, without a frame.', hint: { fr: 'Le chapeau… où ?', en: 'Look around as if searching.' } }),
    I('k3d', 3, 'role-swap', { prompt: 'Cache le chat ! Je cherche.', say: 'À toi de cacher le chat ! Où est le chat ?', model: 'Il est ici !', alt: ['Ici !', 'Sous la chaise !'], show: { pics: ['chat:gris'] }, ctx: ['parc'],
      crit: 'Hides the card and answers your « Où est le chat ? » with « Ici ! » (pointing).', hint: { fr: 'Montre : ici !', en: 'Ask twice; act puzzled.' } }),
    // ★★★★ the answer changes the next line
    I('k4a', 4, 'hide', { prompt: 'Demande où est le chat. Puis montre !', say: 'Le chat se cache…', model: 'Où est le chat ? … Ici !', show: { pics: ['chat:gris', '?'] }, ctx: ['parc', 'cabane'],
      reveal: { say: 'Le chat est sous la chaise !', show: { pics: [place('chat', 'sous', 'chaise')] } },
      crit: 'Asks, then uses your answer: touches the cat under the chair and says « Ici ! ».', hint: { fr: 'Sous la chaise… où ?', en: 'Repeat the answer slowly.' } }),
    I('k4b', 4, 'surprise', { prompt: 'Demande où est le chien. Attention !', say: 'Le chien se cache…', model: 'Où est le chien ?', alt: ['Ce n’est pas le chien ! Où est le chien ?'], show: { pics: ['chien:marron', '?'] }, ctx: ['refuge'],
      reveal: { say: 'Voilà… oh ! C’est la souris !', show: { pics: ['souris:gris'] } },
      crit: 'Notices it is the mouse, not the dog, and asks again for the dog.', hint: { fr: 'C’est le chien ? Non !', en: 'Shake your head and wait.' } }),
    I('k4c', 4, 'food', { prompt: 'Demande les deux fruits !', say: 'Il manque deux fruits.', model: 'Où est la banane ?', show: { pics: ['pomme:rouge', 'banane'] }, ctx: ['marche'],
      reveal: { say: 'Voilà la pomme !', show: { pics: ['pomme:rouge'] } },
      crit: 'Once the apple is found, asks for the OTHER fruit: « Où est la banane ? ».', hint: { fr: 'La pomme est là. Et la… ?', en: 'Point to the banana picture.' } }),
    I('k4d', 4, 'role-swap', { prompt: 'Cache la balle. Je cherche !', say: 'Où est la balle ? (Then point to the WRONG place.)', model: 'Non ! Ici !', alt: ['Non, ici !'], show: { pics: ['balle:bleu'] }, ctx: ['parc'],
      reveal: { say: 'Ici ? Sur la table ?', show: { pics: [place('balle', 'sur', 'table')] } },
      crit: 'Corrects your wrong guess: « Non ! Ici ! » and points to the real place.', hint: { fr: 'C’est ici ? Non…', en: 'Guess wrong twice if needed.' } }),
    // ★★★★★ a new scene, no frame
    I('k5a', 5, 'park', { prompt: 'Moustache se cache au parc ! Demande à Paul.', say: 'Je suis Paul. Moustache a disparu !', model: 'Où est Moustache ?', alt: ['Où est le chat ?'], ctx: ['parc'],
      show: sc('parc', { people: [{ who: 'paul', x: 700, expr: 'inquiet' }], items: [{ spec: 'chat:gris', x: 200, y: 380, w: 120 }] }),
      crit: 'Asks Paul where the cat is, then shows it and says « Ici ! ».', hint: { fr: 'Moustache, c’est le chat de Paul.', en: 'Look worried, as Paul.' } }),
    I('k5b', 5, 'market', { prompt: 'Au marché, tu cherches les pommes. Demande !', say: 'Bonjour ! Qu’est-ce que tu cherches ?', model: 'Où sont les pommes ?', alt: ['Où est la pomme ?'], ctx: ['marche'],
      show: sc('marche', { people: [{ who: 'karim', x: 700 }] }),
      crit: 'Asks where the apples are (« Où est la pomme ? » or « Où sont les pommes ? »).', hint: { fr: 'Les pommes… où ?', en: 'Play Monsieur Karim.' } }),
    I('k5c', 5, 'shelter', { prompt: 'Un petit chien se cache au refuge. Demande à Léo !', say: 'Je suis Léo. Un petit chien se cache !', model: 'Où est le petit chien ?', alt: ['Où est le chien ?'], ctx: ['refuge'],
      show: sc('refuge', { people: [{ who: 'leo', x: 720 }], items: [{ spec: 'chien:marron', x: 230, y: 330, w: 150 }] }),
      crit: 'Asks where the dog is and points to it: « Ici ! ».', hint: { fr: 'Le chien… où ?', en: 'Bark softly.' } }),
    I('k5d', 5, 'home', { prompt: 'Ton livre a disparu ! Demande.', say: 'Oh ! Le livre a disparu !', model: 'Où est mon livre ?', alt: ['Où est le livre ?'], ctx: ['cabane'],
      show: sc('cabane', { items: [{ spec: 'livre', x: 640, y: 380, w: 110 }] }),
      crit: 'Asks where the book is, then finds it: « Ici ! ».', hint: { fr: 'Le livre… où ?', en: 'Mime reading.' } })
  ];

  // =========================== GRADE 1: « qui, où, quand » ===========================
  const G1 = [
    // ★ the question word tells what kind of answer to touch: a person, a place, a time
    I('g1-1a', 1, 'qui', { prompt: 'Lis la question. Touche la réponse.', line: true, say: 'Qui vient à la fête ?', model: 'Qui vient à la fête ? Inès !', ctx: ['cabane'],
      choose: { opts: [{ who: 'ines' }, { words: ['sur la place'] }, { words: ['samedi'] }], ans: 0 },
      crit: 'Touches the person: « qui » asks for a person.', hint: { fr: 'Qui ? Une personne !', en: 'Point to people in the room.' } }),
    I('g1-1b', 1, 'ou', { prompt: 'Lis la question. Touche la réponse.', line: true, say: 'Où est la fête ?', model: 'Où est la fête ? Sur la place !', ctx: ['cabane'],
      choose: { opts: [{ who: 'sami' }, { words: ['sur la place'] }, { words: ['dimanche'] }], ans: 1 },
      crit: 'Touches the place: « où » asks for a place.', hint: { fr: 'Où ? Un endroit !', en: 'Point around the room.' } }),
    I('g1-1c', 1, 'quand', { prompt: 'Lis la question. Touche la réponse.', line: true, say: 'Quand est le marché ?', model: 'Quand est le marché ? Le matin !', ctx: ['marche'],
      choose: { opts: [{ who: 'karim' }, { words: ['au marché'] }, { words: ['le matin'] }], ans: 2 },
      crit: 'Touches the time: « quand » asks for a time.', hint: { fr: 'Quand ? Le matin, le soir…', en: 'Point to a clock or a window.' } }),
    I('g1-1d', 1, 'quand', { prompt: 'Lis la question. Touche la réponse.', line: true, say: 'Quand mange le lapin ?', model: 'Quand mange le lapin ? À midi !', ctx: ['refuge'],
      choose: { opts: [{ who: 'leo' }, { words: ['dans la cage'] }, { words: ['à midi'] }], ans: 2 },
      crit: 'Touches « à midi » (a time).', hint: { fr: 'Quand ? À quelle heure ?', en: 'Tap your wrist like a watch.' } }),
    // ★★ complete the question
    I('g1-2a', 2, 'qui', { prompt: 'Il manque une personne. Pose la question.', say: 'Quelqu’un vient à la fête… mais qui ?', frame: '___ vient à la fête ?', model: 'Qui vient à la fête ?', show: { pics: ['?', 'gateau'] }, ctx: ['cabane'],
      crit: 'Starts with « Qui » because a person is missing.', hint: { fr: 'Une personne : qui ?', en: 'Point to the « ? » card.' } }),
    I('g1-2b', 2, 'ou', { prompt: 'Moustache a disparu. Pose la question à Paul.', say: 'Moustache a disparu !', frame: '___ est Moustache ?', model: 'Où est Moustache ?', show: { who: 'paul', pics: ['?'] }, ctx: ['parc'],
      crit: 'Starts with « Où » because a place is missing.', hint: { fr: 'Un endroit : où ?', en: 'Look around.' } }),
    I('g1-2c', 2, 'quand', { prompt: 'Sur l’invitation, il manque le jour. Pose la question.', say: 'Regarde l’invitation.', frame: '___ est la fête ?', model: 'Quand est la fête ?', show: { pics: ['invitation'], words: ['sur la place', '?'] }, ctx: ['cabane'],
      crit: 'Starts with « Quand » because the day is missing (the place is already written).', hint: { fr: 'Le jour… quand ?', en: 'Point to « sur la place »: we already know where.' } }),
    I('g1-2d', 2, 'qui', { prompt: 'Une commande pour une robe ! Pose la question.', say: 'Dring ! Une commande pour une robe rose !', frame: '___ veut la robe ?', model: 'Qui veut la robe ?', show: { pics: ['robe:rose', '?'] }, ctx: ['boutique'],
      crit: 'Asks « Qui veut la robe ? ».', hint: { fr: 'Une cliente… qui ?', en: 'Mime a phone.' } }),
    // ★★★ the missing information decides the question word
    I('g1-3a', 3, 'invitation', { prompt: 'Il manque quelque chose ! Pose la bonne question.', say: 'Lis l’invitation. Qu’est-ce qui manque ?', model: 'Où est la fête ?', show: { pics: ['invitation'], words: ['samedi', '?'] }, ctx: ['cabane'],
      crit: 'Asks « Où… ? » because the day is there but the place is missing.', hint: { fr: 'On sait quand. On ne sait pas…', en: 'Read « samedi » together first.' } }),
    I('g1-3b', 3, 'park', { prompt: 'Il manque quelqu’un ! Pose la bonne question.', say: 'Quelqu’un vient jouer au parc à midi.', model: 'Qui vient au parc ?', alt: ['Qui vient jouer ?'], show: { pics: ['?'], words: ['au parc', 'à midi'] }, ctx: ['parc'],
      crit: 'Asks « Qui… ? » (the place and time are given).', hint: { fr: 'On sait où et quand. Mais…', en: 'Point to the « ? » card.' } }),
    I('g1-3c', 3, 'market', { prompt: 'Il manque le jour du marché ! Pose la bonne question.', say: 'Monsieur Karim vend des fruits au marché.', model: 'Quand est le marché ?', alt: ['Quand vient Monsieur Karim ?'], show: { who: 'karim', words: ['au marché', '?'] }, ctx: ['marche'],
      crit: 'Asks « Quand… ? ».', hint: { fr: 'Quel jour ? Quand… ?', en: 'Point to a calendar.' } }),
    I('g1-3d', 3, 'shelter', { prompt: 'Le lapin n’est pas dans sa cage ! Pose une question à Léo.', say: 'Oh non, la cage est vide !', model: 'Où est le lapin ?', alt: ['Où est le lapin, Léo ?'], show: { who: 'leo', pics: ['lapin:blanc', '?'] }, ctx: ['refuge'],
      crit: 'Asks « Où est le lapin ? ».', hint: { fr: 'Le lapin… où ?', en: 'Look inside an empty box.' } }),
    // ★★★★ use the answer: the next question or action follows from it
    I('g1-4a', 4, 'toy', { prompt: 'Trouve le ballon. Pose des questions !', say: 'Quelqu’un a le ballon…', model: 'Qui a le ballon ? … Où est Sami ?', alt: ['Qui a le ballon ? … Sami, tu es où ?'], show: { pics: ['ballon:rouge', '?'] }, ctx: ['parc'],
      reveal: { say: 'C’est Sami qui a le ballon !', show: { who: 'sami', pics: ['ballon:rouge'] } },
      crit: 'Asks « Qui… ? », then uses the answer to ask where Sami is (or to go to Sami).', hint: { fr: 'C’est Sami. Et Sami est… ?', en: 'Repeat « Sami » and look around.' } }),
    I('g1-4b', 4, 'role-swap', { prompt: 'Lis la carte. Réponds, puis pose une question !', say: 'Quand est la fête ?', model: 'Dimanche ! Où est la fête ?', show: { words: ['dimanche'], pics: ['gateau'] }, ctx: ['cabane'],
      reveal: { say: 'Et moi, j’ai la carte du lieu !', show: { words: ['dans la cabane'] } },
      crit: 'Answers your « Quand ? » from the card, then asks you « Où ? » and listens: « dans la cabane ».', hint: { fr: 'Tu sais quand. Demande où !', en: 'Swap roles: you hold the place card.' } }),
    I('g1-4c', 4, 'meal', { prompt: 'Demande quand mange Biscuit. Attention !', say: 'Biscuit a faim !', model: 'Quand mange Biscuit ? … Où sont les croquettes ?', show: { pics: ['chien:marron', '?'] }, ctx: ['refuge'],
      reveal: { say: 'À midi ! Mais oh ! Il n’y a plus de croquettes !', show: { words: ['à midi'], pics: ['croquettes'], cross: 0 } },
      crit: 'Asks « Quand… ? », then reacts to the new problem with « Où sont les croquettes ? ».', hint: { fr: 'Plus de croquettes… où sont… ?', en: 'Show an empty bowl.' } }),
    I('g1-4d', 4, 'mystery', { prompt: 'La cliente mystère ! Pose des questions.', say: 'Une cliente vient bientôt…', model: 'Qui est la cliente ? … Quand vient Mamie Jo ?', alt: ['Qui est la cliente ? … Quand est-ce qu’elle vient ?'], show: { pics: ['?'] }, ctx: ['boutique'],
      reveal: { say: 'C’est Mamie Jo !', show: { who: 'mamiejo' } },
      crit: 'Asks « Qui… ? », then a « Quand… ? » question about Mamie Jo.', hint: { fr: 'C’est Mamie Jo. Elle vient… quand ?', en: 'Point to a calendar.' } }),
    // ★★★★★ a new scene: plan with qui, où, quand
    I('g1-5a', 5, 'game', { prompt: 'Paul prépare un jeu. Pose des questions : qui, où, quand.', say: 'Je suis Paul. On fait un jeu !', model: 'Qui joue ? Où est le jeu ? Quand commence le jeu ?', ctx: ['parc'],
      show: sc('parc', { people: [{ who: 'paul', x: 700, expr: 'joie' }], items: [{ spec: 'ballon:rouge', x: 260, y: 340, w: 140 }] }),
      crit: 'Asks at least two different question words (qui / où / quand) and listens to each answer.', hint: { fr: 'Qui ? Où ? Quand ?', en: 'Count the questions on your fingers.' } }),
    I('g1-5b', 5, 'market', { prompt: 'Tu aides Monsieur Karim. Pose des questions.', say: 'Je suis Monsieur Karim. Aide-moi !', model: 'Qui veut des pommes ? Où sont les carottes ?', alt: ['Quand arrivent les clients ?'], ctx: ['marche'],
      show: sc('marche', { people: [{ who: 'karim', x: 720 }] }),
      crit: 'Two different question words, each one fitting what they want to know.', hint: { fr: 'Les clients… qui ? Les fruits… où ?', en: 'Answer each question in role.' } }),
    I('g1-5c', 5, 'shelter', { prompt: 'Un chat arrive au refuge. Pose des questions à Léo.', say: 'Je suis Léo. Un chat arrive !', model: 'Qui apporte le chat ? Où va le chat ?', alt: ['Quand arrive le chat ?'], ctx: ['refuge'],
      show: sc('refuge', { people: [{ who: 'leo', x: 720, expr: 'surpris' }], items: [{ spec: 'chat:orange', x: 260, y: 330, w: 150 }] }),
      crit: 'Two different question words about the new cat.', hint: { fr: 'Qui ? Où ? Quand ?', en: 'Act surprised as Léo.' } }),
    I('g1-5d', 5, 'party', { prompt: 'C’est la fête du quartier ! Pose des questions à ton ami.', say: 'Il y a une fête !', model: 'Qui vient à la fête ? Quand est la fête ? Où est la fête ?', ctx: ['place', 'cabane'],
      show: sc('place', { people: [{ who: 'sami', x: 680, expr: 'joie' }] }),
      crit: 'Uses qui, où and quand (any order) and listens to the answers.', hint: { fr: 'Trois questions : qui, où, quand.', en: 'Hold up three fingers.' } })
  ];

  // =========================== GRADE 2: « pourquoi, comment, combien de » ===========================
  const G2 = [
    // ★ the answer that fits the question word
    I('g2-1a', 1, 'combien', { prompt: 'Lis la question. Touche la réponse.', line: true, say: 'Combien de pommes pour le pique-nique ? Quatre !', model: 'Combien de pommes ? Quatre pommes.', ctx: ['parc'],
      choose: { opts: [{ pics: ['pomme#4'] }, { pics: ['pomme#2'] }], ans: 0 },
      crit: 'Touches the four apples (« combien de » = how many).', hint: { fr: 'Combien ? Compte !', en: 'Count on your fingers.' } }),
    I('g2-1b', 1, 'comment', { prompt: 'Lis la question. Touche la réponse.', line: true, say: 'Comment est-ce qu’on va au parc ? À pied !', model: 'Comment est-ce qu’on va au parc ? À pied.', ctx: ['parc'],
      choose: { opts: [{ acts: ['marcher'] }, { acts: ['nager'] }], ans: 0 },
      crit: 'Touches walking (« comment » = how).', hint: { fr: 'À pied : on marche !', en: 'Walk on the spot.' } }),
    I('g2-1c', 1, 'pourquoi', { prompt: 'Lis la question. Touche la réponse.', line: true, say: 'Pourquoi est-ce que Léo prend une couverture ? Parce que le chien a froid.', model: 'Parce que le chien a froid.', ctx: ['refuge'],
      choose: { opts: [{ pics: ['chien:marron'], wx: 'froid' }, { pics: ['chien:marron'], wx: 'chaud' }], ans: 0 },
      crit: 'Touches the cold picture (« pourquoi » asks for a reason).', hint: { fr: 'Pourquoi ? Parce qu’il a…', en: 'Shiver.' } }),
    I('g2-1d', 1, 'combien', { prompt: 'Lis la question. Touche la réponse.', line: true, say: 'Combien de gâteaux pour la fête ? Trois !', model: 'Combien de gâteaux ? Trois gâteaux.', ctx: ['cabane'],
      choose: { opts: [{ pics: ['gateau#3'] }, { pics: ['gateau#5'] }], ans: 0 },
      crit: 'Touches the three cakes.', hint: { fr: 'Un, deux, trois…', en: 'Count slowly.' } }),
    // ★★ complete the question
    I('g2-2a', 2, 'combien', { prompt: 'On prépare le pique-nique. Pose la question.', say: 'Il faut des pommes. Mais combien ?', frame: '___ de pommes est-ce qu’on prend ?', model: 'Combien de pommes est-ce qu’on prend ?', show: { pics: ['panier', 'pomme:rouge'] }, ctx: ['parc'],
      crit: 'Starts with « Combien de… » (a number is missing).', hint: { fr: 'Un nombre : combien de… ?', en: 'Hold up a few fingers with a puzzled face.' } }),
    I('g2-2b', 2, 'comment', { prompt: 'Pose la question.', say: 'On va au parc. À pied ? En courant ?', frame: '___ est-ce qu’on va au parc ?', model: 'Comment est-ce qu’on va au parc ?', show: { acts: ['marcher', 'courir'] }, ctx: ['parc'],
      crit: 'Starts with « Comment » (the way is missing).', hint: { fr: 'De quelle façon ? Comment… ?', en: 'Point to the two ways.' } }),
    I('g2-2c', 2, 'pourquoi', { prompt: 'Le sac de Sami est vide ! Pose la question.', say: 'Regarde : le sac de Sami est vide.', frame: '___ est-ce que le sac de Sami est vide ?', model: 'Pourquoi est-ce que le sac de Sami est vide ?', show: { who: 'sami', pics: ['sacados:bleu'] }, ctx: ['place'],
      crit: 'Starts with « Pourquoi » (the reason is missing).', hint: { fr: 'La raison : pourquoi… ?', en: 'Shrug.' } }),
    I('g2-2d', 2, 'combien', { prompt: 'Les lapins ont faim. Pose la question à Léo.', say: 'Les lapins ont faim !', frame: 'Combien de ___ est-ce qu’on donne aux lapins ?', model: 'Combien de carottes est-ce qu’on donne aux lapins ?', show: { pics: ['lapin:blanc', 'carotte'] }, ctx: ['refuge'],
      crit: 'Completes with a plural noun after « combien de » (carottes).', hint: { fr: 'Combien de carottes… ?', en: 'Point to the carrot.' } }),
    // ★★★ ask alone for the missing information
    I('g2-3a', 3, 'picnic', { prompt: 'On prépare le pique-nique. Demande ce qu’il faut !', say: 'Je fais le panier. Pose-moi une question.', model: 'Combien de pommes est-ce qu’il faut ?', alt: ['Combien de fraises est-ce qu’on prend ?', 'Comment est-ce qu’on porte le panier ?'], show: { pics: ['panier', '?'] }, ctx: ['parc'],
      crit: 'A real question with combien de / comment / pourquoi; answer it and let them use the answer.', hint: { fr: 'Combien de… ? Comment… ?', en: 'Wait; give the first word only if needed.' } }),
    I('g2-3b', 3, 'recipe', { prompt: 'Mamie Jo fait un gâteau. Demande comment !', say: 'Je fais un gâteau !', model: 'Comment est-ce que tu fais le gâteau ?', alt: ['Comment fais-tu le gâteau ?'], show: { who: 'mamiejo', pics: ['gateau'] }, ctx: ['cabane'],
      crit: 'Asks « Comment… ? » about the cake.', hint: { fr: 'Comment… ?', en: 'Mime stirring.' } }),
    I('g2-3c', 3, 'reason', { prompt: 'Inès ne vient pas au parc. Demande pourquoi.', say: 'Je ne viens pas au parc aujourd’hui.', model: 'Pourquoi est-ce que tu ne viens pas ?', alt: ['Pourquoi tu ne viens pas au parc ?'], show: { who: 'ines', wx: 'pluie' }, ctx: ['parc', 'place'],
      crit: 'Asks « Pourquoi… ? »; you answer « Parce qu’il pleut ».', hint: { fr: 'Pourquoi… ?', en: 'Look sad, as Inès.' } }),
    I('g2-3d', 3, 'market', { prompt: 'Monsieur Karim vend des carottes. Demande le prix !', say: 'Bonjour ! Des carottes ?', model: 'Combien coûtent les carottes ?', alt: ['Combien est-ce que ça coûte ?'], show: { who: 'karim', pics: ['carotte#6'] }, ctx: ['marche'],
      crit: 'Asks the price with « Combien… ? ».', hint: { fr: 'Le prix : combien… ?', en: 'Rub fingers together for money.' } }),
    // ★★★★ the answer changes the plan
    I('g2-4a', 4, 'picnic', { prompt: 'Demande combien d’amis viennent. Puis décide !', say: 'Des amis viennent au pique-nique.', model: 'Combien d’amis viennent ? … Alors, on prend cinq pommes.', show: { pics: ['panier', 'pomme:rouge'] }, ctx: ['parc'],
      reveal: { say: 'Cinq amis viennent !', show: { words: ['5 amis'], pics: ['pomme#5'] } },
      crit: 'Asks « Combien de… ? », then uses the answer in a decision (« Alors / donc, on prend cinq pommes »).', hint: { fr: 'Cinq amis… alors combien de pommes ?', en: 'Point to the five apples.' } }),
    I('g2-4b', 4, 'weather', { prompt: 'Sami prend un parapluie au soleil ! Demande pourquoi.', say: 'Je prends mon parapluie.', model: 'Pourquoi est-ce que tu prends un parapluie ? … Alors, je prends mon parapluie aussi.', show: { who: 'sami', pics: ['parapluie:bleu'], wx: 'soleil' }, ctx: ['place'],
      reveal: { say: 'Parce qu’il va pleuvoir cet après-midi !', show: { wx: 'pluie' } },
      crit: 'Asks « Pourquoi… ? », then changes their own plan using the answer.', hint: { fr: 'Il va pleuvoir… alors ?', en: 'Point to the rain.' } }),
    I('g2-4c', 4, 'market', { prompt: 'Tu as deux euros. Demande les prix !', say: 'Qu’est-ce que tu veux ?', model: 'Combien coûte le gâteau ? … J’ai deux euros, donc je prends des pommes.', show: { pics: ['gateau', 'pomme#3'], words: ['2 €'] }, ctx: ['marche'],
      reveal: { say: 'Le gâteau coûte trois euros. Les pommes coûtent un euro.', show: { words: ['gâteau : 3 €', 'pommes : 1 €'] } },
      crit: 'Asks a price, then decides from the answer (too expensive → something else).', hint: { fr: 'Trois euros… tu as deux euros, donc… ?', en: 'Show two coins.' } }),
    I('g2-4d', 4, 'recipe', { prompt: 'On fait une salade de fruits. Demande combien !', say: 'Il faut des bananes et des fraises.', model: 'Combien de bananes est-ce qu’on met ? … Donc on prend deux bananes et dix fraises.', show: { pics: ['bol', 'banane', 'fraise'] }, ctx: ['cabane', 'marche'],
      reveal: { say: 'Deux bananes et dix fraises !', show: { pics: ['banane#2', 'fraise#10'] } },
      crit: 'Asks « Combien de… ? », listens, then repeats the plan with the numbers heard.', hint: { fr: 'Deux bananes et… ?', en: 'Count the strawberries together.' } }),
    // ★★★★★ plan in a new scene
    I('g2-5a', 5, 'picnic', { prompt: 'Organise le pique-nique avec Paul. Pose des questions, puis décide.', say: 'Je suis Paul. On fait un pique-nique ?', model: 'Combien d’amis viennent ? Comment est-ce qu’on va au parc ? Alors, on prend cinq pommes et on y va à pied.', ctx: ['parc'],
      show: sc('parc', { people: [{ who: 'paul', x: 700, expr: 'joie' }], items: [{ spec: 'panier', x: 280, y: 360, w: 150 }] }),
      crit: 'Two different question words, then a decision that uses your answers.', hint: { fr: 'Combien ? Comment ? Alors…', en: 'Give clear answers they can use.' } }),
    I('g2-5b', 5, 'shelter', { prompt: 'Léo a un nouveau chien. Pose des questions.', say: 'Je suis Léo. Voici un nouveau chien !', model: 'Comment s’appelle le chien ? Pourquoi est-ce qu’il est ici ? Combien de croquettes est-ce qu’il mange ?', ctx: ['refuge'],
      show: sc('refuge', { people: [{ who: 'leo', x: 720 }], items: [{ spec: 'chien:noir', x: 260, y: 320, w: 160 }] }),
      crit: 'Two or three question words, each followed by listening to your answer.', hint: { fr: 'Son nom ? Comment… ?', en: 'Answer as Léo; add one surprising detail.' } }),
    I('g2-5c', 5, 'shop', { prompt: 'Une cliente veut des chaussettes. Pose des questions.', say: 'Bonjour ! Je voudrais des chaussettes.', model: 'Combien de paires est-ce que vous voulez ? Pourquoi est-ce que vous voulez des chaussettes ?', alt: ['Comment est-ce que vous les voulez : longues ou courtes ?'], ctx: ['boutique'],
      show: sc('boutique', { people: [{ who: 'mamiejo', x: 700 }] }),
      crit: 'Asks with combien de / pourquoi / comment and uses « vous » with the customer.', hint: { fr: 'Combien de paires… ?', en: 'Play a fussy customer.' } }),
    I('g2-5d', 5, 'party', { prompt: 'Prépare la fête du quartier avec Mamie Jo.', say: 'Je suis Mamie Jo. On prépare la fête !', model: 'Combien de ballons est-ce qu’il faut ? Comment est-ce qu’on décore la place ? Pourquoi est-ce qu’on fait la fête ?', ctx: ['cabane', 'place'],
      show: sc('place', { people: [{ who: 'mamiejo', x: 700, expr: 'joie' }], items: [{ spec: 'ballon:rouge', x: 160, y: 120, w: 120 }, { spec: 'guirlande:jaune', x: 420, y: 80, w: 260 }] }),
      crit: 'Two or three question words; then a decision from your answers.', hint: { fr: 'Combien de… ? Comment… ?', en: 'Answer in a way that needs a decision.' } })
  ];

  // =========================== GRADE 3: « quel, quelle, quels, quelles » + « est-ce que » ===========================
  const G3 = [
    // ★ read: which question is written correctly? (quel / quelle / quels / quelles sound the same)
    I('g3-1a', 1, 'quelle', { prompt: 'Lis. Quelle question va avec l’image ?', say: 'Lis les deux questions. Laquelle est bien écrite pour l’écharpe ?', model: 'Quelle écharpe ?', show: { pics: ['echarpe:rouge'] }, ctx: ['boutique'],
      choose: { opts: [{ words: ['Quelle écharpe ?'] }, { words: ['Quel écharpe ?'] }], ans: 0 },
      crit: 'Chooses « Quelle » (écharpe is feminine: une écharpe). Ask: « Comment le sais-tu ? »', hint: { fr: 'On dit « une écharpe »…', en: 'They sound the same: look at the noun.' } }),
    I('g3-1b', 1, 'quels', { prompt: 'Lis. Quelle question va avec l’image ?', say: 'Lis les deux questions pour les gants.', model: 'Quels gants ?', show: { pics: ['gants:bleu'] }, ctx: ['place'],
      choose: { opts: [{ words: ['Quels gants ?'] }, { words: ['Quelles gants ?'] }], ans: 0 },
      crit: 'Chooses « Quels » (des gants: masculine plural).', hint: { fr: 'On dit « des gants », « les gants »… masculin.', en: 'Say « un gant » to hear the gender.' } }),
    I('g3-1c', 1, 'quelles', { prompt: 'Lis. Quelle question va avec l’image ?', say: 'Lis les deux questions pour les chaussures.', model: 'Quelles chaussures ?', show: { pics: ['chaussures:rouge'] }, ctx: ['boutique'],
      choose: { opts: [{ words: ['Quel chaussures ?'] }, { words: ['Quelles chaussures ?'] }], ans: 1 },
      crit: 'Chooses « Quelles » (des chaussures: feminine plural).', hint: { fr: 'Une chaussure… des chaussures.', en: 'Feminine and plural: -les + s.' } }),
    I('g3-1d', 1, 'est-ce que', { prompt: 'Lis la question. Touche l’image où la réponse est « oui ».', line: true, say: 'Est-ce que le chat est sous la chaise ?', model: 'Est-ce que le chat est sous la chaise ? Oui !', ctx: ['parc', 'cabane'],
      choose: { opts: [{ pics: [place('chat', 'sur', 'table')] }, { pics: [place('chat', 'sous', 'chaise')] }], ans: 1 },
      crit: 'Touches the picture where the answer to the « est-ce que » question is yes.', hint: { fr: 'Est-ce que… ? Oui ou non ?', en: '« Est-ce que » turns a sentence into a yes/no question.' } }),
    // ★★ complete the question
    I('g3-2a', 2, 'quelle', { prompt: 'Pose la question à ton ami.', say: 'Il y a deux écharpes.', frame: '___ écharpe est-ce que tu préfères ?', model: 'Quelle écharpe est-ce que tu préfères ?', show: { pics: ['echarpe:gris', 'echarpe:rouge'] }, ctx: ['boutique'],
      crit: 'Says « Quelle écharpe est-ce que… ? ». If written: quelle (feminine).', hint: { fr: 'Quelle… ?', en: 'Point to both scarves.' } }),
    I('g3-2b', 2, 'quels', { prompt: 'Pose la question.', say: 'Il y a deux paires de gants.', frame: '___ gants sont à Sami ?', model: 'Quels gants sont à Sami ?', show: { who: 'sami', pics: ['gants:gris', 'gants:bleu'] }, ctx: ['place'],
      crit: 'Asks « Quels gants… ? ». Then answer and let them point.', hint: { fr: 'Quels gants… ?', en: 'Hold up two pairs.' } }),
    I('g3-2c', 2, 'est-ce que', { prompt: 'Pose une question avec « est-ce que ».', say: 'On cherche Moustache.', frame: '___ Moustache est dans le buisson ?', model: 'Est-ce que Moustache est dans le buisson ?', show: { pics: ['chat:gris', 'buisson'] }, ctx: ['parc'],
      crit: 'Starts with « Est-ce que » and keeps the sentence order after it.', hint: { fr: 'Est-ce que… ?', en: 'Answer « Non ! » so they ask again.' } }),
    I('g3-2d', 2, 'quelles', { prompt: 'On décore la table. Pose la question.', say: 'Il y a des fleurs rouges et des fleurs jaunes.', frame: '___ fleurs est-ce qu’on met sur la table ?', model: 'Quelles fleurs est-ce qu’on met sur la table ?', show: { pics: ['fleur:rouge', 'fleur:jaune', 'table'] }, ctx: ['cabane'],
      crit: 'Asks « Quelles fleurs… ? ».', hint: { fr: 'Quelles fleurs… ?', en: 'Point to both colours.' } }),
    // ★★★ ask a precise question, then an unscripted follow-up
    I('g3-3a', 3, 'shop', { prompt: 'Demande à ton ami ses chaussures préférées. Puis pose une autre question.', say: 'Pose-moi une question, puis une autre !', model: 'Quelles chaussures est-ce que tu préfères ? Pourquoi ?', alt: ['Quelles chaussures est-ce que tu préfères ? Est-ce qu’elles sont confortables ?'], show: { pics: ['baskets:rouge', 'bottes:jaune', 'sandales:marron'] }, ctx: ['boutique'],
      crit: 'A « quel(le)s » question, then a follow-up that uses your answer (not prepared in advance).', hint: { fr: 'Et ensuite ? Pourquoi… ? Est-ce que… ?', en: 'Give an answer that invites a follow-up.' } }),
    I('g3-3b', 3, 'shelter', { prompt: 'Demande à Léo son animal préféré. Puis pose une autre question.', say: 'Je suis Léo. Pose-moi des questions !', model: 'Quel animal est-ce que tu préfères ? Est-ce qu’il est gentil ?', show: { who: 'leo', pics: ['chien:marron', 'chat:orange', 'lapin:blanc'] }, ctx: ['refuge'],
      crit: '« Quel animal… ? » then a follow-up about the animal named.', hint: { fr: 'Quel animal… ? Et… ?', en: 'Name an animal with a story attached.' } }),
    I('g3-3c', 3, 'market', { prompt: 'Demande à Monsieur Karim quels fruits il vend. Puis pose une autre question.', say: 'Bonjour ! Je suis Monsieur Karim.', model: 'Quels fruits est-ce que vous vendez ? Est-ce que les fraises sont sucrées ?', show: { who: 'karim', pics: ['pomme:rouge', 'poire', 'fraise'] }, ctx: ['marche'],
      crit: '« Quels fruits… ? » with « vous », then a follow-up.', hint: { fr: 'Quels fruits… ? Est-ce que… ?', en: 'Answer with a list; let them pick one to ask about.' } }),
    I('g3-3d', 3, 'weather', { prompt: 'Demande le temps qu’il fait. Puis pose une autre question.', say: 'Tu veux savoir le temps ?', model: 'Quel temps fait-il aujourd’hui ? Est-ce qu’il va pleuvoir demain ?', show: { wx: 'pluie', words: ['aujourd’hui', 'demain'] }, ctx: ['place'],
      crit: '« Quel temps… ? » then a follow-up with « est-ce que ».', hint: { fr: 'Quel temps… ? Et demain ?', en: 'Point to the window.' } }),
    // ★★★★ the answer brings new information: adapt and follow up
    I('g3-4a', 4, 'clothes', { prompt: 'Demande quelle écharpe ton ami veut. Attention !', say: 'Il y a deux écharpes.', model: 'Quelle écharpe est-ce que tu veux ? … Alors, est-ce que tu veux la rouge ?', show: { pics: ['echarpe:gris', 'echarpe:rouge'] }, ctx: ['boutique'],
      reveal: { say: 'Je veux la grise… Mais attention : la grise est à Inès !', show: { who: 'ines', pics: ['echarpe:gris'] } },
      crit: 'Asks with « quelle », then adapts to the new information with a new question (« Est-ce que tu veux la rouge ? »).', hint: { fr: 'La grise est à Inès… alors ?', en: 'Wait for them to offer the other one.' } }),
    I('g3-4b', 4, 'shelter', { prompt: 'Demande quel chien on promène. Attention !', say: 'On promène un chien ?', model: 'Quel chien est-ce qu’on promène ? … Alors, est-ce qu’on promène le chien noir ?', show: { pics: ['chien:marron', 'chien:noir'] }, ctx: ['refuge'],
      reveal: { say: 'Le chien marron a mal à la patte !', show: { pics: ['chien:marron'], cross: 0 } },
      crit: 'Asks « Quel chien… ? », then uses the new fact to ask about the other dog.', hint: { fr: 'Le chien marron ne peut pas… alors ?', en: 'Limp with your hand.' } }),
    I('g3-4c', 4, 'picnic', { prompt: 'Demande quels fruits on prend. Attention !', say: 'On prépare le panier.', model: 'Quels fruits est-ce qu’on prend ? … Alors, est-ce qu’on prend des fraises ?', show: { pics: ['panier', 'banane', 'fraise'] }, ctx: ['parc'],
      reveal: { say: 'Des bananes ! Ah non… Paul n’aime pas les bananes.', show: { who: 'paul', pics: ['banane'], cross: 0 } },
      crit: 'Asks « Quels fruits… ? », then proposes something else because of Paul.', hint: { fr: 'Paul n’aime pas les bananes… alors ?', en: 'Make a face as Paul.' } }),
    I('g3-4d', 4, 'market', { prompt: 'Demande quelles pommes Monsieur Karim a. Attention !', say: 'Je suis Monsieur Karim.', model: 'Quelles pommes est-ce que vous avez ? … Est-ce que les pommes vertes sont sucrées ?', show: { who: 'karim', pics: ['pomme:rouge'] }, ctx: ['marche'],
      reveal: { say: 'Il n’y a plus de pommes rouges. J’ai des pommes vertes.', show: { pics: ['pomme:rouge', 'pomme:vert'], cross: 0 } },
      crit: 'Asks « Quelles pommes… ? », then a follow-up about the green apples.', hint: { fr: 'Plus de rouges… et les vertes ?', en: 'Hold up a green object.' } }),
    // ★★★★★ an interview in a new scene
    I('g3-5a', 5, 'reporter', { prompt: 'Tu es reporter à la fête ! Interviewe Madame Lila.', say: 'Je suis Madame Lila. Pose-moi tes questions !', model: 'Quelle est votre couleur préférée ? Est-ce que vous aimez la fête ? Pourquoi ?', ctx: ['place', 'boutique'],
      show: sc('place', { people: [{ who: 'lila', x: 700, expr: 'joie' }] }),
      crit: 'Two precise questions (quel… / est-ce que…) with « vous », then a follow-up to one of your answers.', hint: { fr: 'Quelle… ? Est-ce que… ?', en: 'Give one surprising answer to invite a follow-up.' } }),
    I('g3-5b', 5, 'game', { prompt: 'Un nouveau jeu au parc. Pose des questions à Paul.', say: 'Je suis Paul. J’ai un nouveau jeu !', model: 'Quelles sont les règles ? Est-ce qu’on joue en équipe ? Combien de joueurs est-ce qu’il faut ?', ctx: ['parc'],
      show: sc('parc', { people: [{ who: 'paul', x: 700, expr: 'joie' }], items: [{ spec: 'drapeau:rouge', x: 260, y: 300, w: 140 }] }),
      crit: 'Precise questions and a follow-up that depends on your answer.', hint: { fr: 'Quelles règles ? Est-ce que… ?', en: 'Make the rules a little strange.' } }),
    I('g3-5c', 5, 'shop', { prompt: 'Une cliente cherche un cadeau. Aide-la avec des questions.', say: 'Je cherche un cadeau pour mon petit-fils.', model: 'Quel âge a votre petit-fils ? Quelle couleur est-ce qu’il préfère ? Est-ce qu’il aime les chapeaux ?', ctx: ['boutique'],
      show: sc('boutique', { people: [{ who: 'mamiejo', x: 700 }], items: [{ spec: 'cadeau', x: 260, y: 340, w: 140 }] }),
      crit: 'Uses quel/quelle and est-ce que, then suggests a gift from your answers.', hint: { fr: 'Quel âge… ? Quelle couleur… ?', en: 'Answer as a grandmother.' } }),
    I('g3-5d', 5, 'shelter', { prompt: 'Une famille veut adopter un animal. Pose des questions.', say: 'Bonjour ! Nous voulons adopter un animal.', model: 'Quel animal est-ce que vous voulez ? Est-ce que vous avez un jardin ? Pourquoi ?', ctx: ['refuge'],
      show: sc('refuge', { people: [{ who: 'leo', x: 720 }], items: [{ spec: 'chat:gris', x: 220, y: 340, w: 130 }, { spec: 'lapin:blanc', x: 420, y: 360, w: 120 }] }),
      crit: 'Precise questions with « vous », then a recommendation that uses your answers.', hint: { fr: 'Quel animal… ? Est-ce que… ?', en: 'Mention a small flat: they should suggest a small animal.' } })
  ];

  P.add({
    id: 'cherche', title: 'Trouve ce qu’il te faut', skill: 'parole',
    goal: 'Ask the question that gets the missing information, listen, then use the answer (K Où est… ? / Ici ! · G1 qui, où, quand · G2 pourquoi, comment, combien de · G3 quel/quelle/quels/quelles, est-ce que + a follow-up). Your mark decides the next prompt.',
    tutorFr: 'Qu’est-ce qu’il te faut savoir ? Pose la question !',
    tutorEn: 'Hold the information (a hidden card, a time, a price). The child asks; answer exactly what was asked, then let them use your answer. Mark Independent / With help / Try again. At ★★★★ use « Reveal the new information ».',
    words: { 0: ['où est', 'ici'], 1: ['qui', 'où', 'quand'], 2: ['pourquoi', 'comment', 'combien'], 3: ['quel', 'quelle', 'quels', 'quelles', 'est-ce que'] },
    grades: { 0: K, 1: G1, 2: G2, 3: G3 }
  });
})(typeof window !== 'undefined' ? window : globalThis);
