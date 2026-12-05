/* CHARACTERS of the neighbourhood. `self` is replaced by the active student's avatar. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  ARA.characters = {
    lila: { name: 'Madame Lila', role: 'la boutique', skin: '#c68c5a', hair: 'bun', hairColor: '#1b1b1b', glasses: '#8a3fd1', outfit: ['chemise:turquoise', 'jupe:violet', 'chaussures:noir'] },
    leo: { name: 'Léo', role: 'le refuge', skin: '#f1c9a5', hair: 'short', hairColor: '#1b1b1b', outfit: ['chemise:vert', 'pantalon:marron', 'bottes:noir'] },
    karim: { name: 'Monsieur Karim', role: 'le marché', skin: '#b07a4f', hair: 'short', hairColor: '#2a1a10', mustache: '#2a1a10', outfit: ['pull:rouge', 'pantalon:bleu_fonce', 'chaussures:marron'] },
    ines: { name: 'Inès', role: 'une amie', skin: '#d9a07a', hair: 'hijab', hairColor: '#ff7eb9', outfit: ['pull:jaune', 'pantalon:bleu', 'chaussures:blanc'] },
    sami: { name: 'Sami', role: 'un ami', skin: '#a8683f', hair: 'curly', hairColor: '#3b2416', outfit: ['tshirt:orange', 'short:bleu', 'chaussures:rouge'] },
    paul: { name: 'Monsieur Paul', role: 'le parc', skin: '#4a2c1a', hair: 'bald', hairColor: '#d5d5d5', beard: '#e0e0e0', outfit: ['chemise:vert_fonce', 'pantalon:marron', 'bottes:marron'] },
    lina: { name: 'Lina', role: 'le spectacle du quartier', skin: '#8d5a3b', hair: 'braids', hairColor: '#1b1b1b', outfit: ['tshirt:jaune', 'jupe:bleu', 'chaussures:rouge'] },
    mamiejo: { name: 'Mamie Jo', role: 'la cabane à histoires', skin: '#f3d3bd', hair: 'bob', hairColor: '#cfd3d6', glasses: '#1f5fd6', pose: 'seated', outfit: ['pull:rose', 'pantalon:violet', 'chaussures:bleu'] }
  };
  // Recurring animal friends (the same rabbit returns across units)
  ARA.pets = {
    pompon: { name: 'Pompon', spec: 'lapin:blanc+ruban:bleu', owner: 'ines' },
    moustache: { name: 'Moustache', spec: 'chat:noir+collier:rouge', owner: 'paul' },
    biscuit: { name: 'Biscuit', spec: 'chien:marron+collier:vert', owner: 'sami' },
    plume: { name: 'Plume', spec: 'oiseau:jaune', owner: 'mamiejo' },
    noisette: { name: 'Noisette', spec: 'ecureuil', owner: 'paul' }
  };
  // Avatar choices for student profiles
  ARA.avatarOptions = {
    skin: ['#4a2c1a', '#6b4226', '#8d5a3b', '#a8683f', '#c68c5a', '#d9a07a', '#f1c9a5', '#f3d3bd'],
    hair: ['puffs', 'curly', 'braids', 'locs', 'bun', 'short', 'bob', 'ponytail', 'long', 'hijab', 'bald'],
    hairColor: ['#1b1b1b', '#3b2416', '#7a4a24', '#b5651d', '#e0b84a', '#cfd3d6', '#ff7eb9', '#8a3fd1'],
    roles: [
      { id: 'exploratrice', f: 'exploratrice', m: 'explorateur', en: 'explorer' },
      { id: 'commercante', f: 'commerçante', m: 'commerçant', en: 'shopkeeper' },
      { id: 'styliste', f: 'styliste', m: 'styliste', en: 'designer' },
      { id: 'soigneuse', f: 'soigneuse', m: 'soigneur', en: 'animal caretaker' }
    ]
  };
  // Template for new profiles (the name is always typed by the tutor)
  ARA.defaultStudent = {
    name: '', grade: 'K', form: 'f', role: 'exploratrice',
    avatar: { skin: '#6b4226', hair: 'puffs', hairColor: '#1b1b1b', outfit: ['tshirt:jaune', 'jupe:violet', 'chaussures:blanc'] }
  };
})(typeof window !== 'undefined' ? window : globalThis);
