const navItems = [
  { id: "kaart", label: "Kaart", icon: "map" },
  { id: "avasta", label: "Avasta", icon: "spark" },
  { id: "sobrad", label: "Sõbrad", icon: "users" },
  { id: "hinnangud", label: "Hinnangud", icon: "star" },
  { id: "salvestatud", label: "Salvestatud", icon: "bookmark" },
  { id: "profiil", label: "Profiil", icon: "user" },
];

const icons = {
  map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m3 6 5-2 8 3 5-2v13l-5 2-8-3-5 2V6Z"/><path d="M8 4v13M16 7v13"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2v6M12 16v6M4.2 4.2l4.2 4.2M15.6 15.6l4.2 4.2M2 12h6M16 12h6M4.2 19.8l4.2-4.2M15.6 8.4l4.2-4.2"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/><circle cx="9.5" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.8 2.8 5.68 6.27.91-4.53 4.42 1.07 6.24L12 17.1l-5.61 2.95 1.07-6.24-4.53-4.42 6.27-.91L12 2.8Z"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 4.5A2.5 2.5 0 0 1 8.5 2h7A2.5 2.5 0 0 1 18 4.5V22l-6-3.5L6 22V4.5Z"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.5-9.7-9.1C.7 8.4 2.7 5 6.2 5c2 0 3.3 1.1 3.9 2.1C10.7 6.1 12 5 14 5c3.5 0 5.5 3.4 3.9 6.9C19.5 16.5 12 21 12 21Z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  coffee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z"/><path d="M16 9h2.5a2.5 2.5 0 0 1 0 5H16M3 21h16M6 3v2M10 3v2M14 3v2"/></svg>',
  tree: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22v-7"/><path d="M8 17h8a4 4 0 0 0 1.4-7.75A5.5 5.5 0 0 0 6.6 9.25 4 4 0 0 0 8 17Z"/></svg>',
  food: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 2v9M4 2v4a3 3 0 0 0 6 0V2M7 11v11M17 2v20M17 2c2.2 1.1 3 3 3 5.5S19.2 12 17 13"/></svg>',
  skate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 14h11a5 5 0 0 0 5-5"/><circle cx="7" cy="18" r="2"/><circle cx="16" cy="18" r="2"/></svg>',
  work: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/></svg>',
  party: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m4 20 4-14 10 10-14 4Z"/><path d="M12 4h.01M18 2l-1 3M20 8h2M15 9l2-2"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12h14"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m5 12 4 4L19 6"/></svg>',
  external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 4h6v6"/><path d="M10 14 20 4"/><path d="M20 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4"/></svg>',
  route: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h3a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/></svg>',
};

