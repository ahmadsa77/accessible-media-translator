// Service worker — mt-1.0-official
var CACHE="app-mt-1.0-official";
var ASSETS=["./","index.html","manifest.webmanifest","icon-192.svg","icon-512.svg"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ASSETS)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  var url=new URL(e.request.url);
  if(url.origin!==self.location.origin)return;
  // Network-first for the page itself so a new version is never stuck behind cache.
  if(e.request.mode==="navigate"||url.pathname.endsWith("/")||url.pathname.endsWith("index.html")){
    e.respondWith(fetch(e.request).then(function(r){var copy=r.clone();caches.open(CACHE).then(function(c){c.put("index.html",copy)});return r}).catch(function(){return caches.match("index.html")}));
    return;
  }
  e.respondWith(caches.match(e.request).then(function(hit){return hit||fetch(e.request).then(function(r){var copy=r.clone();caches.open(CACHE).then(function(c){c.put(e.request,copy)});return r})}));
});
