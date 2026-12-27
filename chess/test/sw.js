var VERSION = '0.10.0', PAGE = 'chess-test-page-' + VERSION, ENGINE = 'chess-test-stockfish-19-lite-single';
var FILES = ["LICENCES.txt","apple-touch-icon.png","engine/Copying.txt","favicon-32.png","icon.svg","index.html","licences/chess.js-LICENSE.txt","pieces/celtic/LICENCE.txt","pieces/celtic/MIT.txt","pieces/celtic/bB.svg","pieces/celtic/bK.svg","pieces/celtic/bN.svg","pieces/celtic/bP.svg","pieces/celtic/bQ.svg","pieces/celtic/bR.svg","pieces/celtic/wB.svg","pieces/celtic/wK.svg","pieces/celtic/wN.svg","pieces/celtic/wP.svg","pieces/celtic/wQ.svg","pieces/celtic/wR.svg","pieces/chessnut/Apache-2.0.txt","pieces/chessnut/LICENCE.txt","pieces/chessnut/bB.svg","pieces/chessnut/bK.svg","pieces/chessnut/bN.svg","pieces/chessnut/bP.svg","pieces/chessnut/bQ.svg","pieces/chessnut/bR.svg","pieces/chessnut/wB.svg","pieces/chessnut/wK.svg","pieces/chessnut/wN.svg","pieces/chessnut/wP.svg","pieces/chessnut/wQ.svg","pieces/chessnut/wR.svg","pieces/fantasy/LICENCE.txt","pieces/fantasy/MIT.txt","pieces/fantasy/bB.svg","pieces/fantasy/bK.svg","pieces/fantasy/bN.svg","pieces/fantasy/bP.svg","pieces/fantasy/bQ.svg","pieces/fantasy/bR.svg","pieces/fantasy/wB.svg","pieces/fantasy/wK.svg","pieces/fantasy/wN.svg","pieces/fantasy/wP.svg","pieces/fantasy/wQ.svg","pieces/fantasy/wR.svg","pieces/kiwen-suwi/CC-BY-4.0.txt","pieces/kiwen-suwi/LICENCE.txt","pieces/kiwen-suwi/bB.svg","pieces/kiwen-suwi/bK.svg","pieces/kiwen-suwi/bN.svg","pieces/kiwen-suwi/bP.svg","pieces/kiwen-suwi/bQ.svg","pieces/kiwen-suwi/bR.svg","pieces/kiwen-suwi/wB.svg","pieces/kiwen-suwi/wK.svg","pieces/kiwen-suwi/wN.svg","pieces/kiwen-suwi/wP.svg","pieces/kiwen-suwi/wQ.svg","pieces/kiwen-suwi/wR.svg","pieces/papercut/CC-BY-4.0.txt","pieces/papercut/LICENCE.txt","pieces/papercut/bB.svg","pieces/papercut/bK.svg","pieces/papercut/bN.svg","pieces/papercut/bP.svg","pieces/papercut/bQ.svg","pieces/papercut/bR.svg","pieces/papercut/wB.svg","pieces/papercut/wK.svg","pieces/papercut/wN.svg","pieces/papercut/wP.svg","pieces/papercut/wQ.svg","pieces/papercut/wR.svg","pieces/rhosgfx/CC0-1.0.txt","pieces/rhosgfx/LICENCE.txt","pieces/rhosgfx/bB.svg","pieces/rhosgfx/bK.svg","pieces/rhosgfx/bN.svg","pieces/rhosgfx/bP.svg","pieces/rhosgfx/bQ.svg","pieces/rhosgfx/bR.svg","pieces/rhosgfx/wB.svg","pieces/rhosgfx/wK.svg","pieces/rhosgfx/wN.svg","pieces/rhosgfx/wP.svg","pieces/rhosgfx/wQ.svg","pieces/rhosgfx/wR.svg","pieces/spatial/LICENCE.txt","pieces/spatial/MIT.txt","pieces/spatial/bB.svg","pieces/spatial/bK.svg","pieces/spatial/bN.svg","pieces/spatial/bP.svg","pieces/spatial/bQ.svg","pieces/spatial/bR.svg","pieces/spatial/wB.svg","pieces/spatial/wK.svg","pieces/spatial/wN.svg","pieces/spatial/wP.svg","pieces/spatial/wQ.svg","pieces/spatial/wR.svg","pieces/totoy/CC-BY-4.0.txt","pieces/totoy/LICENCE.txt","pieces/totoy/bB.svg","pieces/totoy/bK.svg","pieces/totoy/bN.svg","pieces/totoy/bP.svg","pieces/totoy/bQ.svg","pieces/totoy/bR.svg","pieces/totoy/wB.svg","pieces/totoy/wK.svg","pieces/totoy/wN.svg","pieces/totoy/wP.svg","pieces/totoy/wQ.svg","pieces/totoy/wR.svg"], ENGINE_FILES = ["engine/stockfish-19-lite-single.js","engine/stockfish-19-lite-single.wasm"];
self.addEventListener('install', function (e) {
  e.waitUntil(Promise.all([
    caches.open(PAGE).then(function (c) { return c.addAll(FILES); }),
    caches.open(ENGINE).then(function (c) { return c.match(ENGINE_FILES[0]).then(function (have) { return have ? null : c.addAll(ENGINE_FILES); }); })
  ]).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('chess-test-') === 0 && k !== PAGE && k !== ENGINE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  var kept = function (r) { return caches.match(r, { ignoreSearch: true }); };
  if (e.request.mode === 'navigate') {
    e.respondWith(new Promise(function (resolve) {
      var done = false, give = function (r) { if (!done && r) { done = true; resolve(r); } };
      var fall = function () { kept('index.html').then(function (r) { give(r || Response.error()); }); };
      setTimeout(function () { kept('index.html').then(give); }, 4000);
      fetch(e.request).then(function (r) { if (r.ok) give(r); else fall(); }, fall);
    }));
    return;
  }
  e.respondWith(kept(e.request).then(function (r) { return r || fetch(e.request); }));
});