const places = [
  {
    id: "fotografiska-tallinn",
    name: "Fotografiska Tallinn",
    category: "Muuseum",
    city: "Tallinn",
    district: "Telliskivi",
    address: "Telliskivi 60a-8",
    activity: ["Õppimine", "Töötamine", "Sünnipäev"],
    mood: "Loominguline",
    rating: 4.8,
    reviews: 412,
    friendRating: 4.7,
    crowd: "Mõõdukas",
    price: "Keskmine",
    coords: [42, 39],
    icon: "spark",
    note: "Fotomuuseum, kohvik ja katuseterrass sobivad nii inspiratsiooniks kui ka rahulikuks kohtumiseks.",
    bestFor: "Avastus",
    savedCount: 640,
    photo: "https://commons.wikimedia.org/wiki/Special:Redirect/file/TallinnMontage2016.jpg?width=900",
    photoCredit: "Wikimedia Commons",
  },
  {
    id: "balti-jaama-turg",
    name: "Balti Jaama Turg",
    category: "Turg",
    city: "Tallinn",
    district: "Kalamaja",
    address: "Kopli 1",
    activity: ["Kokkamine", "Pidu", "Sünnipäev"],
    mood: "Seltskondlik",
    rating: 4.6,
    reviews: 1085,
    friendRating: 4.5,
    crowd: "Elav",
    price: "Keskmine",
    coords: [30, 33],
    icon: "food",
    note: "Kolmel korrusel toiduturg, tänavatoit ja väikesed poed, hea enne kokkamist või sõpradega lõunaks.",
    bestFor: "Kokkamine",
    savedCount: 910,
    photo: "https://commons.wikimedia.org/wiki/Special:Redirect/file/TallinnMontage2016_v2.jpg?width=900",
    photoCredit: "Wikimedia Commons",
  },
  {
    id: "kadrioru-park",
    name: "Kadrioru park",
    category: "Park",
    city: "Tallinn",
    district: "Kadriorg",
    address: "L. Koidula 34a",
    activity: ["Jalutamine", "Sünnipäev", "Õppimine"],
    mood: "Rahulik",
    rating: 4.9,
    reviews: 1370,
    friendRating: 4.8,
    crowd: "Mõõdukas",
    price: "Tasuta",
    coords: [75, 34],
    icon: "tree",
    note: "Klassikaline roheala piknikuks, jalutamiseks ja rahulikuks sünnipäeva alguseks.",
    bestFor: "Sünnipäev",
    savedCount: 1200,
    photo: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Kadriorg%20park%20in%20Tallinn.jpg?width=900",
    photoCredit: "Foto: Stryn, CC BY-SA 4.0",
  },
  {
    id: "kumu",
    name: "Kumu kunstimuuseum",
    category: "Muuseum",
    city: "Tallinn",
    district: "Kadriorg",
    address: "Weizenbergi 34 / Valge 1",
    activity: ["Õppimine", "Töötamine", "Avastus"],
    mood: "Loominguline",
    rating: 4.8,
    reviews: 780,
    friendRating: 4.7,
    crowd: "Vaikne",
    price: "Keskmine",
    coords: [81, 43],
    icon: "spark",
    note: "Suur kunstimuuseum, kus saab veeta vaikse ja sisuka pärastlõuna.",
    bestFor: "Õppimine",
    savedCount: 520,
    photo: "https://commons.wikimedia.org/wiki/Special:Redirect/file/KUMU%20Eesti%20Kunstimuuseum%2004.jpg?width=900",
    photoCredit: "Foto: FrDr, CC BY-SA 4.0",
  },
  {
    id: "pohjala-tap-room",
    name: "Põhjala Tap Room",
    category: "Restoran",
    city: "Tallinn",
    district: "Noblessner",
    address: "Peetri 5",
    activity: ["Pidu", "Sünnipäev", "Kokkamine"],
    mood: "Seltskondlik",
    rating: 4.7,
    reviews: 634,
    friendRating: 4.8,
    crowd: "Elav",
    price: "Kõrgem",
    coords: [18, 52],
    icon: "food",
    note: "Noblessneri endises tööstushoones asuv õllerestoran, hea õhtuks ja suuremaks seltskonnaks.",
    bestFor: "Pidu",
    savedCount: 470,
    photo: "https://commons.wikimedia.org/wiki/Special:Redirect/file/TallinnMontage2016.jpg?width=900",
    photoCredit: "Wikimedia Commons",
  },
  {
    id: "f-hoone",
    name: "F-Hoone",
    category: "Restoran",
    city: "Tallinn",
    district: "Telliskivi",
    address: "Telliskivi 60a",
    activity: ["Pidu", "Sünnipäev", "Töötamine"],
    mood: "Seltskondlik",
    rating: 4.6,
    reviews: 760,
    friendRating: 4.5,
    crowd: "Elav",
    price: "Keskmine",
    coords: [39, 49],
    icon: "food",
    note: "Telliskivi klassik, kus on lihtne kohtuda, süüa ja õhtut edasi planeerida.",
    bestFor: "Sünnipäev",
    savedCount: 880,
    photo: "https://commons.wikimedia.org/wiki/Special:Redirect/file/TallinnMontage2016_v2.jpg?width=900",
    photoCredit: "Wikimedia Commons",
  },
  {
    id: "cafe-werner",
    name: "Café Werner",
    category: "Kohvik",
    city: "Tartu",
    district: "Kesklinn",
    address: "Ülikooli 11",
    activity: ["Õppimine", "Töötamine", "Sünnipäev"],
    mood: "Rahulik",
    rating: 4.8,
    reviews: 820,
    friendRating: 4.9,
    crowd: "Mõõdukas",
    price: "Keskmine",
    coords: [55, 28],
    icon: "coffee",
    note: "Tartu ajalooline kohvik, hea õppimiseks, pikaks kohviks ja magusa pausiks.",
    bestFor: "Õppimine",
    savedCount: 720,
    photo: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Main%20building%20of%20Tartu%20University.JPG?width=900",
    photoCredit: "Wikimedia Commons",
  },
  {
    id: "restaurant-aparaat",
    name: "Restoran Aparaat",
    category: "Restoran",
    city: "Tartu",
    district: "Aparaaditehas",
    address: "Kastani 42",
    activity: ["Kokkamine", "Pidu", "Sünnipäev"],
    mood: "Loominguline",
    rating: 4.7,
    reviews: 530,
    friendRating: 4.6,
    crowd: "Elav",
    price: "Keskmine",
    coords: [48, 62],
    icon: "food",
    note: "Aparaaditehase restoran, kus on loov õhkkond, üritused ja mugav kohtumine.",
    bestFor: "Kokkamine",
    savedCount: 460,
    photo: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Tartu%20Aparaaditehas%20010.jpg?width=900",
    photoCredit: "Foto: Ivo Kruusamägi, CC BY-SA 4.0",
  },
  {
    id: "ut-library",
    name: "Tartu Ülikooli raamatukogu",
    category: "Raamatukogu",
    city: "Tartu",
    district: "Kesklinn",
    address: "W. Struve 1",
    activity: ["Õppimine", "Töötamine"],
    mood: "Fookus",
    rating: 4.9,
    reviews: 690,
    friendRating: 4.8,
    crowd: "Vaikne",
    price: "Tasuta",
    coords: [61, 42],
    icon: "work",
    note: "Üks kindlamaid kohti pikaks õppimiseks, vaikseks tööks ja keskendumiseks.",
    bestFor: "Töötamine",
    savedCount: 990,
    photo: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Tartu%20university.jpg?width=900",
    photoCredit: "Wikimedia Commons",
  },
  {
    id: "tahtvere-bike-park",
    name: "Tähtvere rattapark",
    category: "Spordipark",
    city: "Tartu",
    district: "Tähtvere",
    address: "Herne 67",
    activity: ["Pidu", "Jalutamine", "Rulatamine"],
    mood: "Avastus",
    rating: 4.7,
    reviews: 240,
    friendRating: 4.6,
    crowd: "Elav",
    price: "Tasuta",
    coords: [28, 71],
    icon: "skate",
    note: "Tähtvere puhkepargi aktiivne ala skatepargi, pump track’i ja rattaradadega.",
    bestFor: "Pidu",
    savedCount: 390,
    photo: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Tartu%20Aparaaditehas%20011.jpg?width=900",
    photoCredit: "Wikimedia Commons",
  },
  {
    id: "toomemagi",
    name: "Toomemägi",
    category: "Park",
    city: "Tartu",
    district: "Toomemäe",
    address: "Lossi tänava ümbrus",
    activity: ["Jalutamine", "Õppimine", "Sünnipäev"],
    mood: "Rahulik",
    rating: 4.8,
    reviews: 540,
    friendRating: 4.7,
    crowd: "Vaikne",
    price: "Tasuta",
    coords: [68, 53],
    icon: "tree",
    note: "Tartu roheline kõrgem koht jalutamiseks, mõtlemiseks ja rahulikuks kohtumiseks.",
    bestFor: "Õppimine",
    savedCount: 610,
    photo: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Main%20building%20of%20Tartu%20University.JPG?width=900",
    photoCredit: "Wikimedia Commons",
  },
  {
    id: "supelsaksad",
    name: "Supelsaksad",
    category: "Kohvik",
    city: "Pärnu",
    district: "Kesklinn",
    address: "Nikolai 32",
    activity: ["Õppimine", "Sünnipäev", "Töötamine"],
    mood: "Rahulik",
    rating: 4.8,
    reviews: 480,
    friendRating: 4.7,
    crowd: "Mõõdukas",
    price: "Keskmine",
    coords: [22, 26],
    icon: "coffee",
    note: "Pärnu tuntud kohvik vanas majas, sobib rahulikuks kohviks ja sünnipäeva koogiks.",
    bestFor: "Sünnipäev",
    savedCount: 510,
    photo: "https://commons.wikimedia.org/wiki/Special:Redirect/file/P%C3%A4rnu-the%20beach.jpg?width=900",
    photoCredit: "Wikimedia Commons",
  },
  {
    id: "parnu-rannapark",
    name: "Pärnu Rannapark",
    category: "Park",
    city: "Pärnu",
    district: "Rannarajoon",
    address: "Ranna puiestee ümbrus",
    activity: ["Jalutamine", "Sünnipäev", "Õppimine"],
    mood: "Rahulik",
    rating: 4.8,
    reviews: 730,
    friendRating: 4.7,
    crowd: "Vaikne",
    price: "Tasuta",
    coords: [20, 69],
    icon: "tree",
    note: "Mere lähedal olev suur park, hea piknikuks, jalutamiseks ja suviseks pausiks.",
    bestFor: "Sünnipäev",
    savedCount: 820,
    photo: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Beach%20in%20P%C3%A4rnu.JPG?width=900",
    photoCredit: "Foto: Pudelek, CC BY-SA",
  },
  {
    id: "parnu-vallikaar",
    name: "Pärnu Vallikäär",
    category: "Park",
    city: "Pärnu",
    district: "Vallikäär",
    address: "Õhtu 1a",
    activity: ["Pidu", "Jalutamine", "Sünnipäev"],
    mood: "Avastus",
    rating: 4.7,
    reviews: 560,
    friendRating: 4.6,
    crowd: "Mõõdukas",
    price: "Tasuta",
    coords: [36, 78],
    icon: "tree",
    note: "Promenaad, sillad ja vabaõhuüritused teevad sellest hea õhtuse kohtumiskoha.",
    bestFor: "Pidu",
    savedCount: 390,
    photo: "https://commons.wikimedia.org/wiki/Special:Redirect/file/P%C3%A4rnu%20beach%20-%20panorama.jpg?width=900",
    photoCredit: "Foto: Pudelek, CC BY-SA",
  },
  {
    id: "munamae-park",
    name: "Munamäe park",
    category: "Spordipark",
    city: "Pärnu",
    district: "Kesklinn",
    address: "Munamäe park",
    activity: ["Jalutamine", "Rulatamine", "Sünnipäev"],
    mood: "Avastus",
    rating: 4.6,
    reviews: 210,
    friendRating: 4.5,
    crowd: "Mõõdukas",
    price: "Tasuta",
    coords: [13, 51],
    icon: "skate",
    note: "Pärnu kesklinna roheala, kus on mänguala ja rulapargi võimalus aktiivseks päevaks.",
    bestFor: "Rulatamine",
    savedCount: 260,
    photo: "https://commons.wikimedia.org/wiki/Special:Redirect/file/P%C3%A4rnu-the%20beach.jpg?width=900",
    photoCredit: "Wikimedia Commons",
  },
];

