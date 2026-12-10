/* Offline cache: after the first visit over http(s), the whole app works without internet. */
const CACHE = 'petit-quartier-v39';
const FILES = [
  'js/boot.js',
  './', 'index.html', 'css/app.css', 'manifest.webmanifest', 'icon.svg',
  'fonts/andika-latin-400-normal.woff2', 'fonts/andika-latin-700-normal.woff2',
  'js/core/util.js', 'js/core/french.js', 'js/core/phonics.js', 'js/core/store.js', 'js/core/conjugate.js',
  'js/art/core.js', 'js/art/people.js', 'js/art/animals.js', 'js/art/things.js', 'js/art/scenes.js', 'js/art/homes.js', 'js/art/icons.js',
  'js/engine/generators.js', 'js/engine/reading.js', 'js/engine/curriculum.js', 'js/activities/reading.js', 'js/ui/wordcard.js',
  'content/gloss-kids.js', 'content/voyelles.js', 'content/reading-bank.js', 'content/reading-g3.js',
  'js/activities/core.js', 'js/activities/basic.js', 'js/activities/manip.js', 'js/activities/create.js',
  'js/ui/lesson.js', 'js/ui/app.js', 'js/ui/tutor.js', 'js/ui/atelier.js',
  'content/lexicon.js', 'content/tycoon.js', 'js/engine/progress.js', 'js/engine/skills.js', 'js/engine/review.js', 'js/ui/progress.js', 'js/ui/recap.js', 'js/ui/parent.js', 'content/phonics-overrides.js', 'content/characters.js', 'content/extras.js', 'content/grammar-atelier.js', 'js/core/gloss.js', 'js/engine/adult.js', 'js/activities/adult.js', 'js/ui/parcours.js', 'content/adult/glossary.js', 'content/adult/a-levels.js', 'content/adult/b-levels.js', 'content/adult/c-levels.js', 'content/lessons/u7-on-parle.js', 'content/dire.js', 'js/engine/dire.js', 'js/ui/dire.js', 'js/engine/race.js', 'js/ui/course.js', 'js/core/version.js', 'js/core/sounds.js', 'js/core/blocks.js', 'content/phonics-sounds.js', 'js/activities/story.js', 'js/engine/math.js', 'js/engine/math-units.js', 'js/activities/math.js', 'js/activities/math-draw.js', 'content/lessons/u8-lune.js', 'content/quests.js', 'content/expression.js', 'content/continuity.js', 'content/seasonal.js', 'content/recall.js', 'js/activities/expression.js', 'js/art/actions.js', 'js/engine/parler.js', 'js/activities/parler.js', 'content/parler.js', 'content/parler-cherche.js', 'content/parler-situation.js', 'content/parler-map.js', 'js/activities/rigolo.js', 'content/rigolo.js',
  'content/lessons/u1-boutique.js', 'content/lessons/u2-refuge.js', 'content/lessons/u3-marche.js',
  'content/lessons/u4-sortir.js', 'content/lessons/u5-parc.js', 'content/lessons/u6-fete.js'
];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// Network first (so edits to lessons show up), cache as fallback when offline.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;   // only the app's own files
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
