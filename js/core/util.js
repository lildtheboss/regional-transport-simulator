/* Le petit monde d'Ara — shared helpers.
   Every script attaches to the single global namespace `ARA`.
   Classic scripts (no modules) so index.html also works from file:// */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const U = ARA.util = {};

  // Seeded random generator (mulberry32) so a round can be rebuilt exactly after a refresh.
  U.rng = function (seed) {
    let a = (seed >>> 0) || 1;
    const r = function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    r.int = (min, max) => min + Math.floor(r() * (max - min + 1));
    r.pick = (arr) => arr[Math.floor(r() * arr.length)];
    r.shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    r.sample = (arr, n) => r.shuffle(arr).slice(0, n);
    return r;
  };
  U.hash = function (str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };
  U.uid = (p) => (p || 'id') + '-' + Date.now().toString(36) + '-' + Math.floor(Math.random() * 1e6).toString(36);
  U.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  };
  U.clone = (o) => JSON.parse(JSON.stringify(o));
  U.today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  U.fmtDate = (iso) => { try { return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }); } catch (e) { return iso; } };
  U.$ = (sel, rootEl) => (rootEl || document).querySelector(sel);
  U.$$ = (sel, rootEl) => Array.from((rootEl || document).querySelectorAll(sel));
  U.h = function (html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  U.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  U.uniq = (arr) => Array.from(new Set(arr));
  U.byId = (arr) => { const m = {}; arr.forEach(x => { m[x.id] = x; }); return m; };
  U.pickBand = function (obj, band) {
    // obj = {k:..., g1:..., g2:..., g3:...}; fall back to the nearest available band.
    if (!obj) return null;
    const order = ['k', 'g1', 'g2', 'g3'];
    const i = order.indexOf(band);
    for (let d = 0; d < 4; d++) {
      if (order[i - d] && obj[order[i - d]] != null) return obj[order[i - d]];
      if (order[i + d] && obj[order[i + d]] != null) return obj[order[i + d]];
    }
    return obj.all != null ? obj.all : null;
  };
  // Simple event bus
  const listeners = {};
  U.on = (ev, fn) => { (listeners[ev] = listeners[ev] || []).push(fn); };
  U.emit = (ev, data) => { (listeners[ev] || []).forEach(fn => { try { fn(data); } catch (e) { console.error(e); } }); };
})(typeof window !== 'undefined' ? window : globalThis);
