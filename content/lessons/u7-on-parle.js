/* UNIT 7 — On parle pour de vrai ! (real reasons to talk)
   Six missions organised by what the child (and the tutor) will be able to SAY:
   describe so someone can find it · give directions · ask for help · explain what happened ·
   talk about my day · ask follow-up questions. Each one is paired with a lesson for the tutor in
   Mon parcours (content/dire.js), which explains the French behind the same activity.
   Tutor fields per step: fr (what to say), en, follow, answers, hands, easier, harder, why. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const S = (id, type, title, min, o) => Object.assign({ id, type, title, min }, o || {});
  const NODES = [
    { id: 'fontaine', t: 'fontaine', x: 500, y: 290 }, { id: 'bancV', t: 'banc', c: 'vert', x: 180, y: 250 }, { id: 'bancR', t: 'banc', c: 'rouge', x: 830, y: 250 },
    { id: 'arbre', t: 'arbre', x: 150, y: 480 }, { id: 'toboggan', t: 'toboggan', x: 840, y: 490 }, { id: 'mare', t: 'mare', x: 500, y: 500 }
  ];
  const BISCUIT = 'chien:marron+collier:vert';
  const CAT = 'chat:gris+collier:rouge';

  ARA.curriculum.addUnit({
    n: 7, loc: 'cabane', host: 'mamiejo', open: true, title: 'On parle pour de vrai !', place: 'La cabane de Mamie Jo', en: 'Real reasons to talk',
    goal: 'Six missions built on things we really want to say: describe something so someone can find it, give directions, ask for help, explain what happened, talk about my day, and keep a conversation going with follow-up questions. Familiar words (clothes, colours, animals, numbers, places) are the starting point; the reason to talk is new.',
    school: 'Oral communication goals of French immersion (asking and answering questions, giving and following directions, retelling events in order, describing). Gr 2–3: le groupe du nom (accord), la phrase interrogative, l’impératif, passé composé / imparfait in retelling.'
  }, [
    // ------------------------------------------------------------ 7.1 describe so someone can find it
    {
      id: 'u7l1', purpose: 'task', title: 'Où est le manteau de Mamie Jo ?', dire: 'd1',
      mission: { fr: 'Mamie Jo ne trouve pas son manteau. Décris et dis où chercher !', en: 'It is snowing and Mamie Jo cannot find her red coat. The child is the clothes detective: they describe what they found and tell her exactly where to look.' },
      story: { start: 'It snows; Mamie Jo wants to go out.', problem: 'Her coat, hat, scarf and gloves are hidden all over the cabin.', outcome: 'The child finds everything, Mamie Jo puts each thing on and goes out in the snow.' },
      speaking: { en: 'Describe a piece of clothing and say where it is.', frames: ['Rouge ! Sous la table !', 'Il est sous la table.', 'Regarde sous la table ! Le manteau rouge est là.', 'Je pense que ton manteau est sous la table, à côté de la chaise.'] },
      reading: 'Read Mamie Jo’s descriptions (what + colour), then a short story with an inference: where is the coat?',
      featured: { fr: 'Il est… / Elle porte… / Elle met…', en: 'It is… / She is wearing… / She is putting on…' },
      newWords: ['porter / mettre', 'son, sa, ses', 'quelque chose de rouge'],
      review: ['clothes', 'colours and agreement', 'sur, sous, dans, derrière, à côté de'],
      endCheck: 'Rebuilds and reads a sentence with mettre or porter and the right possessive (« Elle met ses gants noirs. »).',
      hands: 'Hide 4 real clothes (or cards) around the room before the session: a coat, a hat, a scarf, gloves.',
      wordBank: [
        { fr: 'un manteau, un pull, un bonnet, un chapeau', en: 'coat, sweater, hat, hat → il' },
        { fr: 'une écharpe, une robe', en: 'scarf, dress → elle' },
        { fr: 'des gants (ils) · des bottes (elles)', en: 'gloves · boots' },
        { fr: 'rouge · bleu / bleue · vert / verte · noir / noire · blanc / blanche', en: 'colours: masculine / feminine' },
        { fr: 'grand · petit', en: 'big · small (before the noun: un grand manteau)' },
        { fr: 'sur · sous · dans · derrière · à côté du lit / de la porte', en: 'on · under · in · behind · next to' },
        { fr: 'Il est… · Elle est… · Regarde… ! · J’ai trouvé !', en: 'It is… · Look… ! · I found it!' },
        { fr: 'Elle porte… · Elle met…', en: 'She is wearing… · She is putting on…' }
      ],
      outcome: { scene: { bg: 'cabane', people: [{ who: 'mamiejo', x: 650, expr: 'joie', outfit: ['manteau:rouge', 'echarpe:vert', 'bonnet:bleu', 'bottes:noir'] }, { who: 'self', x: 300, expr: 'joie' }] },
        cap: { k: ['Voilà ! Mamie Jo est prête !'], g1: ['Bravo ! Mamie Jo met son manteau. Elle est prête !'], g2: ['Grâce à toi, Mamie Jo porte son manteau rouge, son bonnet et son écharpe. Elle sort dans la neige !'], g3: ['Grâce au détective, Mamie Jo a tout retrouvé. Elle met ses gants, ferme la porte de la cabane et part au marché sous la neige.'] } },
      steps: [
        S('warm', 'speak', 'Qu’est-ce que tu portes ?', 5, { core: true, scene: { bg: 'cabane', people: [{ who: 'self', x: 500 }] },
          frames: { 0: '___ !', 1: 'Je porte ___.', 2: 'Je porte un pull bleu et des chaussures noires.', 3: 'Aujourd’hui, je porte… parce qu’il fait…' }, bank: ['pull:bleu', 'tshirt:jaune', 'pantalon:bleu', 'chaussures:noir'],
          tutor: { fr: 'Regarde-moi ! Qu’est-ce que je porte ? … Et toi, qu’est-ce que tu portes ?', en: 'Point at your own clothes and model first: « Je porte un pull bleu. » Accept one word and recast: « Ah, tu portes un t-shirt vert ! » Don’t explain porter yet: just let them hear it used to describe.', follow: 'Et Mamie Jo, qu’est-ce qu’elle porte ?', answers: ['Je porte un pull rouge.', 'Je porte des chaussures noires.'],
            easier: 'Point and name: « Un pull ! » You add the colour and the sentence.', harder: 'Two items with colours, and a reason: « Je porte un pull parce qu’il fait froid. »', why: 'Porter describes what is already on you (a photo). Mettre (later) is the moment you put it on (a film).' } }),
        S('intro', 'story', 'Oh là là !', 5, { core: true,
          scene: { bg: 'cabane', people: [{ who: 'mamiejo', x: 650, expr: 'inquiet', outfit: ['pull:rose', 'pantalon:violet', 'chaussures:bleu'] }, { who: 'self', x: 300, expr: 'surpris' }], weather: 'neige' },
          // a question written for each version of the text (same order as cap), asked from ★★★★; below that the app
          // builds a simpler question from the words of the text. o: the first choice is the right one; ev: the sentence(s) that say so.
          ask: { g2: [{ q: 'Pourquoi Mamie Jo demande-t-elle de l’aide ?', o: ['Elle ne trouve pas son manteau.', 'Elle ne veut pas sortir.', 'Elle a perdu son chat.'], ev: [1] },
              { q: 'Pourquoi Mamie Jo ne peut-elle pas sortir tout de suite ?', o: ['Ses affaires sont cachées.', 'Le marché est fermé.', 'Elle est fatiguée.'], ev: [1] }],
            g3: [{ q: 'Pourquoi Mamie Jo a-t-elle besoin de son manteau ?', o: ['Il neige et elle veut sortir.', 'Elle veut le laver.', 'Elle veut le donner au détective.'], ev: [0, 1] },
              { q: 'Pourquoi les affaires sont-elles cachées ?', o: ['Le chat a joué avec.', 'Mamie Jo les a rangées.', 'Il neige dans la cabane.'], ev: [0] }] },
          cap: { k: ['Oh là là ! Où est mon manteau ?', 'Il neige ! Où est le manteau ?'],
            g1: ['Il neige. Mamie Jo veut sortir. Mais où est son manteau ?', 'Mamie Jo cherche son manteau rouge. Il n’est pas là !'],
            g2: ['Il neige ! Mamie Jo veut sortir, mais elle ne trouve pas son manteau rouge. « Tu peux m’aider ? » demande-t-elle.', 'Mamie Jo veut aller au marché. Mais son manteau, son bonnet et ses gants sont cachés partout !'],
            g3: ['Il neige depuis ce matin. Mamie Jo veut aller au marché, mais elle ne trouve pas son manteau rouge. Elle a cherché partout ! « Tu peux m’aider ? Toi, tu sais bien chercher ! »', 'Ce matin, le chat Moustache a joué avec les affaires de Mamie Jo. Maintenant, le manteau, le bonnet, l’écharpe et les gants sont cachés dans toute la cabane.'] },
          tutor: { fr: 'Qu’est-ce qui se passe ? Qu’est-ce que Mamie Jo cherche ?', en: 'Play Mamie Jo (a puppet helps). Read the caption together, then go through the word bank cards: sort them into an « il » pile and an « elle » pile.', follow: 'C’est un manteau… il ou elle ?', answers: ['Elle cherche son manteau.', 'Le manteau ? Il !'],
            easier: 'Just name each item and its colour.', harder: 'The child sorts by themselves and says why: « C’est une écharpe, alors elle. »', why: 'Il / elle for objects follows the word’s gender: le manteau → il, l’écharpe → elle. It is about the word, not the thing.' } }),
        S('ecoute', 'pick', 'Mamie Jo cherche…', 10, { core: true, goal: 'Round A (listening/reading): Mamie Jo describes an item; the child picks the one that matches every detail.',
          rounds: {
            k: [{ text: 'Le manteau rouge.', opts: ['manteau:rouge', 'manteau:bleu', 'bonnet:rouge'], ans: 0, say: 'C’est le manteau rouge.' }, { text: 'L’écharpe verte.', opts: ['echarpe:vert', 'echarpe:jaune', 'gants:vert'], ans: 0, say: 'C’est l’écharpe verte.' }],
            g1: [{ text: 'Je cherche mon écharpe. Elle est verte.', opts: ['echarpe:vert', 'echarpe:rouge', 'bonnet:vert'], ans: 0 }, { text: 'Je cherche mes gants. Ils sont noirs.', opts: ['gants:noir', 'gants:blanc', 'bottes:noir'], ans: 0 }, { text: 'Je cherche mon bonnet bleu.', opts: ['bonnet:bleu', 'bonnet:jaune', 'echarpe:bleu'], ans: 0 }],
            g2: [{ text: 'Je cherche mon bonnet. Il n’est pas rouge. Il est bleu.', opts: ['bonnet:bleu', 'bonnet:rouge', 'echarpe:bleu'], ans: 0 }, { text: 'Je cherche mes bottes. Elles sont jaunes.', opts: ['bottes:jaune', 'chaussures:jaune', 'bottes:noir'], ans: 0 }, { text: 'Je cherche mon écharpe verte, pas la jaune.', opts: ['echarpe:vert', 'echarpe:jaune', 'gants:vert'], ans: 0 }],
            g3: [{ text: 'J’ai froid aux mains ! Je cherche mes gants noirs.', opts: ['gants:noir', 'gants:blanc', 'bonnet:noir'], ans: 0 }, { text: 'J’ai froid à la tête. Je cherche mon bonnet, mais pas le rouge : le bleu !', opts: ['bonnet:bleu', 'bonnet:rouge', 'echarpe:bleu'], ans: 0 }, { text: 'Pour mes pieds, je cherche mes bottes. Elles ne sont pas noires, elles sont jaunes.', opts: ['bottes:jaune', 'bottes:noir', 'chaussures:jaune'], ans: 0 }]
          },
          tutor: { fr: 'Écoute Mamie Jo. Qu’est-ce qu’elle cherche ?', en: 'Read the note together (read it aloud for pre-readers). Each wrong picture shares one detail with the right one, so the child must use the whole description.', follow: 'Il est de quelle couleur ?',
            easier: 'Read it aloud and let the child point. Ask: « Rouge ou bleu ? »', harder: 'After choosing, the child re-says it with a pronoun: « Elle est verte ! Ils sont noirs ! »', why: 'Ils sont noirs / elles sont jaunes: the colour agrees with the clothes (des gants → noirs, des bottes → jaunes).' } }),
        S('detective', 'speak', 'Le grand détective', 12, { core: true, goal: 'Round B (speaking): the child knows where things are and tells Mamie Jo what and where.',
          scene: { bg: 'cabane', people: [{ who: 'mamiejo', x: 860, h: 260, expr: 'inquiet' }], items: [{ spec: 'table:marron', x: 220, y: 330, w: 220 }, { spec: 'manteau:rouge', x: 230, y: 430, w: 90 }, { spec: 'chaise:bleu', x: 560, y: 300, w: 140 }, { spec: 'bonnet:bleu', x: 560, y: 250, w: 70 }, { spec: 'panier', x: 700, y: 390, w: 110 }, { spec: 'gants:noir', x: 715, y: 360, w: 60 }] },
          frames: { 0: 'Sous ___ !', 1: 'Il est sous la table.', 2: 'Regarde sous la table ! Le manteau rouge est là.', 3: 'Je pense que ton manteau est sous la table, à côté de la chaise.' }, bank: ['manteau:rouge', 'bonnet:bleu', 'gants:noir', 'echarpe:vert'],
          tutor: { fr: 'Tu as trouvé mon manteau ? Il est de quelle couleur ? Il est grand ou petit ? Il est où ? Je regarde où ?', en: 'Ask in this order: what did you find → colour → size → where. Mamie Jo only searches exactly where the child says. Then do it for real with the clothes you hid.', follow: 'Et mon bonnet ? Je regarde où ?', answers: ['Il est rouge.', 'Il est sous la table.', 'Regarde sur la chaise !', 'Tes gants sont dans le panier.'],
            hands: 'Hide the real clothes. The child looks, then tells you what they found and where; you search only where they say (search in the wrong place if they are vague: « Sous la chaise ? Non… »).',
            easier: 'Either/or questions: « Rouge ou bleu ? Sur la chaise ou sous la chaise ? » Pointing + one word is enough; recast the full sentence.', harder: 'Two details without being asked (« C’est un grand manteau rouge avec des boutons »), à côté de, « Je pense que… », or a false lead first: « Il n’est pas dans la boîte… »',
            why: 'Regarde sous la table ! is a command: no « tu » (Lesson 2 builds on this). Il est de quelle couleur ? is normal spoken word order.' } }),
        S('lecture', 'questions', 'Mamie Jo va sortir', 10, { core: true, goal: 'Short reading; Gr 2–3 add an inference (where is the coat?) and evidence.',
          texts: {
            k: [{ title: 'Mamie Jo', text: 'Le manteau est rouge. Le chat dort sur le manteau.', qs: [{ q: 'Le manteau est…', pics: ['manteau:rouge', 'manteau:bleu', 'manteau:vert'], ans: 0 }, { q: 'Qui dort sur le manteau ?', pics: ['chat:noir+collier:rouge', 'chien:marron', 'lapin:blanc'], ans: 0 }] }],
            g1: [{ title: 'Le manteau', text: 'Il neige. Mamie Jo cherche son manteau. Il est rouge. Il n’est pas sur la chaise. Il est sous le chat !', qs: [{ q: 'Quel temps fait-il ?', opts: ['Il neige.', 'Il fait chaud.', 'Il pleut.'], ans: 0 }, { q: 'Le manteau est sur la chaise.', kind: 'vf', ans: false }, { q: 'Où est le manteau ?', opts: ['sous le chat', 'sur la chaise', 'dans la boîte'], ans: 0 }] }],
            g2: [{ title: 'Mamie Jo va sortir', text: 'Il neige ! Mamie Jo veut sortir. Elle met son bonnet bleu et son écharpe verte. Mais où est son manteau rouge ? Il n’est pas dans l’armoire. Il n’est pas sur la chaise. Le chat Moustache dort sur le lit.', qs: [{ q: 'De quelle couleur est l’écharpe ?', opts: ['verte', 'rouge', 'bleue'], ans: 0 }, { q: 'Le manteau est dans l’armoire.', kind: 'vf', ans: false }, { q: 'Qui dort sur le lit ?', opts: ['le chat Moustache', 'Mamie Jo', 'le chien'], ans: 0 }] }],
            g3: [{ title: 'Mamie Jo va sortir', text: 'Il neige ! Mamie Jo veut sortir. Elle met son bonnet bleu et son écharpe verte. Mais où est son manteau rouge ? Il n’est pas dans l’armoire. Il n’est pas sur la chaise. Le chat Moustache dort sur le lit. Il dort sur quelque chose de rouge… Voilà le manteau de Mamie Jo ! Elle met son manteau et ses gants noirs. Maintenant, elle est prête !', qs: [{ q: 'Où est le manteau ?', opts: ['sur le lit, sous le chat', 'dans l’armoire', 'sur la chaise'], ans: 0, kind: 'inference' }, { q: 'Touche la phrase qui t’aide à trouver le manteau.', kind: 'evidence', ev: 7 }, { q: 'À la fin, qu’est-ce que Mamie Jo porte ?', opts: ['un bonnet, une écharpe, un manteau et des gants', 'seulement un manteau', 'des bottes jaunes'], ans: 0 }] }]
          },
          tutor: { fr: 'Où est le manteau ? Comment est-ce que tu le sais ?', en: 'Gr 3: « quelque chose de rouge » is the clue: the coat is under the cat. Ask the child to show the sentence.', follow: 'Pourquoi est-ce que Mamie Jo met son manteau ?', answers: ['Il est sous le chat.', 'Parce qu’il neige.', 'Parce qu’il fait froid.'],
            easier: 'The child reads only the first lines; you read the rest while they point.', harder: 'Add: « Pourquoi est-ce que Mamie Jo met son manteau ? » → Parce qu’il neige / parce qu’il fait froid.', why: 'Son écharpe: écharpe is feminine, but before a vowel French uses son (sa écharpe is not allowed). The adjective still shows it: verte.' } }),
        S('photofilm', 'offscreen', 'Photo ou film ?', 10, { icon: 'bouge', title: 'Photo ou film ?', student: 'Écoute bien ! « porte » : ne bouge pas, comme une photo. « met » : fais le geste, comme un film !',
          tutor: { fr: 'Mamie Jo porte un bonnet bleu. … Elle met son bonnet ! … Elle porte des gants noirs. … Elle met ses gants !', en: 'Teach the rule as a game. If you say PORTE the child freezes (photo); if you say MET the child mimes it (film). Order: 1) porte un bonnet bleu 2) met son bonnet 3) porte des gants noirs 4) met ses gants 5) met son écharpe 6) porte une écharpe verte. Then swap: the child dresses a doll, or dresses you, and narrates.', follow: 'Qu’est-ce qu’elle fait ? … Et maintenant, qu’est-ce qu’elle porte ?', answers: ['Elle met son manteau !', 'Elle porte son manteau.'],
            easier: 'The child only does the gestures while you describe; then repeats one verb.', harder: 'The child narrates a sequence with a reason: « D’abord elle met son pull, ensuite elle met son manteau, parce qu’il fait froid. »',
            why: '« Porter, c’est une photo : c’est déjà sur toi. Mettre, c’est un film : tu le fais maintenant. »' } }),
        S('fin', 'build', 'La phrase du détective', 8, { core: true, goal: 'End check: rebuild and read a sentence with mettre / porter and the right possessive.',
          sentences: {
            k: [{ tiles: ['Elle met', 'son manteau.'], pic: { item: 'manteau:rouge' } }, { tiles: ['Elle porte', 'des gants.'], pic: { item: 'gants:noir' } }],
            g1: [{ tiles: ['Mamie Jo', 'met', 'son bonnet bleu.'], pic: { item: 'bonnet:bleu' } }, { tiles: ['Le manteau', 'est', 'sous le chat.'], pic: { item: 'manteau:rouge' } }],
            g2: [{ tiles: ['Mamie Jo', 'met', 'ses gants noirs.'], distract: ['sa gants'], pic: { item: 'gants:noir' } }, { tiles: ['Elle porte', 'une écharpe verte', 'et', 'un bonnet bleu.'], distract: ['vert'], pic: { item: 'echarpe:vert' } }],
            g3: [{ tiles: ['Mamie Jo', 'met', 'son écharpe verte', 'parce qu’il', 'fait froid.'], distract: ['sa écharpe'], pic: { item: 'echarpe:vert' } }, { tiles: ['Maintenant,', 'elle porte', 'son manteau rouge', 'et', 'ses gants noirs.'], distract: ['sa manteau'], pic: { item: 'manteau:rouge' } }]
          },
          tutor: { fr: 'Remets les mots dans l’ordre. Lis ta phrase.', en: 'End check: independent if the child builds AND reads it with at most one word of help. Watch the possessive choice in the Gr 2–3 distractors.', why: 'Ses gants: the little word matches the gloves (plural), not Mamie Jo.' } })
      ],
      short: ['warm', 'intro', 'ecoute', 'detective', 'fin'],
      extensions: [
        S('x-affiche', 'offscreen', 'Objet perdu !', 10, { icon: 'dessin', title: 'Mon affiche « Objet perdu »', student: 'Dessine un vêtement perdu. Écris : J’ai perdu mon… Il est…',
          tutor: { fr: 'Qu’est-ce que tu as perdu ? Il est comment ?', en: 'Paper poster. Frame: PERDU ! J’ai perdu mon / ma / mes ___. Il / Elle est ___ et ___. Il / Elle est peut-être ___. K: draw and copy one line. Gr 3: 3–4 sentences.', answers: ['J’ai perdu mon bonnet. Il est bleu.', 'J’ai perdu mes gants. Ils sont noirs.'], why: 'J’ai perdu mon / ma / mes: the possessive matches the lost thing, same rule as son / sa / ses.' } }),
        S('x-plus', 'pick', 'Encore des affaires', 8, { rounds: { all: [{ text: 'Je cherche ma robe violette.', opts: ['robe:violet', 'robe:rose', 'pull:violet'], ans: 0 }, { text: 'Je cherche mes chaussures blanches.', opts: ['chaussures:blanc', 'chaussures:noir', 'bottes:blanc'], ans: 0 }, { text: 'Je cherche mon grand chapeau noir.', opts: ['chapeau:noir', 'chapeau:rouge', 'bonnet:noir'], ans: 0 }] } })
      ]
    },

    // ------------------------------------------------------------ 7.2 give directions
    {
      id: 'u7l2', purpose: 'task', title: 'Le chien perdu', dire: 'd2',
      mission: { fr: 'Biscuit est perdu dans le parc. Guide Sami avec tes mots !', en: 'Sami’s dog Biscuit is lost in the park. The child guides Sami (and then the tutor, playing a robot) with directions: Va… Tourne… Va tout droit…' },
      story: { start: 'Sami takes Biscuit to the park.', problem: 'Biscuit runs after a squirrel and gets lost; Sami doesn’t know the way.', outcome: 'Following the child’s directions, Sami finds Biscuit next to the pond.' },
      speaking: { en: 'Give a direction someone can follow.', frames: ['Va ___ !', 'Va à la fontaine !', 'Va tout droit, puis tourne à gauche.', 'D’abord, va tout droit jusqu’à la fontaine. Ensuite, tourne à droite et va au banc rouge.'] },
      reading: 'Read and follow a direction note on the park map; Gr 2–3 read Monsieur Paul’s longer note with an inference.',
      featured: { fr: 'Va… ! Tourne… ! Va tout droit !', en: 'Go…! Turn…! Go straight!' },
      newWords: ['tourne à gauche / à droite', 'va tout droit', 'jusqu’à', 'au / du'],
      review: ['positions (devant, derrière, à côté de)', 'park places', 'mettre (Mets ton manteau !)'],
      endCheck: 'Rebuilds and reads a direction (« Va tout droit, puis tourne à droite. »).',
      hands: 'Clear a path in the room; put 3–4 “landmarks” on the floor (a cushion = la fontaine, a blue paper = la mare…).',
      wordBank: [
        { fr: 'Va… ! · Tourne… ! · Continue… ! · Arrête !', en: 'Go! · Turn! · Keep going! · Stop!' },
        { fr: 'à gauche · à droite · tout droit', en: 'left · right · straight on' },
        { fr: 'jusqu’à la fontaine · jusqu’au banc', en: 'as far as the fountain · the bench' },
        { fr: 'au banc · à la mare · à l’arbre', en: 'to the bench · pond · tree' },
        { fr: 'à côté du banc · à côté de la mare', en: 'next to the bench · the pond' },
        { fr: 'devant · derrière · près de', en: 'in front of · behind · near' },
        { fr: 'D’abord… Ensuite… Enfin…', en: 'First… Then… Finally…' }
      ],
      outcome: { scene: { bg: 'parc', people: [{ who: 'sami', x: 600, expr: 'joie' }, { who: 'self', x: 300, expr: 'joie' }], items: [{ spec: BISCUIT, x: 700, y: 360, w: 140 }] },
        cap: { k: ['Biscuit ! Te voilà !'], g1: ['Bravo ! Sami a trouvé Biscuit à côté de la mare.'], g2: ['Grâce à tes indications, Sami a trouvé Biscuit à côté de la mare. Biscuit est content !'], g3: ['Grâce à tes indications précises, Sami a retrouvé Biscuit à côté de la mare, en train de regarder les canards. « Merci, tu es un vrai guide ! »'] } },
      steps: [
        S('warm', 'speak', 'Où est le chien ?', 5, { core: true, scene: { bg: 'parc', items: [{ spec: 'arbre', x: 300, y: 180, w: 220 }, { spec: BISCUIT, x: 360, y: 350, w: 110 }, { spec: 'banc:vert', x: 620, y: 300, w: 200 }, { spec: 'ballon:rouge', x: 680, y: 400, w: 70 }] },
          frames: { 0: 'Sous ___ !', 1: 'Il est sous l’arbre.', 2: 'Le chien est sous l’arbre, à côté du banc.', 3: 'Le chien est sous l’arbre, et le ballon est devant le banc vert.' },
          tutor: { fr: 'Où est le chien ? Et le ballon ?', en: 'Retrieval of positions from earlier units. Model « à côté du banc » (not « de le »).', follow: 'Et le banc, il est de quelle couleur ?', answers: ['Il est sous l’arbre.', 'Le ballon est devant le banc.'],
            easier: 'Point and say one word: « Sous ! »', harder: 'Two objects in one sentence with « et ».', why: 'à côté du banc: de + le melts into du.' } }),
        S('intro', 'story', 'Biscuit a disparu !', 5, { core: true, scene: { bg: 'parc', people: [{ who: 'sami', x: 520, expr: 'inquiet' }, { who: 'paul', x: 800, expr: 'sourire' }] },
          cap: { k: ['Oh non ! Où est Biscuit ?', 'Biscuit est perdu !'],
            g1: ['Sami cherche son chien, Biscuit. Biscuit est perdu dans le parc !', 'Oh non ! Biscuit n’est pas là. Sami est triste.'],
            g2: ['Sami est très triste : son chien Biscuit est perdu. Monsieur Paul l’a vu près de la mare. Aide Sami à trouver le chemin !', 'Biscuit a couru après un écureuil. Maintenant, il est perdu dans le grand parc. Où est-il ?'],
            g3: ['Ce matin, Biscuit a couru après un écureuil et il s’est perdu dans le parc. Monsieur Paul l’a vu près de la mare, derrière le grand arbre. Sami ne connaît pas le chemin. Tu peux le guider ?', 'Sami appelle son chien partout, mais Biscuit ne répond pas. Heureusement, Monsieur Paul connaît le parc par cœur. Il écrit un petit mot pour aider Sami.'] },
          tutor: { fr: 'Qu’est-ce qui se passe ? Qui peut aider Sami ?', en: 'Read the caption; introduce the direction words with gestures (arm left, arm right, both arms forward for « tout droit »).', follow: 'Montre-moi : à gauche ! À droite ! Tout droit !', answers: ['Biscuit est perdu.', 'Monsieur Paul peut aider.'],
            easier: 'Gestures only: the child shows left/right/straight when you say it.', harder: 'The child predicts: « Je pense qu’il est près de la mare. »', why: 'Tout droit = straight ahead (fixed expression). À droite = to the right. Children (and adults!) mix them up: they sound close.' } }),
        S('chemin', 'route', 'Le chemin de Biscuit', 12, { core: true, nodes: NODES, start: { x: 500, y: 150 }, goal: 'Read and follow directions on the map.',
          routes: {
            k: [{ text: 'Va à la fontaine. Va à la mare.', path: ['fontaine', 'mare'], find: BISCUIT, foundMsg: 'Biscuit !', say: 'Va à la fontaine, puis va à la mare.' }],
            g1: [{ text: 'Va à la fontaine. Puis, tourne à gauche et va au banc vert.', path: ['fontaine', 'bancV'], find: BISCUIT, foundMsg: 'Biscuit !', say: 'Va à la fontaine, puis tourne à gauche.' }],
            g2: [{ text: 'D’abord, va tout droit jusqu’à la fontaine. Ensuite, tourne à droite : va au banc rouge. Enfin, descends au toboggan.', path: ['fontaine', 'bancR', 'toboggan'], find: BISCUIT, foundMsg: 'Biscuit est là !', say: 'Va tout droit jusqu’à la fontaine, tourne à droite, puis va au toboggan.' }],
            g3: [{ text: 'Va tout droit jusqu’à la fontaine. Ne va pas au banc rouge : tourne à gauche et va au banc vert. Ensuite, descends jusqu’au grand arbre. Biscuit n’est pas là ? Alors, va à la mare.', path: ['fontaine', 'bancV', 'arbre', 'mare'], find: BISCUIT, foundMsg: 'Biscuit regarde les canards !', say: 'Va tout droit, tourne à gauche au banc vert, descends jusqu’à l’arbre, puis va à la mare.' }]
          },
          tutor: { fr: 'Lis l’indice. Où vas-tu d’abord ?', en: 'Left/right are as seen on the screen. Gr 3 includes a negative command (« Ne va pas au banc rouge ») and « jusqu’au ».', follow: 'Et après ?', why: 'Va, tourne, descends: commands with no subject. Tourne (no -s) because tourner is an -er verb.' } }),
        S('robot', 'offscreen', 'Guide le robot !', 10, { icon: 'bouge', title: 'Guide le robot !', student: 'Ton tuteur est un robot. Il bouge seulement avec tes mots !',
          tutor: { fr: 'Je suis un robot. Bip bip ! Dis-moi où aller !', en: 'You walk only when the child gives a clear command; if they say « Tu vas à gauche », do something silly (stand still: « Je vais ? Où ? ») until they give the command form. Then swap: you guide the child to a hidden object.', follow: 'Combien de pas ?', answers: ['Avance !', 'Tourne à droite !', 'Va tout droit !', 'Arrête !', 'Va à la porte !'],
            easier: 'Arrow cards (← ↑ →) plus single words: « Avance ! Stop ! »', harder: 'Numbers and sequences: « Avance de trois pas, puis tourne à gauche. »', why: 'Commands have no « tu »: Va ! Tourne ! Avance ! The -er verbs drop the s: tu tournes → Tourne !' } }),
        S('lecture', 'questions', 'Le mot de Monsieur Paul', 10, { core: true,
          texts: {
            k: [{ title: 'Biscuit', text: 'Va à la mare. Biscuit est là.', qs: [{ q: 'Où est Biscuit ?', pics: ['mare', 'fontaine', 'toboggan'], ans: 0 }, { q: 'Qui est perdu ?', pics: [BISCUIT, 'chat:noir', 'lapin:blanc'], ans: 0 }] }],
            g1: [{ title: 'Le mot', text: 'Va au banc vert. Tourne à gauche. Biscuit est sous l’arbre.', qs: [{ q: 'Où va Sami d’abord ?', pics: ['banc:vert', 'banc:rouge', 'mare'], ans: 0 }, { q: 'Biscuit est sur l’arbre.', kind: 'vf', ans: false }] }],
            g2: [{ title: 'Le mot de Monsieur Paul', text: 'Bonjour Sami ! J’ai vu Biscuit. Va tout droit jusqu’à la fontaine. Ensuite, tourne à droite. Biscuit est à côté du banc rouge.', qs: [{ q: 'Où va Sami d’abord ?', opts: ['à la fontaine', 'au banc rouge', 'à la mare'], ans: 0 }, { q: 'Après la fontaine, il tourne…', opts: ['à droite', 'à gauche', 'tout droit'], ans: 0 }, { q: 'Touche la phrase qui dit où est Biscuit.', kind: 'evidence', ev: 4 }] }],
            g3: [{ title: 'Le mot de Monsieur Paul', text: 'Sami, ne t’inquiète pas ! Ce matin, j’ai vu Biscuit près de l’eau. Pour le trouver, va tout droit jusqu’à la fontaine, puis tourne à gauche. Passe devant le banc vert et descends jusqu’au grand arbre. Si Biscuit n’est pas là, regarde à côté de la mare, parce qu’il adore les canards.', qs: [{ q: 'Après la fontaine, Sami tourne…', opts: ['à gauche', 'à droite', 'tout droit'], ans: 0 }, { q: 'Pourquoi est-ce que Biscuit est peut-être à côté de la mare ?', opts: ['Il adore les canards.', 'Il a peur de l’eau.', 'Il aime le toboggan.'], ans: 0, kind: 'inference' }, { q: 'Touche la phrase qui dit où regarder si Biscuit n’est pas sous l’arbre.', kind: 'evidence', ev: 4 }] }]
          },
          tutor: { fr: 'Où va Sami d’abord ? Et ensuite ?', en: 'After reading, walk the route with fingers on the map, or around the room.', follow: 'Montre-moi le chemin avec ton doigt.', answers: ['Il va à la fontaine.', 'Il tourne à droite.'],
            easier: 'Read the first command only and act it out.', harder: 'The child writes the next line of the note: « Puis, va à… »', why: 'jusqu’au grand arbre: à + le → au, even after jusqu’.' } }),
        S('guide', 'speak', 'À toi de guider', 10, { core: true, scene: { bg: 'parc', people: [{ who: 'sami', x: 500, h: 260, expr: 'inquiet' }], items: [{ spec: 'fontaine', x: 300, y: 300, w: 160 }, { spec: 'banc:rouge', x: 760, y: 320, w: 180 }, { spec: 'mare', x: 150, y: 420, w: 220 }] },
          frames: { 0: 'Va ___ !', 1: 'Va à la fontaine !', 2: 'Va tout droit, puis tourne à gauche.', 3: 'D’abord, va jusqu’à la fontaine. Ensuite, tourne à droite et va au banc rouge.' },
          tutor: { fr: 'Je suis Sami. Je suis devant la fontaine. Où est-ce que je vais ?', en: 'The child guides you (as Sami) on the picture or in the room. Then: « Il fait froid et je n’ai pas de manteau… » → the child: « Mets ton manteau ! » (mettre from Lesson 1, as a command).', follow: 'Il fait froid ! Qu’est-ce que tu me dis ?', answers: ['Va à la mare !', 'Tourne à droite !', 'Mets ton manteau !'],
            easier: 'One command at a time: « Va à la mare ! »', harder: 'A three-step route with D’abord / Ensuite / Enfin, plus a negative: « Ne va pas au banc rouge ! »', why: 'Mets ton manteau ! keeps its s (mettre is not an -er verb). Ton / ta / tes = the tu-version of son / sa / ses.' } }),
        S('fin', 'build', 'La phrase du guide', 8, { core: true,
          sentences: {
            k: [{ tiles: ['Va', 'à la mare !'], pic: { item: 'mare' } }, { tiles: ['Tourne', 'à gauche !'], pic: { item: 'banc:vert' } }],
            g1: [{ tiles: ['Va', 'au banc vert.'], pic: { item: 'banc:vert' } }, { tiles: ['Biscuit', 'est', 'sous l’arbre.'], pic: { item: BISCUIT } }],
            g2: [{ tiles: ['Va tout droit,', 'puis', 'tourne à droite.'], distract: ['tu tournes'], pic: { item: 'fontaine' } }, { tiles: ['Biscuit', 'est', 'à côté du', 'banc rouge.'], distract: ['à côté de le'], pic: { item: 'banc:rouge' } }],
            g3: [{ tiles: ['Il fait froid :', 'mets', 'ton manteau', 'et va', 'au parc !'], distract: ['à le parc'], pic: { item: 'manteau:bleu' } }, { tiles: ['Passe devant', 'le banc vert,', 'puis', 'descends', 'jusqu’au grand arbre.'], distract: ['jusqu’à le'], pic: { item: 'arbre' } }]
          },
          tutor: { fr: 'Remets les mots dans l’ordre. Lis ta phrase.', en: 'End check: independent if built and read with at most one word of help.', why: 'Gr 2–3 distractors test « tu tournes » (not a command) and « à côté de le » (→ du).' } })
      ],
      short: ['warm', 'intro', 'chemin', 'guide', 'fin'],
      extensions: [
        S('x-route', 'route', 'Encore un chemin', 8, { nodes: NODES, start: { x: 500, y: 150 }, routes: { all: [{ text: 'Va tout droit jusqu’à la fontaine. Tourne à droite et va au banc rouge. Ensuite, descends au toboggan.', path: ['fontaine', 'bancR', 'toboggan'], find: 'ballon:rouge' }] } }),
        S('x-carte', 'offscreen', 'Ma carte au trésor', 10, { icon: 'dessin', title: 'Ma carte au trésor', student: 'Dessine une carte. Écris le chemin : Va… Tourne…', tutor: { fr: 'Où est le trésor ? Explique-moi le chemin.', en: 'The child draws a map of the room or a park and writes 2–3 commands. You follow them exactly.', answers: ['Va tout droit. Tourne à droite. Le trésor est sous la chaise.'] } })
      ]
    },

    // ------------------------------------------------------------ 7.3 ask for help
    {
      id: 'u7l3', purpose: 'task', title: 'Tu peux m’aider ?', dire: 'd3',
      mission: { fr: 'Monsieur Karim est tout seul au marché. Demande et propose de l’aide !', en: 'Monsieur Karim is alone at the market stall with lots of customers. The child asks for help politely, offers help, and counts out orders.' },
      story: { start: 'The market is busy.', problem: 'Monsieur Karim is alone: he can’t serve, count and carry at the same time.', outcome: 'The child helps fill every order politely; Monsieur Karim gives them a beautiful apple.' },
      speaking: { en: 'Ask for help or for something politely, and offer help.', frames: ['Aide-moi !', 'Tu peux m’aider ?', 'Tu peux m’aider, s’il te plaît ?', 'Est-ce que vous pouvez m’aider à porter le panier, s’il vous plaît ?'] },
      reading: 'Read customers’ requests and pick the right amount; Gr 2–3 read Mamie Jo’s note asking for help with shopping.',
      featured: { fr: 'Tu peux m’aider ? · Je peux t’aider ? · Je voudrais…', en: 'Can you help me? · Can I help you? · I would like…' },
      newWords: ['tu peux / vous pouvez', 'je voudrais', 'aider à + verbe'],
      review: ['numbers', 'fruit and vegetables', 's’il te plaît / s’il vous plaît', 'mettre (put)'],
      endCheck: 'Rebuilds and reads a polite request (« Tu peux m’aider à porter le panier ? »).',
      hands: 'A play shop: real fruit or cards, a basket, a jar that’s hard to open, a high shelf.',
      wordBank: [
        { fr: 'Tu peux m’aider ? · Vous pouvez m’aider ?', en: 'Can you help me? (friend · polite)' },
        { fr: 'Je peux t’aider ? · Je peux vous aider ?', en: 'Can I help you?' },
        { fr: 'Je voudrais… · s’il te plaît · s’il vous plaît', en: 'I would like… · please' },
        { fr: 'porter · compter · ouvrir · donner', en: 'carry · count · open · give' },
        { fr: 'un, deux, trois… dix', en: 'numbers' },
        { fr: 'des pommes, des bananes, des fraises, des œufs', en: 'apples, bananas, strawberries, eggs' },
        { fr: 'Merci beaucoup ! · De rien !', en: 'Thanks a lot! · You’re welcome!' }
      ],
      outcome: { scene: { bg: 'marche', people: [{ who: 'karim', x: 650, expr: 'joie' }, { who: 'self', x: 300, expr: 'joie' }], items: [{ spec: 'pomme:rouge', x: 420, y: 330, w: 70 }, { spec: 'panier', x: 780, y: 380, w: 120 }] },
        cap: { k: ['Merci ! Voilà une pomme !'], g1: ['Merci beaucoup ! Monsieur Karim te donne une pomme.'], g2: ['Grâce à toi, tous les clients sont servis. « Merci beaucoup ! » dit Monsieur Karim.'], g3: ['Grâce à ton aide, tous les clients sont repartis contents. Monsieur Karim te donne la plus belle pomme du marché : « Tu peux revenir quand tu veux ! »'] } },
      steps: [
        S('warm', 'speak', 'Combien ?', 5, { core: true, pics: ['pomme#3', 'banane#2'],
          frames: { 0: '___ !', 1: 'Il y a trois pommes.', 2: 'Il y a trois pommes et deux bananes.', 3: 'Il y a trois pommes rouges, mais il n’y a pas de fraises.' },
          tutor: { fr: 'Combien de pommes ? Et de bananes ?', en: 'Number retrieval. Count with fingers if needed.', follow: 'Et toi, tu aimes les pommes ?', answers: ['Il y a trois pommes.', 'Il y a deux bananes.'],
            easier: 'Count aloud together, then the child says the number.', harder: 'Add: « Il y a cinq fruits en tout. »', why: 'Il y a = there is / there are (fixed block, same for singular and plural).' } }),
        S('intro', 'story', 'Le marché est plein !', 5, { core: true, scene: { bg: 'marche', people: [{ who: 'karim', x: 600, expr: 'inquiet' }, { who: 'ines', x: 850, h: 260 }, { who: 'self', x: 250, expr: 'surpris' }] },
          cap: { k: ['Monsieur Karim a besoin d’aide !', 'Il y a beaucoup de clients !'],
            g1: ['Monsieur Karim est seul au marché. Il dit : « Tu peux m’aider ? »', 'Il y a beaucoup de clients. Monsieur Karim a besoin d’aide !'],
            g2: ['Il y a beaucoup de clients au marché, et Monsieur Karim est tout seul ! « Tu peux m’aider, s’il te plaît ? » demande-t-il.', 'Monsieur Karim ne peut pas compter, servir et porter les paniers en même temps. Il a besoin d’un assistant.'],
            g3: ['Aujourd’hui, le marché est plein de monde. Le fils de Monsieur Karim est malade, alors Monsieur Karim est tout seul. « Tu peux m’aider à servir les clients ? Je te donnerai une belle pomme ! »', 'Les clients attendent, les paniers sont lourds et Monsieur Karim ne sait plus où donner de la tête. Un bon assistant doit demander poliment et proposer son aide.'] },
          tutor: { fr: 'Qu’est-ce qui se passe ? Monsieur Karim a besoin de quoi ?', en: 'Read the caption. Teach the two key chunks with gestures: « Tu peux m’aider ? » (hand to chest) and « Je peux t’aider ? » (hand out).', follow: 'Qu’est-ce que tu lui dis ?', answers: ['Il a besoin d’aide.', 'Je peux t’aider ?'],
            easier: 'Repeat the two chunks with the gestures.', harder: 'Use vous with Monsieur Karim: « Je peux vous aider ? »', why: 'Tu peux m’aider ? : the little word m’ goes right before aider, the verb it belongs to.' } }),
        S('commande', 'pick', 'Les commandes', 10, { core: true, goal: 'Read a request and pick the right amount.',
          rounds: {
            k: [{ text: 'Trois pommes.', opts: ['pomme#3', 'pomme#2', 'banane#3'], ans: 0, say: 'Voilà trois pommes !' }, { text: 'Deux bananes.', opts: ['banane#2', 'banane#4', 'pomme#2'], ans: 0, say: 'Voilà deux bananes !' }],
            g1: [{ text: 'Je voudrais quatre carottes, s’il vous plaît.', opts: ['carotte#4', 'carotte#3', 'tomate#4'], ans: 0 }, { text: 'Tu peux me donner deux citrons ?', opts: ['citron#2', 'citron#5', 'poire#2'], ans: 0 }],
            g2: [{ text: 'Bonjour ! Est-ce que vous pouvez me donner six fraises, s’il vous plaît ?', opts: ['fraise#6', 'fraise#5', 'tomate#6'], ans: 0 }, { text: 'Je voudrais des poires… cinq poires, pas trois !', opts: ['poire#5', 'poire#3', 'pomme#5'], ans: 0 }],
            g3: [{ text: 'Je voudrais douze œufs… Non, pardon : seulement la moitié !', opts: ['oeuf#6', 'oeuf#10', 'oeuf#3'], ans: 0 }, { text: 'J’ai besoin de huit tomates, mais j’en ai déjà deux dans mon sac.', opts: ['tomate#6', 'tomate#8', 'tomate#2'], ans: 0 }]
          },
          tutor: { fr: 'Qu’est-ce que le client demande ? Combien ?', en: 'Gr 3 rounds need a little arithmetic (la moitié de douze; huit moins deux). Let the child count on fingers.', follow: 'Qu’est-ce que tu dis au client ?', answers: ['Voilà six œufs !', 'Voilà, madame !'],
            easier: 'Read the request aloud; the child counts the pictures.', harder: 'The child serves with a full sentence: « Voilà vos six fraises, madame ! »', why: 'Je voudrais = I would like: the polite default in a shop (from vouloir).' } }),
        S('aide', 'speak', 'Je peux t’aider ?', 12, { core: true, scene: { bg: 'marche', people: [{ who: 'karim', x: 650, expr: 'inquiet' }], items: [{ spec: 'panier', x: 300, y: 380, w: 140 }, { spec: 'pomme#5', x: 420, y: 300, w: 160 }] },
          frames: { 0: 'Aide-moi !', 1: 'Tu peux m’aider ?', 2: 'Tu peux m’aider, s’il te plaît ?', 3: 'Est-ce que vous pouvez m’aider à porter le panier, s’il vous plaît ?' },
          tutor: { fr: 'Oh, le panier est lourd ! … Je ne peux pas ouvrir ce pot… Qu’est-ce que tu me dis ?', en: 'Role play with real “problems”: a heavy bag, a jar you can’t open, a high shelf, a pile of fruit to count. Rule: nobody gets help without asking, and the child must offer help at least twice. Bring back Lesson 1: « J’ai froid… tu peux m’aider à mettre mes bottes ? »', follow: 'Et toi, tu as besoin d’aide ?', answers: ['Je peux t’aider !', 'Tu peux m’aider ?', 'Je peux vous aider, Monsieur Karim ?', 'Tu peux m’aider à compter ?'],
            hands: 'Put a few objects out of the child’s reach. They must ask « Tu peux m’aider ? » before you hand them over.',
            easier: 'One chunk: « Tu peux m’aider ? » with the gesture; you answer « Oui ! »', harder: 'aider à + verb: « Tu peux m’aider à porter le panier ? » and vous with Monsieur Karim.', why: 'Tu peux m’aider ? (rising voice) = Est-ce que tu peux m’aider ? : same question, est-ce que is just a little clearer.' } }),
        S('lecture', 'questions', 'Le message de Mamie Jo', 10, { core: true,
          texts: {
            k: [{ title: 'Le message', text: 'Tu peux m’aider ? Trois pommes, s’il te plaît !', qs: [{ q: 'Combien de pommes ?', pics: ['pomme#3', 'pomme#1', 'pomme#5'], ans: 0 }, { q: 'C’est…', pics: ['pomme#3', 'banane#3', 'carotte#3'], ans: 0 }] }],
            g1: [{ title: 'Le message', text: 'Bonjour ! Tu peux m’aider ? Je voudrais deux bananes et trois pommes. Merci ! Mamie Jo', qs: [{ q: 'Combien de bananes ?', opts: ['deux', 'trois', 'quatre'], ans: 0 }, { q: 'Qui écrit le message ?', pics: ['mamiejo', 'karim', 'sami'], ans: 0 }] }],
            g2: [{ title: 'Le message de Mamie Jo', text: 'Bonjour ! Je suis malade et je ne peux pas aller au marché. Est-ce que tu peux m’aider ? Il me faut deux bananes, cinq pommes et un fromage. Tu peux mettre les fruits dans mon panier bleu. Merci beaucoup ! Mamie Jo', qs: [{ q: 'Pourquoi est-ce que Mamie Jo ne va pas au marché ?', opts: ['Elle est malade.', 'Elle n’a pas de panier.', 'Il neige.'], ans: 0 }, { q: 'Combien de pommes ?', opts: ['cinq', 'deux', 'une'], ans: 0 }, { q: 'Où est-ce qu’on met les fruits ?', opts: ['dans le panier bleu', 'dans la boîte', 'sur la table'], ans: 0 }] }],
            g3: [{ title: 'Le message de Mamie Jo', text: 'Bonjour ! Je ne peux pas sortir aujourd’hui : j’ai mal au dos. Est-ce que tu pourrais m’aider ? J’ai besoin de six œufs pour faire un gâteau, et de deux citrons. Si Monsieur Karim n’a plus de citrons, prends des oranges. Tu peux mettre l’argent dans la boîte rouge, sur la table. Merci mille fois ! Mamie Jo', qs: [{ q: 'Qu’est-ce que Mamie Jo va faire avec les œufs ?', opts: ['un gâteau', 'une soupe', 'une salade'], ans: 0 }, { q: 'Il n’y a plus de citrons. Qu’est-ce que tu prends ?', opts: ['des oranges', 'des pommes', 'rien'], ans: 0, kind: 'inference' }, { q: 'Touche la phrase qui dit où mettre l’argent.', kind: 'evidence', ev: 5 }] }]
          },
          tutor: { fr: 'Qu’est-ce que Mamie Jo demande ? Pourquoi ?', en: 'Gr 2–3: notice « Tu peux mettre… » = put (mettre from Lesson 1 with its second meaning).', follow: 'Qu’est-ce que tu réponds à Mamie Jo ?', answers: ['Oui, je peux t’aider !', 'Elle est malade.'],
            easier: 'Read it together; the child finds the numbers.', harder: 'The child writes a short reply: « Oui, Mamie Jo ! Je peux t’aider. »', why: 'Est-ce que tu pourrais m’aider ? : pourrais (could) is softer than peux (can).' } }),
        S('marche', 'offscreen', 'Le petit marché', 10, { icon: 'objets', title: 'Le petit marché', student: 'On joue au marché ! Demande poliment et aide ton client.',
          tutor: { fr: 'Bonjour ! Qu’est-ce que vous voulez ? … Vous pouvez m’aider à compter ?', en: 'Real objects. Take turns as seller and customer. The customer must use « Je voudrais… s’il vous plaît »; the seller must offer help once (« Je peux vous aider ? »). Count the change together.', answers: ['Je voudrais trois pommes, s’il vous plaît.', 'Tu peux m’aider à compter ?', 'Je peux vous aider ?'],
            easier: 'The child just says the item + s’il te plaît: « Une pomme, s’il te plaît ! »', harder: 'Two items with numbers and a change of mind: « Je voudrais cinq fraises… non, six ! »', why: 'Je veux is blunt in a shop; je voudrais is the polite default. Both are correct French.' } }),
        S('maths', 'math', 'On paie au marché', 8, { core: true, problems: { k: ['monnaie:0', 'monnaie:0'], g1: ['monnaie:1', 'monnaie:1'], g2: ['monnaie:2', 'monnaie:2'], g3: ['monnaie:3', 'monnaie:3'] },
          goal: 'Math in this place: work on the picture, answer, then say how you know.', done: 'Bravo ! Les courses sont payées.',
          tutor: { en: 'Mamie Jo’s errand: pay at the market (same money problems as Le marché, new numbers).', hands: 'Play shop with real or paper coins: the child pays and checks the change.' } }),
        S('fin', 'build', 'La phrase polie', 8, { core: true,
          sentences: {
            k: [{ tiles: ['Tu peux', 'm’aider ?'], pic: { item: 'panier' } }, { tiles: ['Trois pommes,', 's’il te plaît !'], pic: { item: 'pomme#3' } }],
            g1: [{ tiles: ['Je voudrais', 'deux bananes,', 's’il vous plaît.'], pic: { item: 'banane#2' } }, { tiles: ['Je peux', 't’aider ?'], pic: { item: 'panier' } }],
            g2: [{ tiles: ['Est-ce que', 'tu peux', 'm’aider', 'à porter', 'le panier ?'], distract: ['me aider'], pic: { item: 'panier' } }, { tiles: ['Je peux', 't’aider', 'à compter', 'les pommes ?'], distract: ['aider te'], pic: { item: 'pomme#5' } }],
            g3: [{ tiles: ['Est-ce que vous pourriez', 'm’aider', 'à mettre', 'mes bottes,', 's’il vous plaît ?'], distract: ['me aider'], pic: { item: 'bottes:jaune' } }, { tiles: ['Je voudrais', 'six œufs', 'et', 'deux citrons,', 's’il vous plaît.'], distract: ['je veux'], pic: { item: 'oeuf#6' } }]
          },
          tutor: { fr: 'Remets les mots dans l’ordre. Lis ta phrase.', en: 'End check.', why: 'me aider is never written: before a vowel, me becomes m’.' } })
      ],
      short: ['warm', 'intro', 'commande', 'aide', 'maths', 'fin'],
      extensions: [
        S('x-plus', 'pick', 'Encore des commandes', 8, { rounds: { all: [{ text: 'Je voudrais sept fraises, s’il vous plaît.', opts: ['fraise#7', 'fraise#6', 'pomme#7'], ans: 0 }, { text: 'Vous pouvez me donner trois baguettes ?', opts: ['baguette#3', 'baguette#2', 'fromage#3'], ans: 0 }] } }),
        S('x-aide', 'offscreen', 'Qui a besoin d’aide ?', 8, { icon: 'jeu', title: 'Qui a besoin d’aide ?', student: 'Mime un problème. Ton tuteur te demande : « Je peux t’aider ? »', tutor: { fr: 'Oh ! Tu as un problème ? Je peux t’aider ?', en: 'Take turns miming a problem (can’t open, too heavy, lost something). The other offers help with « Je peux t’aider à… ? »', answers: ['Oui, tu peux m’aider à ouvrir la boîte ?'] } })
      ]
    },

    // ------------------------------------------------------------ 7.4 explain what happened
    {
      id: 'u7l4', purpose: 'read', title: 'Qu’est-ce qui s’est passé ?', dire: 'd4',
      mission: { fr: 'Il y a de la peinture partout au refuge ! Mène l’enquête et raconte.', en: 'Blue paint is all over the animal shelter. The child investigates who did it, then explains to Monsieur Paul what happened, in order.' },
      story: { start: 'Léo arrives at the shelter in the morning.', problem: 'The paint pot is on the floor and there are blue paw prints everywhere.', outcome: 'The child finds the culprit (the little grey cat) and tells the whole story in order.' },
      speaking: { en: 'Tell what happened, in order.', frames: ['Le chat ! Boum !', 'Le chat a sauté.', 'Le chat a sauté sur la table et le pot est tombé.', 'Le chien dormait quand le chat a sauté sur la table. Le pot est tombé.'] },
      reading: 'Put the events in order; read the clues and find the evidence for who did it.',
      featured: { fr: 'Qu’est-ce qui s’est passé ? · Il a sauté. · Il est tombé.', en: 'What happened? · He jumped. · It fell.' },
      newWords: ['qu’est-ce qui s’est passé', 'il a sauté / il est tombé', 'il dormait (Gr 3)'],
      review: ['animals', 'colours', 'positions', 'mettre / porter'],
      endCheck: 'Rebuilds and reads a past-tense sentence (« Le chat a sauté sur la table. »).',
      hands: 'A few toy animals or cards, a cup and a piece of blue paper (the “paint”).',
      wordBank: [
        { fr: 'Qu’est-ce qui s’est passé ?', en: 'What happened? (fixed block)' },
        { fr: 'il a sauté · il a vu · il a fait tomber', en: 'he jumped · he saw · he knocked over' },
        { fr: 'il est tombé · il est arrivé · elle est tombée', en: 'it fell · he arrived · she fell' },
        { fr: 'il dormait · il y avait', en: 'he was sleeping · there was' },
        { fr: 'D’abord… Ensuite… Tout à coup… Enfin…', en: 'First… Then… Suddenly… Finally…' },
        { fr: 'le chat, le chien, le lapin, la peinture, le pot', en: 'cat, dog, rabbit, paint, pot' }
      ],
      outcome: { scene: { bg: 'refuge', people: [{ who: 'leo', x: 650, expr: 'joie' }, { who: 'self', x: 300, expr: 'joie' }], items: [{ spec: CAT, x: 460, y: 360, w: 110 }] },
        cap: { k: ['C’est le chat !'], g1: ['Bravo ! C’est le petit chat gris !'], g2: ['Mystère résolu ! Le petit chat gris a sauté sur la table et le pot est tombé.'], g3: ['Mystère résolu ! Léo nettoie les traces bleues en riant, et le petit chat gris, tout fier, porte maintenant un collier… bleu !'] } },
      steps: [
        S('warm', 'speak', 'Qu’est-ce qu’il fait ?', 5, { core: true, pics: ['chat:gris', 'chien:marron', 'lapin:blanc'],
          frames: { 0: 'Un chat !', 1: 'Le chat dort.', 2: 'Le chat gris dort sur la chaise.', 3: 'Le chat gris dort, mais le chien joue avec le lapin.' },
          tutor: { fr: 'Qu’est-ce que tu vois ? Qu’est-ce qu’il fait ?', en: 'Animal retrieval with a verb (dort, mange, joue, saute).', follow: 'Et le lapin, qu’est-ce qu’il fait ?', answers: ['Le chat dort.', 'Le chien joue.'],
            easier: 'Name the animal; you add the action: « Oui, le chat dort ! »', harder: 'Two animals and two actions with mais.', why: 'Present tense first: we will tell it in the past later.' } }),
        S('intro', 'story', 'Oh non, la peinture !', 5, { core: true, scene: { bg: 'refuge', people: [{ who: 'leo', x: 650, expr: 'surpris' }], items: [{ spec: 'boite:bleu', x: 300, y: 380, w: 120 }, { spec: CAT, x: 480, y: 400, w: 90 }] },
          cap: { k: ['Oh non ! La peinture est par terre !', 'De la peinture bleue partout !'],
            g1: ['Léo arrive au refuge. Oh non ! Il y a de la peinture bleue partout !', 'Le pot de peinture est par terre. Qui a fait ça ?'],
            g2: ['Ce matin, Léo arrive au refuge. Oh non ! Le pot de peinture est tombé. Il y a des traces bleues partout. Qui a fait ça ?', 'Léo voulait peindre la niche du chien. Mais le pot est par terre et il y a des pattes bleues sur le sol !'],
            g3: ['Ce matin, quand Léo est arrivé au refuge, il a trouvé le pot de peinture par terre. Il y avait des traces de pattes bleues sur le sol, sur la chaise et même sur la table. Qu’est-ce qui s’est passé ici ?', 'Hier soir, Léo a laissé un pot de peinture bleue sur la table. Ce matin, le pot était par terre et il y avait des petites traces de pattes partout. Un mystère pour notre détective !'] },
          tutor: { fr: 'Qu’est-ce qui s’est passé ? Qui a fait ça, à ton avis ?', en: 'Teach the block « Qu’est-ce qui s’est passé ? » with a big shrug. Let the child guess (any animal) before the evidence.', follow: 'Pourquoi ?', answers: ['Le pot est tombé.', 'C’est le chat !'],
            easier: 'The child points to a suspect.', harder: 'The child gives a reason: « Je pense que c’est le chat parce que… »', why: 'Qu’est-ce qui s’est passé ? is a fixed block: learn it whole.' } }),
        S('enquete', 'questions', 'L’enquête', 10, { core: true,
          texts: {
            k: [{ title: 'L’indice', text: 'Le chat saute. Le pot tombe. Le chat a des pattes bleues.', qs: [{ q: 'Qui a des pattes bleues ?', pics: ['chat:gris', 'chien:marron', 'lapin:blanc'], ans: 0 }, { q: 'Les pattes sont…', opts: ['bleues', 'rouges', 'vertes'], ans: 0 }] }],
            g1: [{ title: 'L’enquête', text: 'Le chien dort. Le lapin mange. Le chat a des pattes bleues ! Léo comprend. Le chat a sauté sur la table. Le pot est tombé. Le chat a marché dans la peinture.', qs: [{ q: 'Qui dort ?', pics: ['chien:marron', 'chat:gris', 'lapin:blanc'], ans: 0 }, { q: 'Qui a fait tomber la peinture ?', pics: ['chat:gris', 'chien:marron', 'lapin:blanc'], ans: 0, kind: 'inference' }] }],
            g2: [{ title: 'L’enquête de Léo', text: 'Léo regarde les animaux. Le chien dort dans son panier. Le lapin est dans sa cage. Mais le petit chat gris a des pattes bleues ! Il se cache sous la chaise. Léo comprend tout. Le chat a sauté sur la table. Le pot de peinture est tombé. Puis le chat a marché dans la peinture.', qs: [{ q: 'Où est le lapin ?', opts: ['dans sa cage', 'sous la chaise', 'dans le panier'], ans: 0 }, { q: 'Qui a fait tomber la peinture ?', opts: ['le chat', 'le chien', 'le lapin'], ans: 0, kind: 'inference' }, { q: 'Touche la phrase qui le prouve.', kind: 'evidence', ev: 3 }] }],
            g3: [{ title: 'L’enquête de Léo', text: 'Léo a regardé tous les animaux. Le vieux chien dormait encore dans son panier, et ses pattes étaient blanches. Le lapin était dans sa cage fermée. Mais sous la chaise, le petit chat gris se cachait, et il avait des traces bleues sur les pattes et sur les moustaches ! Léo a souri : il avait trouvé le coupable. Voici ce qui s’est passé pendant la nuit. Le petit chat a sauté sur la table. Le pot est tombé par terre. Le chat a marché dans la peinture. Puis il est allé se cacher sous la chaise.', qs: [{ q: 'Pourquoi est-ce que ce n’est pas le chien ?', opts: ['Il dormait et ses pattes étaient blanches.', 'Il était dans la cage.', 'Il était au parc.'], ans: 0, kind: 'inference' }, { q: 'Pourquoi est-ce que le chat se cache ?', opts: ['Il a fait une bêtise.', 'Il a froid.', 'Il veut dormir.'], ans: 0, kind: 'inference' }, { q: 'Touche la phrase qui prouve que c’est le chat.', kind: 'evidence', ev: 3 }] }]
          },
          tutor: { fr: 'Qui a fait ça ? Comment est-ce que tu le sais ?', en: 'Evidence questions: the child taps the sentence that proves it.', follow: 'Et le chien, pourquoi ce n’est pas lui ?', answers: ['C’est le chat, parce qu’il a des pattes bleues.'],
            easier: 'Picture questions only; read the text aloud.', harder: 'The child explains why it is not the dog, using parce que.', why: 'Gr 3 text: dormait, était, avait = the scene (imparfait); a regardé, a souri = what Léo did.' } }),
        S('ordre', 'sequence', 'Dans quel ordre ?', 10, { core: true, goal: 'Story recall: the events of the investigation, from memory.', from: 'enquete',
          events: {
            k: [{ cap: 'Le chat saute.', pic: 'chat:gris' }, { cap: 'Le pot tombe.', pic: 'boite:bleu' }, { cap: 'Léo arrive.', pic: 'chien:marron' }],
            g1: [{ cap: 'Le chat saute sur la table.', pic: 'chat:gris' }, { cap: 'Le pot de peinture tombe.', pic: 'boite:bleu' }, { cap: 'Léo arrive et il voit la peinture.', pic: 'table:bleu' }],
            g2: [{ cap: 'Le chat a sauté sur la table.', pic: 'chat:gris' }, { cap: 'Le pot de peinture est tombé.', pic: 'boite:bleu' }, { cap: 'Le chat a marché dans la peinture.', pic: CAT }, { cap: 'Léo est arrivé et il a vu les traces.', pic: 'table:bleu' }],
            g3: [{ cap: 'Le vieux chien dormait dans son panier.', pic: 'panier' }, { cap: 'Le petit chat a sauté sur la table.', pic: 'chat:gris' }, { cap: 'Le pot de peinture est tombé par terre.', pic: 'boite:bleu' }, { cap: 'Léo est arrivé et il a crié : « Oh non ! »', pic: 'table:bleu' }]
          },
          tutor: { fr: 'Qu’est-ce qui s’est passé d’abord ? Et ensuite ?', en: 'After ordering, the child retells using D’abord / Ensuite / Enfin. K–1 may retell in the present: recast in the past without correcting.', follow: 'Et après ?', why: 'Gr 3: « dormait » sets the scene (what was going on); « a sauté », « est tombé » are the events.' } }),
        S('raconte', 'speak', 'Raconte à Monsieur Paul', 12, { core: true, scene: { bg: 'refuge', people: [{ who: 'paul', x: 650, expr: 'surpris' }, { who: 'self', x: 300 }], items: [{ spec: 'boite:bleu', x: 460, y: 400, w: 90 }] },
          frames: { 0: 'Le chat ! Boum !', 1: 'Le chat a sauté.', 2: 'Le chat a sauté sur la table et le pot est tombé.', 3: 'Le chien dormait quand le chat a sauté sur la table. Le pot est tombé et il y avait de la peinture partout.' },
          tutor: { fr: 'Bonjour ! Oh là là… Qu’est-ce qui s’est passé ici ?', en: 'You are Monsieur Paul, arriving late. The child explains. Ask follow-ups to pull out the order: « Et après ? Et le chien, il faisait quoi ? » Accept the present tense and recast: « Ah, le chat a sauté ! »', follow: 'Et après ? Qu’est-ce que le chat a fait ?', answers: ['Le chat a sauté sur la table.', 'Le pot est tombé.', 'Le chien dormait.'],
            hands: 'Act it out with toy animals and a cup while the child narrates.',
            easier: 'The child mimes with the toys and says one word per event; you narrate in the past.', harder: 'Scene + events: « Le chien dormait quand le chat a sauté. »', why: 'Il a sauté (avoir) but il est tombé (être): tomber is one of the movement/change verbs that use être.' } }),
        S('mime', 'offscreen', 'Le mime', 10, { icon: 'bouge', title: 'Qu’est-ce que j’ai fait ?', student: 'Regarde bien ton tuteur. Qu’est-ce qu’il a fait ?',
          tutor: { fr: 'Regarde ! … Qu’est-ce que j’ai fait ?', en: 'Mime a small action (jump, drop a pencil, put on your hat, sit down), then ask. The child answers in the past: « Tu as sauté ! Tu as mis ton bonnet ! Tu es tombé(e) ! » Then the child mimes and you guess.', answers: ['Tu as sauté !', 'Tu as mis ton bonnet !', 'Tu es tombé !', 'Tu t’es assis !'],
            easier: 'The child answers in the present (« Tu sautes ! ») and you recast in the past.', harder: 'Two actions in order: « D’abord tu as mis ton bonnet, ensuite tu es tombé ! »', why: 'Tu as mis ton bonnet: the past of mettre is mis (Lesson 1’s verb comes back).' } }),
        S('fin', 'build', 'Le rapport du détective', 8, { core: true,
          sentences: {
            k: [{ tiles: ['Le chat', 'saute.'], pic: { item: 'chat:gris' } }, { tiles: ['Le pot', 'tombe.'], pic: { item: 'boite:bleu' } }],
            g1: [{ tiles: ['Le chat', 'a sauté', 'sur la table.'], pic: { item: 'chat:gris' } }, { tiles: ['Le pot', 'est tombé.'], pic: { item: 'boite:bleu' } }],
            g2: [{ tiles: ['Le chat gris', 'a sauté', 'sur la table', 'et', 'le pot', 'est tombé.'], distract: ['a tombé'], pic: { item: 'chat:gris' } }, { tiles: ['Léo', 'est arrivé', 'au refuge.'], distract: ['a arrivé'], pic: { item: 'chien:marron' } }],
            g3: [{ tiles: ['Le chien', 'dormait', 'quand', 'le chat', 'a sauté', 'sur la table.'], distract: ['a dormi'], pic: { item: 'chien:marron' } }, { tiles: ['Le chat', 'portait', 'son collier rouge', 'quand', 'il est tombé.'], distract: ['a tombé'], pic: { item: CAT } }]
          },
          tutor: { fr: 'Remets les mots dans l’ordre. Lis ta phrase.', en: 'End check. Gr 2–3 distractors test être with tomber / arriver and the imparfait for the scene.', why: 'Le chat portait son collier: porter (state) in the imparfait = what the scene looked like.' } })
      ],
      short: ['warm', 'intro', 'enquete', 'ordre', 'raconte', 'fin'],
      extensions: [
        S('x-ordre', 'sequence', 'Une autre histoire', 8, { events: { all: [{ cap: 'Biscuit a vu un écureuil.', pic: BISCUIT }, { cap: 'Il a couru dans le parc.', pic: 'arbre' }, { cap: 'Il est tombé dans la mare !', pic: 'mare' }] } }),
        S('x-histoire', 'offscreen', 'Ma petite histoire', 10, { icon: 'dessin', title: 'Ma petite histoire', student: 'Dessine trois images. Raconte ce qui s’est passé.', tutor: { fr: 'Qu’est-ce qui s’est passé ? Et après ?', en: 'Three-box comic of a small accident. The child tells it with D’abord / Ensuite / Enfin.', answers: ['D’abord, le chien a vu le ballon. Ensuite, il a sauté. Enfin, il est tombé !'] } })
      ]
    },

    // ------------------------------------------------------------ 7.5 talk about my day
    {
      id: 'u7l5', purpose: 'discover', title: 'Ma journée', dire: 'd5', loc: 'place',
      mission: { fr: 'Inès est en retard pour l’école ! Remets sa journée dans l’ordre, puis raconte la tienne.', en: 'Inès is late for school. The child orders her morning, reads about her Saturday (times and numbers), then tells their own day in order.' },
      story: { start: 'Monday morning: the alarm rings.', problem: 'Inès goes back to sleep and has to get ready very fast.', outcome: 'She makes it to school on time (almost!), and the child tells their own morning.' },
      speaking: { en: 'Tell your morning in order, with times.', frames: ['Je mange.', 'Je me lève. Je mange.', 'D’abord, je me lève. Ensuite, je mange et je mets mon manteau.', 'Le matin, je me lève à sept heures. D’abord, je me brosse les dents, ensuite je m’habille.'] },
      reading: 'Order the events of a morning; read a day with times and numbers.',
      featured: { fr: 'Je me lève. · Je me brosse les dents. · Je mets mon manteau.', en: 'I get up. · I brush my teeth. · I put on my coat.' },
      newWords: ['je me lève, je m’habille, je me lave', 'je me brosse les dents', 'à sept heures (et demie)'],
      review: ['numbers', 'mettre + clothes', 'D’abord… Ensuite…'],
      endCheck: 'Rebuilds and reads a routine sentence (« D’abord, je me lève. Ensuite, je mange. »).',
      hands: 'A toy clock (or draw one), a toothbrush, a bowl, a coat.',
      wordBank: [
        { fr: 'je me lève · je me lave · je m’habille', en: 'I get up · I wash · I get dressed' },
        { fr: 'je me brosse les dents · je me lave les mains', en: 'I brush my teeth · I wash my hands' },
        { fr: 'je mange · je mets mon manteau · je pars à l’école', en: 'I eat · I put on my coat · I leave for school' },
        { fr: 'à sept heures · à sept heures et demie', en: 'at seven · at half past seven' },
        { fr: 'le matin · l’après-midi · le soir', en: 'morning · afternoon · evening' },
        { fr: 'D’abord… Ensuite… Après… Enfin…', en: 'First… Then… After… Finally…' }
      ],
      outcome: { scene: { bg: 'maison', people: [{ who: 'ines', x: 650, expr: 'joie' }, { who: 'self', x: 300, expr: 'joie' }] },
        cap: { k: ['Inès est prête !'], g1: ['Bravo ! Inès est prête pour l’école.'], g2: ['Inès a mis son manteau et elle est partie à l’heure. Et toi, tu as raconté ta journée !'], g3: ['Finalement, Inès est arrivée à l’école juste à temps. Et toi, tu sais maintenant raconter ta journée du matin au soir.'] } },
      steps: [
        S('warm', 'speak', 'Le matin, tu fais quoi ?', 5, { core: true, scene: { bg: 'maison', people: [{ who: 'self', x: 500 }] },
          frames: { 0: 'Je mange !', 1: 'Je mange le matin.', 2: 'Le matin, je mange et je mets mon manteau.', 3: 'Le matin, je me lève à sept heures, puis je mange.' },
          tutor: { fr: 'Qu’est-ce que tu fais le matin ?', en: 'Retrieval: whatever the child knows. Recast with « je me… » when it fits.', follow: 'Et le soir ?', answers: ['Je mange.', 'Je mets mon manteau.', 'Je me lève.'],
            easier: 'Mime: the child shows, you say it.', harder: 'Add a time: « à sept heures ».', why: 'Je mets mon manteau (no me): clothes are put on with mettre. Je me lève (with me): you do it to yourself.' } }),
        S('intro', 'story', 'Inès est en retard !', 5, { core: true, scene: { bg: 'maison', people: [{ who: 'ines', x: 600, expr: 'surpris' }] },
          cap: { k: ['Inès est en retard !', 'Vite, Inès !'],
            g1: ['C’est lundi. Inès se lève. Vite, l’école !', 'Inès dort encore. Elle est en retard !'],
            g2: ['C’est lundi matin. Le réveil sonne à sept heures. Inès se lève, mais elle est très fatiguée…', 'Oh non ! Il est déjà sept heures et demie. Inès doit se préparer très vite pour l’école.'],
            g3: ['Lundi matin, le réveil sonne à sept heures. Inès ouvre un œil, puis elle se rendort. À sept heures et demie, sa maman crie : « Inès ! Tu vas être en retard ! » Inès doit se préparer très vite.', 'Ce matin, Inès n’a pas entendu son réveil. Il est sept heures et demie et l’école commence à huit heures. Elle a seulement trente minutes pour se lever, se laver, s’habiller et manger !'] },
          tutor: { fr: 'Qu’est-ce qui se passe ? Quelle heure est-il ?', en: 'Read the caption. Mime the routine verbs with the child (se lever, se laver, s’habiller, se brosser les dents).', follow: 'Qu’est-ce qu’Inès doit faire ?', answers: ['Elle est en retard.', 'Elle se lève.'],
            easier: 'Mime only.', harder: 'The child lists what Inès must do: « Elle doit se laver, s’habiller… »', why: 'Inès se lève: se = herself. Same verb without se acts on something else: elle lève la main.' } }),
        S('journee', 'questions', 'La journée d’Inès', 10, { core: true,
          texts: {
            k: [{ title: 'Le matin', text: 'Le matin, Inès se lève. Elle mange une pomme.', qs: [{ q: 'Qu’est-ce qu’elle mange ?', pics: ['pomme:rouge', 'banane', 'gateau'], ans: 0 }, { q: 'C’est le…', opts: ['matin', 'soir'], ans: 0 }] }],
            g1: [{ title: 'Le lundi', text: 'Inès se lève à sept heures. Elle mange une pomme. Elle met son manteau.', qs: [{ q: 'Inès se lève à…', opts: ['sept heures', 'huit heures', 'dix heures'], ans: 0 }, { q: 'Qu’est-ce qu’elle met ?', pics: ['manteau:rouge', 'robe:rouge', 'chapeau:rouge'], ans: 0 }] }],
            g2: [{ title: 'Le lundi d’Inès', text: 'Le lundi, Inès se lève à sept heures. D’abord, elle se lave les mains et la figure. Ensuite, elle mange deux tartines. Après, elle met son manteau et elle part à l’école à huit heures.', qs: [{ q: 'Combien de tartines est-ce qu’elle mange ?', opts: ['deux', 'trois', 'une'], ans: 0 }, { q: 'À quelle heure est-ce qu’elle part ?', opts: ['à huit heures', 'à sept heures', 'à midi'], ans: 0 }, { q: 'Elle se lave les pieds.', kind: 'vf', ans: false }] }],
            g3: [{ title: 'Le samedi d’Inès', text: 'Le samedi, Inès ne se lève pas tôt : elle se réveille à neuf heures. Elle prend son petit-déjeuner avec son papa. Ensuite, elle s’habille : elle met son pantalon et son pull vert. L’après-midi, elle va au parc avec Sami. Le soir, elle se brosse les dents et elle se couche à huit heures et demie.', qs: [{ q: 'Pourquoi est-ce qu’Inès se lève tard ?', opts: ['C’est samedi.', 'Elle est malade.', 'Il neige.'], ans: 0, kind: 'inference' }, { q: 'À quelle heure est-ce qu’elle se couche ?', opts: ['à huit heures et demie', 'à neuf heures', 'à huit heures'], ans: 0 }, { q: 'Touche la phrase qui dit ce qu’elle porte.', kind: 'evidence', ev: 2 }] }]
          },
          tutor: { fr: 'À quelle heure est-ce qu’Inès se lève ? Et toi ?', en: 'Use a toy clock for the times.', follow: 'Et le samedi, tu te lèves à quelle heure ?', answers: ['Elle se lève à sept heures.', 'Je me lève à huit heures.'],
            easier: 'Read together; the child finds the numbers.', harder: 'The child compares: « Moi, je me lève à… »', why: 'Elle se lave les mains: les with body parts (the se already says whose).' } }),
        S('ordre', 'sequence', 'Le matin d’Inès', 10, { core: true, from: 'journee', goal: 'Story recall: Inès’s day, from memory.',
          events: {
            k: [{ cap: 'Inès mange.', pic: 'bol:jaune' }, { cap: 'Inès met son manteau.', pic: 'manteau:rouge' }, { cap: 'Le soir, Inès lit.', pic: 'livre:bleu' }],
            g1: [{ cap: 'Inès mange une pomme.', pic: 'pomme:rouge' }, { cap: 'Elle met son manteau.', pic: 'manteau:rouge' }, { cap: 'Elle joue au ballon à l’école.', pic: 'ballon:rouge' }, { cap: 'Le soir, elle lit un livre.', pic: 'livre:bleu' }],
            g2: [{ cap: 'Inès se lève à sept heures.', pic: 'bol:jaune' }, { cap: 'Elle mange deux tartines.', pic: 'baguette' }, { cap: 'Elle met son manteau et son bonnet.', pic: 'manteau:rouge' }, { cap: 'Elle court à l’école avec son ballon.', pic: 'ballon:rouge' }],
            g3: [{ cap: 'Inès se lève à sept heures et demie.', pic: 'bol:jaune' }, { cap: 'Elle boit son lait et mange une pomme.', pic: 'tasse:blanc' }, { cap: 'Elle met son manteau, mais elle oublie son bonnet !', pic: 'manteau:rouge' }, { cap: 'À l’école, elle a froid à la tête.', pic: 'bonnet:jaune' }]
          },
          tutor: { fr: 'Qu’est-ce qu’Inès fait d’abord ? Et ensuite ?', en: 'After ordering, the child retells with D’abord / Ensuite / Enfin.', follow: 'Et toi, tu fais la même chose ?', why: 'Elle a froid à la tête: French uses la with body parts, not sa.' } }),
        S('majournee', 'speak', 'Raconte ta journée', 12, { core: true, scene: { bg: 'maison', people: [{ who: 'self', x: 350 }, { who: 'ines', x: 700, h: 260 }] },
          frames: { 0: 'Je mange.', 1: 'Je me lève. Je mange.', 2: 'D’abord, je me lève. Ensuite, je mange et je mets mon manteau.', 3: 'Le matin, je me lève à sept heures. D’abord, je me brosse les dents, ensuite je m’habille et après, je mange.' },
          tutor: { fr: 'Raconte-moi ton matin. Qu’est-ce que tu fais d’abord ?', en: 'The child tells their own routine. Use 4–5 mime cards (bed, toothbrush, bowl, coat, school bag) that the child puts in order while talking.', follow: 'Et après ? À quelle heure est-ce que tu pars ?', answers: ['D’abord, je me lève.', 'Ensuite, je me brosse les dents.', 'Après, je mets mon manteau.'],
            hands: 'Mime cards in a line on the table; the child points as they talk.',
            easier: 'One verb per card; you recast with « je me… ».', harder: 'Times + parce que: « Je me lève à sept heures parce que l’école commence à huit heures. »', why: 'Je me brosse les dents (not mes dents): body parts take les in French.' } }),
        S('jacques', 'offscreen', 'Jacques a dit', 10, { icon: 'bouge', title: 'Jacques a dit !', student: 'Écoute bien et fais le geste… seulement si Jacques a dit !',
          tutor: { fr: 'Jacques a dit : lève-toi ! … Jacques a dit : brosse-toi les dents ! … Mets ton manteau !', en: 'Routine commands. Reflexive commands put toi after the verb: Lève-toi ! Lave-toi les mains ! Then the child gives the orders.', answers: ['Lève-toi !', 'Brosse-toi les dents !', 'Mets ton manteau !', 'Lave-toi les mains !'],
            easier: 'Only non-reflexive commands at first: Mange ! Saute ! Mets ton bonnet !', harder: 'Two commands in a row: « Lève-toi et brosse-toi les dents ! »', why: 'In a command, the pronoun moves after the verb and me / te become moi / toi: Lève-toi !' } }),
        S('fin', 'build', 'Ma phrase du matin', 8, { core: true,
          sentences: {
            k: [{ tiles: ['Je mange', 'une pomme.'], pic: { item: 'pomme:rouge' } }, { tiles: ['Je mets', 'mon manteau.'], pic: { item: 'manteau:rouge' } }],
            g1: [{ tiles: ['Inès', 'se lève', 'à sept heures.'], pic: { item: 'bol:jaune' } }, { tiles: ['Elle met', 'son bonnet.'], pic: { item: 'bonnet:jaune' } }],
            g2: [{ tiles: ['D’abord,', 'je me lève.', 'Ensuite,', 'je mange.'], distract: ['je lève'], pic: { item: 'bol:jaune' } }, { tiles: ['Elle se lave', 'les mains', 'avant', 'de manger.'], distract: ['ses mains'], pic: { item: 'pomme:rouge' } }],
            g3: [{ tiles: ['Le soir,', 'je me brosse', 'les dents', 'et je me couche', 'à huit heures.'], distract: ['mes dents'], pic: { item: 'livre:bleu' } }, { tiles: ['Le samedi,', 'Inès', 'se réveille', 'à neuf heures', 'et elle s’habille.'], distract: ['réveille'], pic: { item: 'pull:vert' } }]
          },
          tutor: { fr: 'Remets les mots dans l’ordre. Lis ta phrase.', en: 'End check. Distractors test the missing me and mes vs les with body parts.', why: 'je me lève, not je lève: the me shows you do it to yourself.' } })
      ],
      short: ['warm', 'intro', 'journee', 'ordre', 'majournee', 'fin'],
      extensions: [
        S('x-soir', 'sequence', 'Le soir d’Inès', 8, { events: { all: [{ cap: 'Inès mange la soupe.', pic: 'bol:jaune' }, { cap: 'Elle se brosse les dents.', pic: 'tasse:bleu' }, { cap: 'Elle lit un livre dans son lit.', pic: 'livre:violet' }] } }),
        S('x-livre', 'offscreen', 'Mon livre de la journée', 10, { icon: 'dessin', title: 'Ma journée en images', student: 'Dessine quatre moments de ta journée. Écris une phrase pour chaque image.', tutor: { fr: 'Qu’est-ce que tu fais à huit heures ?', en: 'Four-panel “my day” book with a time on each panel.', answers: ['À sept heures, je me lève.', 'À huit heures, je pars à l’école.'] } })
      ]
    },

    // ------------------------------------------------------------ 7.6 follow-up questions, keep it going
    {
      id: 'u7l6', purpose: 'create', title: 'Le reporter du quartier', dire: 'd6', loc: 'place',
      mission: { fr: 'C’est la fête du quartier ! Tu es reporter : pose des questions et fais parler les voisins.', en: 'It is the neighbourhood party. The child is a reporter for Madame Lila’s newspaper: ask questions, react, and ask follow-up questions to keep each neighbour talking.' },
      story: { start: 'The square is decorated for the party.', problem: 'Madame Lila’s newspaper needs interviews, and neighbours only give short answers.', outcome: 'With good follow-up questions, the child gets real stories for the newspaper.' },
      speaking: { en: 'Ask a question, react to the answer, ask one more.', frames: ['Et toi ?', 'Tu aimes ___ ?', 'Tu aimes les chats ? Pourquoi ?', 'Qu’est-ce que tu fais le samedi ? Ah bon ? Et après, qu’est-ce que tu fais ?'] },
      reading: 'Read short interviews; spot the questions, the answers and the reactions.',
      featured: { fr: 'Et toi ? · Pourquoi ? · Ah bon ? · Moi aussi ! · Moi non plus !', en: 'And you? · Why? · Really? · Me too! · Me neither!' },
      newWords: ['Ah bon ? C’est vrai ?', 'moi aussi / moi non plus', 'où, quand, pourquoi, qu’est-ce que'],
      review: ['Qu’est-ce qui s’est passé ?', 'à quelle heure', 'everything from the unit'],
      endCheck: 'Rebuilds and reads a question and a reaction (« Tu aimes le parc ? » — « Moi aussi ! »).',
      hands: 'A pretend microphone (a spoon), question-word cards: Qui ? Où ? Quand ? Pourquoi ? Combien ? Qu’est-ce que… ?',
      wordBank: [
        { fr: 'Tu aimes… ? · Tu fais quoi… ? · Tu vas où ?', en: 'Do you like…? · What do you do…? · Where are you going?' },
        { fr: 'Où ? · Quand ? · Pourquoi ? · Avec qui ? · Combien ?', en: 'Where? · When? · Why? · With whom? · How many?' },
        { fr: 'Qu’est-ce que tu fais ?', en: 'What are you doing?' },
        { fr: 'Ah bon ? · C’est vrai ? · Super !', en: 'Really? · Is that true? · Great!' },
        { fr: 'Moi aussi ! · Moi non plus ! · Pas moi !', en: 'Me too! · Me neither! · Not me!' },
        { fr: 'Et toi ? · Et vous ? · Et après ?', en: 'And you? · And then?' }
      ],
      outcome: { scene: { bg: 'place', people: [{ who: 'lila', x: 700, expr: 'joie' }, { who: 'self', x: 300, expr: 'joie' }], items: [{ spec: 'livre:rouge', x: 470, y: 360, w: 80 }] },
        cap: { k: ['Le journal est prêt !'], g1: ['Bravo, reporter ! Le journal du quartier est prêt.'], g2: ['Grâce à tes questions, Madame Lila a de belles histoires pour le journal du quartier.'], g3: ['Grâce à tes questions et à tes « Et après ? », les voisins ont raconté des histoires incroyables. Madame Lila met ton nom dans le journal : « Reporter du quartier » !'] } },
      steps: [
        S('warm', 'speak', 'Et toi ?', 5, { core: true, scene: { bg: 'place', people: [{ who: 'self', x: 400 }, { who: 'lila', x: 650, h: 260 }] },
          frames: { 0: 'Et toi ?', 1: 'Je m’appelle Zoé. Et toi ?', 2: 'J’ai sept ans. Et toi, tu as quel âge ?', 3: 'J’adore les chats. Et toi, quel animal est-ce que tu préfères ?' },
          tutor: { fr: 'Moi, j’aime les fraises. Et toi ?', en: 'Model the bounce-back: say something about yourself, then « Et toi ? ». The child answers and bounces it back to you.', follow: 'Pourquoi ?', answers: ['Moi aussi !', 'Moi, j’aime les bananes. Et toi ?'],
            easier: 'The child answers with one word and you prompt « Et moi ? »', harder: 'The child asks a different question back, not just « Et toi ? »', why: 'Et toi ? is the simplest way to keep a conversation going: it hands the turn back.' } }),
        S('intro', 'story', 'La fête du quartier', 5, { core: true, scene: { bg: 'place', people: [{ who: 'lila', x: 650, expr: 'joie' }, { who: 'karim', x: 860, h: 260 }, { who: 'self', x: 280 }], items: [{ spec: 'ballon:rouge', x: 450, y: 200, w: 60 }, { spec: 'ballon:jaune', x: 520, y: 180, w: 60 }] },
          cap: { k: ['Le journal du quartier ! Tu es reporter !', 'C’est la fête !'],
            g1: ['Il y a une fête sur la place. Tu es reporter pour le journal !', 'Madame Lila écrit un journal. Elle a besoin de toi !'],
            g2: ['Aujourd’hui, c’est la fête du quartier. Madame Lila écrit le journal du quartier, mais elle a besoin d’un reporter. Tu poses des questions aux voisins !', 'Tous les voisins sont sur la place. Mais ils répondent toujours « oui » ou « non » ! Un bon reporter pose une autre question.'],
            g3: ['Aujourd’hui, toute la place est décorée pour la fête du quartier. Madame Lila prépare le journal, mais il lui manque des articles. « Tu veux être mon reporter ? Pose des questions aux voisins, et n’oublie pas de demander : Pourquoi ? »', 'Un bon reporter ne se contente pas d’un « oui ». Il réagit, il s’étonne et il pose une deuxième question : « Ah bon ? Pourquoi ? Et après ? »'] },
          tutor: { fr: 'Qu’est-ce qu’un reporter fait ?', en: 'Give the child the microphone (a spoon). Show the question-word cards.', follow: 'Quelle question est-ce que tu poses d’abord ?', answers: ['Il pose des questions.'],
            easier: 'Hold up one card at a time and practise it.', harder: 'The child plans three questions for Madame Lila.', why: 'Tu poses des questions: poser une question = to ask a question (not demander une question).' } }),
        S('interview', 'questions', 'Les interviews', 10, { core: true,
          texts: {
            k: [{ title: 'Interview', text: 'Tu aimes les chats ? Oui !', qs: [{ q: 'Il aime les…', pics: ['chat:gris', 'chien:marron', 'poisson:jaune'], ans: 0 }, { q: 'Il répond…', opts: ['Oui !', 'Non !'], ans: 0 }] }],
            g1: [{ title: 'Interview de Monsieur Paul', text: 'Tu t’appelles comment ? Je m’appelle Paul. Tu aimes le parc ? Oui, j’adore le parc !', qs: [{ q: 'Qui répond ?', pics: ['paul', 'sami', 'lila'], ans: 0 }, { q: 'Paul aime le parc.', kind: 'vf', ans: true }] }],
            g2: [{ title: 'Interview de Monsieur Karim', text: 'Bonjour Monsieur Karim ! Qu’est-ce que vous vendez ? Je vends des fruits et des légumes. Ah bon ? Quel fruit est-ce que vous préférez ? Les fraises ! Moi aussi !', qs: [{ q: 'Qu’est-ce que Monsieur Karim vend ?', opts: ['des fruits et des légumes', 'des vêtements', 'des livres'], ans: 0 }, { q: 'Le reporter aime aussi les fraises.', kind: 'vf', ans: true }, { q: 'Quelle question demande plus de détails ?', opts: ['Quel fruit est-ce que vous préférez ?', 'Bonjour Monsieur Karim !', 'Moi aussi !'], ans: 0 }] }],
            g3: [{ title: 'Interview de Madame Lila', text: 'Madame Lila, depuis quand est-ce que vous habitez dans le quartier ? Depuis vingt ans ! Vingt ans ? C’est vrai ? Et pourquoi est-ce que vous aimez ce quartier ? Parce que les voisins sont gentils et parce qu’il y a un beau parc. Moi aussi, j’aime le parc. Mais je n’aime pas la pluie. Moi non plus !', qs: [{ q: 'Depuis combien de temps est-ce que Madame Lila habite dans le quartier ?', opts: ['vingt ans', 'deux ans', 'dix ans'], ans: 0 }, { q: 'Madame Lila aime la pluie.', kind: 'vf', ans: false }, { q: 'Pourquoi est-ce qu’elle aime le quartier ?', opts: ['Les voisins sont gentils et il y a un beau parc.', 'Il pleut souvent.', 'Elle a un chat.'], ans: 0 }] }]
          },
          tutor: { fr: 'Quelle est la question ? Quelle est la réponse ?', en: 'Read it as a two-voice dialogue: you read one role, the child the other. Gr 3: « Moi non plus ! » tells you Madame Lila doesn’t like rain either.', follow: 'Et toi, tu aimes la pluie ?', answers: ['Moi non plus !', 'Moi, j’aime la pluie !'],
            easier: 'You read the questions, the child reads « Oui ! » / the short answers.', harder: 'The child adds one more question for the interview.', why: 'Moi non plus agrees with a negative (je n’aime pas). Moi aussi agrees with a positive.' } }),
        S('reporter', 'speak', 'Le micro du reporter', 12, { core: true, scene: { bg: 'place', people: [{ who: 'self', x: 300 }, { who: 'lila', x: 650 }] },
          frames: { 0: 'Et toi ?', 1: 'Tu aimes ___ ?', 2: 'Tu aimes les chats ? Pourquoi ?', 3: 'Qu’est-ce que tu fais le samedi ? Ah bon ? Et après, qu’est-ce que tu fais ?' },
          tutor: { fr: 'Je suis Madame Lila. Pose-moi des questions pour le journal !', en: 'Give short answers on purpose (« Oui. » « Le samedi. ») so the child needs follow-ups. Rule: after each answer the reporter reacts (Ah bon ? / Moi aussi !) and asks ONE more question. Bring back earlier lessons: « Qu’est-ce qui s’est passé ? », « À quelle heure est-ce que tu te lèves ? », « Qu’est-ce que tu portais à la fête ? »', follow: 'Et après ? Pourquoi ?', answers: ['Tu aimes le parc ?', 'Pourquoi ?', 'Ah bon ? Et après ?', 'À quelle heure est-ce que tu te lèves ?', 'Qu’est-ce que tu fais le samedi ?'],
            hands: 'Spoon microphone + question-word cards face down: the reporter draws a card and must use that word.',
            easier: 'Use the frame « Tu aimes… ? » with picture cards, then « Pourquoi ? »', harder: 'Two follow-ups in a row, and one question in the past: « Qu’est-ce que tu as fait hier ? »', why: 'Tu aimes le parc ? (rising voice) = Est-ce que tu aimes le parc ? : both are correct; est-ce que is a little more careful.' } }),
        S('balle', 'offscreen', 'La balle des questions', 10, { icon: 'jeu', title: 'La balle des questions', student: 'Attrape la balle, réponds, et renvoie la balle avec une question !',
          tutor: { fr: 'J’aime les chats. Et toi ? (tu lances la balle)', en: 'Ball game: whoever catches answers, says one thing about themselves, then throws back with « Et toi ? » or a new question. Every third throw, the catcher must react first (Ah bon ? / Moi aussi ! / Moi non plus !).', answers: ['Moi aussi ! Et toi, tu aimes les chiens ?', 'Moi non plus ! Pourquoi ?'],
            easier: 'Only « Et toi ? » as the throw-back.', harder: 'No repeating a question already asked.', why: 'Reactions like Ah bon ? and Moi aussi ! are fixed blocks: learn them whole.' } }),
        S('reagis', 'speak', 'Moi aussi ou moi non plus ?', 10, { pics: ['fraise#3', 'parapluie:rouge', 'chat:gris'],
          frames: { 0: 'Moi aussi ! / Pas moi !', 1: 'Moi aussi ! / Moi non plus !', 2: 'Moi aussi, j’aime les fraises !', 3: 'Ah bon ? Moi, je préfère les bananes. Et pourquoi tu aimes les fraises ?' },
          tutor: { fr: 'J’aime les fraises ! … Je n’aime pas la pluie ! … Je n’ai pas de chat !', en: 'Say statements, some positive and some negative. The child reacts honestly: Moi aussi ! (positive, same), Moi non plus ! (negative, same), Pas moi ! / Moi, si ! (different).', follow: 'Et pourquoi ?', answers: ['Moi aussi !', 'Moi non plus !', 'Pas moi !', 'Moi, si !'],
            easier: 'Only positive statements: Moi aussi ! / Pas moi !', harder: 'React + reason + question back.', why: 'Moi non plus = me neither (after a negative). « Moi aussi » after a negative sounds wrong in French.' } }),
        S('fin', 'build', 'La question du reporter', 8, { core: true,
          sentences: {
            k: [{ tiles: ['Tu aimes', 'les chats ?'], pic: { item: 'chat:gris' } }, { tiles: ['Et', 'toi ?'], pic: { item: 'ballon:rouge' } }],
            g1: [{ tiles: ['Tu', 'aimes', 'le parc ?'], pic: { item: 'arbre' } }, { tiles: ['Moi aussi,', 'j’aime', 'les fraises !'], pic: { item: 'fraise#3' } }],
            g2: [{ tiles: ['Qu’est-ce que', 'tu', 'fais', 'le samedi ?'], distract: ['quoi'], pic: { item: 'ballon:bleu' } }, { tiles: ['Ah bon ?', 'Et', 'pourquoi ?'], pic: { item: 'livre:rouge' } }],
            g3: [{ tiles: ['Depuis quand', 'est-ce que', 'vous habitez', 'ici ?'], distract: ['vous êtes'], pic: { item: 'fleur:rose' } }, { tiles: ['Tu n’aimes pas', 'la pluie ?', 'Moi non plus !'], distract: ['Moi aussi !'], pic: { item: 'parapluie:rouge' } }]
          },
          tutor: { fr: 'Remets les mots dans l’ordre. Lis ta phrase.', en: 'End check.', why: 'Qu’est-ce que tu fais ? : « quoi » can’t start the question (Quoi tu fais ? ✗), but « Tu fais quoi ? » is fine in speech.' } })
      ],
      short: ['warm', 'intro', 'interview', 'reporter', 'fin'],
      extensions: [
        S('x-journal', 'offscreen', 'Mon article', 10, { icon: 'dessin', title: 'Mon article pour le journal', student: 'Écris trois questions et trois réponses de ton interview.', tutor: { fr: 'Qui est-ce que tu as interviewé ? Qu’est-ce qu’il a dit ?', en: 'The child writes a mini-article from a real interview (you, a parent, a toy).', answers: ['J’ai interviewé maman. Elle aime les fraises.'] } }),
        S('x-quiz', 'pick', 'Qui parle ?', 8, { rounds: { all: [{ text: 'Je vends des fruits et des légumes.', opts: ['pomme:rouge', 'livre:rouge', 'chat:gris'], ans: 0 }, { text: 'J’ai un chien qui s’appelle Biscuit.', opts: [BISCUIT, 'chat:gris', 'lapin:blanc'], ans: 0 }] } })
      ]
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
