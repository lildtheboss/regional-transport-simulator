/* Start the app. Kept in its own file so the page's Content-Security-Policy can refuse every inline script.
   Clickjacking guard: shown inside another site's frame, the app does not start (nothing to click through). */
(function () {
  var framed = false;
  try { framed = window.top !== window.self; } catch (e) { framed = true; }
  if (framed) {
    document.documentElement.style.display = 'none';
    return;
  }
  ARA.store.claimTab();
  ARA.ui.boot();
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
})();
