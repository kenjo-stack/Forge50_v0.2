const CACHE_NAME = "forge50-v1";

const FILES = [
    "./",
    "./index.html",
    "./style.css",
    "./app.js",
    "./data.js",
    "./workouts.js"
];

self.addEventListener("install", event => {

    event.waitUntil(

        caches.open(CACHE_NAME)

        .then(cache => cache.addAll(FILES))

    );

});

self.addEventListener("fetch", event => {

    event.respondWith(

        caches.match(event.request)

        .then(response => response || fetch(event.request))

    );

});