const realPlaceDetails = {
  "fotografiska-tallinn": {
    address: "Telliskivi 60a/8",
    lat: 59.43835,
    lng: 24.72846,
    note: "Fotokunsti keskus Telliskivi Loomelinnakus, kus saab ühendada näituse, kohviku ja rahuliku kohtumise.",
    bestFor: "Avastus",
  },
  "balti-jaama-turg": {
    address: "Kopli 1",
    lat: 59.44064,
    lng: 24.73524,
    note: "Päris turg Balti jaama kõrval, kus on toiduala, väiketootjad ja lihtne koht sõpradega kokku saada.",
    bestFor: "Kokkamine",
  },
  "kadrioru-park": {
    address: "L. Koidula 34a",
    lat: 59.43808,
    lng: 24.79523,
    note: "Kadrioru suur roheala sobib jalutamiseks, piknikuks ja rahulikumaks sünnipäeva alguseks.",
    bestFor: "Jalutamine",
  },
  kumu: {
    address: "Weizenbergi 34 / Valge 1",
    lat: 59.43629,
    lng: 24.79694,
    note: "Kumu kunstimuuseum Kadriorus on hea valik vaikseks, sisukaks ja loominguliseks päevaks.",
    bestFor: "Õppimine",
  },
  "pohjala-tap-room": {
    address: "Peetri 5",
    lat: 59.45294,
    lng: 24.73169,
    note: "Põhjala õllerestorani Noblessneri asukoht töötab hästi õhtusöögiks, sünnipäevaks ja seltskondlikuks õhtuks.",
    bestFor: "Pidu",
  },
  "f-hoone": {
    address: "Telliskivi 60a/4",
    lat: 59.43872,
    lng: 24.72952,
    note: "Telliskivi F-hoone on päris kohtumispaik, kus saab süüa, töötada ja õhtut edasi planeerida.",
    bestFor: "Sünnipäev",
  },
  "cafe-werner": {
    address: "Ülikooli 11",
    lat: 58.38048,
    lng: 26.72105,
    note: "Tartu ajalooline kohvik raekoja ja ülikooli lähedal, hea kohviks, koogiks ja õppimise pausiks.",
    bestFor: "Õppimine",
  },
  "restaurant-aparaat": {
    address: "Kastani 42",
    lat: 58.37397,
    lng: 26.70738,
    note: "Restoran Aparaat asub Aparaaditehases ja sobib loominguliseks lõunaks, õhtusöögiks või sõpradega plaaniks.",
    bestFor: "Kokkamine",
  },
  "ut-library": {
    address: "W. Struve 1",
    lat: 58.37838,
    lng: 26.72107,
    note: "Tartu Ülikooli raamatukogu on päris fookusekoht, kui vajad vaikust, töölauda ja pikemat süvenemist.",
    bestFor: "Töötamine",
  },
  "tahtvere-bike-park": {
    name: "Tähtvere Spordipark",
    category: "Spordipark",
    district: "Tähtvere",
    address: "Tähtvere puhkepark",
    lat: 58.38979,
    lng: 26.70029,
    note: "Tähtvere Spordipark on aktiivseks õhtuks parem valik kui järjekordne kohvik: rattarajad, skate-ala ja rohelus.",
    bestFor: "Rulatamine",
  },
  toomemagi: {
    name: "Toomemägi",
    district: "Kesklinn",
    address: "Toomemägi",
    lat: 58.37924,
    lng: 26.71573,
    note: "Toomemägi on Tartu päris roheline kõrgem koht jalutamiseks, rahulikuks kohtumiseks ja mõttepausiks.",
    bestFor: "Jalutamine",
  },
  supelsaksad: {
    address: "Nikolai 32",
    lat: 58.3832,
    lng: 24.49964,
    note: "Supelsaksad on Pärnu tuntud kohvik vanas majas, kus kohv, kook ja sünnipäeva algus töötavad hästi.",
    bestFor: "Sünnipäev",
  },
  "parnu-rannapark": {
    address: "Ranna puiestee",
    lat: 58.37672,
    lng: 24.50545,
    note: "Pärnu Rannapark on mere lähedal olev roheala jalutamiseks, piknikuks ja suviseks rahulikuks pausiks.",
    bestFor: "Jalutamine",
  },
  "parnu-vallikaar": {
    address: "Õhtu 1a",
    lat: 58.38683,
    lng: 24.48962,
    note: "Pärnu Vallikäär on päris promenaadiala ja vabaõhuürituste koht, mis sobib õhtuseks kokkusaamiseks.",
    bestFor: "Pidu",
  },
  "munamae-park": {
    name: "Pärnu Munamäe park",
    address: "Munamäe park",
    lat: 58.38306,
    lng: 24.49478,
    note: "Munamäe park on Pärnu kesklinna päris park mänguala, roheluse ja skatepargi võimalusega.",
    bestFor: "Rulatamine",
  },
};

