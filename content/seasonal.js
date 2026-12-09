/* SEASONAL MINI-ADVENTURES (Phase 7): three short stories (about 20 minutes) for special days.
     neige      « Jour de neige »            1 Dec – 15 Mar   Sami and the biggest snowman of the neighbourhood
     halloween  « L’Halloween du quartier »  15 Oct – 5 Nov   costumes, a pumpkin, « Des bonbons ou un sort ! »
     mardigras  « Mardi gras »               20 Jan – 10 Mar  Mamie Jo’s crêpes and the masked parade
   In season, a tile on the home screen opens the adventure; the tutor can open any of them at any time
   (Tutor › Missions). They sit outside the mission path: they never change « Jouer », the map or unlocking.
   Each one: the story, a speaking moment, a short story to read (2.10: it replaces the old picture order, whose events
   were never in a text), a reading with questions, then « Te souviens-tu ? » (content/recall.js), and « J’écris »
   with its own word bank. New pictures (cat 'saison', never picked by the generators): citrouille, bonhomme de neige,
   bonbon, masque, crêpe, flocon, luge, couronne. Child-facing French only; no adjective agrees with « tu ». */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const A = ARA.art, LX = ARA.lex;
  const S = (f) => A.st(f);
  const T = A.thingDefs;

  // ---------- new pictures (viewBox 0 0 60 60, the same ink as every other object) ----------
  const noun = (id, sg, pl, g, en, colors) => { const was = LX.nouns[id]; LX.nouns[id] = Object.assign({ id, sg, pl, g, cat: 'saison', group: 'saison', tier: 9, en, colors: colors || [] }, was && was.slot ? { slot: was.slot } : {}); };   // a crown can still be worn
  noun('citrouille', 'citrouille', 'citrouilles', 'f', 'pumpkin');
  noun('bonhomme', 'bonhomme de neige', 'bonshommes de neige', 'm', 'snowman');
  noun('bonbon', 'bonbon', 'bonbons', 'm', 'candy', ['rouge', 'bleu', 'jaune', 'vert', 'rose', 'violet']);
  noun('masque', 'masque', 'masques', 'm', 'mask', ['rouge', 'bleu', 'jaune', 'vert', 'noir', 'violet']);
  noun('crepe', 'crêpe', 'crêpes', 'f', 'crêpe (thin pancake)');
  noun('flocon', 'flocon', 'flocons', 'm', 'snowflake');
  noun('luge', 'luge', 'luges', 'f', 'sled', ['rouge', 'bleu', 'vert', 'jaune']);
  noun('couronne', 'couronne', 'couronnes', 'f', 'crown');

  T.citrouille = () => `<path d="M30,18 Q8,16 8,37 Q10,55 30,55 Q50,55 52,37 Q52,16 30,18 Z" ${S('#ff8a00')}/><path d="M30,19 Q19,36 30,55 M30,19 Q41,36 30,55 M17,22 Q9,38 18,52 M43,22 Q51,38 42,52" fill="none" stroke="#d96c00" stroke-width="3"/><path d="M27,19 Q26,9 33,6 L36,9 Q31,12 32,19 Z" ${S('#43a047')}/>`;
  T.bonhomme = () => `<circle cx="30" cy="43" r="14" ${S('#ffffff')}/><circle cx="30" cy="20" r="10" ${S('#ffffff')}/><circle cx="26.5" cy="18" r="1.8" fill="${A.OL}"/><circle cx="33.5" cy="18" r="1.8" fill="${A.OL}"/><path d="M30,21 L40,23 L30,24 Z" ${S('#ff8a00')}/><path d="M20,28 Q30,33 40,28 L41,32 Q30,37 19,32 Z" ${S('#e53935')}/><circle cx="30" cy="40" r="1.8" fill="${A.OL}"/><circle cx="30" cy="47" r="1.8" fill="${A.OL}"/><path d="M17,38 L6,30 M43,38 L54,30" stroke="#8a5524" stroke-width="3" stroke-linecap="round"/>`;
  T.bonbon = (c) => { const h = A.hex(c || 'rouge'); return `<path d="M17,30 L5,20 L7,40 Z" ${S(A.shade(h, 0.15))}/><path d="M43,30 L55,20 L53,40 Z" ${S(A.shade(h, 0.15))}/><ellipse cx="30" cy="30" rx="15" ry="11" ${S(h)}/><path d="M22,25 Q30,21 37,25" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`; };
  T.masque = (c) => { const h = A.hex(c || 'violet'); return `<path d="M6,24 Q18,16 30,24 Q42,16 54,24 Q56,40 42,42 Q34,42 30,34 Q26,42 18,42 Q4,40 6,24 Z" ${S(h)}/><ellipse cx="19" cy="29" rx="6" ry="4.5" fill="#fff" stroke="${A.OL}" stroke-width="2.5"/><ellipse cx="41" cy="29" rx="6" ry="4.5" fill="#fff" stroke="${A.OL}" stroke-width="2.5"/><path d="M8,22 L4,10 M14,19 L14,6 M50,22 L56,10" stroke="#ffd21a" stroke-width="4" stroke-linecap="round"/>`; };
  T.crepe = () => `<ellipse cx="30" cy="40" rx="26" ry="11" ${S('#ffffff')}/><path d="M10,38 Q12,24 30,24 Q48,24 50,38 Q30,46 10,38 Z" ${S('#f2c46d')}/><path d="M12,37 Q30,30 48,37" fill="none" stroke="#d9a446" stroke-width="2.5"/><circle cx="22" cy="31" r="1.8" fill="#c98a2e"/><circle cx="36" cy="29" r="1.8" fill="#c98a2e"/><circle cx="40" cy="34" r="1.5" fill="#c98a2e"/><path d="M24,27 l2,-2 M31,26 l1,-2 M38,28 l2,-1" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`;
  T.flocon = () => `<g stroke="${A.OL}" stroke-width="7" stroke-linecap="round">${[0, 60, 120].map(a => `<path transform="rotate(${a} 30 30)" d="M30,6 L30,54"/>`).join('')}</g><g stroke="#8fd3ff" stroke-width="3.5" stroke-linecap="round" fill="none">${[0, 60, 120, 180, 240, 300].map(a => `<path transform="rotate(${a} 30 30)" d="M30,30 L30,7 M30,15 L24,10 M30,15 L36,10"/>`).join('')}</g><circle cx="30" cy="30" r="4" ${S('#ffffff')}/>`;
  T.luge = (c) => { const h = A.hex(c || 'rouge'); return `<path d="M6,46 L46,46 Q56,46 54,38" fill="none" stroke="${A.OL}" stroke-width="7" stroke-linecap="round"/><path d="M6,46 L46,46 Q56,46 54,38" fill="none" stroke="#bfc7cf" stroke-width="3.5" stroke-linecap="round"/><path d="M14,46 L16,38 M38,46 L36,38" stroke="${A.OL}" stroke-width="3"/><rect x="8" y="26" width="40" height="12" rx="4" ${S(h)}/><path d="M12,30 H44" stroke="#fff" stroke-width="2" opacity=".6"/>`; };
  T.couronne = () => `<path d="M8,44 L8,20 L19,31 L30,14 L41,31 L52,20 L52,44 Z" ${S('#ffd21a')}/><rect x="8" y="42" width="44" height="8" rx="2" ${S('#f0b400')}/><circle cx="30" cy="34" r="4" ${S('#e53935')}/><circle cx="17" cy="37" r="3" ${S('#1f5fd6')}/><circle cx="43" cy="37" r="3" ${S('#2e9e44')}/><circle cx="8" cy="20" r="3" ${S('#ffd21a')}/><circle cx="30" cy="14" r="3" ${S('#ffd21a')}/><circle cx="52" cy="20" r="3" ${S('#ffd21a')}/>`;

  // ---------- the adventures ----------
  const St = (id, type, title, min, o) => Object.assign({ id, type, title, min, core: true }, o || {});
  const WINTER = ['manteau:bleu', 'bonnet:rouge', 'echarpe:jaune', 'bottes:noir'];

  const neige = {
    id: 'neige', purpose: 'task', title: 'Jour de neige', season: { from: '12-01', to: '03-15', icon: '❄️' },
    mission: { fr: 'Il neige ! Aide Sami à faire le plus grand bonhomme de neige du quartier.', en: 'Snow day: school is closed. The child gets dressed for the snow, builds a snowman with Sami step by step, reads what happened next and writes a snow-day sentence.' },
    story: { start: 'It snowed all night; school is closed.', problem: 'Sami wants the biggest snowman of the neighbourhood but must dress for the cold first.', outcome: 'The snowman is the tallest in the neighbourhood; even when it melts, Sami plans another one.' },
    speaking: { en: 'Say what to put on for the snow.', frames: ['Un bonnet !', 'Je mets un bonnet.', 'Je mets un bonnet et des gants.', 'Je mets un manteau, un bonnet et des gants parce qu’il fait froid.'] },
    reading: 'A short snow-day text at the child’s level, then questions (K pictures, Grade 2–3 inference).',
    featured: { fr: 'Il neige ! · Je mets… · un bonhomme de neige', en: 'It’s snowing! · I put on… · a snowman' },
    newWords: ['la neige, il neige', 'un bonhomme de neige', 'une boule de neige', 'la luge', 'fondre'],
    review: ['winter clothes (unit 4)', 'je mets / je porte', 'colours'],
    endCheck: 'Answers questions about the snow-day text (picture answers in K).',
    hands: 'Optional: real mittens, a hat and a scarf to put on while saying « Je mets… ». Paper snowflakes to cut together afterwards.',
    quest: { goal: ['Fais un bonhomme de neige !', 'Aide Sami à faire le plus grand bonhomme de neige du quartier.'],
      pieces: { habille: 'Les vêtements chauds sont prêts.', bonhomme: 'Le bonhomme de neige est fait.', lecture: 'Toute la journée est racontée.', ecris: 'La phrase est dans le carnet.' },
      end: 'Quelle belle journée de neige !' },
    outcome: { scene: { bg: 'place', weather: 'neige', people: [{ who: 'sami', x: 300, expr: 'joie', outfit: WINTER }, { who: 'self', x: 700, expr: 'joie' }], items: [{ spec: 'bonhomme', x: 440, y: 300, w: 170 }] },
      cap: { k: ['Voilà le bonhomme de neige !'], g1: ['Bravo ! Le bonhomme de neige est très grand.'], g2: ['Grâce à toi, Sami a le plus grand bonhomme de neige du quartier !'], g3: ['Le bonhomme de neige est plus grand que Sami, et tout le quartier vient le voir. Quelle journée !'] } },
    steps: [
      St('intro', 'story', 'Il neige !', 3, {
        scene: { bg: 'place', weather: 'neige', people: [{ who: 'sami', x: 650, expr: 'joie', outfit: WINTER }, { who: 'self', x: 300, expr: 'surpris' }], items: [{ spec: 'flocon', x: 470, y: 120, w: 70 }] },
        cap: { k: ['Il neige ! L’école est fermée !'], g1: ['Il neige beaucoup ! L’école est fermée. Sami veut jouer dehors.'],
          g2: ['Ce matin, il neige beaucoup. L’école est fermée ! Sami veut faire un bonhomme de neige sur la place, mais il a besoin d’aide.'],
          g3: ['Ce matin, toute la place est blanche : il a neigé toute la nuit, et l’école est fermée. Sami veut faire le plus grand bonhomme de neige du quartier. Mais d’abord, il faut bien s’habiller !'] },
        tutor: { fr: 'Regarde ! Il neige ! Qu’est-ce que Sami veut faire ?', en: 'Snow day! Read the caption together. Ask what the child likes to do in the snow (any answer, any language: recast it in French).', follow: 'Et toi, tu aimes la neige ?', answers: ['Il neige !', 'Il veut faire un bonhomme de neige.'] } }),
      St('habille', 'speak', 'Je mets…', 4, {
        scene: { bg: 'place', weather: 'neige', people: [{ who: 'self', x: 500 }], items: [{ spec: 'bonnet:rouge', x: 120, y: 360, w: 90 }, { spec: 'gants:bleu', x: 230, y: 380, w: 80 }, { spec: 'echarpe:jaune', x: 720, y: 370, w: 90 }, { spec: 'bottes:noir', x: 830, y: 380, w: 80 }] },
        frames: { 0: 'Un bonnet !', 1: 'Je mets un bonnet.', 2: 'Je mets un bonnet et des gants.', 3: 'Je mets un manteau, un bonnet et des gants parce qu’il fait froid.' },
        tutor: { fr: 'Il fait très froid ! Qu’est-ce que tu mets pour sortir ?', en: 'Mime putting each thing on while you say it: « Je mets mon bonnet. » The child names what they put on. Recast one word into a sentence.', follow: 'Et pour les mains ?', answers: ['Je mets un bonnet.', 'Je mets des gants.'],
          easier: 'Point and name: « Un bonnet ! »', harder: 'Two things and a reason with parce que.' } }),
      St('bonhomme', 'questions', 'Le bonhomme de neige', 5, {
        texts: {
          k: [{ title: 'Le bonhomme', text: 'Sami fait un bonhomme. Sami met une carotte pour le nez.', qs: [{ q: 'Qu’est-ce que Sami fait ?', pics: ['bonhomme', 'gateau', 'citrouille'], ans: 0 }] }],
          g1: [{ title: 'Le bonhomme de neige', text: 'Sami fait un bonhomme de neige sur la place. Il met une carotte pour le nez. Le bonhomme a l’air content !', qs: [{ q: 'Qu’est-ce que Sami met pour le nez ?', pics: ['carotte', 'pomme:rouge', 'banane'], ans: 0 }] }],
          g2: [{ title: 'Le bonhomme de neige', text: 'Toute la nuit, la neige tombe sur le quartier. Le matin, Sami fait un gros bonhomme de neige. Il met une carotte pour le nez. Pour finir, il donne son écharpe au bonhomme.', qs: [{ q: 'Qu’est-ce que Sami donne au bonhomme ?', opts: ['son écharpe', 'son bonnet', 'ses gants'], ans: 0 }] }],
          g3: [{ title: 'Le bonhomme de neige', text: 'Il a neigé toute la nuit, et la place est toute blanche. Sami roule trois grosses boules de neige et les pose l’une sur l’autre. Il met une carotte pour faire le nez. Enfin, il donne son écharpe rouge au bonhomme.', qs: [{ q: 'Combien de boules de neige Sami roule-t-il ?', opts: ['trois', 'deux', 'quatre'], ans: 0 }] }]
        },
        tutor: { fr: 'Lisons comment Sami fait son bonhomme.', en: 'The story of the snowman, read at the child’s level. At the end of the adventure the child puts events of this story in order from memory (« Te souviens-tu ? »).' } }),

      St('lecture', 'questions', 'Après le bonhomme', 5, {
        texts: {
          k: [{ title: 'Le bonhomme', text: 'Le bonhomme a un nez orange.', qs: [{ q: 'Qu’est-ce que c’est ?', pics: ['bonhomme', 'citrouille', 'gateau'], ans: 0 }, { q: 'Le nez est…', opts: ['orange', 'bleu', 'vert'], ans: 0 }] }],
          g1: [{ title: 'La luge', text: 'Après le bonhomme, Sami prend sa luge. Il glisse dans le parc. Il rit !', qs: [{ q: 'Qu’est-ce que Sami prend ?', pics: ['luge:rouge', 'ballon:bleu', 'livre:bleu'], ans: 0 }, { q: 'Sami est triste.', kind: 'vf', ans: false }] }],
          g2: [{ title: 'Le chocolat chaud', text: 'Après la luge, Sami a très froid. Ses gants sont mouillés. Mamie Jo l’appelle : « Viens boire un chocolat chaud ! » Sami court à la cabane.', qs: [{ q: 'Pourquoi Sami a-t-il froid ?', opts: ['Ses gants sont mouillés.', 'Il a mangé une glace.', 'Il est à la piscine.'], ans: 0, kind: 'inference' }, { q: 'Où va Sami ?', opts: ['à la cabane', 'à l’école', 'au marché'], ans: 0 }] }],
          g3: [{ title: 'Le plus grand bonhomme', text: 'À midi, le bonhomme de Sami était plus grand que lui ! Les voisins sont venus le regarder, et Monsieur Karim a pris une photo pour le journal du quartier. Mais l’après-midi, le soleil est sorti, et le bonhomme a commencé à fondre. Sami n’était pas triste. Demain, il en fera un autre !', qs: [{ q: 'Pourquoi le bonhomme a-t-il commencé à fondre ?', opts: ['Le soleil est sorti.', 'Sami l’a cassé.', 'Les voisins l’ont pris.'], ans: 0, kind: 'inference' }, { q: 'Qui a pris une photo ?', opts: ['Monsieur Karim.', 'Mamie Jo.', 'Sami.'], ans: 0 }, { q: 'Le bonhomme était plus petit que Sami.', kind: 'vf', ans: false }] }]
        },
        tutor: { fr: 'Lisons ensemble. Puis, réponds aux questions.', en: 'Two tries per question, then the answer is shown. Grade 3: « fondre » = to melt; mime it.' } }),
      St('ecris', 'ecrire', 'J’écris', 4, { skill: 'creation',
        bank: { who: ['Sami', 'Mamie Jo', 'Inès'], does: [{ v: 'fait', k: 'fait un bonhomme de neige' }, { v: 'lance', k: 'lance une boule de neige' }, { v: 'regarde', k: 'regarde la neige' }],
          what: ['un bonhomme de neige', 'une boule de neige', 'la luge rouge', 'les flocons'], where: ['sur la place', 'dans le parc', 'devant la cabane'],
          why: ['parce qu’il neige', 'parce que l’école est fermée', 'parce que c’est amusant'] },
        tutor: { en: 'Any combination is a correct sentence. The child reads it back to you; it goes into « Mon carnet de reporter ».' } })
    ]
  };

  const halloween = {
    id: 'halloween', purpose: 'task', title: 'L’Halloween du quartier', season: { from: '10-15', to: '11-05', icon: '🎃' },
    mission: { fr: 'C’est l’Halloween ! Prépare ton costume et la citrouille, puis va chercher des bonbons.', en: 'Halloween in the neighbourhood: the child describes a costume, orders the steps of decorating a pumpkin, reads about the trick-or-treat round (« Des bonbons ou un sort ! ») and writes a sentence. Nothing scary: masks and laughs.' },
    story: { start: 'It is Halloween; Lina needs a costume.', problem: 'The pumpkin must be ready and the costumes chosen before evening.', outcome: 'The children go door to door; a « black cat » opening the door turns out to be Léo in a mask.' },
    speaking: { en: 'Describe a costume.', frames: ['Un chat !', 'Je suis un chat.', 'Je suis un chat noir avec un masque.', 'Pour l’Halloween, je suis un chat noir parce que j’aime les chats.'] },
    reading: 'The trick-or-treat round at the child’s level, then questions.',
    featured: { fr: 'Des bonbons ou un sort ! · Je suis un… · une citrouille', en: 'Trick or treat! · I am a… · a pumpkin' },
    newWords: ['l’Halloween', 'une citrouille', 'un costume, un masque', 'des bonbons', 'Des bonbons ou un sort !'],
    review: ['colours', 'animals', 'Je suis…'],
    endCheck: 'Answers questions about the Halloween text (picture answers in K).',
    hands: 'Optional: a real pumpkin or an orange paper circle to draw a face on; a paper mask.',
    quest: { goal: ['Prépare l’Halloween !', 'Prépare ton costume et la citrouille avant la grande tournée des bonbons.'],
      pieces: { costume: 'Le costume est prêt.', citrouille: 'La citrouille brille.', lecture: 'La tournée des bonbons est finie.', ecris: 'La phrase est dans le carnet.' },
      end: 'Joyeuse Halloween !' },
    outcome: { scene: { bg: 'place', people: [{ who: 'lina', x: 300, expr: 'joie' }, { who: 'self', x: 700, expr: 'joie' }], items: [{ spec: 'citrouille', x: 460, y: 380, w: 110 }, { spec: 'bonbon:rouge', x: 120, y: 420, w: 60 }, { spec: 'bonbon:vert', x: 850, y: 420, w: 60 }] },
      cap: { k: ['Joyeuse Halloween !'], g1: ['Bravo ! La citrouille est belle, et le panier est plein de bonbons.'], g2: ['Grâce à toi, Lina a un costume, la citrouille brille, et tout le quartier fait la fête !'], g3: ['La citrouille brille devant la porte, les costumes sont réussis, et le panier est plein. Quelle soirée !'] } },
    steps: [
      St('intro', 'story', 'C’est l’Halloween !', 3, {
        scene: { bg: 'place', people: [{ who: 'lina', x: 650, expr: 'surpris' }, { who: 'self', x: 300, expr: 'joie' }], items: [{ spec: 'citrouille', x: 450, y: 380, w: 100 }, { spec: 'masque:violet', x: 470, y: 150, w: 80 }] },
        cap: { k: ['C’est l’Halloween ! Voici une citrouille.'], g1: ['Ce soir, c’est l’Halloween ! Lina n’a pas de costume.'],
          g2: ['Ce soir, c’est l’Halloween ! Les enfants vont chercher des bonbons. Mais Lina n’a pas encore de costume, et la citrouille n’a pas de visage.'],
          g3: ['Ce soir, c’est l’Halloween dans le quartier. Tous les enfants préparent leur costume pour la grande tournée des bonbons. Mais Lina hésite encore, et la grosse citrouille attend son visage devant la porte.'] },
        tutor: { fr: 'C’est l’Halloween ! Qu’est-ce que tu vois ?', en: 'Halloween is « l’Halloween » in Quebec. Keep it friendly: masks, costumes, candy. Name what you see together.', follow: 'Tu aimes l’Halloween ?', answers: ['Une citrouille !', 'C’est l’Halloween.'] } }),
      St('costume', 'speak', 'Mon costume', 4, {
        scene: { bg: 'place', people: [{ who: 'self', x: 500 }], items: [{ spec: 'masque:noir', x: 140, y: 360, w: 90 }, { spec: 'chapeau:violet', x: 760, y: 360, w: 90 }, { spec: 'chat:noir', x: 120, y: 460, w: 110 }] },
        frames: { 0: 'Un chat !', 1: 'Je suis un chat.', 2: 'Je suis un chat noir avec un masque.', 3: 'Pour l’Halloween, je suis un chat noir parce que j’aime les chats.' },
        tutor: { fr: 'Pour l’Halloween, qu’est-ce que tu es ?', en: 'Model first: « Moi, je suis un hibou ! » Any animal or character works (« Je suis un chat », « Je suis un pirate »). Nouns only, so it works for any child.', follow: 'Et ton masque, il est de quelle couleur ?', answers: ['Je suis un chat.', 'Je suis un pirate.'],
          easier: 'One word: « Un chat ! »', harder: 'Add colour, a detail and a reason with parce que.' } }),
      St('citrouille', 'questions', 'La citrouille', 5, {
        texts: {
          k: [{ title: 'La citrouille', text: 'Lina dessine les yeux. Mamie Jo met une bougie.', qs: [{ q: 'Qui dessine les yeux ?', pics: ['lina', 'sami', 'leo'], ans: 0 }] }],
          g1: [{ title: 'La citrouille', text: 'Lina choisit une grosse citrouille. Elle dessine les yeux et la bouche. Mamie Jo met une petite bougie dedans.', qs: [{ q: 'Qui met la bougie ?', pics: ['mamiejo', 'lina', 'karim'], ans: 0 }] }],
          g2: [{ title: 'La citrouille', text: 'Lina choisit la plus grosse citrouille du marché. Elle dessine deux yeux et une grande bouche. Mamie Jo met une petite bougie dedans. Le soir, la citrouille brille devant la porte.', qs: [{ q: 'Où brille la citrouille ?', opts: ['devant la porte', 'dans le parc', 'à l’école'], ans: 0 }] }],
          g3: [{ title: 'La citrouille', text: 'Lina choisit la plus grosse citrouille du marché. Elle dessine deux yeux ronds et une bouche qui sourit. Mamie Jo met une petite bougie dedans. Quand la nuit tombe, la citrouille brille devant la porte.', qs: [{ q: 'Comment est la bouche de la citrouille ?', opts: ['Elle sourit.', 'Elle est triste.', 'Elle est fermée.'], ans: 0 }] }]
        },
        tutor: { fr: 'Lisons comment Lina prépare sa citrouille.', en: 'The pumpkin story at the child’s level. At the end of the adventure the child puts events of the evening in order from memory.' } }),

      St('lecture', 'questions', 'Des bonbons ou un sort !', 5, {
        texts: {
          k: [{ title: 'Les bonbons', text: 'Monsieur Karim donne des bonbons.', qs: [{ q: 'Qui donne des bonbons ?', pics: ['karim', 'lila', 'leo'], ans: 0 }, { q: 'Qu’est-ce qu’il donne ?', pics: ['bonbon:rouge', 'pomme:rouge', 'os'], ans: 0 }] }],
          g1: [{ title: 'À la porte', text: 'Lina frappe à la porte. « Des bonbons ou un sort ! » Madame Lila donne des bonbons rouges.', qs: [{ q: 'Qui donne des bonbons ?', opts: ['Madame Lila.', 'Léo.', 'Sami.'], ans: 0 }, { q: 'Les bonbons sont bleus.', kind: 'vf', ans: false }] }],
          g2: [{ title: 'Chez Monsieur Karim', text: 'Lina et ses amis vont de porte en porte. Chez Monsieur Karim, il n’y a plus de bonbons ! Alors, il donne une pomme à chaque enfant. Les enfants rient : « Merci, c’est bon pour la santé ! »', qs: [{ q: 'Pourquoi Monsieur Karim donne-t-il des pommes ?', opts: ['Il n’a plus de bonbons.', 'Il n’aime pas l’Halloween.', 'Les enfants ont faim.'], ans: 0, kind: 'inference' }, { q: 'Les enfants sont fâchés.', kind: 'vf', ans: false }] }],
          g3: [{ title: 'Le chat noir', text: 'Le soir de l’Halloween, Lina et ses amis vont de porte en porte avec leurs costumes. Chez Léo, un gros chat noir ouvre la porte… mais ce n’est pas un vrai chat : c’est Léo avec un masque ! Tout le monde rit. Léo donne deux bonbons à chaque enfant, et un biscuit pour Biscuit, le chien de Sami.', qs: [{ q: 'Qui ouvre la porte chez Léo ?', opts: ['Léo, avec un masque de chat.', 'Un vrai chat noir.', 'Le chien de Sami.'], ans: 0, kind: 'inference' }, { q: 'Combien de bonbons chaque enfant reçoit-il ?', opts: ['Deux.', 'Un.', 'Cinq.'], ans: 0 }, { q: 'Pourquoi tout le monde rit ?', opts: ['Le chat, c’est Léo !', 'Le chien a mangé les bonbons.', 'Lina est tombée.'], ans: 0, kind: 'inference' }] }]
        },
        tutor: { fr: 'Lisons ensemble. Puis, réponds aux questions.', en: '« Des bonbons ou un sort ! » = « Trick or treat! ». Two tries per question, then the answer is shown.' } }),
      St('ecris', 'ecrire', 'J’écris', 4, { skill: 'creation',
        bank: { who: ['Lina', 'Léo', 'Sami'], does: [{ v: 'porte', k: 'porte un masque' }, { v: 'mange', k: 'mange un bonbon' }, { v: 'cherche', k: 'cherche des bonbons' }],
          what: ['un masque noir', 'des bonbons', 'une grosse citrouille', 'un chapeau violet'], where: ['sur la place', 'chez Monsieur Karim', 'devant la porte'],
          why: ['parce que c’est l’Halloween', 'pour faire peur', 'parce que c’est la fête'] },
        tutor: { en: 'Any combination is a correct sentence (« Léo mange un masque noir » is welcome: laugh, then read it again).' } })
    ]
  };

  const mardigras = {
    id: 'mardigras', purpose: 'task', title: 'Mardi gras', season: { from: '01-20', to: '03-10', icon: '🎭' },
    mission: { fr: 'C’est Mardi gras ! Aide Mamie Jo à faire les crêpes, puis prépare ton masque pour le défilé.', en: 'Mardi gras (Shrove Tuesday): the child orders the steps of making crêpes with Mamie Jo, describes a parade mask, reads about the crêpe-flipping and the parade, and writes a sentence.' },
    story: { start: 'It is Mardi gras; Mamie Jo is making crêpes.', problem: 'The crêpes and the masks must be ready before the parade.', outcome: 'Everyone flips a crêpe (Monsieur Paul’s sticks to the ceiling) and the parade dances on the square.' },
    speaking: { en: 'Describe a mask.', frames: ['Rouge !', 'Mon masque est rouge.', 'Mon masque est rouge et jaune.', 'Pour le défilé, j’ai un masque rouge avec des plumes et une couronne.'] },
    reading: 'Mardi gras crêpes and parade at the child’s level, then questions.',
    featured: { fr: 'On fait des crêpes ! · Mon masque est… · le défilé', en: 'Let’s make crêpes! · My mask is… · the parade' },
    newWords: ['Mardi gras', 'une crêpe', 'faire sauter une crêpe', 'un masque, une couronne', 'le défilé'],
    review: ['colours', 'food (unit 3)', 'd’abord / ensuite'],
    endCheck: 'Answers questions about the Mardi gras text (picture answers in K).',
    hands: 'Optional: make a paper mask together, or (with an adult) real crêpes afterwards.',
    quest: { goal: ['Prépare Mardi gras !', 'Aide Mamie Jo avec les crêpes, puis prépare ton masque pour le défilé.'],
      pieces: { crepes: 'Les crêpes sont prêtes.', masque: 'Le masque est prêt.', lecture: 'Le défilé commence.', ecris: 'La phrase est dans le carnet.' },
      end: 'Vive Mardi gras !' },
    outcome: { scene: { bg: 'cabane', people: [{ who: 'mamiejo', x: 300, expr: 'joie' }, { who: 'self', x: 700, expr: 'joie' }], items: [{ spec: 'crepe', x: 450, y: 390, w: 110 }, { spec: 'masque:rouge', x: 470, y: 160, w: 90 }, { spec: 'couronne', x: 820, y: 150, w: 70 }] },
      cap: { k: ['Vive Mardi gras !'], g1: ['Bravo ! Les crêpes sont bonnes, et le masque est prêt.'], g2: ['Grâce à toi, il y a une montagne de crêpes, et tout le monde a un masque pour le défilé !'], g3: ['Les crêpes ont sauté, les masques sont prêts, et le défilé danse sur la place. Quelle fête !'] } },
    steps: [
      St('intro', 'story', 'Mardi gras !', 3, {
        scene: { bg: 'cabane', people: [{ who: 'mamiejo', x: 650, expr: 'joie' }, { who: 'self', x: 300, expr: 'surpris' }], items: [{ spec: 'crepe', x: 450, y: 390, w: 100 }] },
        cap: { k: ['C’est Mardi gras ! Mamie Jo fait des crêpes.'], g1: ['C’est Mardi gras ! Mamie Jo fait des crêpes pour le quartier.'],
          g2: ['Aujourd’hui, c’est Mardi gras ! Mamie Jo fait des crêpes pour tout le quartier. Ce soir, il y a un défilé avec des masques sur la place.'],
          g3: ['Aujourd’hui, c’est Mardi gras, le jour des crêpes et des masques. Mamie Jo veut faire une montagne de crêpes pour les voisins, et ce soir, tout le quartier défile sur la place. Il y a beaucoup de travail !'] },
        tutor: { fr: 'C’est Mardi gras ! Qu’est-ce que Mamie Jo fait ?', en: 'Mardi gras = Shrove Tuesday (pancake day). In France and Quebec: crêpes, masks and parades. Name what you see.', follow: 'Tu aimes les crêpes ?', answers: ['Elle fait des crêpes.', 'J’aime les crêpes !'] } }),
      St('crepes', 'questions', 'Les crêpes de Mamie Jo', 5, {
        texts: {
          k: [{ title: 'Les crêpes', text: 'Mamie Jo casse un œuf. Tout le monde mange une crêpe.', qs: [{ q: 'Qui fait les crêpes ?', pics: ['mamiejo', 'sami', 'leo'], ans: 0 }] }],
          g1: [{ title: 'Les crêpes', text: 'Mamie Jo casse les œufs. Elle mélange dans un grand bol. Tout le monde mange une crêpe.', qs: [{ q: 'Où Mamie Jo mélange-t-elle ?', opts: ['dans un grand bol', 'dans une tasse', 'dans un panier'], ans: 0 }] }],
          g2: [{ title: 'Les crêpes de Mamie Jo', text: 'Mamie Jo casse trois œufs. Elle mélange tout dans un grand bol. Elle fait sauter la crêpe dans la poêle. On mange les crêpes avec du sucre.', qs: [{ q: 'Avec quoi mange-t-on les crêpes ?', opts: ['avec du sucre', 'avec du sel', 'avec du fromage'], ans: 0 }] }],
          g3: [{ title: 'Les crêpes de Mamie Jo', text: 'Ce matin, Mamie Jo a cassé trois œufs. Elle a tout mélangé dans un grand bol. Puis, elle a fait sauter chaque crêpe dans la poêle. Les voisins ont mangé les crêpes avec du sucre.', qs: [{ q: 'Combien d’œufs Mamie Jo a-t-elle cassés ?', opts: ['trois', 'deux', 'six'], ans: 0 }] }]
        },
        tutor: { fr: 'Lisons la recette de Mamie Jo.', en: 'The crêpe story at the child’s level. At the end of the adventure the child puts events of the day in order from memory.' } }),

      St('masque', 'speak', 'Mon masque', 4, {
        scene: { bg: 'place', people: [{ who: 'self', x: 500 }], items: [{ spec: 'masque:rouge', x: 130, y: 350, w: 100 }, { spec: 'masque:vert', x: 770, y: 350, w: 100 }, { spec: 'couronne', x: 460, y: 120, w: 80 }] },
        frames: { 0: 'Rouge !', 1: 'Mon masque est rouge.', 2: 'Mon masque est rouge et jaune.', 3: 'Pour le défilé, j’ai un masque rouge avec des plumes et une couronne.' },
        tutor: { fr: 'Pour le défilé, ton masque est de quelle couleur ?', en: 'The child invents a mask and describes it (« Mon masque est… » agrees with masque, not with the child, so it works for anyone). Drawing it on paper first helps.', follow: 'Et tu as une couronne ?', answers: ['Mon masque est rouge.', 'Mon masque est vert et jaune.'],
          easier: 'One colour word.', harder: 'Two colours, a detail (des plumes, des étoiles) and a crown.' } }),
      St('lecture', 'questions', 'Le défilé', 5, {
        texts: {
          k: [{ title: 'La couronne', text: 'Lila a une couronne.', qs: [{ q: 'Qui a une couronne ?', pics: ['lila', 'paul', 'karim'], ans: 0 }, { q: 'Qu’est-ce que c’est ?', pics: ['couronne', 'masque:rouge', 'crepe'], ans: 0 }] }],
          g1: [{ title: 'Les crêpes', text: 'Mamie Jo fait des crêpes. Sami mange trois crêpes ! Il a du sucre sur le nez.', qs: [{ q: 'Combien de crêpes Sami mange-t-il ?', opts: ['Trois.', 'Une.', 'Dix.'], ans: 0 }, { q: 'Sami a du sucre sur le nez.', kind: 'vf', ans: true }] }],
          g2: [{ title: 'Le défilé', text: 'Après les crêpes, c’est le défilé de Mardi gras. Les enfants portent des masques de toutes les couleurs. Inès a une couronne, et Léo joue du tambour. Tout le quartier danse sur la place !', qs: [{ q: 'Qu’est-ce qu’Inès porte ?', opts: ['Une couronne.', 'Un tambour.', 'Un bonnet.'], ans: 0 }, { q: 'Où est-ce que le quartier danse ?', opts: ['Sur la place.', 'Au refuge.', 'Dans la cabane.'], ans: 0 }] }],
          g3: [{ title: 'La crêpe au plafond', text: 'Le jour de Mardi gras, Mamie Jo se lève tôt pour faire une montagne de crêpes. Pour la tradition, chaque voisin doit faire sauter sa crêpe dans la poêle. Monsieur Paul la fait sauter si haut qu’elle reste collée au plafond ! Tout le monde rit, puis le défilé commence avec les masques et la musique.', qs: [{ q: 'Pourquoi tout le monde rit ?', opts: ['La crêpe de Monsieur Paul reste au plafond.', 'Mamie Jo est tombée.', 'Il n’y a plus de crêpes.'], ans: 0, kind: 'inference' }, { q: 'Qu’est-ce que chaque voisin doit faire ?', opts: ['Faire sauter sa crêpe.', 'Faire un masque.', 'Chanter une chanson.'], ans: 0 }, { q: 'Le défilé commence avant les crêpes.', kind: 'vf', ans: false }] }]
        },
        tutor: { fr: 'Lisons ensemble. Puis, réponds aux questions.', en: 'Two tries per question, then the answer is shown. Grade 3: « collée au plafond » = stuck to the ceiling.' } }),
      St('ecris', 'ecrire', 'J’écris', 4, { skill: 'creation',
        bank: { who: ['Mamie Jo', 'Inès', 'Monsieur Paul'], does: [{ v: 'mange', k: 'mange une crêpe' }, { v: 'porte', k: 'porte une couronne' }, { v: 'fait', k: 'fait des crêpes' }],
          what: ['une crêpe au sucre', 'un masque rouge', 'une couronne', 'trois crêpes'], where: ['dans la cabane', 'au défilé', 'sur la place'],
          why: ['parce que c’est Mardi gras', 'parce que c’est bon', 'pour le défilé'] },
        tutor: { en: 'Any combination is a correct sentence. The child reads it back; it goes into « Mon carnet de reporter ».' } })
    ]
  };

  ARA.curriculum.addAdventures({ n: 9, loc: 'place', host: 'sami', title: 'Les petites aventures', place: 'Une petite aventure', en: 'Seasonal mini-adventures', side: true }, [neige, halloween, mardigras]);

  /* In season today? (MM-DD ranges; a range can wrap over the new year) */
  ARA.curriculum.inSeason = function (l, date) {
    const d = date || new Date(), md = String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const s = l.season; if (!s) return false;
    return s.from <= s.to ? (md >= s.from && md <= s.to) : (md >= s.from || md <= s.to);
  };
})(typeof window !== 'undefined' ? window : globalThis);
