/* PHONICS OVERRIDES — edit when a word needs special handling.
   syll: written syllable chunks separated by "·"
   silent: zero-based indexes of silent letters in the lowercase word
   verbs3pl: plural verb forms whose final "-ent" is silent (ils portent). */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  ARA.phonicsOverrides = {
    syll: {
      't-shirt': 't-shirt', "aujourd'hui": "au·jour·d'hui", 'lion': 'li·on', 'piano': 'pi·a·no', 'ours': 'ours',
      'violet': 'vi·o·let', 'violette': 'vi·o·let·te', 'violets': 'vi·o·lets', 'violettes': 'vi·o·let·tes'
    },
    silent: {},
    verbs3pl: ['portent', 'mangent', 'dansent', 'cherchent', 'jouent', 'aiment', 'dorment', 'courent', 'sautent',
      'regardent', 'arrivent', 'chantent', 'attendent', 'préfèrent', 'mettent', 'montent', 'rentrent', 'nagent',
      'volent', 'grimpent', 'marchent', 'habitent', 'cachent', 'trouvent', 'rangent', 'décorent', 'préparent',
      'apportent', 'donnent', 'comptent', 'veulent', 'peuvent', 'boivent', 'viennent', 'prennent', 'mélangent',
      'partagent', 'applaudissent', 'rient', 'crient', 'sourient', 'lisent', 'écrivent', 'dessinent', 'aident',
      'pleurent', 'attrapent', 'tombent', 'restent', 'passent', 'entrent', 'sortent', 'brillent', 'tirent', 'coûtent',
      'découvrent', 'ressemblent', 'descendent', 'répondent', 'vendent', 'demandent', 'soufflent', 'flottent', 'repartent', 'accrochent', 'aboient', 'applaudissent']
  };
})(typeof window !== 'undefined' ? window : globalThis);
