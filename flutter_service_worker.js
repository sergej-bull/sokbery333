'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "e3c6d2e24aabf017af7ace29f7291386",
"assets/AssetManifest.bin.json": "69408d6782d2f9a3ffbb79de712b0444",
"assets/assets/audios/favicon.png": "5dcef449791fa27946b3d35ad8803796",
"assets/assets/fonts/favicon.png": "5dcef449791fa27946b3d35ad8803796",
"assets/assets/fonts/Montserrat-Regular.ttf": "3fe868a1a9930b59d94d2c1d79461e3c",
"assets/assets/images/378569-Photoroom.png": "d675a18db75c4e8cd1a93aa01194fa93",
"assets/assets/images/9znoz_.jpg": "eb24d1bd846612e997abf3621148dd25",
"assets/assets/images/avito.png": "a3716209e7ee675f2fdc33aa05aeedb6",
"assets/assets/images/birka3.png": "176fef800f13ed4588e3d7ab2b39304c",
"assets/assets/images/Dyson_logo_white-black-Photoroom.png": "62afa7a09e793afb00acdceb8b446e61",
"assets/assets/images/faq.png": "ea5f8ce50dd361b3793a2265ed254ecd",
"assets/assets/images/favicon.png": "5dcef449791fa27946b3d35ad8803796",
"assets/assets/images/fon5-01.jpg": "bb745929893bf0091da04a02e7cad44c",
"assets/assets/images/HONOR_LOGO_WHITE.png": "2fc3bd76e13084f2eb0a0936ec05ba3e",
"assets/assets/images/inst.png": "943336a8caf903b3447f795be78fce8b",
"assets/assets/images/iphones_bib.jpg": "5016ce7225c434982b85bfa500c3dc0e",
"assets/assets/images/kubok.png": "664965195c4bc5f35e8e7a02f8079d15",
"assets/assets/images/l5n95_.jpg": "03d2de752c0becd0917dfc9dfbada1c6",
"assets/assets/images/muib6_.jpg": "df879a3542925e91bb826eccf5d59efb",
"assets/assets/images/otzivi.png": "20eb4a9b682f245571723f5a56f1dbf1",
"assets/assets/images/phones_oleg.jpg": "afe4a70bcd4f4bf7b17aade5493b46a5",
"assets/assets/images/photo_1_2026-03-05_18-11-09.jpg": "d4480ab346495853c35aab8f64d666b1",
"assets/assets/images/photo_1_2026-03-05_22-46-44.jpg": "be848939e85499ed4b8e610ea337df99",
"assets/assets/images/photo_1_2026-03-05_22-57-05.jpg": "bd4b67b0713006a0a7d692963e363ebe",
"assets/assets/images/photo_1_2026-03-05_23-04-59.jpg": "16c5ea817f0e4adfc4588ecafb8bb50a",
"assets/assets/images/photo_2025-11-26_22-49-38.png": "dc24f543e86c0a2cdae5707d02f3d700",
"assets/assets/images/photo_2026-03-05_18-13-05.jpg": "90197289fed0680e6c7f656940794726",
"assets/assets/images/photo_2_2026-03-05_22-46-44.jpg": "80fbdb81d713e7349a166f648d35c93b",
"assets/assets/images/photo_2_2026-03-05_22-57-05.jpg": "6756dcf90d3450ef66fd066940e555f8",
"assets/assets/images/photo_2_2026-03-05_23-04-59.jpg": "35991727d50497c6d3665a356caa6c12",
"assets/assets/images/photo_3_2026-03-05_18-11-09.jpg": "015a2527cb475019e1d491068ae95951",
"assets/assets/images/photo_3_2026-03-05_22-46-44.jpg": "45d34212d0338f334c4d203f27cc1a4f",
"assets/assets/images/photo_3_2026-03-05_22-57-05.jpg": "0f0d56d5fe0ed85c23f9fd442e2672c7",
"assets/assets/images/photo_3_2026-03-05_23-04-59.jpg": "7679de04cb1340bb9fced9f5a33a9c57",
"assets/assets/images/photo_4_2026-03-05_18-11-09.jpg": "e19e82952b6af1db033b8946d1f63f32",
"assets/assets/images/photo_4_2026-03-05_22-46-44.jpg": "4c043ad0ad62b7c9c98a8df9cae960c6",
"assets/assets/images/photo_4_2026-03-05_22-57-05.jpg": "7f843491209e80187bc1e50cdc955897",
"assets/assets/images/photo_4_2026-03-05_23-04-59.jpg": "2b42ceb858d4e40a6349f897874984bf",
"assets/assets/images/photo_5_2026-03-05_18-11-09.jpg": "0bd85ba63136846311397dd0bf6c0352",
"assets/assets/images/photo_5_2026-03-05_22-57-05.jpg": "0dfa478a9695fe745e18dc98bf686b77",
"assets/assets/images/photo_5_2026-03-05_23-04-59.jpg": "878327e484ac57b3dd69c42b3a57d736",
"assets/assets/images/photo_6_2026-03-05_18-11-09.jpg": "d55f1f81a21d96a44d06fcf7a777368a",
"assets/assets/images/photo_6_2026-03-05_22-57-05.jpg": "30a3896dd41149385894d91d460ad08c",
"assets/assets/images/photo_6_2026-03-05_23-04-59.jpg": "2f96fd9f1385017c88152d52885974e3",
"assets/assets/images/photo_7_2026-03-05_18-11-09.jpg": "66bb9a813191d939799e0303c42c6b19",
"assets/assets/images/photo_7_2026-03-05_22-57-05.jpg": "f9de4237846b92722aac177cd6e29bb7",
"assets/assets/images/photo_7_2026-03-05_23-04-59.jpg": "147b33e5f6684986b14ba2fa3cb4ca68",
"assets/assets/images/photo_8_2026-03-05_18-11-09.jpg": "9a369e24ee7b2d1bf11d300f426c7ec7",
"assets/assets/images/photo_8_2026-03-05_22-57-05.jpg": "6f2c4112d3645f007f0202654da7ac09",
"assets/assets/images/pieij_.jpg": "694e3d32588c2203cb50ba9b6c40b0c3",
"assets/assets/images/png-transparent-logo-canon-white-Photoroom.png": "36ccde434f3062b11c89cfd22e7f05e2",
"assets/assets/images/ps_oleg.jpg": "243995c68153066134e8c3833c857e2a",
"assets/assets/images/remont.png": "a60654ed86f27d6450cf265a30f35322",
"assets/assets/images/samsung.png": "0e7fcc70dd104a0bc92a591ae4a4b943",
"assets/assets/images/sfedc_.jpg": "f5b876635541a0e27661aaca684bab7b",
"assets/assets/images/Sony_logo_(white).svg.png": "c17fd8cea9506f7399f860b8a8db5027",
"assets/assets/images/tr-in.png": "4f990cc488a768a54d0c8ac3f9f25478",
"assets/assets/images/vecteezy_computer-logo-white-phone-icon-in-transparent-background_70730255.png": "31271cece7204ddacf17e69629c9ba62",
"assets/assets/images/vk.png": "dae3f0d3bd7ad82074c56da41bf3090e",
"assets/assets/jsons/favicon.png": "5dcef449791fa27946b3d35ad8803796",
"assets/assets/pdfs/favicon.png": "5dcef449791fa27946b3d35ad8803796",
"assets/assets/rive_animations/favicon.png": "5dcef449791fa27946b3d35ad8803796",
"assets/assets/videos/favicon.png": "5dcef449791fa27946b3d35ad8803796",
"assets/FontManifest.json": "67a28da3784fc091c2f816d615fbf08a",
"assets/fonts/MaterialIcons-Regular.otf": "235d6f6f48aa13b44a2b31c4b94ee7f5",
"assets/NOTICES": "84c26f0a40e4832e711755a5ccd61b9b",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/font_awesome_flutter/lib/fonts/fa-brands-400.ttf": "17ee8e30dde24e349e70ffcdc0073fb0",
"assets/packages/font_awesome_flutter/lib/fonts/fa-regular-400.ttf": "f3307f62ddff94d2cd8b103daf8d1b0f",
"assets/packages/font_awesome_flutter/lib/fonts/fa-solid-900.ttf": "04f83c01dded195a11d21c2edf643455",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"favicon.png": "2704101cb06ce66e2000356a312be25c",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "35e57f5979246266a34e04d9f208d562",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"index.html": "1f54aaa3850c7b2d42f8f8ea21316dc8",
"/": "1f54aaa3850c7b2d42f8f8ea21316dc8",
"main.dart.js": "67174a18f20f18a9f8baa34d691ff6be",
"version.json": "96bc065b0fc7cc391e8da6e1da4a54ca"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
