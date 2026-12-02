/* « CE QU’ON VEUT DIRE » — the tutor's six lessons (Mon parcours), organised by what we want to SAY.
   Each lesson is paired with a children's mission in unit 7 (content/lessons/u7-on-parle.js): `kids`.
   focus: 1–2 language choices explained in plain English (what a French speaker communicates, what changes
          if you swap a word, a reusable frame, a likely English-speaker mistake, one line for a child,
          and an honest note when something is fixed or depends on context).
   practice: one question at a time. kinds: write (type French), choose, react (a child surprises you),
          explain (in your own words). Rules are regular expressions on the answer (lower-case, straight ').
   recall: patterns from EARLIER lessons, on the new topic, to see whether they stuck.
   Checking `accept` answers against the rules is part of tests/content-check.js. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const DI = ARA.dire;
  const NO_NON = { not: /^(non|no)\b/, soft: true, msg: 'Starting with « Non » tells the child their thinking was wrong, when they are usually one idea away. Recast instead: say the right form back, warmly, and keep playing.' };

  // =====================================================================
  DI.add({
    id: 'd1', kids: 'u7l1', place: 'boutique', say: 'Help me find it',
    title: 'Décrire pour retrouver',
    can: { kids: 'Describe a piece of clothing (what, colour, size) and say where to look.', me: 'Explain porter vs mettre, and why French says ses gants when one person owns them.' },
    links: 'First lesson: these two patterns come back in lessons 2, 3, 4, 5 and 6.',
    focus: [
      { id: 'porter-mettre', title: 'porter vs mettre',
        says: ['Il porte un manteau describes a state: the coat is already on. It is a photo. It also covers habits: Il porte toujours un manteau rouge (he always wears a red coat).',
          'Il met son manteau is an action happening now: the moment he puts it on. It is a film. Use it when you narrate someone getting ready.',
          'English “is putting on” is just met: French has no -ing form, the plain present covers it. Il est en train de mettre son manteau only when you want to stress “right in the middle of it”.'],
        swaps: [['Il porte un manteau.', 'Description: he has a coat on (new information).'], ['Il porte son manteau.', 'The coat we know is his, and it is on — OR he is carrying it (Il porte son manteau sur le bras). Porter = wear AND carry: context decides.'], ['Il met un manteau.', 'He puts on a coat — not necessarily his (borrowing one, or the type matters).'], ['Il met son manteau sur la chaise.', 'He puts his coat ON THE CHAIR. Mettre also means “put”: the place word decides.'], ['Il a un manteau.', 'He has (owns) a coat; not necessarily on.'], ['Il enlève son manteau.', 'He takes his coat off (the opposite of mettre).']],
        frames: ['Il / Elle porte un / une / des [vêtement] [couleur].', 'Il / Elle met son / sa / ses [vêtement] (parce que…).'],
        mistakes: [['Elle met sur ses bottes.', 'Copies English “put on”. Mettre already contains the “on”.'], ['Elle porte ses bottes.', 'Said for the moment of putting them on: English wear / put on blur together. Porte is the photo, met is the film.']],
        child: { fr: 'Porter, c’est une photo : c’est déjà sur toi. Mettre, c’est un film : tu le fais maintenant.', en: 'Porter is a photo: it’s already on you. Mettre is a movie: you’re doing it now.' },
        honest: 'Porter also means “carry”, and mettre also means “put”: always look at what follows (a place word → put). Être habillé (to BE dressed) is the porter side; s’habiller (to GET dressed) is the mettre side.' },
      { id: 'possessifs', title: 'son / sa / ses follow the thing owned',
        says: ['English his / her tells you who the owner is. French son / sa / ses tell you about the NOUN: masculine thing → son, feminine thing → sa, plural things → ses.',
          'So son manteau = his coat OR her coat; sa robe = his dress OR her dress; ses gants = his OR her gloves. French simply does not say whether the owner is a boy or a girl.',
          'Before a vowel sound, a feminine noun takes son: son écharpe, mon amie. The adjective still shows it is feminine: son écharpe verte.'],
        swaps: [['son manteau', 'his / her coat (manteau is masculine)'], ['sa robe', 'his / her dress (robe is feminine)'], ['ses gants', 'his / her gloves (plural)'], ['son écharpe', 'his / her scarf (feminine, but a vowel: son)'], ['le manteau de Lila', 'Lila’s coat (when you need to say whose)'], ['son manteau à elle', 'HER coat (spoken, to insist)']],
        frames: ['J’ai perdu mon / ma / mes [vêtement].', 'Il / Elle met son / sa / ses [vêtement].'],
        mistakes: [['sa manteau', '“Because Mamie Jo is a woman.” The little word follows manteau (masculine): son manteau.'], ['sa écharpe', 'Two vowels bump: son écharpe.']],
        child: { fr: 'Le petit mot va avec le vêtement, pas avec la personne.', en: 'The little word matches the clothes, not the person.' },
        honest: 'This is a real gap between the languages, not a rule children “should” find logical. Expect sa manteau for a long time; recast it every time, without fuss.' }
    ],
    practice: [
      { id: 'd1-q1', kind: 'write', focus: ['porter-mettre', 'possessifs'], q: 'You’re narrating while Lila gets ready to go out in the snow. How would you say: “She’s putting on her boots”?',
        accept: [{ fr: 'Elle met ses bottes.', means: 'The plain present: the action happening now. The usual way.' }, { fr: 'Lila met ses bottes.', means: 'The same, with her name.' }, { fr: 'Elle est en train de mettre ses bottes.', means: 'Stresses that she is right in the middle of it (e.g. answering “Is she ready yet?”).' }],
        others: [['Elle met les bottes.', '“The boots”: ones already mentioned, maybe not hers (or it is obvious whose).'], ['Elle met des bottes.', '“Some boots”: you say what kind of footwear, not whose (Il neige, alors elle met des bottes).']],
        rules: [
          { has: /\bmet\b|en train de mettre/, good: 'met — the action (the film). The plain present already means “is putting on”.', miss: 'Use mettre for the moment of putting something on: elle met…' },
          { not: /\bporte\b/, msg: 'porte describes boots already on (the photo). She is in the middle of putting them on: met.' },
          { has: /\bses bottes/, good: 'ses bottes — bottes is plural, so ses, even though one girl owns them: the little word matches the boots, not Lila.', miss: 'The possessive matches bottes (plural): ses bottes.' },
          { not: /\b(c'est|ces|s'est) bottes/, msg: 'c’est / ces / ses all sound the same (/se/). c’est = it is; ces = these; ses = his / her (plural things). Quick test: if you can say “his / her”, write s-e-s.' },
          { not: /\b(sa|son) bottes?/, msg: 'sa / son don’t fit a plural noun: ses bottes. (One boot: sa botte — botte is feminine; nothing to do with Lila.)' },
          { not: /met(s)? sur/, msg: 'No « sur »: mettre already means “put on”.' },
          { not: /mettant/, msg: 'French has no “is …-ing” form: elle met.' }],
        after: 'One boot? Elle met sa botte (botte is feminine). A boy? Il met ses bottes — the same ses.' },
      { id: 'd1-q2', kind: 'write', focus: ['porter-mettre', 'possessifs'], q: 'Now you’re describing a photo, not telling a moment: “In this picture, Sami is wearing his green scarf and his gloves.”',
        accept: [{ fr: 'Sur cette photo, Sami porte une écharpe verte et des gants.', means: 'Describing what he has on (very natural: English says “his” where French often says une / des).' }, { fr: 'Sur cette photo, Sami porte son écharpe verte et ses gants.', means: 'The scarf and gloves we already know are his (e.g. his birthday scarf).' }, { fr: 'Sur la photo, Sami porte une écharpe verte et des gants.', means: 'The same with « la photo ».' }, { fr: 'Sur la photo, Sami porte son écharpe verte et ses gants.', means: 'The same with « la photo ».' }],
        rules: [
          { has: /\bporte\b/, good: 'porte — a photo shows a state: porter.', miss: 'A photo shows what is already on: porte.' },
          { not: /\bmet\b/, msg: 'met would narrate the moment of putting it on; a photo shows a state: porte.' },
          { has: /verte/, good: 'verte — écharpe is feminine. You can HEAR the t, so it matters when you speak too.', miss: 'écharpe is feminine: verte (you hear the t: vert “vair”, verte “vairt”).' },
          { not: /\bsa [eé]charpe/, msg: 'sa écharpe isn’t allowed: before a vowel sound, son écharpe (still feminine: verte).' },
          { has: /\b(des|ses) gants/, good: 'des gants / ses gants: plural.', miss: 'gants is plural: des gants (or ses gants if they are known to be his).' },
          { has: /^sur (cette|la) photo/, soft: true, good: 'sur la photo — French puts things ON a flat picture.', miss: 'French usually says sur la photo / sur cette photo (things appear on a flat picture). Dans la photo is heard, but sur is standard. Compare dans le livre, dans le film.' }],
        after: 'une / des = describing what he has on. son / ses = the ones we already know are his.' },
      { id: 'd1-q3', kind: 'choose', en: true, focus: ['porter-mettre'], q: 'What does this mean?', quote: 'Il met son manteau sur la chaise.',
        options: [{ t: 'He’s putting his coat on the chair.', ok: true, why: 'Mettre also means “put”. Sur la chaise tells you where the coat goes, so it isn’t about wearing.' }, { t: 'He’s putting his coat on (film).', ok: false, why: 'Without the place word it would be. Here sur la chaise changes the meaning.' }, { t: 'He’s wearing his coat on the chair.', ok: false, why: 'Wearing would be porter, and the place word doesn’t fit.' }] },
      { id: 'd1-q4', kind: 'write', focus: ['porter-mettre', 'possessifs'], open: true, q: 'Build your own: write one sentence with porter describing someone you’ll see this week, and one with mettre about a moment when they (or you) get ready.',
        rules: [
          { has: /\bport(e|es|ent|ons|ez|ait|ais)\b/, good: 'You used porter to describe.', miss: 'Add a porter sentence (a description: what is already on).' },
          { has: /\b(met|mets|mettent|mettons|mettez|mis|mettre)\b/, good: 'You used mettre for a moment (or for “put”).', miss: 'Add a mettre sentence (the moment of putting something on).' },
          { not: /met(s)? sur (son|sa|ses|mon|ma|mes|un|une|le|la)/, msg: 'No « sur » after mettre for clothes.' },
          { not: /\b(sa|ma|ta) [aeéèiouh]/, msg: 'Before a vowel sound, use son / mon / ton even for a feminine noun: son écharpe.' }],
        model: ['Ma voisine porte toujours un chapeau rouge.', 'Le matin, mon fils met ses bottes et son bonnet.', 'Elle porte des bottes et elle a mis ses chaussures dans son sac.'],
        selfCheck: ['porter = already on (a description)', 'mettre = the moment, or “put” with a place', 'son / sa / ses match the clothes'] },
      { id: 'd1-q5', kind: 'react', focus: ['possessifs'], q: 'In the middle of the detective game, a child says this. What do you say back, in the moment, without stopping the game?', child: 'C’est sa manteau, parce que Mamie Jo est une fille !',
        rules: [{ has: /son manteau/, good: 'The child hears the right form: son manteau.', miss: 'Make sure the child hears the right form: son manteau.' }, NO_NON,
          { has: /(un manteau|c'est un|le manteau)/, soft: true, good: 'You pointed at the noun: that is the real reason.', miss: 'Optional: point at the word itself: « C’est UN manteau, alors SON manteau. »' }],
        ways: [['Recast only (young or shy children)', 'Oui ! Son manteau ! Il est où, son manteau ?', 'The child hears the right form and the game keeps moving.'], ['Recast + reason (a child who gave a reason)', 'Bonne idée ! Mais regarde : c’est un manteau, alors c’est son manteau.', 'Takes their logic seriously: they are one idea away.'], ['Quick contrast (Gr 2–3, or if it keeps coming back)', 'Sa robe. Son manteau. Ses bottes. Et le manteau de Papi ? Son manteau aussi !', 'The owner changes, the word doesn’t: that’s what makes it click.']],
        after: 'Keep « Presque ! » ready: it works for any near-miss and doesn’t sound like “wrong”.' },
      { id: 'd1-q6', kind: 'explain', focus: ['porter-mettre'], q: 'In one or two sentences, explain porter vs mettre to a 7-year-old (French, English or a mix — whatever you’d really say).',
        rules: [
          { has: /(d[eé]j[aà]|already|photo|state|[eé]tat|on you|sur toi|wearing|[eê]tre habill|is on)/, good: 'You named the porter side: it is already on.', miss: 'Say what porter describes: it is already on you (a photo).' },
          { has: /(film|movie|now|maintenant|moment|action|putting|en train|tu le fais|get dressed)/, good: 'You named the mettre side: the action, now.', miss: 'Say what mettre describes: the moment you put it on (a film).' },
          { not: /(objet|object)/, msg: 'Careful: mettre isn’t “for objects”. It is THE verb for putting clothes on, and it also means “put” something somewhere.' },
          { not: /porter[^.]{0,30}s'habiller/, msg: 's’habiller = to GET dressed (an action) → that’s the mettre side. Porter ≈ être habillé (to BE dressed).' }],
        model: ['Porter, c’est une photo : c’est déjà sur toi. Mettre, c’est un film : tu le fais maintenant.', 'English: “Porter is a photo: it’s already on you. Mettre is a movie: you’re doing it right now.”'] }
    ]
  });

  // =====================================================================
  DI.add({
    id: 'd2', kids: 'u7l2', place: 'parc', say: 'Go this way',
    title: 'Guider quelqu’un',
    can: { kids: 'Give directions someone can follow: Va… Tourne… Va tout droit…', me: 'Explain why commands have no « tu », why tourne loses its -s, and why we say au parc but à la mare.' },
    links: 'Brings back mettre and son / sa / ses as commands: Mets ton manteau !',
    focus: [
      { id: 'imperatif', title: 'Commands: no subject, and the -s that disappears',
        says: ['A command has no subject: Va ! Tourne ! Regarde ! The verb alone points at the listener.',
          'For tu-commands of -er verbs (and aller), drop the -s of the tu form: tu tournes → Tourne ! tu regardes → Regarde ! tu vas → Va ! Other verbs keep it: tu prends → Prends ! tu mets → Mets !',
          'To vous (one adult, politely, or several people): Tournez ! Allez ! Prenez ! Mettez vos manteaux !'],
        swaps: [['Tourne à gauche !', 'Turn left! (to one child or friend)'], ['Tournez à gauche.', 'Turn left. (polite, or to several people)'], ['Tu tournes à gauche.', 'You turn left — a statement. In step-by-step directions it’s common and friendly: Tu prends la deuxième rue…'], ['Tu tournes à gauche ?', 'Are you turning left? (a question: rising voice)'], ['Tu peux tourner à gauche ?', 'Can you turn left? (a request — lesson 3)'], ['Vas-y !', 'Go on! — the s comes back before y, for the sound.']],
        frames: ['[Verbe sans sujet] + [où] !', 'Va à la / au / à l’ + [lieu].', 'Tourne à gauche / à droite. Va tout droit jusqu’à…'],
        mistakes: [['Tu va à gauche !', 'Two slips: no subject in a command, and the tu form is vas. → Va à gauche !'], ['Tournes à gauche !', '-er commands drop the s: Tourne !'], ['Met ton manteau !', 'mettre keeps its s: Mets ton manteau !']],
        child: { fr: 'Quand on donne un ordre, on ne dit pas « tu » : on dit juste Va ! Tourne !', en: 'When you give an order, you don’t say tu: just Va! Tourne!' },
        honest: 'In real life, people often give directions in the present (Tu prends à gauche, tu continues tout droit…). That’s normal, friendly French. Vas-y keeps an s because of the y (a sound rule).' },
      { id: 'au-du', title: 'au, du: when à and de melt into le',
        says: ['à + le → au, à + les → aux; de + le → du, de + les → des. French never says « à le » or « de le ».',
          'With la and l’ nothing changes: à la mare, à l’arbre, à côté de la mare, à côté de l’arbre.',
          'So the gender of the place decides: le parc → au parc, à côté du parc; la fontaine → à la fontaine, à côté de la fontaine.'],
        swaps: [['Va au banc.', 'to the bench (le banc)'], ['Va à la mare.', 'to the pond (la mare)'], ['Va à l’arbre.', 'to the tree (l’arbre: vowel)'], ['à côté du banc', 'next to the bench (de + le)'], ['à côté de la mare', 'next to the pond'], ['jusqu’au grand arbre', 'as far as the big tree (jusqu’à + le)']],
        frames: ['à côté de / près de / loin de + du / de la / de l’ / des [lieu]', 'Va / Continue jusqu’ + au / à la / à l’ / aux [lieu]'],
        mistakes: [['à côté de le banc', '→ à côté du banc'], ['jusqu’à le grand arbre', '→ jusqu’au grand arbre']],
        child: { fr: 'À et le se collent : ça fait au. De et le se collent : ça fait du.', en: 'À and le stick together and become au; de and le become du.' },
        honest: 'Only le and les contract; la and l’ never do. It’s automatic for native speakers and children often say « à le » at first: just recast.' }
    ],
    practice: [
      { id: 'd2-q1', kind: 'write', focus: ['imperatif', 'au-du'], q: 'To a child on the park map: “Go straight, then turn right at the fountain.”',
        accept: [{ fr: 'Va tout droit, puis tourne à droite à la fontaine.', means: 'The natural order.' }, { fr: 'Va tout droit, puis, à la fontaine, tourne à droite.', means: 'Puts the landmark first: easier for a child to follow.' }, { fr: 'Va tout droit et tourne à droite à la fontaine.', means: 'With « et » instead of « puis ».' }],
        others: [['Allez tout droit, puis tournez à droite à la fontaine.', 'The vous version: to an adult you don’t know, or to several children.']],
        rules: [
          { has: /\bva\b/, good: 'Va — the tu-command of aller (no s).', miss: 'The tu-command of aller is Va.' },
          { not: /\btu va/, msg: 'A command has no « tu »: Va !' },
          { not: /\bvas tout/, msg: 'Command form: Va (no s). The s only comes back in Vas-y.' },
          { has: /\btourne\b/, good: 'tourne — -er verbs drop the s in a tu-command.', miss: 'Turn = tourne (tu-command, no s).' },
          { not: /tournes\b/, msg: 'In a command, tourner loses its s: Tourne !' },
          { has: /tout droit/, good: 'tout droit = straight on (fixed expression).', miss: 'Straight on = tout droit (à droite = to the right: they sound close!).' },
          { has: /[aà] droite/, good: 'à droite — to the right.', miss: 'Right = à droite.' },
          { has: /[aà] la fontaine/, good: 'à la fontaine — la never contracts.', miss: 'At the fountain = à la fontaine.' },
          { not: /(^|\s)[aà] le\b/, msg: 'à + le melts into au.' }] },
      { id: 'd2-q2', kind: 'write', focus: ['au-du'], q: '“The dog is next to the green bench.”',
        accept: [{ fr: 'Le chien est à côté du banc vert.', means: 'du = de + le (le banc).' }],
        rules: [
          { has: /[aà] c[oô]t[eé] du banc/, good: 'à côté du banc — de + le melts into du.', miss: 'Next to the bench = à côté du banc (de + le → du).' },
          { not: /de le\b/, msg: 'de + le → du.' },
          { has: /banc vert/, good: 'banc vert — the colour goes after the noun.', miss: 'Colour after the noun: le banc vert.' },
          { not: /vert banc/, msg: 'Colours come after the noun: banc vert.' }] },
      { id: 'd2-q3', kind: 'react', focus: ['imperatif'], q: 'You’re the robot in « Guide le robot ». The child commands:', child: 'Tu va à gauche !',
        rules: [{ has: /\bva [aà] gauche/, good: 'The child hears the command form: Va à gauche !', miss: 'Let them hear the command form: Va à gauche !' }, NO_NON,
          { has: /je vais/, soft: true, good: 'Playing along (« Je vais à gauche ? ») models vais / va in context.' }],
        ways: [['Play the robot (fun, no correction)', 'Je vais à gauche ? Bip bip… Dis-moi : Va à gauche !', 'The game makes them say it as a command before you move.'], ['Recast while obeying', 'Va à gauche ! D’accord !', 'Say it, then move: they hear the form and get the reward of you moving.'], ['Gr 2–3: name it', 'Pour un ordre, on ne dit pas « tu » : Va à gauche !', 'For children who like rules.']] },
      { id: 'd2-q4', kind: 'explain', focus: ['au-du'], q: 'Explain to a child why we say « Va au parc » but « Va à la mare ».',
        rules: [
          { has: /(à \+ le|à et le|a and le|à and le|a \+ le|together|stick|collent|melt|ensemble|se collent|devient|becomes)/, good: 'You explained that à + le turns into au.', miss: 'Say what happens: à + le become one word, au.' },
          { has: /(la\b|f[eé]minin|feminine|une )/, soft: true, good: 'You mentioned that la doesn’t change.', miss: 'Optional: add that with la nothing changes (à la mare).' }],
        model: ['À et le se collent : ça fait au. Avec la, ils ne se collent pas : à la mare.', 'English: “À and le stick together and become au. With la they don’t stick: à la mare.”'] },
      { id: 'd2-q5', kind: 'choose', focus: ['imperatif'], q: 'Which is a polite instruction to an adult you don’t know?', quote: '“Turn left, please.”', quoteEn: true,
        options: [{ t: 'Tournez à gauche, s’il vous plaît.', ok: true, why: 'The vous command + s’il vous plaît: polite.' }, { t: 'Tourne à gauche, s’il te plaît.', ok: false, why: 'Correct French, but tu: for a child or a friend.' }, { t: 'Vous tournez à gauche, s’il vous plaît.', ok: true, why: 'Also natural: a polite statement often used for directions (« Vous tournez à gauche, puis… »).' }, { t: 'Tournez-vous à gauche.', ok: false, why: 'That means “turn yourself to the left” (turn your body): se tourner.' }] }
    ],
    recall: [
      { id: 'd2-r1', kind: 'write', focus: ['porter-mettre', 'possessifs'], from: 'd1', q: 'It’s cold in the park. Tell a child: “Put on your hat and your gloves!”',
        accept: [{ fr: 'Mets ton bonnet et tes gants !', means: 'mettre as a command, with ton / tes (the tu-version of son / ses).' }, { fr: 'Mets ton chapeau et tes gants !', means: 'chapeau = a hat with a brim; bonnet = a woolly hat.' }],
        rules: [
          { has: /\bmets\b/, good: 'Mets — mettre keeps its s in a command (only -er verbs drop it).', miss: 'Put on = mettre; as a tu-command: Mets…' },
          { not: /\bmet ton/, msg: 'The tu-command of mettre is Mets (with s): Mets ton bonnet.' },
          { not: /\bporte/, msg: 'porte would be wearing (a state). An instruction to put something on: mets.' },
          { has: /\bton (bonnet|chapeau)/, good: 'ton bonnet — masculine.', miss: 'Your hat = ton bonnet / ton chapeau.' },
          { has: /\btes gants/, good: 'tes gants — plural: ton / ta / tes work exactly like son / sa / ses.', miss: 'Your gloves = tes gants (plural).' },
          { not: /\b(ta|ton) gants/, msg: 'gants is plural: tes gants.' }] },
      { id: 'd2-r2', kind: 'choose', focus: ['porter-mettre'], from: 'd1', q: 'On the park map, Sami is standing by the pond in a red coat. Which sentence describes the picture?',
        options: [{ t: 'Sami porte un manteau rouge.', ok: true, why: 'A picture shows a state: porter.' }, { t: 'Sami met un manteau rouge.', ok: false, why: 'That narrates the moment he puts it on (a film).' }, { t: 'Sami a mis son manteau rouge.', ok: false, why: 'Possible in a story (he put it on earlier), but describing the picture: porte.' }] }
    ]
  });

  // =====================================================================
  DI.add({
    id: 'd3', kids: 'u7l3', place: 'marche', say: 'Can you help me?',
    title: 'Demander de l’aide',
    can: { kids: 'Ask for help or for something politely, and offer help.', me: 'Explain three ways to ask the same question and what each signals, je veux vs je voudrais, and where me / te go.' },
    links: 'Brings back mettre (Tu peux m’aider à mettre mes bottes ?) and commands vs requests (Aide-moi ! vs Tu peux m’aider ?).',
    focus: [
      { id: 'questions-3', title: 'Three ways to ask the same yes/no question',
        says: ['Tu peux m’aider ? — a statement with a rising voice: everyday and friendly. This is how most people ask.',
          'Est-ce que tu peux m’aider ? — add est-ce que in front: clear and neutral. Great for teaching, because the word order never changes.',
          'Peux-tu m’aider ? — flip the verb and the subject: more careful or written. With vous it sounds polite: Pouvez-vous m’aider ?',
          'The meaning is identical. What changes is the tone.'],
        swaps: [['Tu peux m’aider ?', 'Can you help me? (everyday)'], ['Est-ce que tu peux m’aider ?', 'Can you help me? (clear, neutral)'], ['Peux-tu m’aider ?', 'Can you help me? (careful, written)'], ['Vous pouvez m’aider ?', 'Can you help me? (polite vous, spoken)'], ['Pourriez-vous m’aider ?', 'Could you help me? (very polite)'], ['Tu peux m’aider.', 'You can help me. (a statement: falling voice)'], ['Aide-moi !', 'Help me! (a command: urgent or bossy)']],
        frames: ['(Est-ce que) tu peux + [infinitif] ?', 'Je peux t’aider à + [infinitif] ?'],
        mistakes: [['Est-ce que peux-tu m’aider ?', 'Choose one: est-ce que OR the flip, not both.'], ['Tu peux aider moi ?', 'The pronoun goes before the verb it belongs to: m’aider.']],
        child: { fr: 'Pour poser une question, ta voix monte : Tu peux m’aider ?', en: 'To ask a question, your voice goes up at the end.' },
        honest: 'Flipping with je sounds old-fashioned except in fixed forms (Puis-je… ?). With question words (où, quand…) the same three shapes exist: that’s lesson 6.' },
      { id: 'politesse', title: 'je voudrais, and where me / te go',
        says: ['Je veux = I want: direct. From a child to an adult, or in a shop, it can sound demanding. Je voudrais = I would like: the polite default.',
          'Little pronouns (me, te, le, la, lui…) sit right before the verb they belong to: Tu peux m’aider ? — m’ belongs to aider, not to peux. In Tu m’aides ? it sits before aides.',
          'me / te become m’ / t’ before a vowel: m’aider, t’aider (never me aider).'],
        swaps: [['Je veux une pomme.', 'I want an apple (blunt).'], ['Je voudrais une pomme.', 'I would like an apple (polite default).'], ['Une pomme, s’il vous plaît.', 'An apple, please (short and polite).'], ['Tu m’aides ?', 'Will you help me? (casual)'], ['Je peux t’aider ?', 'Can I help you?'], ['Je peux vous aider ?', 'Can I help you? (polite: shop staff)']],
        frames: ['[sujet] + peux / peut / pouvez + me / te / vous + [infinitif]', 'Je voudrais + [chose], s’il vous plaît.'],
        mistakes: [['Je peux aider vous ?', '→ Je peux vous aider ?'], ['Je voudrais de l’aide de vous.', '→ Vous pouvez m’aider ?']],
        child: { fr: 'Je voudrais, c’est plus gentil que je veux.', en: '“Je voudrais” is the kind way to say “je veux”.' },
        honest: 'At home, je veux is perfectly normal; parents often teach je voudrais as the “nice” version. Both are correct French. Tu / vous follows the person: s’il te plaît with tu, s’il vous plaît with vous.' }
    ],
    practice: [
      { id: 'd3-q1', kind: 'write', focus: ['questions-3', 'politesse'], q: 'To a friend: “Can you help me carry the basket?”',
        accept: [{ fr: 'Tu peux m’aider à porter le panier ?', means: 'Everyday, friendly (rising voice).' }, { fr: 'Est-ce que tu peux m’aider à porter le panier ?', means: 'The same, a little more careful and very clear.' }, { fr: 'Peux-tu m’aider à porter le panier ?', means: 'Correct but more formal / written.' }, { fr: 'Tu m’aides à porter le panier ?', means: 'Casual: “Will you help me…?”' }],
        rules: [
          { has: /\bpeux|\bm'aides/, good: 'pouvoir (or plain aider) for asking.', miss: 'Can you… = tu peux… ?' },
          { has: /\bm'aide/, good: 'm’aider — the little pronoun sits right before aider, the verb it belongs to.', miss: 'Put the pronoun before aider: m’aider.' },
          { not: /aider moi|me aider/, msg: 'Before a vowel me becomes m’, and it goes before the verb: m’aider.' },
          { has: /aide(r|s)? [aà] porter/, good: 'aider à + infinitive.', miss: 'aider quelqu’un à faire quelque chose: m’aider à porter.' },
          { not: /aider (de )?porter/, msg: 'aider takes à before the next verb: aider à porter.' },
          { has: /porter le panier/, soft: true, good: 'porter here = carry: the same verb as “wear” in lesson 1. Context decides.', miss: 'Carry = porter (the same verb as “wear” — context decides).' },
          { not: /est-ce que peux-tu/, msg: 'Choose one: est-ce que tu peux… OR peux-tu…, not both.' }] },
      { id: 'd3-q2', kind: 'choose', focus: ['politesse'], q: 'At the market: which are natural, polite ways to ask for three apples?',
        options: [{ t: 'Je voudrais trois pommes, s’il vous plaît.', ok: true, why: 'The polite default in a shop.' }, { t: 'Pouvez-vous me donner trois pommes, s’il vous plaît ?', ok: true, why: 'Also polite and natural.' }, { t: 'Je veux trois pommes.', ok: false, why: 'Fine at home, blunt in a shop.' }, { t: 'Donnez-moi trois pommes.', ok: false, why: 'A command: sounds rude without s’il vous plaît.' }] },
      { id: 'd3-q3', kind: 'react', focus: ['politesse'], q: 'During the market game, a child holds out a hand and says:', child: 'Je veux un biscuit !',
        rules: [{ has: /voudrais/, good: 'The child hears the polite form: je voudrais.', miss: 'Let them hear the polite form: je voudrais.' }, NO_NON,
          { has: /s'il (te|vous) pla[iî]t/, soft: true, good: 'You modelled s’il te plaît too.' }],
        ways: [['Playful recast (wait with a smile)', 'Hmm… Je voudrais un biscuit, s’il te plaît ?', 'They repeat it and get the biscuit: the polite form pays.'], ['Offer the choice', 'Tu dis « je veux » ou « je voudrais » ?', 'They pick the polite one themselves.'], ['Swap roles', 'À moi ! Je voudrais un biscuit, s’il vous plaît.', 'You model it as the customer; they serve you.']] },
      { id: 'd3-q4', kind: 'write', focus: ['politesse', 'questions-3'], q: 'Politely, to Monsieur Karim: “Can I help you count the apples?”',
        accept: [{ fr: 'Je peux vous aider à compter les pommes ?', means: 'Polite (vous), spoken.' }, { fr: 'Est-ce que je peux vous aider à compter les pommes ?', means: 'Polite and very clear.' }, { fr: 'Puis-je vous aider à compter les pommes ?', means: 'Very formal: puis-je is a fixed form (never « peux-je »).' }],
        rules: [
          { has: /vous aider/, good: 'vous aider — polite vous, placed right before aider.', miss: 'With Monsieur Karim use vous, before aider: vous aider.' },
          { not: /aider vous/, msg: 'The pronoun goes before the verb: vous aider.' },
          { not: /t'aider|te aider/, soft: true, msg: 'With Monsieur Karim, vous is the polite choice (t’aider is for a friend).' },
          { not: /peux-je/, msg: 'The flipped form of je peux is the fixed Puis-je… ?' },
          { has: /compter les pommes/, good: 'compter les pommes.', miss: 'Count the apples = compter les pommes.' }] },
      { id: 'd3-q5', kind: 'explain', focus: ['politesse'], q: 'Explain to a child why we say « Tu peux m’aider ? » and not « Tu peux aider moi ? »',
        rules: [{ has: /(avant|before|devant|in front)/, good: 'You said where the little word goes: before the verb.', miss: 'Say where the little word goes: just before the verb (aider).' },
          { has: /(aider|verb|verbe)/, soft: true, good: 'You linked it to the verb it belongs to.' }],
        model: ['Le petit mot me se met juste devant le verbe : m’aider.', 'English: “The little word me goes just before the action word: m’aider.”'] }
    ],
    recall: [
      { id: 'd3-r1', kind: 'write', focus: ['porter-mettre', 'possessifs'], from: 'd1', q: 'A child says to you: “Can you help me put on my boots?” How would THEY say it?',
        accept: [{ fr: 'Tu peux m’aider à mettre mes bottes ?', means: 'mettre (put on) + mes (plural boots).' }, { fr: 'Est-ce que tu peux m’aider à mettre mes bottes ?', means: 'The same with est-ce que.' }],
        rules: [
          { has: /mettre mes bottes/, good: 'mettre (put on) + mes bottes (plural): lesson 1 on a new topic.', miss: 'Put on my boots = mettre mes bottes.' },
          { not: /porter mes bottes/, msg: 'porter would mean wear / carry, not the action of putting on.' },
          { not: /\b(ma|mon) bottes/, msg: 'bottes is plural: mes bottes.' },
          { has: /m'aider [aà]/, good: 'm’aider à + infinitive.', miss: 'Help me to… = m’aider à…' }] },
      { id: 'd3-r2', kind: 'write', focus: ['imperatif'], from: 'd2', q: 'A stranger asks you the way. Tell them politely: “Turn left, then go straight on.”',
        accept: [{ fr: 'Tournez à gauche, puis allez tout droit.', means: 'vous commands: polite.' }, { fr: 'Vous tournez à gauche, puis vous allez tout droit.', means: 'Polite statements: very common for directions.' }],
        rules: [
          { has: /tournez/, good: 'tournez — the vous form for a stranger.', miss: 'To a stranger: tournez (vous).' },
          { not: /\btourne\b|tournes/, msg: 'tourne is the tu-command: fine for a child, not for a stranger.' },
          { not: /tournez-vous/, msg: 'tournez-vous = turn yourself around.' },
          { has: /allez tout droit/, good: 'allez tout droit — vous form of aller.', miss: 'Go straight on (vous) = allez tout droit.' }] }
    ]
  });

  // =====================================================================
  DI.add({
    id: 'd4', kids: 'u7l4', place: 'refuge', say: 'Guess what happened!',
    title: 'Raconter ce qui s’est passé',
    can: { kids: 'Tell what happened, in order.', me: 'Explain passé composé vs imparfait as “what happened” vs “what the scene looked like”, and avoir vs être.' },
    links: 'The photo / film idea from lesson 1 comes back: Il portait (the scene) quand il a mis (the event)…',
    focus: [
      { id: 'pc-imparfait', title: 'What happened vs. what the scene looked like',
        says: ['When you tell what happened, French separates two layers.',
          'The passé composé moves the story forward: the events, one after another (Le chat a sauté. Le pot est tombé.).',
          'The imparfait paints the scene around them: what was going on, what things were like (Le chien dormait. Il faisait froid.).',
          'It is the same photo / film idea as porter / mettre: imparfait = the background photo, passé composé = the events in the film.'],
        swaps: [['Le chien dormait.', 'The dog was sleeping (background).'], ['Le chien a dormi.', 'The dog slept (an event: e.g. he slept two hours, then woke up).'], ['Le chien dormait quand le chat a sauté.', 'Background + the event that interrupts it.'], ['Le chat sautait sur la table.', 'The cat was jumping / used to jump on the table (ongoing or repeated).'], ['Il portait son manteau.', 'He was wearing his coat (a state: background).'], ['Il a mis son manteau.', 'He put on his coat (an event).']],
        frames: ['[Imparfait : le décor] quand [passé composé : l’événement].', 'D’abord… Ensuite… Tout à coup… Enfin… (événements)'],
        mistakes: [['Le chien a dormi quand le chat a sauté.', 'Two events in a row: not the scene. If he was asleep: dormait.'], ['Le chat sautait sur la table et le pot tombait.', 'Sounds like a repeated habit, not one accident: a sauté… est tombé.']],
        child: { fr: 'L’imparfait, c’est le décor. Le passé composé, c’est ce qui arrive.', en: 'Imparfait is the scenery; passé composé is what happens.' },
        honest: 'K–1 children mostly tell stories in the present (Le chat saute, boum !): that is fine, recast into the past without correcting. Sometimes both tenses are possible with different meanings: it depends on how you see the moment.' },
      { id: 'avoir-etre', title: 'il a sauté, but il est tombé',
        says: ['Most verbs use avoir in the passé composé: il a sauté, il a mangé, il a vu, il a mis.',
          'A small group of verbs about movement or change of state use être: aller, venir, arriver, partir, entrer, sortir, monter, descendre, tomber, rester, naître, mourir (and re- forms), plus every reflexive verb (lesson 5).',
          'With être, the participle agrees with the subject like an adjective: elle est tombée, ils sont arrivés.'],
        swaps: [['Il est tombé.', 'He fell.'], ['Elle est tombée.', 'She fell (extra -e, silent).'], ['Il a sauté.', 'He jumped.'], ['Léo est arrivé.', 'Léo arrived.'], ['Il a fait tomber le pot.', 'He knocked the pot over (made it fall): avoir, because the verb is faire.'], ['Le pot est tombé.', 'The pot fell (no one blamed).']],
        frames: ['[sujet] + a + [participe] (la plupart des verbes)', '[sujet] + est + [participe] (+e / +s) (mouvement, changement)'],
        mistakes: [['Il a tombé.', 'tomber uses être: il est tombé.'], ['Elle est tombé.', 'Agreement: tombée.']],
        child: { fr: 'Tomber, aller, arriver… ces verbes habitent dans la maison ÊTRE.', en: 'Falling, going, arriving… these verbs live in the house of être.' },
        honest: 'The “house of être” is a classroom memory aid, not a rule of meaning: marcher and courir are movement verbs but take avoir. You simply learn the être list.' }
    ],
    practice: [
      { id: 'd4-q1', kind: 'write', focus: ['pc-imparfait'], q: '“The dog was sleeping when the cat jumped on the table.”',
        accept: [{ fr: 'Le chien dormait quand le chat a sauté sur la table.', means: 'Background (dormait) interrupted by an event (a sauté).' }, { fr: 'Le chien dormait lorsque le chat a sauté sur la table.', means: 'lorsque = when (a little more written).' }],
        rules: [
          { has: /dormait/, good: 'dormait — the background (imparfait).', miss: 'The sleeping is the scene: dormait.' },
          { not: /a dormi/, msg: 'a dormi makes the sleeping an event; it was going on: dormait.' },
          { has: /a saut[eé]/, good: 'a sauté — the event (passé composé, with avoir).', miss: 'The jump is the event: a sauté.' },
          { not: /sautait/, msg: 'sautait = was jumping / used to jump. Here it is one event: a sauté.' },
          { not: /est saut/, msg: 'sauter takes avoir: a sauté.' }] },
      { id: 'd4-q2', kind: 'write', focus: ['avoir-etre'], q: '“She fell, then she laughed.”',
        accept: [{ fr: 'Elle est tombée, puis elle a ri.', means: 'tomber with être (and agreement), rire with avoir.' }, { fr: 'Elle est tombée et puis elle a ri.', means: 'The same with et puis (spoken).' }],
        rules: [
          { has: /est tomb[eé]e/, good: 'est tombée — être, and the participle agrees (silent -e).', miss: 'tomber uses être, and agrees with elle: elle est tombée.' },
          { not: /a tomb/, msg: 'tomber takes être: elle est tombée.' },
          { not: /est tomb[eé]( |,|$)/, msg: 'With être the participle agrees: tombée.' },
          { has: /a ri\b/, good: 'a ri — rire takes avoir (participle ri).', miss: 'Laughed = a ri (rire, with avoir).' },
          { not: /est ri\b|a rit/, msg: 'rire → elle a ri.' }] },
      { id: 'd4-q3', kind: 'choose', en: true, focus: ['avoir-etre'], q: 'A child says this. Is it correct?', quote: 'Le chat a fait tomber la peinture.',
        options: [{ t: 'Yes: faire tomber = to knock over, and faire takes avoir.', ok: true, why: 'The verb is faire, so avoir: il a fait tomber. Great sentence!' }, { t: 'No: it should be « est fait tomber ».', ok: false, why: 'The conjugated verb is faire (avoir), not tomber.' }, { t: 'No: it should be « a tombé la peinture ».', ok: false, why: 'tomber can’t take an object; to make something fall: faire tomber.' }] },
      { id: 'd4-q4', kind: 'react', focus: ['pc-imparfait', 'avoir-etre'], q: 'A K–1 child runs in and says:', child: 'Hier, je tombe à l’école !',
        rules: [{ has: /(tu es tomb|t'es tomb)/, good: 'You gave back the past form: tu es tombé(e).', miss: 'Give back the past form: Tu es tombé(e) ?' }, NO_NON,
          { has: /\?/, soft: true, good: 'A question invites them to keep telling: the conversation goes on.', miss: 'A question back (Qu’est-ce qui s’est passé ?) keeps them talking.' }],
        ways: [['Recast as a real question', 'Oh ! Tu es tombé ? Qu’est-ce qui s’est passé ?', 'The past form arrives naturally, and the child keeps telling.'], ['Show you care first', 'Oh là là ! Tu t’es fait mal ? Tu es tombé où ?', 'Feelings first: grammar rides along.'], ['Gr 2–3: ask for the order', 'Tu es tombé… et après ?', 'Pulls out more events in the past.']] },
      { id: 'd4-q5', kind: 'explain', focus: ['pc-imparfait'], q: 'Explain to a child the difference between « il dormait » and « il a sauté » in the story.',
        rules: [{ has: /(d[eé]cor|background|scene|sc[eè]ne|photo|was |going on|en train|setting)/, good: 'You named the background layer (imparfait).', miss: 'Say what dormait does: it describes the scene (what was going on).' },
          { has: /(event|[eé]v[eé]nement|arrive|happen|film|then|ensuite|action)/, good: 'You named the event layer (passé composé).', miss: 'Say what a sauté does: it is something that happened.' }],
        model: ['Il dormait, c’est le décor. Il a sauté, c’est ce qui arrive.', 'English: “Dormait is the scenery — what was going on. A sauté is what happened.”'] }
    ],
    recall: [
      { id: 'd4-r1', kind: 'write', focus: ['porter-mettre', 'pc-imparfait'], from: 'd1', q: '“He was wearing his red hat when he put on his boots.”',
        accept: [{ fr: 'Il portait son bonnet rouge quand il a mis ses bottes.', means: 'porter → background (imparfait); mettre → event (passé composé).' }, { fr: 'Il portait son chapeau rouge quand il a mis ses bottes.', means: 'The same with a brimmed hat.' }],
        rules: [
          { has: /portait/, good: 'portait — porter is a state, so in a story it is the background (imparfait).', miss: 'Wearing = a state → background: portait.' },
          { not: /a port[eé]/, soft: true, msg: 'a porté makes the wearing a finished event (“he wore”). Here it is the scene: portait.' },
          { has: /a mis\b/, good: 'a mis — mettre is the event: passé composé, participle mis, with avoir.', miss: 'Put on (event) = a mis.' },
          { not: /est mis|a mett|mettait/, msg: 'mettre in the passé composé: il a mis.' },
          { has: /\bses bottes/, good: 'ses bottes — plural.', miss: 'His boots = ses bottes.' },
          { has: /\bson (bonnet|chapeau) rouge/, good: 'son bonnet rouge.', miss: 'His red hat = son bonnet rouge.' }] },
      { id: 'd4-r2', kind: 'write', focus: ['questions-3'], from: 'd3', q: 'Kindly, to a child: “Can you tell me what happened?”',
        accept: [{ fr: 'Tu peux me dire ce qui s’est passé ?', means: 'Everyday.' }, { fr: 'Tu peux me raconter ce qui s’est passé ?', means: 'raconter = tell a story: invites more detail.' }, { fr: 'Est-ce que tu peux me dire ce qui s’est passé ?', means: 'With est-ce que.' }],
        rules: [
          { has: /tu peux me (dire|raconter)/, good: 'Tu peux me dire / raconter… — me before the verb it belongs to.', miss: 'Can you tell me = Tu peux me dire / me raconter…' },
          { not: /(dire|raconter) moi/, msg: 'The pronoun goes before the verb: me dire.' },
          { has: /ce qui s'est pass/, good: 'ce qui s’est passé — the “what happened” block inside a sentence.', miss: 'Inside a sentence, “what happened” = ce qui s’est passé.' },
          { not: /qu'est-ce qui s'est pass/, soft: true, msg: 'Alone you ask « Qu’est-ce qui s’est passé ? », but inside a sentence it becomes ce qui s’est passé.' }] }
    ]
  });

  // =====================================================================
  DI.add({
    id: 'd5', kids: 'u7l5', place: 'maison', say: 'My day',
    title: 'Raconter ma journée',
    can: { kids: 'Tell my morning in order, with times.', me: 'Explain je ME lève, and why French says je me lave LES mains but je mets MON manteau.' },
    links: 'Brings back être in the past (je me suis levé) and son / sa / ses, now next to les for body parts.',
    focus: [
      { id: 'pronominaux', title: 'je ME lève: actions done to yourself',
        says: ['Some actions are done to yourself, so French adds a pronoun that points back at the subject: je me lève (I get up — literally “I raise myself”), tu te laves, il se lave, nous nous habillons, vous vous couchez, ils se brossent les dents.',
          'English drops the “myself”; French keeps it. The same verb without the pronoun acts on someone else: je lave le chien (I wash the dog), je lève la main (I raise my hand).',
          'In a command, the pronoun goes after the verb and te becomes toi: Lève-toi ! Lave-toi les mains !'],
        swaps: [['Je me lave.', 'I wash (myself).'], ['Je lave mon chien.', 'I wash my dog.'], ['Je me lève à sept heures.', 'I get up at seven.'], ['Je lève la main.', 'I raise my hand.'], ['Je m’habille.', 'I get dressed.'], ['J’habille ma poupée.', 'I dress my doll.'], ['Lève-toi !', 'Get up! (command: toi after the verb)'], ['Hier, je me suis levé tard.', 'Yesterday I got up late — reflexive verbs use être (lesson 4).']],
        frames: ['je me / tu te / il se / nous nous / vous vous / ils se + [verbe]', '[Verbe]-toi ! / [Verbe]-vous !'],
        mistakes: [['Je lève à sept heures.', 'Missing me: je me lève.'], ['Je me ai levé.', 'me → m’, and être: je me suis levé.']],
        child: { fr: 'Quand je le fais à moi-même, je dis « me » : je me lave.', en: 'When I do it to myself, I add me.' },
        honest: 'Some of these verbs don’t translate as “myself” at all: s’appeler (to be called), se souvenir (to remember), s’amuser (to have fun). Learn them as blocks.' },
      { id: 'corps-les', title: 'les mains, not mes mains',
        says: ['With body parts, French usually uses le / la / les, not mon / ma / mes, because the reflexive pronoun already says whose: je me lave les mains (I wash my hands), elle se brosse les dents, j’ai mal à la tête.',
          'Clothes are not body parts: je mets MON manteau (lesson 1). So the possessive is about objects you own; les is for your own body.'],
        swaps: [['Je me lave les mains.', 'I wash my hands.'], ['Je lave mes mains.', 'Understood, but sounds childish or foreign (or contrasts: MY hands, not yours).'], ['Il se brosse les dents.', 'He brushes his teeth.'], ['J’ai mal à la tête.', 'My head hurts.'], ['Je mets mon bonnet.', 'I put on my hat (clothing: possessive).'], ['Il lève la main.', 'He raises his hand (obvious owner: la).']],
        frames: ['se + [verbe] + le / la / les + [partie du corps]', 'J’ai mal au / à la / aux + [partie du corps].'],
        mistakes: [['Je brosse mes dents.', '→ Je me brosse les dents.'], ['Je me mets mon manteau.', 'Clothes: just Je mets mon manteau.']],
        child: { fr: 'Pour mon corps, je dis « les » : je me lave les mains.', en: 'For my body, I say les.' },
        honest: 'You will hear « je lave mes mains » from children and in some places; it is understood. The les version is standard.' }
    ],
    practice: [
      { id: 'd5-q1', kind: 'write', focus: ['pronominaux'], q: '“I get up at seven, then I get dressed.”',
        accept: [{ fr: 'Je me lève à sept heures, puis je m’habille.', means: 'Both actions are done to yourself: me.' }, { fr: 'Je me lève à sept heures, ensuite je m’habille.', means: 'ensuite = then.' }, { fr: 'Je me lève à sept heures et je m’habille.', means: 'With et.' }],
        rules: [
          { has: /je me l[eè]ve/, good: 'je me lève — me: you get yourself up.', miss: 'I get up = je me lève (with me).' },
          { not: /je l[eè]ve/, msg: 'Without me, lever needs an object (je lève la main). Get up = je me lève.' },
          { has: /m'habille/, good: 'je m’habille — me → m’ before a vowel.', miss: 'I get dressed = je m’habille.' },
          { not: /me habille/, msg: 'me becomes m’ before a vowel: je m’habille.' },
          { has: /sept heures/, soft: true, good: 'à sept heures.', miss: 'At seven = à sept heures.' }] },
      { id: 'd5-q2', kind: 'write', focus: ['corps-les', 'pronominaux'], q: '“She brushes her teeth.”',
        accept: [{ fr: 'Elle se brosse les dents.', means: 'se + les: the standard way for body parts.' }],
        rules: [
          { has: /se brosse/, good: 'se brosse — she does it to herself.', miss: 'Brush (oneself) = se brosser: elle se brosse…' },
          { has: /les dents/, good: 'les dents — body part: les (the se already says whose).', miss: 'Body parts take les: les dents.' },
          { not: /ses dents/, msg: 'ses dents is understood, but the standard is elle se brosse les dents.' }] },
      { id: 'd5-q3', kind: 'choose', focus: ['corps-les'], q: 'You catch yourself saying this. What’s the best fix?', quote: 'Je me mets mon manteau.',
        options: [{ t: 'Je mets mon manteau.', ok: true, why: 'Clothes aren’t reflexive here: mettre + possessive (lesson 1).' }, { t: 'It’s already correct.', en: true, ok: false, why: 'The me is doubled with mon: drop the me.' }, { t: 'Je me mets le manteau.', ok: false, why: 'Heard colloquially, but plain Je mets mon manteau is the standard.' }] },
      { id: 'd5-q4', kind: 'react', focus: ['corps-les', 'pronominaux'], q: 'At « Raconte ta journée », a child says:', child: 'Je lave mes dents !',
        rules: [{ has: /te brosses? les dents/, good: 'The child hears the standard form: tu te brosses les dents.', miss: 'Give back the standard form: Tu te brosses les dents !' }, NO_NON,
          { has: /moi aussi|je me brosse/, soft: true, good: 'Saying it about yourself (Moi aussi, je me brosse les dents) is a natural recast.' }],
        ways: [['Recast + share', 'Ah ! Tu te brosses les dents ! Moi aussi, je me brosse les dents le matin.', 'They hear both forms, in a real exchange.'], ['Mime it', 'Regarde : je me brosse les dents ! (mime)', 'Physical anchor for se brosser.'], ['Gr 2–3: ask a follow-up', 'Tu te brosses les dents avant ou après le petit-déjeuner ?', 'The right form inside a real question.']] },
      { id: 'd5-q5', kind: 'explain', focus: ['pronominaux'], q: 'Explain to a child why we say « je me lève » (with me).',
        rules: [{ has: /(moi-m[eê]me|myself|yourself|toi-m[eê]me|soi-m[eê]me|to yourself|[aà] moi|to me|own self|yourself)/, good: 'You linked me to “myself”.', miss: 'Say that me means you do it to yourself.' }],
        model: ['Quand je le fais à moi-même, je dis « me » : je me lève, je me lave.', 'English: “When you do it to yourself, you add me: je me lève.”'] }
    ],
    recall: [
      { id: 'd5-r1', kind: 'write', focus: ['avoir-etre', 'pronominaux'], from: 'd4', q: '“Yesterday I got up late.”',
        accept: [{ fr: 'Hier, je me suis levé tard.', means: 'Reflexive verbs use être in the past.' }, { fr: 'Hier, je me suis levée tard.', means: 'The same, said by a woman: levée.' }, { fr: 'Hier, je me suis réveillé tard.', means: 'réveillé = woke up (not quite got up).' }, { fr: 'Hier, je me suis réveillée tard.', means: 'woke up, said by a woman.' }],
        rules: [
          { has: /me suis (lev|r[eé]veill)/, good: 'je me suis levé(e) — reflexive verbs take être (lesson 4), and agree: levée for a woman.', miss: 'Reflexive verbs use être in the past: je me suis levé(e).' },
          { not: /me ai|m'ai /, msg: 'Reflexive verbs use être: je me suis levé(e).' },
          { has: /tard/, good: 'tard = late.', miss: 'Late = tard (en retard = late for something).' }] },
      { id: 'd5-r2', kind: 'write', focus: ['possessifs', 'corps-les'], from: 'd1', q: '“He puts on his coat and washes his hands.”',
        accept: [{ fr: 'Il met son manteau et il se lave les mains.', means: 'Clothes → son; body → les.' }, { fr: 'Il met son manteau et se lave les mains.', means: 'The same without repeating il.' }],
        rules: [
          { has: /met son manteau/, good: 'met son manteau — clothes: possessive (lesson 1).', miss: 'He puts on his coat = il met son manteau.' },
          { has: /se lave les mains/, good: 'se lave les mains — body part: les.', miss: 'Washes his hands = se lave les mains.' },
          { not: /ses mains/, soft: true, msg: 'Standard French uses les with body parts: se lave les mains.' },
          { not: /se met son manteau/, msg: 'Clothes aren’t reflexive here: il met son manteau.' }] }
    ]
  });

  // =====================================================================
  DI.add({
    id: 'd6', kids: 'u7l6', place: 'place', say: 'And then?',
    title: 'Faire durer la conversation',
    can: { kids: 'Ask a question, react to the answer, and ask one more.', me: 'Explain where question words go (and what each shape signals), and moi aussi / moi non plus / moi si.' },
    links: 'Everything comes back: Qu’est-ce que tu portais ? Qu’est-ce qui s’est passé ? À quelle heure est-ce que tu te lèves ?',
    focus: [
      { id: 'mots-questions', title: 'Where the question word goes',
        says: ['Information questions have the same three shapes as yes/no questions (lesson 3): Tu vas où ? (question word at the end: very common in speech), Où est-ce que tu vas ? (question word + est-ce que: clear and neutral), Où vas-tu ? (flipped: careful or written).',
          'For “what”: Tu fais quoi ? (casual) = Qu’est-ce que tu fais ? (neutral) = Que fais-tu ? (formal). Quoi works only at the end, or alone.',
          'Follow-ups keep it going: Pourquoi ? Et après ? Avec qui ? Comment ça ?'],
        swaps: [['Tu vas où ?', 'Where are you going? (casual, very common)'], ['Où est-ce que tu vas ?', 'Where are you going? (neutral)'], ['Où vas-tu ?', 'Where are you going? (careful)'], ['Tu fais quoi ?', 'What are you doing? (casual)'], ['Qu’est-ce que tu fais ?', 'What are you doing? (neutral)'], ['Et après ?', 'And then?'], ['Comment ça ?', 'How so? What do you mean?']],
        frames: ['[mot interrogatif] + est-ce que + [sujet] + [verbe] ?', 'Tu + [verbe] + [mot interrogatif] ? (à l’oral)'],
        mistakes: [['Où tu vas est-ce que ?', 'est-ce que comes right after the question word: Où est-ce que tu vas ?'], ['Quoi tu fais ?', 'quoi can’t start the question: Qu’est-ce que tu fais ? / Tu fais quoi ?']],
        child: { fr: 'Pour savoir plus, je demande : Pourquoi ? Et après ?', en: 'To find out more, ask: Why? And then?' },
        honest: 'Tu vas où ? is completely normal spoken French, not lazy. Teachers often prefer est-ce que in class because the word order never changes. A bare « Quoi ? » to mean “pardon?” is blunt: Pardon ? / Comment ? are softer.' },
      { id: 'reactions', title: 'Ah bon ? Moi aussi, moi non plus, moi si',
        says: ['Short reactions show you are listening and keep the conversation alive: Ah bon ? (really? surprise), C’est vrai ? (is that true?).',
          'Moi aussi agrees with something positive (J’aime les chats. — Moi aussi !). Moi non plus agrees with something negative (Je n’aime pas la pluie. — Moi non plus !).',
          'To disagree: Pas moi ! (after a positive), Moi si ! (after a negative: “I do!”). Then bounce it back: Et toi ? Et vous ?'],
        swaps: [['J’aime les chats. — Moi aussi !', 'Me too.'], ['Je n’aime pas la pluie. — Moi non plus !', 'Me neither.'], ['Je n’aime pas la pluie. — Moi aussi !', 'Sounds wrong in French: aussi doesn’t follow a negative.'], ['Je n’aime pas la pluie. — Moi si !', 'I do! (contradicting a negative)'], ['J’aime les chats. — Pas moi !', 'Not me.'], ['Ah bon ?', 'Really? (it doesn’t mean “good”)']],
        frames: ['[réaction] + Et toi ? / Pourquoi ? / Et après ?'],
        mistakes: [['— Je n’aime pas ça. — Moi aussi.', 'After a negative: Moi non plus.'], ['Ah bien ?', 'The fixed expression is Ah bon ?']],
        child: { fr: 'Si ton ami dit « je n’aime pas », tu dis « moi non plus ».', en: 'If your friend says “I don’t like”, say “moi non plus”.' },
        honest: 'Ah bon ? and moi non plus are fixed expressions: don’t translate them word by word (bon = good; non plus = “not either”). Learn them as blocks.' }
    ],
    practice: [
      { id: 'd6-q1', kind: 'write', focus: ['mots-questions'], q: 'To a child, naturally: “Where are you going on Saturday?”',
        accept: [{ fr: 'Tu vas où samedi ?', means: 'Casual spoken French: the most common.' }, { fr: 'Où est-ce que tu vas samedi ?', means: 'Neutral and clear: good for modelling in class.' }, { fr: 'Où vas-tu samedi ?', means: 'Careful / written.' }, { fr: 'Samedi, tu vas où ?', means: 'Casual, with the time first.' }],
        rules: [
          { has: /(^|\s)o[uù](\s|\?|$)/, good: 'où — where.', miss: 'Where = où (with the accent; ou = or).' },
          { not: /o[uù] tu vas est-ce que/, msg: 'est-ce que comes right after the question word: Où est-ce que tu vas ?' },
          { not: /est-ce que vas-tu/, msg: 'Choose est-ce que OR the flip: Où est-ce que tu vas ? / Où vas-tu ?' },
          { has: /samedi/, good: 'samedi (no word for “on”).', miss: 'On Saturday = samedi (no « sur »).' },
          { not: /le samedi/, soft: true, msg: 'le samedi = on Saturdays (every Saturday). For this Saturday: samedi.' },
          { not: /sur samedi/, msg: 'No « sur » with days: samedi.' }] },
      { id: 'd6-q2', kind: 'write', focus: ['reactions', 'mots-questions'], q: 'A child says « Je n’aime pas les épinards. » You don’t either. React, then bounce the conversation back.',
        accept: [{ fr: 'Moi non plus ! Et toi, qu’est-ce que tu aimes ?', means: 'Agree with a negative + open question back.' }, { fr: 'Moi non plus ! Qu’est-ce que tu préfères ?', means: 'Agree + ask what they prefer.' }, { fr: 'Moi non plus ! Et pourquoi ?', means: 'Agree + why.' }],
        rules: [
          { has: /moi non plus/, good: 'Moi non plus — agreeing with a negative.', miss: 'After a negative (je n’aime pas), agree with Moi non plus.' },
          { not: /moi aussi/, msg: 'Moi aussi only follows something positive. After « je n’aime pas »: Moi non plus.' },
          { has: /\?/, good: 'You asked something back: the conversation keeps going.', miss: 'Add a question back: Et toi, qu’est-ce que tu aimes ? / Pourquoi ?', soft: true }] },
      { id: 'd6-q3', kind: 'choose', focus: ['reactions', 'mots-questions'], q: 'A child tells you « Je suis allé à la plage ! ». Which replies keep the conversation going?',
        options: [{ t: 'Ah bon ? Avec qui ? Qu’est-ce que tu as fait ?', ok: true, why: 'Reaction + two follow-ups.' }, { t: 'C’est vrai ? Tu as vu la mer ?', ok: true, why: 'Surprise + a yes/no follow-up that invites more.' }, { t: 'Bien.', ok: false, why: 'Ends the conversation.' }, { t: 'Moi non plus.', ok: false, why: 'Moi non plus follows a negative; here it doesn’t fit.' }] },
      { id: 'd6-q4', kind: 'react', focus: ['mots-questions'], q: 'A child asks you:', child: 'Quoi tu fais ?',
        rules: [{ has: /qu'est-ce que tu fais|tu fais quoi/, good: 'You modelled a correct shape of the same question back to them.', miss: 'Answer, then ask them back with a correct shape: Et toi, qu’est-ce que tu fais ?' }, NO_NON],
        ways: [['Answer, then ask back correctly', 'Ce que je fais ? Je prépare le goûter ! Et toi, qu’est-ce que tu fais ?', 'They get an answer AND hear the right form.'], ['Echo the casual form', 'Je fais quoi ? Je dessine ! Et toi, tu fais quoi ?', 'Tu fais quoi ? is correct spoken French: an easy step for them.'], ['Gr 2–3: name it', 'On peut dire « Tu fais quoi ? » ou « Qu’est-ce que tu fais ? »', 'Two correct shapes to choose from.']] },
      { id: 'd6-q5', kind: 'explain', focus: ['reactions'], q: 'Explain to a child when to say « moi aussi » and when « moi non plus ».',
        rules: [{ has: /(pas|n'|n’|negative|n[eé]gati|don't|not|ne )/, good: 'You linked moi non plus to a negative sentence.', miss: 'Say when to use moi non plus: after a sentence with « pas » (a negative).' }],
        model: ['Si ton ami dit « j’aime », tu dis « moi aussi ». S’il dit « je n’aime pas », tu dis « moi non plus ».', 'English: “If your friend says « j’aime », say moi aussi. If they say « je n’aime pas », say moi non plus.”'] }
    ],
    recall: [
      { id: 'd6-r1', kind: 'write', focus: ['pc-imparfait', 'mots-questions'], from: 'd4', q: 'As a reporter: “What happened? And then?”',
        accept: [{ fr: 'Qu’est-ce qui s’est passé ? Et après ?', means: 'The fixed “what happened” block + the follow-up.' }, { fr: 'Qu’est-ce qui s’est passé ? Et ensuite ?', means: 'ensuite = then.' }],
        rules: [
          { has: /qu'est-ce qui s'est pass/, good: 'Qu’est-ce qui s’est passé ? — fixed block (qui: something happened).', miss: 'What happened = Qu’est-ce qui s’est passé ?' },
          { not: /qu'est-ce que s'est/, msg: 'qui, not que: something is the subject (it happened): Qu’est-ce qui s’est passé ?' },
          { has: /et (apr[eè]s|ensuite|puis)/, good: 'Et après ? keeps the story coming.', miss: 'And then = Et après ? / Et ensuite ?' }] },
      { id: 'd6-r2', kind: 'write', focus: ['pronominaux', 'mots-questions'], from: 'd5', q: 'To a child: “What time do you get up?”',
        accept: [{ fr: 'Tu te lèves à quelle heure ?', means: 'Casual spoken.' }, { fr: 'À quelle heure est-ce que tu te lèves ?', means: 'Neutral and clear.' }, { fr: 'À quelle heure te lèves-tu ?', means: 'Careful / written.' }],
        rules: [
          { has: /te l[eè]ves/, good: 'tu te lèves — reflexive (lesson 5).', miss: 'You get up = tu te lèves.' },
          { not: /tu l[eè]ves/, msg: 'Get up is reflexive: tu te lèves.' },
          { has: /quelle heure/, good: 'à quelle heure — what time.', miss: 'What time = à quelle heure.' }] },
      { id: 'd6-r3', kind: 'write', focus: ['porter-mettre', 'pc-imparfait'], from: 'd1', q: 'As a reporter, to a child: “What were you wearing at the party?”',
        accept: [{ fr: 'Qu’est-ce que tu portais à la fête ?', means: 'porter (a state) in the imparfait: what the scene looked like.' }, { fr: 'Tu portais quoi à la fête ?', means: 'Casual spoken.' }],
        rules: [
          { has: /portais/, good: 'portais — wearing is a state: porter, imparfait.', miss: 'Wearing (state, in the past) = tu portais.' },
          { not: /mettais|as mis/, soft: true, msg: 'as mis = what did you put on (the moment): possible, but “wearing” is portais.' },
          { has: /[aà] la f[eê]te/, good: 'à la fête.', miss: 'At the party = à la fête.' }] }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
