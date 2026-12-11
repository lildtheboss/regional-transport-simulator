/* « RACONTE LA SUITE » — the first recurring speaking lesson: tell what happens next, with the linking words of each grade.
   K: two actions joined with « et puis » · Grade 1: « d’abord, puis, enfin » to direct a partner (dressing a doll)
   Grade 2: « parce que, mais, donc » to explain a choice or a result · Grade 3: « pendant que, pourtant, finalement »
   to retell a scene, then explain how one changed fact changes the ending.
   20 items per grade: four at each step (★ understand a model · ★★ complete a supported phrase · ★★★ say it alone ·
   ★★★★ respond to new information · ★★★★★ transfer to a new scene). Engine: js/engine/parler.js.
   Item: id, step, kind (sequence, picture, choice, info-gap, role-swap, explain, retell, route, recipe…),
   prompt (the child's screen, French), say (what the tutor says or acts out), model + alt (sample answers),
   crit (the oral success criterion, for the tutor), hint { fr, en }, frame (★★ supported phrase),
   show (what is on screen), choose / order (★: an on-screen check), reveal { say, show } (★★★★: the new information).
   The children's screen is French only and silent; sample answers and notes stay in the tutor drawer. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const P = ARA.parler;
  const I = (id, step, kind, o) => Object.assign({ id: 'suite-' + id, step: step, kind: kind }, o);
  const sc = (bg, o) => ({ scene: Object.assign({ bg: bg }, o || {}) });   // a whole scene (★★★★★)
  const place = (t, pos, land) => ({ scene: { bg: 'cabane', landmarks: [{ id: 'L0', t: land, c: land === 'chaise' ? 'bleu' : 'vert', x: 500 }], objects: [{ id: 'o', spec: { t: t }, pos: pos, land: 'L0' }] } });

  // =========================== KINDERGARTEN: « et puis » ===========================
  const K = [
    // ★ understand a model: the tutor acts and says it; the child touches the matching strip
    I('k1a', 1, 'move', { prompt: 'Écoute et regarde. Touche la bonne image.', line: true, say: 'Je saute et puis je danse.', model: 'Je saute et puis je danse.',
      choose: { opts: [{ acts: ['sauter', 'danser'] }, { acts: ['danser', 'sauter'] }], ans: 0 },
      crit: 'Touches the strip in the order you acted it (recognition). Then say it together while doing it.', hint: { fr: 'Qu’est-ce que je fais d’abord ? Je saute !', en: 'Act it again slowly and pause on « et puis ».' } }),
    I('k1b', 1, 'move', { prompt: 'Écoute et regarde. Touche la bonne image.', line: true, say: 'Je tourne et puis je tape des mains.', model: 'Je tourne et puis je tape des mains.',
      choose: { opts: [{ acts: ['taper', 'tourner'] }, { acts: ['tourner', 'taper'] }], ans: 1 },
      crit: 'Touches the strip in the order you acted it.', hint: { fr: 'Regarde : je tourne… et puis ?', en: 'Do the first action, freeze, then the second.' } }),
    I('k1c', 1, 'food', { prompt: 'Écoute. Touche la bonne image.', line: true, say: 'Je mange et puis je bois.', model: 'Je mange et puis je bois.',
      choose: { opts: [{ acts: ['manger', 'boire'] }, { acts: ['manger', 'dormir'] }], ans: 0 },
      crit: 'Finds the strip with both actions (the second one is what differs).', hint: { fr: 'Je mange… et puis je bois. Où est « je bois » ?', en: 'Mime drinking from a cup on « je bois ».' } }),
    I('k1d', 1, 'bedtime', { prompt: 'Écoute. Touche la bonne image.', line: true, say: 'Je lis et puis je dors.', model: 'Je lis et puis je dors.',
      choose: { opts: [{ acts: ['dessiner', 'dormir'] }, { acts: ['lire', 'dormir'] }], ans: 1 },
      crit: 'Finds the strip with both actions (the first one is what differs).', hint: { fr: 'D’abord, je lis. Où est le livre ?', en: 'Mime opening a book on « je lis ».' } }),
    // ★★ complete a supported phrase: the pictures in order and a frame
    I('k2a', 2, 'move', { prompt: 'Fais les deux choses. Dis-les !', say: 'Regarde les images. Je saute et puis…?', frame: 'Je saute et puis je ___.', model: 'Je saute et puis je tourne.', show: { acts: ['sauter', 'tourner'], join: 'puis' },
      crit: 'Says (and does) the second action to finish the frame, keeping « et puis ».', hint: { fr: 'Regarde la deuxième image : je…', en: 'Point to the second picture and start the verb: « je tou… ».' } }),
    I('k2b', 2, 'move', { prompt: 'Fais les deux choses. Dis-les !', say: 'Je marche et puis…?', frame: 'Je marche et puis je ___.', model: 'Je marche et puis je chante.', show: { acts: ['marcher', 'chanter'], join: 'puis' },
      crit: 'Finishes the frame with « je chante » after walking.', hint: { fr: 'La la la… je…', en: 'Hum a tune as a cue for « chanter ».' } }),
    I('k2c', 2, 'food', { prompt: 'Fais les deux choses. Dis-les !', say: 'Qu’est-ce que tu fais d’abord ?', frame: 'Je ___ et puis je mange.', model: 'Je dessine et puis je mange.', show: { acts: ['dessiner', 'manger'], join: 'puis' },
      crit: 'Fills the FIRST blank this time (« je dessine »), then « et puis je mange ».', hint: { fr: 'Regarde le crayon : je…', en: 'Mime drawing; let the child supply the verb.' } }),
    I('k2d', 2, 'water', { prompt: 'Fais les deux choses. Dis-les !', say: 'Raconte les deux images.', frame: 'Je ___ et puis je ___.', model: 'Je nage et puis je dors.', show: { acts: ['nager', 'dormir'], join: 'puis' },
      crit: 'Fills both blanks from the pictures: « Je nage et puis je dors. »', hint: { fr: 'Dans l’eau, je… Et puis, au lit, je…', en: 'Give the place words (dans l’eau, au lit) as cues, not the verbs.' } }),
    // ★★★ say it alone: the child chooses two actions, does them and says them
    I('k3a', 3, 'move', { prompt: 'Choisis deux choses. Fais-les et dis-les !', say: 'Choisis deux images. Fais-les. Qu’est-ce que tu fais ?', model: 'Je tourne et puis je saute.', alt: ['Je danse et puis je tape des mains.', 'Je saute et puis je danse.'], show: { acts: ['sauter', 'danser', 'tourner', 'taper'] },
      crit: 'Says two actions with « et puis », in the order they actually did them. Any two pictured actions are right.', hint: { fr: 'Montre une image. Je… et puis je…', en: 'Ask them to point first, then say.' } }),
    I('k3b', 3, 'park', { prompt: 'Au parc, qu’est-ce que tu fais ? Deux choses !', say: 'On est au parc ! Qu’est-ce que tu fais ?', model: 'Je cours et puis je saute.', alt: ['Je marche et puis je chante.', 'Je saute et puis je cours.'], show: { acts: ['courir', 'sauter', 'marcher', 'chanter'] },
      crit: 'Two park actions joined by « et puis », without a frame.', hint: { fr: 'Au parc, je cours… et puis ?', en: 'Start the first action with them, then wait.' } }),
    I('k3c', 3, 'bedtime', { prompt: 'Le soir, qu’est-ce que tu fais ? Deux choses !', say: 'C’est le soir. Qu’est-ce que tu fais ?', model: 'Je chante et puis je dors.', alt: ['Je lis et puis je dors.', 'Je bois et puis je dors.'], show: { acts: ['lire', 'dormir', 'boire', 'chanter'] },
      crit: 'Two evening actions with « et puis ». « Je dors » is usually last, but any order they act out is fine.', hint: { fr: 'Avant de dormir, je…', en: 'Yawn as a cue.' } }),
    I('k3d', 3, 'water', { prompt: 'À la piscine, qu’est-ce que tu fais ?', say: 'On est à la piscine ! Qu’est-ce que tu fais ?', model: 'Je saute et puis je nage.', alt: ['Je nage et puis je mange.', 'Je nage et puis je bois.'], show: { acts: ['nager', 'sauter', 'boire', 'manger'] },
      crit: 'Two pool actions with « et puis » (« je saute et puis je nage »).', hint: { fr: 'Dans l’eau, je…', en: 'Mime swimming strokes.' } }),
    // ★★★★ respond to new information: the tutor changes something; the child's next line uses it
    I('k4a', 4, 'change', { prompt: 'Fais les deux choses. Attention, ça change !', say: 'Fais les deux choses et dis-les.', model: 'Je cours et puis je chante.', show: { acts: ['courir', 'danser'], join: 'puis' },
      reveal: { say: 'Oh ! Ça change : maintenant, c’est « chanter » !', show: { acts: ['courir', 'chanter'], join: 'puis' } },
      crit: 'After the change, says and does the NEW second action: « Je cours et puis je chante. »', hint: { fr: 'Regarde : ça change ! Je cours et puis je…', en: 'Point to the new card.' } }),
    I('k4b', 4, 'role-swap', { prompt: 'À toi ! Dis-moi deux choses à faire.', say: 'Dis-moi quoi faire ! (Then do the two actions in the WRONG order.)', model: 'Non ! Saute et puis danse !', alt: ['Saute d’abord, et puis danse !', 'Non, je saute et puis je danse !'], show: { acts: ['sauter', 'danser', 'tourner', 'taper'] },
      reveal: { say: 'Je danse et puis je saute… C’est bien ça ?', show: { acts: ['danser', 'sauter'], join: 'puis' } },
      crit: 'Gives you two actions with « et puis » (« Saute et puis danse ! »), then notices your wrong order and puts it right.', hint: { fr: 'Qu’est-ce que je fais d’abord ?', en: 'Play it slowly so the mistake is easy to see.' } }),
    I('k4c', 4, 'missing', { prompt: 'Qu’est-ce que tu fais ? Deux choses !', say: 'Choisis deux choses.', model: 'Je lis et puis je chante.', alt: ['Je danse et puis je lis.', 'Je chante et puis je danse.'], show: { acts: ['lire', 'dessiner', 'chanter', 'danser'] },
      reveal: { say: 'Oh non ! Il n’y a pas de crayon !', show: { pics: ['crayon'], cross: 0 } },
      crit: 'Leaves out « dessiner » once there is no pencil and picks another action, still with « et puis ».', hint: { fr: 'Pas de crayon… alors je…', en: 'Hide the pencil card or a real pencil.' } }),
    I('k4d', 4, 'bedtime', { prompt: 'Qu’est-ce que tu fais ? Deux choses !', say: 'Choisis deux choses.', model: 'Je bois et puis je dors.', alt: ['Je lis et puis je dors.'], show: { acts: ['boire', 'courir', 'sauter', 'dormir'] },
      reveal: { say: 'Chut ! C’est l’heure de dormir !', show: { acts: ['dormir'] } },
      crit: 'Ends with « je dors » now that it is bedtime, joined with « et puis ».', hint: { fr: 'C’est la nuit… et puis je…', en: 'Whisper and yawn.' } }),
    // ★★★★★ transfer: a new scene, no cards
    I('k5a', 5, 'snow', { prompt: 'Il neige ! Qu’est-ce que tu fais ? Deux choses !', say: 'Regarde, il neige ! Qu’est-ce que tu fais ?', model: 'Je mets mon bonnet et puis je cours.', alt: ['Je cours et puis je saute.', 'Je marche et puis je tombe !'], show: sc('place', { weather: 'neige', people: [{ who: 'self', x: 500 }] }),
      crit: 'Two actions that fit the snowy scene, joined by « et puis », with no picture cards.', hint: { fr: 'Dans la neige, je…', en: 'Mime shivering or throwing snow.' } }),
    I('k5b', 5, 'party', { prompt: 'C’est la fête ! Qu’est-ce que tu fais ?', say: 'C’est la fête ! Qu’est-ce que tu fais ?', model: 'Je danse et puis je mange du gâteau.', alt: ['Je chante et puis je danse.', 'Je danse et puis je saute.'], show: sc('place', { people: [{ who: 'self', x: 500 }], items: [{ spec: 'ballon:rouge', x: 110, y: 110, w: 140 }, { spec: 'gateau', x: 700, y: 300, w: 180 }] }),
      crit: 'Two party actions with « et puis ».', hint: { fr: 'Il y a de la musique ! Je…', en: 'Hum party music.' } }),
    I('k5c', 5, 'role-swap', { prompt: 'Dis au chien deux choses à faire !', say: 'Voilà Biscuit, le chien. Dis-lui quoi faire !', model: 'Biscuit, saute et puis tourne !', alt: ['Assis et puis couché !', 'Cours et puis saute !'], show: sc('parc', { items: [{ spec: 'chien:marron', x: 370, y: 250, w: 260 }] }),
      crit: 'Gives the dog two commands joined by « et puis » (« Saute et puis tourne ! »). « Tu sautes et puis tu tournes » also fits.', hint: { fr: 'Biscuit, saute… et puis…', en: 'Make the dog card do whatever the child says.' } }),
    I('k5d', 5, 'reading', { prompt: 'Dans la cabane à histoires, qu’est-ce que tu fais ?', say: 'On est dans la cabane à histoires. Qu’est-ce que tu fais ?', model: 'Je lis et puis je dessine.', alt: ['Je lis et puis je dors.', 'Je dessine et puis je lis.'], show: sc('cabane', { people: [{ who: 'self', x: 520 }] }),
      crit: 'Two actions that fit the reading room, with « et puis ».', hint: { fr: 'Il y a des livres ! Je…', en: 'Point at the bookshelf.' } })
  ];

  // =========================== GRADE 1: « d’abord, puis, enfin » ===========================
  const G1 = [
    // ★ the tutor gives the directions; the child touches the clothes in that order (the doll gets dressed)
    I('g1-1a', 1, 'cold', { prompt: 'Lis. Touche les vêtements dans l’ordre.', line: true, say: 'D’abord, mets le pantalon. Puis, mets le pull. Enfin, mets le bonnet.', model: 'D’abord, mets le pantalon. Puis, mets le pull. Enfin, mets le bonnet.',
      order: ['pantalon:bleu', 'pull:rouge', 'bonnet:jaune'], show: { doll: true },
      crit: 'Touches the three clothes in the order heard (recognition of d’abord / puis / enfin).', hint: { fr: 'D’abord… le pantalon !', en: 'Repeat one direction at a time, stressing the linking word.' } }),
    I('g1-1b', 1, 'outing', { prompt: 'Lis. Touche les vêtements dans l’ordre.', line: true, say: 'D’abord, mets les chaussettes. Puis, mets les chaussures. Enfin, mets le chapeau.', model: 'D’abord, mets les chaussettes. Puis, mets les chaussures. Enfin, mets le chapeau.',
      order: ['chaussettes:blanc', 'chaussures:rouge', 'chapeau:vert'], show: { doll: true },
      crit: 'Touches socks, shoes, hat in that order.', hint: { fr: 'Qu’est-ce qu’on met d’abord ?', en: 'Ask « d’abord ? » before each tap.' } }),
    I('g1-1c', 1, 'snow', { prompt: 'Lis. Touche les vêtements dans l’ordre.', line: true, say: 'D’abord, mets le manteau. Puis, mets l’écharpe. Enfin, mets les gants.', model: 'D’abord, mets le manteau. Puis, mets l’écharpe. Enfin, mets les gants.',
      order: ['manteau:bleu', 'echarpe:jaune', 'gants:rouge'], show: { doll: true },
      crit: 'Touches coat, scarf, gloves in that order.', hint: { fr: 'Puis… l’écharpe !', en: 'Hold up one finger, two, three as you say each word.' } }),
    I('g1-1d', 1, 'summer', { prompt: 'Lis. Touche les vêtements dans l’ordre.', line: true, say: 'D’abord, mets le t-shirt. Puis, mets le short. Enfin, mets les sandales.', model: 'D’abord, mets le t-shirt. Puis, mets le short. Enfin, mets les sandales.',
      order: ['tshirt:vert', 'short:orange', 'sandales:marron'], show: { doll: true },
      crit: 'Touches T-shirt, shorts, sandals in that order.', hint: { fr: 'Enfin… les sandales !', en: 'Stress « enfin » = the last one.' } }),
    // ★★ the child gives the directions with a frame; the tutor dresses the doll exactly as told
    I('g1-2a', 2, 'cold', { prompt: 'Dis-moi comment habiller la poupée.', say: 'Dis-moi quoi faire. Je t’écoute !', frame: 'D’abord, mets ___. Puis, mets ___. Enfin, mets ___.', model: 'D’abord, mets les chaussettes. Puis, mets les bottes. Enfin, mets le manteau.',
      show: { doll: true, pics: ['chaussettes:rose', 'bottes:vert', 'manteau:rouge'], numbered: true, dress: true },
      crit: 'Says the three directions in the numbered order with d’abord / puis / enfin; you touch each card as you hear it.', hint: { fr: 'D’abord, mets les… ?', en: 'Point to card 1 and start the frame.' } }),
    I('g1-2b', 2, 'outing', { prompt: 'Dis-moi comment habiller la poupée.', say: 'Dis-moi quoi faire.', frame: 'D’abord, mets ___. Puis, mets ___. Enfin, mets ___.', model: 'D’abord, mets le t-shirt. Puis, mets le pantalon. Enfin, mets la casquette.',
      show: { doll: true, pics: ['tshirt:jaune', 'pantalon:violet', 'casquette:bleu'], numbered: true, dress: true },
      crit: 'Three directions in order with the linking words and the right article (le / la / les).', hint: { fr: 'Puis, mets le… ?', en: 'Wait on « puis »; let them name the item.' } }),
    I('g1-2c', 2, 'school', { prompt: 'Dis-moi comment habiller la poupée.', say: 'Dis-moi quoi faire.', frame: 'D’abord, mets ___. Puis, mets ___. Enfin, mets ___.', model: 'D’abord, mets la jupe. Puis, mets le pull. Enfin, mets les chaussures.',
      show: { doll: true, pics: ['jupe:bleu', 'pull:vert', 'chaussures:noir'], numbered: true, dress: true },
      crit: 'Three directions in order: « la jupe », « le pull », « les chaussures ».', hint: { fr: 'Enfin, mets les… ?', en: 'Tap card 3 as a cue.' } }),
    I('g1-2d', 2, 'beach', { prompt: 'Dis-moi comment habiller la poupée.', say: 'On va à la plage ! Dis-moi quoi faire.', frame: 'D’abord, mets ___. Puis, mets ___. Enfin, mets ___.', model: 'D’abord, mets le maillot de bain. Puis, mets les lunettes de soleil. Enfin, mets le chapeau.',
      show: { doll: true, pics: ['maillot:bleu', 'lunettes:noir', 'chapeau:jaune'], numbered: true, dress: true },
      crit: 'Three directions in order, including the two-word names (maillot de bain, lunettes de soleil).', hint: { fr: 'D’abord, mets le maillot de… ?', en: 'Give the first half of the long name.' } }),
    // ★★★ the child chooses and directs, no frame, no numbers
    I('g1-3a', 3, 'snow', { prompt: 'Habille la poupée pour la neige. Dis-moi quoi faire.', say: 'Il neige ! Dis-moi comment habiller la poupée.', model: 'D’abord, mets le manteau. Puis, mets le bonnet. Enfin, mets les bottes.',
      alt: ['D’abord, mets les gants. Puis, mets le manteau. Enfin, mets le bonnet.'], show: { doll: true, pics: ['manteau:rouge', 'bonnet:bleu', 'bottes:noir', 'gants:vert', 'short:jaune'], dress: true },
      crit: 'Chooses three things that fit the snow and directs you with d’abord / puis / enfin. Follow exactly: if the order is odd, do it anyway and let them notice.', hint: { fr: 'Qu’est-ce qu’on met pour la neige ?', en: 'If they pick the shorts, shiver.' } }),
    I('g1-3b', 3, 'beach', { prompt: 'Habille la poupée pour la plage. Dis-moi quoi faire.', say: 'On va à la plage ! Dis-moi quoi faire.', model: 'D’abord, mets le maillot de bain. Puis, mets le chapeau. Enfin, mets les sandales.',
      alt: ['D’abord, mets les lunettes de soleil. Puis, mets le maillot de bain. Enfin, mets les sandales.'], show: { doll: true, pics: ['maillot:rouge', 'lunettes:noir', 'sandales:jaune', 'chapeau:vert', 'pull:bleu'], dress: true },
      crit: 'Three beach things directed with the three linking words.', hint: { fr: 'Il fait chaud ! D’abord…', en: 'Fan yourself as a cue.' } }),
    I('g1-3c', 3, 'school', { prompt: 'Habille la poupée pour l’école. Dis-moi quoi faire.', say: 'C’est le matin. On va à l’école. Dis-moi quoi faire.', model: 'D’abord, mets le pantalon. Puis, mets le pull. Enfin, mets le sac à dos.',
      alt: ['D’abord, mets le pull. Puis, mets les chaussures. Enfin, mets le sac à dos.'], show: { doll: true, pics: ['pantalon:bleu', 'pull:vert', 'chaussures:rouge', 'sacados:orange', 'maillot:bleu'], dress: true },
      crit: 'Three school things directed with the three linking words.', hint: { fr: 'Pour l’école, d’abord…', en: 'Mime carrying a backpack.' } }),
    I('g1-3d', 3, 'party', { prompt: 'Habille la poupée pour la fête. Dis-moi quoi faire.', say: 'C’est la fête ! Dis-moi quoi faire.', model: 'D’abord, mets la robe. Puis, mets les chaussures. Enfin, mets le chapeau.',
      alt: ['D’abord, mets la chemise. Puis, mets le pantalon. Enfin, mets les chaussures.'], show: { doll: true, pics: ['robe:violet', 'chemise:blanc', 'pantalon:noir', 'chaussures:rouge', 'chapeau:jaune'], dress: true },
      crit: 'Three party clothes directed with the three linking words.', hint: { fr: 'Pour la fête, d’abord…', en: 'Hum party music.' } }),
    // ★★★★ the order changes, the weather changes, the tutor gets it wrong, a secret card
    I('g1-4a', 4, 'change', { prompt: 'Dis-moi quoi faire. Attention, ça change !', say: 'Dis-moi comment habiller la poupée.', model: 'D’abord, mets le bonnet. Puis, mets le pantalon. Enfin, mets le pull.',
      alt: ['D’abord, mets le bonnet. Puis, mets le pull. Enfin, mets le pantalon.'], show: { doll: true, pics: ['pantalon:bleu', 'pull:rouge', 'bonnet:jaune'], numbered: true, dress: true },
      reveal: { say: 'Change ! Le bonnet d’abord !', show: { pics: ['bonnet:jaune', 'pantalon:bleu', 'pull:rouge'], numbered: true } },
      crit: 'Gives the directions again starting with the hat, still with d’abord / puis / enfin.', hint: { fr: 'D’abord, mets le bonnet. Puis…', en: 'Take the doll\'s clothes off and start again.' } }),
    I('g1-4b', 4, 'weather', { prompt: 'Dis-moi quoi faire. Attention, ça change !', say: 'Dis-moi comment habiller la poupée.', model: 'D’abord, mets le t-shirt. Puis, mets le pantalon. Enfin, mets l’imperméable.',
      alt: ['D’abord, mets le pantalon. Puis, mets les chaussures. Enfin, mets l’imperméable.'], show: { doll: true, pics: ['tshirt:rouge', 'pantalon:bleu', 'chaussures:noir'], dress: true },
      reveal: { say: 'Oh ! Il pleut ! Il faut aussi l’imperméable.', show: { pics: ['impermeable:jaune'], wx: 'pluie' } },
      crit: 'Adds the raincoat as the last step with « enfin ».', hint: { fr: 'Il pleut… enfin, mets…', en: 'Hold up the raincoat card.' } }),
    I('g1-4c', 4, 'role-swap', { prompt: 'Écoute bien. C’est le bon ordre ?', say: 'À moi de dire ! (Say the reveal: socks after shoes.)', model: 'Non ! D’abord, mets les chaussettes. Puis, mets les chaussures.',
      alt: ['Non ! Les chaussettes d’abord !'], show: { doll: true, pics: ['chaussures:rouge', 'chaussettes:blanc', 'bonnet:vert'], dress: true },
      reveal: { say: 'D’abord, mets les chaussures. Puis, mets les chaussettes. Enfin, mets le bonnet.', show: { pics: ['chaussures:rouge', 'chaussettes:blanc'], numbered: true } },
      crit: 'Notices that socks go before shoes and corrects you with « d’abord… puis… ».', hint: { fr: 'Les chaussures, et puis les chaussettes ? Hmm…', en: 'Act confused putting socks over shoes.' } }),
    I('g1-4d', 4, 'secret', { prompt: 'Dis-moi quoi faire. Puis, écoute ma carte secrète.', say: 'Dis les deux premiers. J’ai une carte secrète pour la fin.', model: 'D’abord, mets le pull. Puis, mets le pantalon. Enfin, mets le chapeau.',
      show: { doll: true, pics: ['pull:vert', 'pantalon:noir', '?'], numbered: true, dress: true },
      reveal: { say: 'Ma carte secrète, c’est… le chapeau !', show: { pics: ['chapeau:violet'] } },
      crit: 'Retells all three with the secret card last, after « enfin ».', hint: { fr: 'Et enfin… ?', en: 'Let them ask « C’est quoi ? » before you reveal.' } }),
    // ★★★★★ the same words for a new job: a recipe, a route, a pet's meal, one's own morning
    I('g1-5a', 5, 'recipe', { prompt: 'Dis-moi comment faire une salade de fruits.', say: 'On fait une salade de fruits ! Dis-moi quoi faire.', model: 'D’abord, mets la banane dans le bol. Puis, mets la pomme. Enfin, mets les fraises.',
      alt: ['D’abord, coupe la pomme. Puis, coupe la banane. Enfin, mets les fraises.'], show: { pics: ['bol:jaune', 'banane', 'pomme', 'fraise#3'] },
      crit: 'Three steps with d’abord / puis / enfin in a new task (not clothes). Any order the child chooses is fine.', hint: { fr: 'D’abord, mets…', en: 'Pretend to drop each fruit into the bowl as told.' } }),
    I('g1-5b', 5, 'route', { prompt: 'Dis-moi comment aller au toboggan.', say: 'Je veux aller au toboggan. Dis-moi le chemin.', model: 'D’abord, va au banc. Puis, va à l’arbre. Enfin, va au toboggan.',
      alt: ['D’abord, va à l’arbre. Puis, va au banc. Enfin, va au toboggan.'], show: { pics: ['banc', 'arbre', 'toboggan'] },
      crit: 'Directs a route with the three words; get up and walk it exactly as told (« va au… », « va à l’… »).', hint: { fr: 'D’abord, va au…', en: 'Use three objects in the room as the bench, tree and slide.' } }),
    I('g1-5c', 5, 'recipe', { prompt: 'Dis-moi comment donner le repas au chien.', say: 'Biscuit a faim ! Dis-moi quoi faire.', model: 'D’abord, prends le bol. Puis, mets les croquettes. Enfin, donne le bol au chien.',
      alt: ['D’abord, prends les croquettes. Puis, mets-les dans le bol. Enfin, donne l’os.'], show: { pics: ['bol:bleu', 'croquettes', 'os', 'chien:marron'] },
      crit: 'Three steps for the dog\'s meal with d’abord / puis / enfin.', hint: { fr: 'D’abord, prends le…', en: 'Mime each step only after you hear it.' } }),
    I('g1-5d', 5, 'own', { prompt: 'Raconte ton matin.', say: 'Raconte-moi ton matin : d’abord, puis, enfin.', model: 'D’abord, je mange. Puis, je bois. Enfin, je marche jusqu’à l’école.',
      alt: ['D’abord, je bois. Puis, je mange. Enfin, je lis.'], show: { acts: ['manger', 'boire', 'marcher', 'lire'] },
      crit: 'Tells their own three steps with d’abord / puis / enfin (je + verb).', hint: { fr: 'Le matin, d’abord, je…', en: 'Ask about breakfast first.' } })
  ];

  // =========================== GRADE 2: « parce que, mais, donc » ===========================
  const G2 = [
    // ★ hear a reason, touch the picture that fits
    I('g2-1a', 1, 'explain', { prompt: 'Lis. Quelle image va avec la phrase ?', line: true, say: 'Sami prend son manteau parce qu’il fait froid.', model: 'Sami prend son manteau parce qu’il fait froid.',
      choose: { opts: [{ who: 'sami', wx: 'chaud' }, { who: 'sami', wx: 'froid' }], ans: 1 },
      crit: 'Touches the cold picture: the reason after « parce que ». Then ask « Pourquoi ? » and let them answer.', hint: { fr: 'Pourquoi un manteau ? Parce qu’il fait…', en: 'Shiver on « froid ».' } }),
    I('g2-1b', 1, 'explain', { prompt: 'Lis. Quelle image va avec la phrase ?', line: true, say: 'Inès prend son parapluie parce qu’il pleut.', model: 'Inès prend son parapluie parce qu’il pleut.',
      choose: { opts: [{ who: 'ines', wx: 'pluie' }, { who: 'ines', wx: 'soleil' }], ans: 0 },
      crit: 'Touches the rain picture.', hint: { fr: 'Un parapluie… parce qu’il…', en: 'Tap fingers like rain.' } }),
    I('g2-1c', 1, 'result', { prompt: 'Lis. Quelle image va avec la phrase ?', line: true, say: 'Il fait beau, donc Léo met son short.', model: 'Il fait beau, donc Léo met son short.',
      choose: { opts: [{ who: 'leo', pics: ['manteau:vert'] }, { who: 'leo', pics: ['short:bleu'] }], ans: 1 },
      crit: 'Touches the shorts: the result after « donc ».', hint: { fr: 'Il fait beau, donc… le short ou le manteau ?', en: 'Stress « donc » = so.' } }),
    I('g2-1d', 1, 'contrast', { prompt: 'Lis. Quelle image va avec la phrase ?', line: true, say: 'Mamie Jo veut nager, mais il neige.', model: 'Mamie Jo veut nager, mais il neige.',
      choose: { opts: [{ who: 'mamiejo', wx: 'neige' }, { who: 'mamiejo', wx: 'chaud' }], ans: 0 },
      crit: 'Touches the snow: « mais » brings the problem.', hint: { fr: 'Elle veut nager, mais… il neige !', en: 'Say « mais » with a sad face.' } }),
    // ★★ finish a reason, a result or a « mais »
    I('g2-2a', 2, 'explain', { prompt: 'Pourquoi ? Finis la phrase.', say: 'Pourquoi Sami prend son bonnet ?', frame: 'Sami prend son bonnet parce qu’___.', model: 'Sami prend son bonnet parce qu’il neige.', alt: ['Sami prend son bonnet parce qu’il fait froid.'], show: { who: 'sami', pics: ['bonnet:rouge'], wx: 'neige' },
      crit: 'Finishes with a reason that fits the picture (« il neige » or « il fait froid »).', hint: { fr: 'Regarde le ciel : il…', en: 'Point to the snow.' } }),
    I('g2-2b', 2, 'explain', { prompt: 'Pourquoi ? Finis la phrase.', say: 'Pourquoi Inès prend ses lunettes de soleil ?', frame: 'Inès prend ses lunettes de soleil parce qu’___.', model: 'Inès prend ses lunettes de soleil parce qu’il fait beau.', alt: ['… parce qu’il y a du soleil.', '… parce qu’il fait chaud.'], show: { who: 'ines', pics: ['lunettes:rose'], wx: 'soleil' },
      crit: 'Finishes with a fitting reason after « parce qu’ ».', hint: { fr: 'Il y a du…', en: 'Shade your eyes.' } }),
    I('g2-2c', 2, 'result', { prompt: 'Qu’est-ce que tu fais ? Finis la phrase.', say: 'Il pleut. Alors, qu’est-ce que tu fais ?', frame: 'Il pleut, donc ___.', model: 'Il pleut, donc je mets mes bottes.', alt: ['Il pleut, donc je prends mes bottes.', 'Il pleut, donc je reste à la maison.'], show: { wx: 'pluie', pics: ['bottes:jaune'] },
      crit: 'Gives a result after « donc » that follows from the rain.', hint: { fr: 'Il pleut, donc je mets mes…', en: 'Point to the boots.' } }),
    I('g2-2d', 2, 'contrast', { prompt: 'Il y a un problème ! Finis la phrase.', say: 'Je veux nager… mais ?', frame: 'Je veux nager, mais ___.', model: 'Je veux nager, mais il fait froid.', alt: ['Je veux nager, mais il neige.', 'Je veux nager, mais l’eau est froide.'], show: { pics: ['maillot:bleu'], wx: 'froid' },
      crit: 'Names the problem after « mais ».', hint: { fr: 'Brrr ! Il fait…', en: 'Shiver.' } }),
    // ★★★ choose and explain: any plausible choice with a fitting reason
    I('g2-3a', 3, 'rain', { prompt: 'Que prends-tu ? Pourquoi ?', say: 'Que prends-tu ? Pourquoi ?', model: 'Je prends le parapluie parce qu’il pleut.', alt: ['Il pleut, donc je prends le parapluie.'], show: { wx: 'pluie', pics: ['parapluie:rouge', 'lunettes:noir'] },
      crit: 'Makes a choice and gives a reason with « parce que » (or a result with « donc »). Any plausible choice counts if the reason fits.', hint: { fr: 'Regarde le temps. Il…', en: 'Ask « Pourquoi ? » after the choice.' } }),
    I('g2-3b', 3, 'snow', { prompt: 'Que prends-tu ? Pourquoi ?', say: 'Que prends-tu ? Pourquoi ?', model: 'Je prends les gants parce qu’il neige.', alt: ['Il fait froid, donc je prends les gants.'], show: { wx: 'neige', pics: ['gants:vert', 'sandales:jaune'] },
      crit: 'A choice and a fitting reason (« parce qu’il neige / il fait froid »).', hint: { fr: 'Il neige… je prends les…', en: 'Rub your hands.' } }),
    I('g2-3c', 3, 'heat', { prompt: 'Que prends-tu ? Pourquoi ?', say: 'Que prends-tu ? Pourquoi ?', model: 'Je prends la casquette parce qu’il fait chaud.', alt: ['Il fait chaud, donc je prends la casquette.', 'Je prends la casquette parce qu’il y a du soleil.'], show: { wx: 'chaud', pics: ['casquette:rouge', 'echarpe:bleu'] },
      crit: 'A choice and a fitting reason.', hint: { fr: 'Il fait chaud…', en: 'Fan yourself.' } }),
    I('g2-3d', 3, 'picnic', { prompt: 'Pour le pique-nique, que prends-tu ? Pourquoi ?', say: 'On fait un pique-nique ! Que prends-tu ? Pourquoi ?', model: 'Je prends la pomme parce que c’est bon pour la santé.', alt: ['Je prends le gâteau parce que c’est la fête.', 'Je prends les deux parce que j’ai faim !'], show: { pics: ['pomme', 'gateau', 'panier'] },
      crit: 'Any choice with a reason that makes sense (taste, health, hunger, the occasion).', hint: { fr: 'Tu aimes la pomme ? Pourquoi ?', en: 'Accept a personal reason (« parce que j’aime… »).' } }),
    // ★★★★ the weather changes or the tutor chooses badly: revise and explain without a frame
    I('g2-4a', 4, 'info-gap', { prompt: 'Que prends-tu ? Pourquoi ? Attention, ça change !', say: 'Que prends-tu ? Pourquoi ?', model: 'Maintenant, je prends les lunettes de soleil parce qu’il fait beau.', alt: ['Il fait beau, donc je prends les lunettes de soleil.'], show: { wx: 'pluie', pics: ['parapluie:bleu', 'lunettes:rose'] },
      reveal: { say: 'Maintenant, il fait beau !', show: { wx: 'soleil' } },
      crit: 'Changes the choice after the new weather and explains it with « parce que » or « donc », without a frame.', hint: { fr: 'Il fait beau… alors ?', en: 'Swap the weather card.' } }),
    I('g2-4b', 4, 'info-gap', { prompt: 'Que prends-tu ? Pourquoi ? Attention, ça change !', say: 'Que prends-tu ? Pourquoi ?', model: 'Maintenant, je prends le t-shirt parce qu’il fait chaud.', alt: ['Il fait chaud, donc je prends le t-shirt.'], show: { wx: 'froid', pics: ['manteau:rouge', 'tshirt:jaune'] },
      reveal: { say: 'Maintenant, il fait chaud !', show: { wx: 'chaud' } },
      crit: 'Revises the choice for the heat and explains it.', hint: { fr: 'Il fait chaud, donc…', en: 'Fan yourself.' } }),
    I('g2-4c', 4, 'info-gap', { prompt: 'Que prends-tu ? Pourquoi ? Attention, ça change !', say: 'Que prends-tu ? Pourquoi ?', model: 'Il neige, donc je prends les bottes.', alt: ['Maintenant, je prends les bottes parce qu’il neige.'], show: { wx: 'soleil', pics: ['short:vert', 'bottes:noir'] },
      reveal: { say: 'Oh ! Il neige !', show: { wx: 'neige' } },
      crit: 'Revises for the snow with « donc » or « parce que ».', hint: { fr: 'Il neige, donc…', en: 'Shiver.' } }),
    I('g2-4d', 4, 'role-swap', { prompt: 'Écoute mon choix. C’est une bonne idée ?', say: 'À moi de choisir ! (Say the reveal.)', model: 'Non ! Prends le parapluie parce qu’il pleut.', alt: ['Mais il pleut ! Prends ton parapluie.', 'Il pleut, donc prends le parapluie !'], show: { wx: 'pluie', pics: ['lunettes:noir', 'parapluie:rouge'] },
      reveal: { say: 'Il pleut, mais je prends mes lunettes de soleil !', show: { pics: ['lunettes:noir'] } },
      crit: 'Disagrees and explains with « parce que », « mais » or « donc »: your choice does not fit the rain.', hint: { fr: 'C’est une bonne idée ? Pourquoi ?', en: 'Put the sunglasses on with confidence.' } }),
    // ★★★★★ explain a decision somewhere new
    I('g2-5a', 5, 'shelter', { prompt: 'Le chien a froid. Que fais-tu ? Pourquoi ?', say: 'Oh, le chien a froid ! Que fais-tu ?', model: 'Je donne la couverture au chien parce qu’il a froid.', alt: ['Le chien a froid, donc je lui donne une couverture.'], show: sc('refuge', { items: [{ spec: 'chien:marron', x: 250, y: 280, w: 230 }, { spec: 'couverture:rouge', x: 560, y: 320, w: 180 }] }),
      crit: 'Explains a decision in a new place with « parce que » or « donc », without a frame.', hint: { fr: 'Il a froid, donc…', en: 'Point to the blanket only if needed.' } }),
    I('g2-5b', 5, 'party', { prompt: 'C’est la fête, mais il n’y a plus de gâteau ! Que fais-tu ?', say: 'Oh non ! Il n’y a plus de gâteau ! Que fais-tu ?', model: 'J’achète un gâteau parce que c’est la fête.', alt: ['Je fais un gâteau avec Mamie Jo, donc on a un gâteau.', 'On mange des fruits, mais c’est moins bon !'], show: sc('place', { items: [{ spec: 'ballon:rouge', x: 110, y: 110, w: 140 }, { spec: 'assiette', x: 600, y: 380, w: 150 }] }),
      crit: 'A plan and its reason or result (parce que / donc / mais).', hint: { fr: 'Qu’est-ce que tu fais ? Pourquoi ?', en: 'Accept any workable plan.' } }),
    I('g2-5c', 5, 'market', { prompt: 'Tu as deux euros, mais le gâteau coûte trois euros. Que fais-tu ?', say: 'Tu as deux euros. Le gâteau coûte trois euros. Que fais-tu ?', model: 'Je prends des pommes parce que le gâteau coûte trop cher.', alt: ['Je demande un euro à Mamie Jo, donc je peux acheter le gâteau.'], show: sc('marche', { items: [{ spec: 'gateau', x: 280, y: 290, w: 180 }, { spec: 'pomme#3', x: 540, y: 330, w: 200 }] }),
      crit: 'Explains a decision about money with « parce que », « mais » or « donc ».', hint: { fr: 'Deux euros, c’est assez ?', en: 'Use real or toy coins.' } }),
    I('g2-5d', 5, 'park', { prompt: 'Le ballon est dans l’arbre ! Que fais-tu ? Pourquoi ?', say: 'Oh ! Le ballon est dans l’arbre ! Que fais-tu ?', model: 'Je demande de l’aide parce que l’arbre est trop haut.', alt: ['J’appelle Monsieur Paul, donc il prend le ballon.', 'Je saute, mais l’arbre est trop haut !'], show: sc('parc', { items: [{ spec: 'ballon:rouge', x: 160, y: 100, w: 130 }] }),
      crit: 'A plan with a reason or a result, in a new place.', hint: { fr: 'Le ballon est haut… alors ?', en: 'Ask a follow-up: « Et si personne n’est là ? »' } })
  ];

  // =========================== GRADE 3: « pendant que, pourtant, finalement » ===========================
  const G3 = [
    // ★ hear a short scene, touch the picture that shows it
    I('g3-1a', 1, 'same-time', { prompt: 'Lis. Quelle image va avec l’histoire ?', line: true, say: 'Pendant que Sami lit, le chat dort.', model: 'Pendant que Sami lit, le chat dort.',
      choose: { opts: [{ acts: ['lire', 'dormir'], join: 'puis' }, { acts: ['lire', 'dormir'], join: 'avec' }], ans: 1 },
      crit: 'Touches « at the same time » (+) rather than « one after the other » (→): the meaning of « pendant que ».', hint: { fr: 'En même temps ? Ou l’un après l’autre ?', en: '+ = at the same time; → = then.' } }),
    I('g3-1b', 1, 'contrast', { prompt: 'Lis. Quelle image va avec l’histoire ?', line: true, say: 'Il pleut. Pourtant, Inès sort sans parapluie.', model: 'Il pleut. Pourtant, Inès sort sans parapluie.',
      choose: { opts: [{ who: 'ines', wx: 'pluie', pics: ['parapluie:rouge'] }, { who: 'ines', wx: 'pluie' }], ans: 1 },
      crit: 'Touches Inès with NO umbrella: « pourtant » brings the surprise.', hint: { fr: 'Pourtant… c’est une surprise !', en: '« Pourtant » = and yet.' } }),
    I('g3-1c', 1, 'ending', { prompt: 'Lis. Quelle image va avec l’histoire ?', line: true, say: 'Le chien cherche son os partout. Finalement, il le trouve sous la chaise.', model: 'Finalement, il le trouve sous la chaise.',
      choose: { opts: [{ pics: [place('os', 'sur', 'table')] }, { pics: [place('os', 'sous', 'chaise')] }], ans: 1 },
      crit: 'Touches the bone under the chair: what happens « finalement ».', hint: { fr: 'Finalement, où est l’os ?', en: '« Finalement » = in the end.' } }),
    I('g3-1d', 1, 'contrast', { prompt: 'Lis. Quelle image va avec l’histoire ?', line: true, say: 'Le marché ferme bientôt. Pourtant, Monsieur Karim a encore beaucoup de pommes.', model: 'Pourtant, Monsieur Karim a encore beaucoup de pommes.',
      choose: { opts: [{ who: 'karim', pics: ['panier'] }, { who: 'karim', pics: ['pomme#6'] }], ans: 1 },
      crit: 'Touches the many apples: the surprise after « pourtant ».', hint: { fr: 'Il a encore beaucoup de… ?', en: 'Count a few apples together.' } }),
    // ★★ complete the scene with a frame
    I('g3-2a', 2, 'retell', { prompt: 'Raconte avec la phrase.', say: 'Regarde les images. Raconte avec la phrase.', frame: 'Pendant que Sami lit, le chat ___. Finalement, ___.', model: 'Pendant que Sami lit, le chat saute sur la table. Finalement, la fleur tombe.',
      alt: ['Pendant que Sami lit, le chat joue sur la table. Finalement, le pot de fleurs tombe.'], show: { strip: [{ who: 'sami', acts: ['lire'] }, { pics: ['chat:gris', 'table'] }, { pics: ['fleur:rouge'] }] },
      crit: 'Fills both blanks so that « pendant que » = same time and « finalement » = the end.', hint: { fr: 'Le chat… sur la table !', en: 'Point to picture 2, then 3.' } }),
    I('g3-2b', 2, 'contrast', { prompt: 'Raconte avec la phrase.', say: 'Regarde Léo. C’est bizarre !', frame: 'Il fait froid. Pourtant, ___.', model: 'Il fait froid. Pourtant, Léo porte un short.', alt: ['Il fait froid. Pourtant, Léo met son short.'], show: { strip: [{ wx: 'froid' }, { who: 'leo', pics: ['short:orange'] }] },
      crit: 'Completes the contrast after « pourtant ».', hint: { fr: 'Il fait froid… et Léo porte… ?', en: 'Mime surprise.' } }),
    I('g3-2c', 2, 'retell', { prompt: 'Raconte avec la phrase.', say: 'Inès cherche son écharpe. Où est-elle ?', frame: 'Inès cherche son écharpe partout. ___, elle la trouve ___.', model: 'Inès cherche son écharpe partout. Finalement, elle la trouve dans le panier.', show: { strip: [{ who: 'ines', pics: ['echarpe:rouge'] }, { pics: [place('echarpe', 'dans', 'panier')] }] },
      crit: 'Supplies « Finalement » and the place (« dans le panier »).', hint: { fr: 'À la fin… finalement !', en: 'Point to the basket.' } }),
    I('g3-2d', 2, 'retell', { prompt: 'Raconte avec la phrase.', say: 'Mamie Jo et Sami travaillent en même temps.', frame: 'Pendant que ___, ___.', model: 'Pendant que Mamie Jo fait le gâteau, Sami met la table.', alt: ['Pendant que Sami met la table, Mamie Jo fait le gâteau.'], show: { strip: [{ who: 'mamiejo', pics: ['gateau'] }, { who: 'sami', pics: ['assiette'] }], join: 'avec' },
      crit: 'Builds a full « pendant que » sentence: two things at the same time, each with its own verb.', hint: { fr: 'Pendant que Mamie Jo…, Sami…', en: 'Give the two subjects; let them find the verbs.' } }),
    // ★★★ retell three pictures alone, with at least two linking words
    I('g3-3a', 3, 'picnic', { prompt: 'Raconte l’histoire avec pendant que, pourtant ou finalement.', say: 'Raconte-moi l’histoire du pique-nique.', model: 'Pendant que la famille mange au parc, il commence à pleuvoir. Pourtant, tout le monde rit. Finalement, ils mangent le gâteau à la maison.',
      show: { strip: [{ pics: ['panier', 'pomme'] }, { wx: 'pluie' }, { pics: ['gateau'] }] },
      crit: 'Retells the three pictures in order with at least two of the three linking words, each used with its meaning.', hint: { fr: 'Au début… pendant que… finalement…', en: 'Point to each picture in turn; don\'t give words.' } }),
    I('g3-3b', 3, 'pet', { prompt: 'Raconte l’histoire avec pendant que, pourtant ou finalement.', say: 'Raconte-moi l’histoire du lapin.', model: 'Pendant que Léo nettoie la cage, le lapin sort. Léo le cherche partout. Finalement, il le trouve sous le banc.',
      show: { strip: [{ who: 'leo', pics: ['boite:bleu'] }, { pics: ['lapin:blanc'] }, { pics: [{ scene: { bg: 'parc', landmarks: [{ id: 'L0', t: 'banc', c: 'vert', x: 500 }], objects: [{ id: 'o', spec: { t: 'lapin', c: 'blanc' }, pos: 'sous', land: 'L0' }] } }] }] },
      crit: 'Retells in order with at least two linking words; « finalement » for where the rabbit is found.', hint: { fr: 'Où est le lapin à la fin ?', en: 'Point to the last picture.' } }),
    I('g3-3c', 3, 'market', { prompt: 'Raconte l’histoire avec pendant que, pourtant ou finalement.', say: 'Raconte-moi l’histoire du marché.', model: 'Pendant que Monsieur Karim vend des carottes, des pommes tombent. Pourtant, il ne les voit pas. Finalement, des enfants les ramassent.',
      show: { strip: [{ who: 'karim', pics: ['carotte#3'] }, { pics: ['pomme#3'] }, { pics: ['panier'] }] },
      crit: 'Retells with at least two linking words, keeping the surprise (« pourtant, il ne les voit pas »).', hint: { fr: 'Les pommes tombent… pourtant ?', en: 'Ask « Il les voit ? » as a cue.' } }),
    I('g3-3d', 3, 'party', { prompt: 'Raconte l’histoire avec pendant que, pourtant ou finalement.', say: 'Raconte-moi l’histoire des ballons.', model: 'Pendant qu’Inès décore la place, le vent souffle fort. Pourtant, elle continue. Finalement, un ballon s’envole.',
      show: { strip: [{ who: 'ines', pics: ['ballon:rouge'] }, { wx: 'frais' }, { pics: ['ballon:rouge'] }] },
      crit: 'Retells with at least two linking words (note « pendant qu’ » before a vowel).', hint: { fr: 'Le vent souffle… pourtant…', en: 'Blow like the wind.' } }),
    // ★★★★ the tutor changes one fact: the child explains the new ending
    I('g3-4a', 4, 'weather', { prompt: 'Raconte. Puis écoute : quelque chose change !', say: 'Raconte le pique-nique. (Then the reveal.)', model: 'S’il fait beau, ils restent au parc. Finalement, ils mangent le gâteau au parc.',
      alt: ['Il fait beau, donc ils restent au parc. Finalement, ils mangent le gâteau dehors.'], show: { strip: [{ pics: ['panier', 'pomme'] }, { wx: 'pluie' }, { pics: ['gateau'] }] },
      reveal: { say: 'Et s’il fait beau ? Raconte la fin.', show: { wx: 'soleil' } },
      crit: 'Explains how the one changed fact changes the ending (cause → new result), with « finalement » or « donc ».', hint: { fr: 'Il fait beau… alors, à la fin ?', en: 'Swap the rain picture for the sun.' } }),
    I('g3-4b', 4, 'pet', { prompt: 'Raconte. Puis écoute : quelque chose change !', say: 'Raconte l’histoire du lapin. (Then the reveal.)', model: 'Si la porte est fermée, le lapin reste dans la cage. Finalement, Léo n’a pas besoin de le chercher.',
      show: { strip: [{ who: 'leo', pics: ['boite:bleu'] }, { pics: ['lapin:blanc'] }, { pics: ['banc'] }] },
      reveal: { say: 'Et si la porte de la cage est fermée ?', show: { pics: ['boite:bleu'] } },
      crit: 'Changes the ending to follow from the closed door and says why.', hint: { fr: 'La porte est fermée… le lapin peut sortir ?', en: 'Close a box lid as you say it.' } }),
    I('g3-4c', 4, 'market', { prompt: 'Raconte. Puis écoute : quelque chose change !', say: 'Raconte l’histoire du marché. (Then the reveal.)', model: 'S’il voit les pommes, il les ramasse tout de suite. Finalement, les enfants n’ont rien à ramasser.',
      show: { strip: [{ who: 'karim', pics: ['carotte#3'] }, { pics: ['pomme#3'] }, { pics: ['panier'] }] },
      reveal: { say: 'Et si Monsieur Karim voit les pommes ?', show: { who: 'karim' } },
      crit: 'Explains the new ending; « pourtant » no longer fits, and noticing that is a bonus.', hint: { fr: 'Il voit les pommes, donc…', en: 'Ask « Et les enfants ? »' } }),
    I('g3-4d', 4, 'party', { prompt: 'Raconte. Puis écoute : quelque chose change !', say: 'Raconte l’histoire des ballons. (Then the reveal.)', model: 'Le vent souffle. Pourtant, aucun ballon ne s’envole, parce qu’Inès les attache. Finalement, la place est très belle.',
      show: { strip: [{ who: 'ines', pics: ['ballon:rouge'] }, { wx: 'frais' }, { pics: ['ballon:rouge'] }] },
      reveal: { say: 'Et si Inès attache bien les ballons ?', show: { pics: ['ruban:rouge'] } },
      crit: 'Uses « pourtant » for the new surprise (wind, yet no balloon flies away) and gives a new « finalement ».', hint: { fr: 'Le vent souffle… pourtant…', en: 'Tie a string round your finger.' } }),
    // ★★★★★ tell a new scene, then answer an unscripted follow-up
    I('g3-5a', 5, 'own', { prompt: 'Raconte ton matin avec pendant que, pourtant et finalement.', say: 'Raconte-moi ton matin. Puis je te pose une question.', model: 'Pendant que je mange, ma sœur se brosse les dents. Pourtant, on est en retard. Finalement, on court à l’école.',
      alt: ['Pendant que je m’habille, mon père fait le petit-déjeuner. Finalement, on part à l’école.'], show: { acts: ['manger', 'boire', 'courir'] },
      crit: 'Tells a new short scene with all three linking words used correctly, then answers your unscripted follow-up (e.g. « Pourquoi ? »).', hint: { fr: 'Le matin, pendant que tu manges, qui… ?', en: 'Follow up with a real question about their answer.' } }),
    I('g3-5b', 5, 'transfer', { prompt: 'Raconte une journée de neige.', say: 'Il neige ! Raconte-moi ta journée.', model: 'Pendant que je fais un bonhomme de neige, mon ami lance des boules de neige. Pourtant, je n’ai pas froid. Finalement, on boit un chocolat chaud.',
      show: sc('place', { weather: 'neige', items: [{ spec: 'bonhomme', x: 380, y: 220, w: 240 }] }),
      crit: 'All three linking words in a new scene, then an answer to your follow-up.', hint: { fr: 'Pendant que tu joues dans la neige…', en: 'Follow up: « Et ensuite ? »' } }),
    I('g3-5c', 5, 'transfer', { prompt: 'Tu perds un gant au parc. Raconte comment tu le retrouves.', say: 'Oh non, tu perds un gant au parc ! Raconte.', model: 'Pendant que je joue sur le toboggan, je perds mon gant. Je cherche sous le banc ; pourtant, il n’est pas là. Finalement, je le trouve dans ma poche !',
      show: sc('parc', { items: [{ spec: 'toboggan', x: 600, y: 200, w: 290 }, { spec: 'gants:rouge', x: 200, y: 370, w: 110 }] }),
      crit: 'A short problem-and-solution story with the three linking words, then an answer to your follow-up.', hint: { fr: 'Où cherches-tu d’abord ?', en: 'Follow up: « Comment le sais-tu ? »' } }),
    I('g3-5d', 5, 'transfer', { prompt: 'Raconte la fête de la lune.', say: 'C’est la fête de la lune sur la place. Raconte.', model: 'Pendant que les enfants chantent, Mamie Jo allume les lanternes. Pourtant, il y a du vent. Finalement, la lune en papier brille sur la place.',
      show: sc('place', { items: [{ spec: 'bougie:jaune', x: 260, y: 300, w: 140 }, { spec: 'guirlande:rouge', x: 450, y: 80, w: 300 }] }),
      crit: 'All three linking words in a new scene, then an answer to your follow-up.', hint: { fr: 'Pendant que les enfants…', en: 'Follow up: « Qu’est-ce que tu préfères ? Pourquoi ? »' } })
  ];

  P.add({
    id: 'suite', title: 'Raconte la suite', skill: 'parole',
    goal: 'Tell what happens next with the linking words of the grade (K et puis · G1 d’abord, puis, enfin · G2 parce que, mais, donc · G3 pendant que, pourtant, finalement). One prompt at a time; your mark decides the next one.',
    tutorFr: 'Qu’est-ce qui se passe ensuite ?',
    tutorEn: 'Read « Say » aloud (act it out at K). The child answers; mark Independent / With help / Try again in the drawer. Two independent answers on different prompts move to the next ★. The sample answers are examples: any answer that meets the criterion counts.',
    words: { 0: ['et puis'], 1: ['d’abord', 'puis', 'enfin'], 2: ['parce que', 'mais', 'donc'], 3: ['pendant que', 'pourtant', 'finalement'] },
    grades: { 0: K, 1: G1, 2: G2, 3: G3 }
  });
})(typeof window !== 'undefined' ? window : globalThis);
