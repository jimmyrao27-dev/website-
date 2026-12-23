/* VtrixOrbit Technologies - service worker
   Versioned cache with a small offline app shell.
*/
"use strict";

var CACHE_NAME = "vtrixorbit-shell-v5";
var APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./Logo.png",
  "./vtrixorbit-banner.jpg",
  "./orbit-poster.jpg",
  "./chat.js",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      // Cache available files individually so one missing optional asset
      // does not prevent the service worker from installing.
      return Promise.allSettled(APP_SHELL.map(function (url) {
        return cache.add(url);
      }));
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== CACHE_NAME) return caches.delete(key);
        return Promise.resolve(false);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (event) {
  var request = event.request;

  // Only handle same-origin GET requests. Let POSTs and third-party requests
  // (for example, the Google Apps Script form endpoint and Three.js CDN) pass
  // directly to the network.
  if (request.method !== "GET") return;
  if (request.headers.has("range")) return; // let video stream from the network

  var requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put("./index.html", copy);
          });
        }
        return response;
      }).catch(function () {
        return caches.match("./index.html").then(function (cached) {
          return cached || caches.match("./");
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(function (cached) {
      if (cached) return cached;

      return fetch(request).then(function (response) {
        if (response && response.ok && response.type === "basic") {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(request, copy);
          });
        }
        return response;
      });
    })
  );
});
