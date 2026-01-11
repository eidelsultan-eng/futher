const CACHE_NAME = 'qasr-alimam-v1';
const ASSETS = [
    './',
    './index.html',
    './style.css',
    './script.js',
    './icon-512.png',
    './modern_living_room_hero_1768140323958.png',
    './modern_bedroom_cat_1768140350252.png',
    './luxury_dining_cat_1768140368382.png',
    './elegant_office_cat_1768140383959.png',
    './curved_sofa_prod_1768140428101.png',
    './smart_bed_prod_1768140442661.png',
    './glass_table_prod_1768140458744.png',
    './ergonomic_desk_prod_1768140474637.png',
    './future_design_logo_1768140307865.png'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS);
        })
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});