places.forEach((place) => {
  Object.assign(place, realPlaceDetails[place.id] || {});
});

const friendsBase = [
  { name: "Mia", city: "Tallinn", mood: "Loominguline", saves: 18, last: "Fotografiska Tallinn", initials: "M" },
  { name: "Rasmus", city: "Tartu", mood: "Avastus", saves: 11, last: "Tähtvere rattapark", initials: "R" },
  { name: "Laura", city: "Pärnu", mood: "Rahulik", saves: 24, last: "Supelsaksad", initials: "L" },
];

const reviews = [
  {
    person: "Mia",
    scope: "sobrad",
    placeId: "cafe-werner",
    rating: 5,
    text: "Werneris saab päriselt maha istuda, koogi võtta ja õppimise lainele minna.",
  },
  {
    person: "Karl",
    scope: "koik",
    placeId: "kadrioru-park",
    rating: 4.7,
    text: "Kadriorus on sünnipäev alati rahulikum, rohelisem ja natuke pidulikum.",
  },
  {
    person: "Laura",
    scope: "sobrad",
    placeId: "supelsaksad",
    rating: 4.8,
    text: "Supelsaksad on Pärnus kindel valik, kui tahad hubast kohvikut, mitte suvalist ketikohta.",
  },
  {
    person: "Anonüümne avastaja",
    scope: "koik",
    placeId: "pohjala-tap-room",
    rating: 4.5,
    text: "Noblessneri õhtu töötab hästi, kui tahad süüa, juua ja edasi mere äärde liikuda.",
  },
  {
    person: "Rasmus",
    scope: "sobrad",
    placeId: "tahtvere-bike-park",
    rating: 4.7,
    text: "Tähtvere rattapark on aktiivseks õhtuks palju parem kui lihtsalt kohvikus istumine.",
  },
];

const state = {
  query: "",
  queryInput: "",
  city: "Kõik",
  district: "Kõik",
  category: "Kõik",
  activity: "Kõik",
  mood: "Kõik",
  ratingScope: "koik",
  activePlaceId: "fotografiska-tallinn",
  saved: new Set(
    (() => {
      const validIds = new Set(places.map((place) => place.id));
      const stored = JSON.parse(
        localStorage.getItem("moodmap.saved") || '["fotografiska-tallinn","kadrioru-park","cafe-werner"]',
      ).filter((id) => validIds.has(id));
      return stored.length ? stored : ["fotografiska-tallinn", "kadrioru-park", "cafe-werner"];
    })(),
  ),
  friends: JSON.parse(localStorage.getItem("moodmap.friends") || "null") || friendsBase,
};

let deferredInstallPrompt = null;

const appView = document.querySelector("#appView");
const desktopNav = document.querySelector("#desktopNav");
const mobileNav = document.querySelector("#mobileNav");
const installButton = document.querySelector("#installApp");

function icon(name) {
  return `<span class="icon" aria-hidden="true">${icons[name] || icons.pin}</span>`;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return entities[char];
  });
}

function unique(values) {
  return ["Kõik", ...Array.from(new Set(values)).sort((a, b) => a.localeCompare(b, "et"))];
}

function mapsQuery(place) {
  return `${place.name}, ${place.address}, ${place.city}, Eesti`;
}

function googleMapsUrl(place) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery(place))}`;
}

function googleDirectionsUrl(place) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsQuery(place))}`;
}

function googleEmbedUrl(place) {
  if (!place) {
    return "https://www.google.com/maps?q=Eesti&z=7&output=embed";
  }
  return `https://www.google.com/maps?q=${place.lat},${place.lng}&z=16&output=embed`;
}

function markerPosition(place) {
  const bounds = {
    north: 59.75,
    south: 57.45,
    west: 21.6,
    east: 28.2,
  };
  const x = ((place.lng - bounds.west) / (bounds.east - bounds.west)) * 100;
  const y = ((bounds.north - place.lat) / (bounds.north - bounds.south)) * 100;
  return {
    x: Math.min(95, Math.max(5, x)),
    y: Math.min(92, Math.max(8, y)),
  };
}

const cityMapMeta = {
  Tallinn: {
    key: "tallinn",
    bounds: { north: 59.47, south: 59.41, west: 24.68, east: 24.84 },
    water: "Tallinna laht",
    areas: ["Telliskivi", "Kalamaja", "Kesklinn", "Kadriorg", "Noblessner"],
    roads: ["Telliskivi tn", "Reisijate tn", "Narva mnt", "Kopli tn", "Peetri tn"],
  },
  Tartu: {
    key: "tartu",
    bounds: { north: 58.405, south: 58.36, west: 26.68, east: 26.745 },
    water: "Emajõgi",
    areas: ["Kesklinn", "Toomemägi", "Aparaaditehas", "Tähtvere", "Ülikool"],
    roads: ["Ülikooli", "Kastani", "W. Struve", "Näituse", "Jakobi"],
  },
  Pärnu: {
    key: "parnu",
    bounds: { north: 58.395, south: 58.365, west: 24.475, east: 24.525 },
    water: "Pärnu jõgi / rand",
    areas: ["Rannapark", "Kesklinn", "Vallikäär", "Munamäe", "Supeluse"],
    roads: ["Ranna pst", "Nikolai", "Õhtu", "Aia", "Supeluse"],
  },
};

function localMarkerPosition(place, city = place.city) {
  const bounds = cityMapMeta[city]?.bounds || cityMapMeta.Tallinn.bounds;
  const x = ((place.lng - bounds.west) / (bounds.east - bounds.west)) * 100;
  const y = ((bounds.north - place.lat) / (bounds.north - bounds.south)) * 100;
  return {
    x: Math.min(94, Math.max(6, x)),
    y: Math.min(92, Math.max(8, y)),
  };
}

function visibleCityPlaces(active, list) {
  if (!active) {
    return [];
  }
  const filteredIds = new Set(list.map((place) => place.id));
  const fromResults = places.filter((place) => place.city === active.city && filteredIds.has(place.id));
  return fromResults.length ? fromResults : places.filter((place) => place.city === active.city);
}

