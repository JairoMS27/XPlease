(function () {
  'use strict';
  function boot() {
    if (!window.XPleaseData || !window.XPleaseData.TWEETS) {
      document.body.innerHTML =
        '<p style="color:#e7e9ea;font-family:sans-serif;padding:2rem;background:#000">Error: missing data/*.data.js. Open from the x-please folder.</p>';
      return;
    }
    console.info(
      '%cXPlease%c session @nikitabier · Head of Product',
      'background:#1d9bf0;color:#fff;padding:2px 6px;border-radius:4px',
      'color:#71767b;padding-left:8px'
    );
    console.info(`Tweets: ${XPleaseData.TWEETS.length} · Users: ${XPleaseData.USERS.length}`);
    try {
      localStorage.removeItem('DEBUG_XPLEASE');
    } catch (_) { /* */ }
    Game.init();
    UI.init();
    if (window.Icons && Icons.hydrate) Icons.hydrate(document);
    window.XPlease = { Game, Player, Content, Rules, Utils, UI, Icons };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