function renderCityMap(active, list) {
  if (!active) {
    return `
      <div class="surface map-canvas">
        ${emptyState("Kaart on tühi", "Muuda otsingut või eemalda mõni filter.")}
      </div>
    `;
  }

  const meta = cityMapMeta[active.city] || cityMapMeta.Tallinn;
  const cityPlaces = visibleCityPlaces(active, list);
  const roads = meta.roads
    .map(
      (road, index) => `
        <span class="map-road road-${index + 1}">
          <small>${road}</small>
        </span>
      `,
    )
    .join("");
  const areas = meta.areas
    .map((area, index) => `<span class="map-area area-${index + 1}">${area}</span>`)
    .join("");

  return `
    <div class="surface map-canvas" aria-label="MoodMapi kaart päris Eesti kohtadega">
      <div class="city-map is-${meta.key}">
        <div class="map-water">${meta.water}</div>
        <div class="map-park park-1"></div>
        <div class="map-park park-2"></div>
        <div class="map-block block-1"></div>
        <div class="map-block block-2"></div>
        <div class="map-block block-3"></div>
        <div class="map-rail"></div>
        ${roads}
        ${areas}
        ${cityPlaces
          .map((place) => {
            const position = localMarkerPosition(place, active.city);
            return `
              <button
                class="map-place-marker ${place.id === active.id ? "is-active" : ""}"
                type="button"
                style="--x: ${position.x}%; --y: ${position.y}%;"
                data-place="${place.id}"
                aria-label="${place.name}"
              >
                ${icon(place.icon)}
                <span>${place.name}</span>
              </button>
            `;
          })
          .join("")}
      </div>
      <div class="map-overlay">
        <span class="tag dark">${active.city} kaart</span>
        <strong>${active.name}</strong>
        <small>${active.address}, ${active.city}</small>
      </div>
    </div>
  `;
}

function applySearch(options = {}) {
  state.query = state.queryInput.trim();
  const list = filteredPlaces();
  state.activePlaceId = list[0]?.id || state.activePlaceId;
  if (options.goToMap && currentRoute() !== "kaart") {
    setRoute("kaart");
  } else {
    render();
  }
}

function syncActivePlace(list) {
  if (!list.length) {
    return null;
  }
  const active = list.find((place) => place.id === state.activePlaceId) || list[0];
  state.activePlaceId = active.id;
  return active;
}

function currentRoute() {
  const id = location.hash.replace("#", "") || "kaart";
  return navItems.some((item) => item.id === id) ? id : "kaart";
}

function renderNav() {
  const route = currentRoute();
  const html = navItems
    .map(
      (item) => `
        <a class="nav-button" href="#${item.id}" aria-current="${route === item.id ? "page" : "false"}">
          ${icon(item.icon)}
          <span>${item.label}</span>
        </a>
      `,
    )
    .join("");
  desktopNav.innerHTML = html;
  mobileNav.innerHTML = html;
}

function filteredPlaces() {
  const query = state.query.trim().toLocaleLowerCase("et");
  return places.filter((place) => {
    const haystack = [
      place.name,
      place.category,
      place.city,
      place.district,
      place.address,
      place.mood,
      place.note,
      place.bestFor,
      ...place.activity,
    ]
      .join(" ")
      .toLocaleLowerCase("et");

    return (
      (!query || haystack.includes(query)) &&
      (state.city === "Kõik" || place.city === state.city) &&
      (state.district === "Kõik" || place.district === state.district) &&
      (state.category === "Kõik" || place.category === state.category) &&
      (state.activity === "Kõik" || place.activity.includes(state.activity)) &&
      (state.mood === "Kõik" || place.mood === state.mood)
    );
  });
}

function getActivePlace(list = filteredPlaces()) {
  return places.find((place) => place.id === state.activePlaceId) || list[0] || places[0];
}

function persistSaved() {
  localStorage.setItem("moodmap.saved", JSON.stringify([...state.saved]));
}

function persistFriends() {
  localStorage.setItem("moodmap.friends", JSON.stringify(state.friends));
}

function placeTags(place) {
  return [place.city, place.district, place.mood, ...place.activity]
    .slice(0, 5)
    .map((tag) => `<span class="tag">${tag}</span>`)
    .join("");
}

function placePhoto(place, size = "normal") {
  return `
    <div class="place-photo ${size === "small" ? "is-small" : ""}" style="background-image: url('${place.photo}');">
      <div>
        <span>${place.district}</span>
        <strong>${place.city}</strong>
      </div>
      <small>${place.photoCredit}</small>
    </div>
  `;
}

function placeCard(place, compact = false) {
  const saved = state.saved.has(place.id);
  return `
    <article class="place-card" data-place-card="${place.id}">
      ${placePhoto(place, compact ? "small" : "normal")}
      <div class="place-card-header">
        <div class="row-between">
          <span class="place-icon">${icon(place.icon)}</span>
          <div>
            <h3>${place.name}</h3>
            <div class="meta-line">${icon("pin")} ${place.district}, ${place.city}</div>
          </div>
        </div>
        <button class="save-button ${saved ? "is-saved" : ""}" type="button" data-save="${place.id}" aria-label="Salvesta ${place.name}">
          ${icon(saved ? "check" : "bookmark")}
        </button>
      </div>
      <div class="rating-line">
        ${icon("star")} <strong>${place.rating.toFixed(1)}</strong>
        <span>${place.reviews} MoodMap hinnangut</span>
        <span>${place.crowd}</span>
      </div>
      ${compact ? "" : `<p>${place.note}</p>`}
      <div class="tag-list">${placeTags(place)}</div>
      <div class="place-card-actions">
        <button class="small-action" type="button" data-place="${place.id}">${icon("map")} Kaardil</button>
        <a class="small-action" href="${googleMapsUrl(place)}" target="_blank" rel="noopener">${icon("external")} Google Maps</a>
      </div>
    </article>
  `;
}

function renderControls(resultCount = filteredPlaces().length) {
  const cities = unique(places.map((place) => place.city));
  const districts = unique(
    places.filter((place) => state.city === "Kõik" || place.city === state.city).map((place) => place.district),
  );
  const categories = unique(places.map((place) => place.category));
  const activities = unique(places.flatMap((place) => place.activity));
  const moods = unique(places.map((place) => place.mood));

  if (!districts.includes(state.district)) {
    state.district = "Kõik";
  }

  return `
    <section class="surface surface-pad control-panel" aria-label="Otsing ja filtrid">
      <form class="search-row" data-search-form>
        <label class="search-field">
          ${icon("search")}
          <input id="searchInput" data-search-input type="search" value="${escapeHtml(state.queryInput)}" placeholder="Otsi kohta, aadressi või tegevust" autocomplete="off" />
        </label>
        <button class="primary-button search-button" type="submit">
          ${icon("search")}
          Otsi
        </button>
        <button class="ghost-button" type="button" data-clear-filters>
          ${icon("filter")}
          Puhasta
        </button>
      </form>
      <div class="control-meta">
        <strong>${resultCount}</strong>
        <span>${resultCount === 1 ? "sobiv päris koht Eestis" : "sobivat päris kohta Eestis"}</span>
        ${state.query ? `<span class="tag dark">Otsing: ${escapeHtml(state.query)}</span>` : ""}
      </div>
      <div class="select-grid">
        ${selectField("city", "Linn", cities, state.city)}
        ${selectField("district", "Linnaosa", districts, state.district)}
        ${selectField("category", "Koht", categories, state.category)}
      </div>
      <div>
        <div class="field-label">Tegevus</div>
        <div class="chip-row" data-chip-group="activity">
          ${activities.map((value) => chip(value, state.activity === value, "activity")).join("")}
        </div>
      </div>
      <div>
        <div class="field-label">Meeleolu</div>
        <div class="chip-row" data-chip-group="mood">
          ${moods.map((value) => chip(value, state.mood === value, "mood")).join("")}
        </div>
      </div>
    </section>
  `;
}

function selectField(key, label, options, value) {
  return `
    <label class="select-wrap">
      <span>${label}</span>
      <select data-filter="${key}">
        ${options.map((option) => `<option value="${option}" ${option === value ? "selected" : ""}>${option}</option>`).join("")}
      </select>
    </label>
  `;
}

function chip(value, active, key) {
  return `
    <button class="chip ${active ? "is-active" : ""}" type="button" data-chip="${key}" data-value="${value}">
      ${value}
    </button>
  `;
}

function renderHomeSearch() {
  const cities = unique(places.map((place) => place.city));
  const categories = unique(places.map((place) => place.category));
  const activities = unique(places.flatMap((place) => place.activity));
  const count = filteredPlaces().length;

  return `
    <section class="surface surface-pad home-search" aria-label="Kiire otsing">
      <div>
        <p class="eyebrow">Otsi kohe</p>
        <h2>Leia koht ilma menüüdes ringi käimata.</h2>
      </div>
      <form class="search-row" data-search-form="home">
        <label class="search-field">
          ${icon("search")}
          <input data-search-input type="search" value="${escapeHtml(state.queryInput)}" placeholder="Näiteks Kadriorg, kohvik, õppimine" autocomplete="off" />
        </label>
        <button class="primary-button search-button" type="submit">
          ${icon("search")}
          Otsi kaardilt
        </button>
        <button class="ghost-button" type="button" data-clear-filters>
          ${icon("filter")}
          Puhasta
        </button>
      </form>
      <div class="select-grid">
        ${selectField("city", "Linn", cities, state.city)}
        ${selectField("category", "Koht", categories, state.category)}
        ${selectField("activity", "Tegevus", activities, state.activity)}
      </div>
      <div class="control-meta">
        <strong>${count}</strong>
        <span>${count === 1 ? "koht vastab valikule" : "kohta vastab valikule"}</span>
        ${state.query ? `<span class="tag dark">Otsing: ${escapeHtml(state.query)}</span>` : ""}
      </div>
    </section>
  `;
}

function renderMapPage() {
  const list = filteredPlaces();
  const active = syncActivePlace(list);

  return `
    <div class="page-stack">
      ${renderControls(list.length)}
      <section class="map-layout">
        ${renderCityMap(active, list)}
        ${active ? renderPlaceDetail(active) : emptyState("Ühtegi kohta ei leitud", "Muuda otsingut või vali vähem filtreid.")}
      </section>
      <section class="surface surface-pad overview-panel" aria-label="Eesti kohtade ülevaade">
        <div class="row-between">
          <div>
            <p class="eyebrow">Päris kohad</p>
            <h2>Eesti kaart</h2>
          </div>
          <span class="tag dark">${list.length} kohta</span>
        </div>
        <div class="estonia-map">
          <span class="city-label tallinn">Tallinn</span>
          <span class="city-label parnu">Pärnu</span>
          <span class="city-label tartu">Tartu</span>
          ${list
            .map((place) => {
              const position = markerPosition(place);
              return `
                <button
                  class="overview-marker ${place.id === active?.id ? "is-active" : ""}"
                  type="button"
                  style="--x: ${position.x}%; --y: ${position.y}%;"
                  data-place="${place.id}"
                  aria-label="${place.name}"
                >
                  <span>${place.name}</span>
                </button>
              `;
            })
            .join("")}
        </div>
      </section>
      <section class="results-strip" aria-label="Sobivad kohad">
        ${list.length ? list.slice(0, 6).map((place) => placeCard(place, true)).join("") : emptyState("Ühtegi kohta ei leitud", "Muuda otsingut või vali vähem filtreid.")}
      </section>
    </div>
  `;
}

function renderPlaceDetail(place) {
  const saved = state.saved.has(place.id);
  return `
    <aside class="surface detail-panel">
      ${placePhoto(place)}
      <div class="detail-head">
        <div>
          <p class="eyebrow">${place.category}</p>
          <h2>${place.name}</h2>
          <div class="meta-line">${icon("pin")} ${place.address}, ${place.city}</div>
        </div>
        <span class="place-icon">${icon(place.icon)}</span>
      </div>
      <div class="rating-line">
        ${icon("star")} <strong>${place.rating.toFixed(1)}</strong>
        <span>${place.reviews} MoodMap hinnangut</span>
        <span>Sõbrad ${place.friendRating.toFixed(1)}</span>
      </div>
      <p>${place.note}</p>
      <div class="tag-list">${placeTags(place)}</div>
      <div class="button-row">
        <a class="primary-button" href="${googleMapsUrl(place)}" target="_blank" rel="noopener">
          ${icon("external")}
          Ava Google Mapsis
        </a>
        <a class="ghost-button" href="${googleDirectionsUrl(place)}" target="_blank" rel="noopener">
          ${icon("route")}
          Juhised
        </a>
        <button class="ghost-button" type="button" data-save="${place.id}">
          ${icon(saved ? "check" : "bookmark")}
          ${saved ? "Salvestatud" : "Salvesta"}
        </button>
        <a class="ghost-button" href="#hinnangud">
          ${icon("star")}
          Vaata hinnanguid
        </a>
      </div>
    </aside>
  `;
}

function renderDiscoverPage() {
  const categories = [
    { name: "Õppimine", icon: "work", text: "Vaiksed kohvikud ja lugemissaalid" },
    { name: "Kokkamine", icon: "food", text: "Restoranid, töötoad ja uued maitsed" },
    { name: "Töötamine", icon: "work", text: "Fookus, Wi-Fi ja rahulik õhkkond" },
    { name: "Jalutamine", icon: "tree", text: "Pargid, promenaadid ja rohelus" },
    { name: "Sünnipäev", icon: "heart", text: "Pargid, ruumid ja õhtusöögi kohad" },
    { name: "Pidu", icon: "party", text: "Elavamad kohad sõpradega õhtuks" },
  ];
  const recommended = places.filter((place) =>
    ["Fotografiska Tallinn", "Café Werner", "Pärnu Rannapark", "Balti Jaama Turg"].includes(place.name),
  );

  return `
    <div class="page-stack">
      ${renderHomeSearch()}
      <section class="surface split-hero">
        <div class="brand-copy">
          <div>
            <p class="eyebrow">Tänane valik</p>
            <h2>Päris koht, päris aadress ja lihtne plaan.</h2>
          </div>
          <p>MoodMap toob kokku meeleolu, tegevuse, linnaosa ja Google Mapsi avatavad Eesti kohad, et järgmine koht oleks lihtsam otsus.</p>
          <div class="button-row">
            <a class="primary-button" href="#kaart">${icon("map")} Ava kaart</a>
            <a class="ghost-button" href="#sobrad">${icon("users")} Lisa sõber</a>
          </div>
        </div>
        <div class="phone-frame">
          <img src="assets/app.png" alt="MoodMapi kaardivaate mockup" />
        </div>
      </section>

      <section class="category-grid" aria-label="Tegevused">
        ${categories
          .map(
            (item) => `
              <button class="category-tile" type="button" data-go-activity="${item.name}">
                <span class="place-mini-icon">${icon(item.icon)}</span>
                <strong>${item.name}</strong>
                <small>${item.text}</small>
              </button>
            `,
          )
          .join("")}
      </section>

      <section class="page-grid">
        <div class="page-stack">
          <div class="row-between">
            <div>
              <p class="eyebrow">Soovitused</p>
              <h2>Kohe valmis kohad</h2>
            </div>
          </div>
          <div class="saved-grid">
            ${recommended.map((place) => placeCard(place)).join("")}
          </div>
        </div>
        <aside class="poster-frame">
          <img src="assets/plakat.png" alt="MoodMapi brändiplakat värvide ja tüpograafiaga" />
        </aside>
      </section>
    </div>
  `;
}

function renderFriendsPage() {
  return `
    <div class="page-stack">
      <section class="surface surface-pad">
        <div class="row-between">
          <div>
            <p class="eyebrow">Sõbrad</p>
            <h2>Lisa inimesed, kelle maitse sind aitab.</h2>
          </div>
        </div>
        <div class="friend-input">
          <label class="select-wrap">
            <span>Sõbra nimi</span>
            <input id="friendName" type="text" placeholder="Näiteks Nora" maxlength="24" />
          </label>
          <button class="friend-add primary-button" type="button" data-add-friend>${icon("plus")} Lisa sõber</button>
        </div>
      </section>
      <section class="friend-grid">
        ${state.friends
          .map((friend) => {
            const name = escapeHtml(friend.name);
            const city = escapeHtml(friend.city);
            const mood = escapeHtml(friend.mood);
            const last = escapeHtml(friend.last);
            const initials = escapeHtml(friend.initials);
            return `
              <article class="friend-card">
                <div class="friend-head">
                  <div class="row-between">
                    <span class="avatar">${initials}</span>
                    <div>
                      <h3>${name}</h3>
                      <div class="meta-line">${city} · ${friend.saves} salvestust</div>
                    </div>
                  </div>
                  <div class="mood-dots" aria-hidden="true"><span></span><span></span><span></span></div>
                </div>
                <p>Viimati soovitas: ${last}</p>
                <div class="tag-list">
                  <span class="tag dark">${mood}</span>
                  <span class="tag">Sõbra hinnangud</span>
                </div>
              </article>
            `;
          })
          .join("")}
      </section>
      <section class="surface surface-pad">
        <p class="eyebrow">Sõprade põhjal</p>
        <div class="saved-grid">
          ${places
            .slice()
            .sort((a, b) => b.friendRating - a.friendRating)
            .slice(0, 3)
            .map((place) => placeCard(place, true))
            .join("")}
        </div>
      </section>
    </div>
  `;
}

function renderReviewsPage() {
  const visibleReviews = reviews.filter((review) => state.ratingScope === "koik" || review.scope === "sobrad");
  return `
    <div class="page-stack">
      <section class="surface surface-pad">
        <div class="row-between">
          <div>
            <p class="eyebrow">Hinnangud</p>
            <h2>Sõprade ja võõraste kogemus ühes kohas.</h2>
          </div>
          <div class="segmented" role="tablist" aria-label="Hinnangute filter">
            <button type="button" class="${state.ratingScope === "koik" ? "is-active" : ""}" data-rating-scope="koik">Kõik</button>
            <button type="button" class="${state.ratingScope === "sobrad" ? "is-active" : ""}" data-rating-scope="sobrad">Sõbrad</button>
          </div>
        </div>
      </section>
      <section class="feed-grid">
        ${visibleReviews
          .map((review) => {
            const place = places.find((item) => item.id === review.placeId);
            return `
              <article class="feed-card">
                <div class="feed-head">
                  <div class="row-between">
                    <span class="avatar">${review.person.charAt(0)}</span>
                    <div>
                      <h3>${review.person}</h3>
                      <div class="meta-line">${place.name} · ${place.district}</div>
                    </div>
                  </div>
                  <div class="rating-line">${icon("star")} <strong>${review.rating}</strong></div>
                </div>
                <p class="quote">${review.text}</p>
                <div class="button-row">
                  <button class="small-action" type="button" data-place="${place.id}">${icon("map")} Ava kaardil</button>
                  <button class="small-action" type="button" data-save="${place.id}">${icon("bookmark")} Salvesta</button>
                </div>
              </article>
            `;
          })
          .join("")}
      </section>
    </div>
  `;
}

function renderSavedPage() {
  const savedPlaces = places.filter((place) => state.saved.has(place.id));
  const collections = [
    { title: "Õppimine", count: savedPlaces.filter((place) => place.activity.includes("Õppimine")).length, icon: "work" },
    { title: "Sünnipäev", count: savedPlaces.filter((place) => place.activity.includes("Sünnipäev")).length, icon: "heart" },
    { title: "Pidu", count: savedPlaces.filter((place) => place.activity.includes("Pidu")).length, icon: "party" },
    { title: "Töötamine", count: savedPlaces.filter((place) => place.activity.includes("Töötamine")).length, icon: "work" },
  ];

  return `
    <div class="page-stack">
      <section class="collection-grid">
        ${collections
          .map(
            (collection) => `
              <article class="collection-card">
                <div class="collection-head">
                  <span class="place-icon">${icon(collection.icon)}</span>
                  <span class="tag dark">${collection.count} kohta</span>
                </div>
                <h3>${collection.title}</h3>
                <p>Isiklik valik kohtadest, mida saab hiljem kiiresti avada.</p>
              </article>
            `,
          )
          .join("")}
      </section>
      <section class="saved-grid">
        ${savedPlaces.length
          ? savedPlaces.map((place) => placeCard(place)).join("")
          : emptyState("Sul pole veel salvestatud kohti", "Ava kaart ja märgi endale sobivad kohad järjehoidjaga.")}
      </section>
    </div>
  `;
}

function renderProfilePage() {
  const favoriteMood = "Rahulik";
  const savedPlaces = places.filter((place) => state.saved.has(place.id));
  const topCities = ["Tallinn", "Tartu", "Pärnu"]
    .map((city) => `${city}: ${savedPlaces.filter((place) => place.city === city).length}`)
    .join(" · ");
  return `
    <div class="profile-layout">
      <section class="page-stack">
        <div class="surface surface-pad profile-card">
          <div class="profile-avatar">M</div>
          <div>
            <p class="eyebrow">MoodMap profiil</p>
            <h2>Minu linnakaart</h2>
            <div class="meta-line">Tallinn · Eesti · ${favoriteMood} meeleolu</div>
            <div class="button-row">
              <button class="ghost-button" type="button">${icon("user")} Muuda profiili</button>
              <button class="ghost-button" type="button">${icon("download")} PWA valmis</button>
            </div>
          </div>
        </div>
        <div class="stats-grid">
          <div class="stat-tile"><strong>${savedPlaces.length}</strong><span class="meta-line">salvestust</span></div>
          <div class="stat-tile"><strong>${state.friends.length}</strong><span class="meta-line">sõpra</span></div>
          <div class="stat-tile"><strong>4.8</strong><span class="meta-line">sõprade keskmine</span></div>
          <div class="stat-tile"><strong>5</strong><span class="meta-line">tegevust</span></div>
        </div>
        <div class="surface surface-pad">
          <p class="eyebrow">Eelistused</p>
          <div class="chip-row">
          ${["Kohvikud", "Pargid", "Restoranid", "Skate pargid", "Vaiksed kohad", "Õhtused kohad"]
              .map((value, index) => `<button class="chip ${index < 3 ? "is-active" : ""}" type="button">${value}</button>`)
              .join("")}
          </div>
        </div>
      </section>
      <aside class="page-stack">
        <div class="profile-note">
          <p class="eyebrow">Minu kaart</p>
          <h3>Salvestatud päris kohtade põhjal</h3>
          <p>${topCities}</p>
        </div>
        <div class="profile-note">
          <p class="eyebrow">Järgmine soovitus</p>
          <h3>${savedPlaces[0]?.name || "Fotografiska Tallinn"}</h3>
          <p>${savedPlaces[0]?.note || "Ava kaart ja salvesta esimesed kohad."}</p>
        </div>
      </aside>
    </div>
  `;
}

function emptyState(title, text) {
  return `
    <div class="empty-state">
      <h3>${title}</h3>
      <p>${text}</p>
    </div>
  `;
}

function render() {
  renderNav();
  const route = currentRoute();
  const views = {
    kaart: renderMapPage,
    avasta: renderDiscoverPage,
    sobrad: renderFriendsPage,
    hinnangud: renderReviewsPage,
    salvestatud: renderSavedPage,
    profiil: renderProfilePage,
  };
  appView.innerHTML = views[route]();
  hydrateIcons();
}

function hydrateIcons() {
  document.querySelectorAll("[data-icon]").forEach((node) => {
    node.innerHTML = icons[node.dataset.icon] || "";
  });
}

function setRoute(route) {
  location.hash = route;
}

document.addEventListener("input", (event) => {
  if (event.target.matches("[data-search-input]")) {
    state.queryInput = event.target.value;
    state.query = state.queryInput.trim();

    if (currentRoute() === "kaart") {
      const list = filteredPlaces();
      state.activePlaceId = list[0]?.id || state.activePlaceId;
      render();
      requestAnimationFrame(() => {
        const input = document.querySelector("[data-search-input]");
        if (input) {
          input.focus();
          input.setSelectionRange(input.value.length, input.value.length);
        }
      });
    }
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.matches("[data-search-form]")) {
    event.preventDefault();
    const input = event.target.querySelector("[data-search-input]");
    state.queryInput = input?.value || state.queryInput;
    applySearch({ goToMap: event.target.dataset.searchForm === "home" });
  }
});

document.addEventListener("change", (event) => {
  const key = event.target.dataset.filter;
  if (key) {
    state[key] = event.target.value;
    render();
  }
});

document.addEventListener("click", async (event) => {
  const placeButton = event.target.closest("[data-place]");
  const saveButton = event.target.closest("[data-save]");
  const chipButton = event.target.closest("[data-chip]");
  const clearButton = event.target.closest("[data-clear-filters]");
  const addFriend = event.target.closest("[data-add-friend]");
  const activityButton = event.target.closest("[data-go-activity]");
  const ratingButton = event.target.closest("[data-rating-scope]");

  if (placeButton) {
    state.activePlaceId = placeButton.dataset.place;
    setRoute("kaart");
    render();
  }

  if (saveButton) {
    const id = saveButton.dataset.save;
    if (state.saved.has(id)) {
      state.saved.delete(id);
    } else {
      state.saved.add(id);
    }
    persistSaved();
    render();
  }

  if (chipButton) {
    const key = chipButton.dataset.chip;
    const value = chipButton.dataset.value;
    state[key] = state[key] === value ? "Kõik" : value;
    render();
  }

  if (clearButton) {
    state.query = "";
    state.queryInput = "";
    state.city = "Kõik";
    state.district = "Kõik";
    state.category = "Kõik";
    state.activity = "Kõik";
    state.mood = "Kõik";
    render();
  }

  if (addFriend) {
    const input = document.querySelector("#friendName");
    const name = input?.value.trim();
    if (name) {
      state.friends = [
        {
          name,
          city: "Tallinn",
          mood: "Rahulik",
          saves: 0,
          last: "Fotografiska Tallinn",
          initials: name.charAt(0).toLocaleUpperCase("et"),
        },
        ...state.friends,
      ];
      persistFriends();
      render();
    }
  }

  if (activityButton) {
    state.activity = activityButton.dataset.goActivity;
    setRoute("kaart");
    render();
  }

  if (ratingButton) {
    state.ratingScope = ratingButton.dataset.ratingScope;
    render();
  }

  if (event.target.closest("#installApp") && deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installButton.hidden = true;
  }
});

document.querySelector("#mobileSearchFocus").addEventListener("click", () => {
  setRoute("kaart");
  render();
  requestAnimationFrame(() => document.querySelector("#searchInput")?.focus());
});

window.addEventListener("hashchange", render);

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.hidden = false;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  });
}

if (!location.hash) {
  location.hash = "kaart";
}

render();
