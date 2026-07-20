import type { Dictionary } from "./en";
import {
  CONTACT_INFO,
  MENU_ITEMS,
  CATEGORY_CARDS,
  MENU_FILTERS,
  GALLERY_ITEMS,
  TIMELINE,
  CHEFS,
  HOURS,
  TESTIMONIALS,
  HERO_STATS,
  SEARCH_CATEGORIES,
} from "@/lib/data";

// ---- Content overlays (keyed by id/index) -------------------------------
// Structural fields (img, price, rating, ...) come from lib/data.ts; only the
// Hungarian text is added here, then merged into fully-built localized arrays.

const CATEGORY_LABEL_HU: Record<string, string> = {
  Burgers: "Burgerek",
  Pizza: "Pizza",
  Chicken: "Csirke",
  Wraps: "Tekercsek",
  Desserts: "Desszertek",
  Pasta: "Tészta",
};

const MENU_HU: Record<
  string,
  { title: string; shortDesc: string; desc: string; tags: string[]; badge?: string }
> = {
  "smash-burger": {
    title: "Klasszikus Smash Burger",
    shortDesc: "Dupla préselt húspogácsa, cheddar, karamellizált hagyma, savanyúság és különleges szósz",
    desc: "Dupla préselt húspogácsa, cheddar sajt, karamellizált hagyma, házi savanyúság és legendás különleges szószunk. Frissen készítve, pirított briósz buciban.",
    tags: ["Csípős", "Sláger", "Marha"],
    badge: "Forró",
  },
  "margherita-royale": {
    title: "Margherita Royale",
    shortDesc: "San Marzano paradicsom, bivalymozzarella, bazsalikom és szarvasgombaolaj kovászos tésztán",
    desc: "San Marzano paradicsom, friss bivalymozzarella, illatos bazsalikomlevelek, olasz szarvasgombaolajjal meglocsolva, kézzel nyújtott kovászos alapon.",
    tags: ["Vegetáriánus", "Új", "Olasz"],
    badge: "Új",
  },
  "nashville-chicken": {
    title: "Nashville Csípős Csirke",
    shortDesc: "Ropogós rántott csirke tüzes Nashville fűszerkeverékben, mézzel meglocsolva",
    desc: "Extra ropogós rántott csirke a jellegzetes, tüzes Nashville fűszerkeverékünkben, mézzel és házi savanyúsággal, pirított briósz buciban.",
    tags: ["Csípős", "Sláger", "Ropogós"],
    badge: "Sláger",
  },
  "fajita-wrap": {
    title: "Megpakolt Fajita Tekercs",
    shortDesc: "Grillezett csirke, paprika, tejföl és guacamole meleg tortillában",
    desc: "Grillezett csirkecsíkok, pirított kaliforniai paprika és hagyma, tejföl, friss guacamole és salsa meleg liszttortillába tekerve, olvasztott cheddarral.",
    tags: ["Grillezett", "Friss", "Mexikói"],
  },
  "lava-cake": {
    title: "Nutella Lávasütemény",
    shortDesc: "Folyékony csokoládés sütemény Nutella közepével, vaníliafagylalttal és karamellel",
    desc: "Meleg, folyékony csokoládés sütemény ragacsos Nutella közepével, madagaszkári vaníliafagylalttal, sós karamellel meglocsolva és friss bogyós gyümölcsökkel.",
    tags: ["Édes", "Új", "Csokoládé"],
    badge: "Új",
  },
  "truffle-pasta": {
    title: "Szarvasgombás Gombás Tészta",
    shortDesc: "Al dente tagliatelle, erdei gombák, fekete szarvasgomba, parmezán és kakukkfű",
    desc: "Al dente tagliatelle vegyes erdei gombákkal, frissen reszelt fekete szarvasgombával, érlelt parmezánnal, friss kakukkfűvel és egy kevés tejszínnel, fokhagymás vajban.",
    tags: ["Vegetáriánus", "Séf ajánlata", "Olasz"],
    badge: "Séf ajánlata",
  },
};

const menuItems = MENU_ITEMS.map((m) => {
  const t = MENU_HU[m.id];
  return {
    ...m,
    categoryLabel: CATEGORY_LABEL_HU[m.categoryLabel] ?? m.categoryLabel,
    title: t.title,
    shortDesc: t.shortDesc,
    desc: t.desc,
    tags: t.tags,
    badge: m.badge ? { ...m.badge, text: t.badge ?? m.badge.text } : undefined,
  };
});

const CATEGORY_HU: Record<string, { name: string; count: string }> = {
  all: { name: "Összes", count: "99 tétel" },
  burgers: { name: "Burgerek", count: "24 tétel" },
  pizza: { name: "Pizza", count: "18 tétel" },
  chicken: { name: "Rántott Csirke", count: "15 tétel" },
  wraps: { name: "Tekercsek", count: "12 tétel" },
  desserts: { name: "Desszertek", count: "20 tétel" },
};
const categoryCards = CATEGORY_CARDS.map((c) => ({ ...c, ...CATEGORY_HU[c.filter] }));

const FILTER_HU: Record<string, string> = {
  all: "Összes",
  burgers: "Burgerek",
  pizza: "Pizza",
  chicken: "Csirke",
  wraps: "Tekercsek",
  desserts: "Desszertek",
  pasta: "Tészta",
};
const menuFilters = MENU_FILTERS.map((f) => ({ ...f, label: FILTER_HU[f.key] ?? f.label }));

const GALLERY_HU = [
  { title: "Ínyenc Burgerek", desc: "Díjnyertes smash burgereink, 100% prémium marhahúsból, érlelt cheddarral és házi szószokkal kézzel készítve." },
  { title: "Fatüzelésű Pizza", desc: "Autentikus nápolyi stílusú pizzák, fatüzelésű kőkemencénkben 480 °C-on sütve a tökéletes pörzsért." },
  { title: "Ropogós Rántott Csirke", desc: "Kétszer pácolt, kézzel bundázott csirke aranybarnára sütve a 15 fűszerből álló titkos keverékünkkel." },
  { title: "Édes Desszertek", desc: "Kézzel készített desszertek - a folyékony lávasüteményektől a kézműves fagylaltkelyhekig és szezonális süteményekig." },
  { title: "Friss Tekercsek", desc: "Megpakolt friss tekercsek grillezett fehérjékkel, ropogós zöldségekkel és házi szószainkkal." },
];
const galleryItems = GALLERY_ITEMS.map((g, i) => ({ ...g, ...GALLERY_HU[i] }));

const TIMELINE_HU = [
  { title: "Az Éttermek Fejlődése", text: "A Cafe Delites megnyitja első, 20 fős étkezdéjét a Flavor Streeten. 3 hónapon belül minden este a háztömb körül állnak sorban, ahogy híre megy az ételünknek." },
  { title: "Fine Dining és a Koncepció", text: "A víziót kiterjesztve bevezettük jellegzetes kóstolómenünket, és felvettük első Michelin-képzett séfünket, remek új magasságokba emelve a mesterségünket." },
  { title: "A Modern Gyorsétterem Kezdetei", text: "Elindítottuk jellegzetes gyorsétel-vonalunkat, amely az ínyenc minőséget gyorsasággal és kényelemmel ötvözi. 6 hónapon belül 3 rangos gasztronómiai díjat nyertünk országosan." },
  { title: "Országos Terjeszkedés", text: "Ma már 8 városban működünk az Egyesült Államokban, online kiszállítási platformmal, amely heti 10 000+ rendelést kezel - és napról napra növekszünk." },
];
const timeline = TIMELINE.map((t, i) => ({ ...t, ...TIMELINE_HU[i] }));

const CHEF_HU = [
  { role: "Séf", exp: "12 év tapasztalat" },
  { role: "Grillmester", exp: "8 év tapasztalat" },
  { role: "Cukrász", exp: "10 év tapasztalat" },
  { role: "Pizzamester", exp: "9 év tapasztalat" },
];
const chefs = CHEFS.map((c, i) => ({ ...c, ...CHEF_HU[i] }));

const HOURS_HU = [
  { day: "Hétfő - Kedd", time: "Zárva" },
  { day: "Szerda - Csütörtök", time: "09:00 - 22:00" },
  { day: "Péntek", time: "09:00 - 23:00" },
  { day: "Szombat", time: "10:00 - 23:30" },
  { day: "Vasárnap", time: "11:00 - 21:00" },
];
const hoursRows = HOURS.map((r, i) => ({ ...r, ...HOURS_HU[i] }));

const TESTI_HU = [
  { role: "Törzsvendég", text: "Őszintén a legjobb burgerek, amiket valaha ettem. A smash burger hihetetlen - tökéletesen ropogós szélek, szaftos belső, és azok a savanyúságok! Most már minden pénteken jövünk." },
  { role: "Gasztroblogger", text: "Rendeltem házhozszállítást, és az étel forrón és frissen érkezett 22 perc alatt. Bőségesek az adagok. A Cafe Delites kétségtelenül a kedvenc komfortételes helyemmé vált." },
  { role: "Ínyenc", text: "A szarvasgombás tészta lenyűgözött. Nem számítottam ilyen minőségre egy gyorsétteremtől. Nagyszerű hangulat, szuper barátságos személyzet. Csak ajánlani tudom!" },
  { role: "Céges ügyfél", text: "50 fős irodai bulinkat cateringelték, és minden hibátlan volt. Friss, finom, pontos és szépen tálalt. A Nashville csirke volt az abszolút sztár!" },
];
const testimonials = TESTIMONIALS.map((t, i) => ({ ...t, ...TESTI_HU[i] }));

const HERO_STAT_HU = ["Elégedett Vendég", "Menüpont", "Szakértő Séf", "Tapasztalat"];
const heroStats = HERO_STATS.map((s, i) => ({ ...s, label: HERO_STAT_HU[i] }));

const SEARCH_CAT_HU: Record<string, string> = {
  all: "Összes",
  burgers: "Burgerek",
  pizza: "Pizza",
  chicken: "Csirke",
  wraps: "Tekercsek",
  pasta: "Tészta",
  desserts: "Desszertek",
};
const searchCats = SEARCH_CATEGORIES.map((c) => ({ ...c, label: SEARCH_CAT_HU[c.cat] ?? c.label }));

// ---- Dictionary ----------------------------------------------------------

const hu: Dictionary = {
  meta: {
    title: "Cafe Delites - Kávézó és Étterem",
    description: "Cafe Delites - Kávézó és Étterem. Merész ízek prémium alapanyagokból.",
  },
  common: { close: "Bezárás", search: "Keresés", prev: "Előző", next: "Következő" },
  contact: CONTACT_INFO,
  nav: {
    links: [
      { href: "#hero", label: "Kezdőlap" },
      { href: "#about", label: "Rólunk" },
      { href: "#menu", label: "Étlap" },
      { href: "#chefs", label: "Séfek" },
      { href: "#reservation", label: "Foglalás" },
      { href: "#testimonials", label: "Vélemények" },
      { href: "#contact-section", label: "Kapcsolat" },
    ],
    orderNow: "Rendelés",
    language: "Nyelv",
    langNames: { en: "English", hu: "Magyar" },
  },
  topbar: { freeDelivery: "Ingyenes kiszállítás ma!" },
  hero: {
    bgText: "ÉTEL",
    badge: "New York #1 értékelésű gyorsétterme",
    titleLead: "Finom",
    titleHl: "Gyorsétel",
    titleTail: "minden pillanatra",
    desc: "Merész ízek prémium alapanyagokból. A ropogós burgerektől az ínyenc pizzákig - minden falat egy élmény, amit érdemes megízlelni.",
    exploreMenu: "Étlap felfedezése",
    watchStory: "Nézd meg a történetünk",
    stats: heroStats,
    cardHotDeal: "Forró Ajánlat",
    cardHotDealSub: "Ma 30% kedvezmény",
    cardReviews: "2k+ értékelés",
    cardFast: "20 perc",
    cardFastSub: "Gyors kiszállítás",
  },
  marquee: [
    "Ropogós Rántott Csirke",
    "Ínyenc Burgerek",
    "Kézműves Pizzák",
    "Friss Tekercsek",
    "Megpakolt Sültkrumpli",
    "Fagylaltos Turmixok",
    "Grillezett Szendvicsek",
  ],
  category: {
    label: "Amit Kínálunk",
    titleLead: "Válassz",
    titleHl: "Kategóriát",
    desc: "A sercegő burgerektől az egzotikus világkonyhákig - találd meg a kedvencedet az étlapunkon",
    cards: categoryCards,
  },
  about: {
    yearsBadge: "12+",
    yearsLabel: ["A kiválóság", "évei"],
    label: "A Történetünk",
    titleLead: "Meghívunk, Látogass El",
    titleHl: "Éttermünkbe",
    desc: "2012-ben alapítva a Cafe Delites egy kis sarki helyként indult egy nagy álommal - hogy olyan ételt szolgáljon fel, amely összehozza az embereket. Ma büszkék vagyunk arra, hogy hetente több ezer elégedett vendéget szolgálunk ki ugyanazzal a szenvedéllyel, amellyel az egész kezdődött.",
    features: [
      { title: "100% Friss Alapanyagok", text: "Helyben és fenntartható módon szerezzük be. Minden alapanyagot naponta, kézzel válogatunk a maximális frissességért." },
      { title: "Díjnyertes Receptek", text: "Jellegzetes receptjeink 5 éve egymás után nyernek országos gasztronómiai díjakat." },
      { title: "Villámgyors Kiszállítás", text: "Rendelj online, és 25 percen belül forró, friss ételt kapsz az ajtódhoz, garantáltan." },
    ],
    viewMenu: "Teljes Étlap",
  },
  menu: {
    label: "Ami Sül-Fő",
    titleLead: "Finom",
    titleHl: "Étlapunk",
    filters: menuFilters,
    items: menuItems,
    viewFull: "Teljes Étlap",
    viewDetails: "Részletek",
  },
  menuModal: {
    reviews: "értékelés",
    kcal: "kcal",
    min: "perc",
    calories: "Kalória",
    prepTime: "Elkészítés",
    rating: "Értékelés",
  },
  special: {
    tag: "Korlátozott Ideig",
    titleLine1: "30% Kedvezmény",
    titleLine2: "Jellegzetes",
    titleHl: "Burger",
    titleLine3: "Menünkre",
    desc: "Ne hagyd ki a hétvégi ajánlatunkat - szerezd meg díjnyertes jellegzetes burger combónkat megpakolt sültkrumplival és prémium turmixszal verhetetlen áron.",
    hours: "Óra",
    minutes: "Perc",
    seconds: "Másodperc",
    grabDeal: "Lecsapok Rá",
  },
  gallery: {
    label: "Ételkínálat",
    titleLead: "Nézd Meg a",
    titleHl: "Gyorsételeinket",
    items: galleryItems,
  },
  history: {
    label: "Az Utunk",
    titleLead: "Egy Étterem",
    titleHl: "Története",
    desc: "A szerény kezdetektől a város legkedveltebb étterméig - minden fejezet szenvedéllyel íródott.",
    timeline: timeline,
  },
  chefs: {
    label: "A Konyhai Csapat",
    titleLead: "Ismerd Meg Szakértő",
    titleHl: "Séfjeinket",
    items: chefs,
  },
  hours: {
    label: "Nyitvatartás",
    titleLead: "Nyitva Állunk",
    titleHl: "Neked",
    rows: hoursRows,
    orderOnline: "Rendelj Online",
    orderOnlineDesc: "Kapj forró ételt 25 percen belül házhoz",
    orderNow: "Rendelés →",
    findUs: "Találj Meg",
    addressLabel: "Cím",
    phoneLabel: "Telefon",
    emailLabel: "E-mail",
  },
  testimonials: {
    label: "Amit Mondanak",
    titleLead: "Vendégeink",
    titleHl: "Véleménye",
    items: testimonials,
  },
  reservation: {
    label: "Asztalfoglalás",
    titleLead: "Foglalj",
    titleHl: "Asztalt",
    desc: "Foglald le asztalodat egy emlékezetes vacsoraélményhez. Hétvégi estékre 24 órával előre javasoljuk a foglalást.",
    contactInfo: "Elérhetőség",
    contactSub: "Szívesen segítünk megtervezni a tökéletes vacsoraélményt.",
    info: [
      { label: "Nyitvatartás", value: "Sze - Vas, 9:00 - 23:00" },
      { label: "Foglalás telefonon", value: CONTACT_INFO.phone },
      { label: "Csoportos Étkezés", value: "Külön menük 10+ fő részére" },
      { label: "Helyszín", value: CONTACT_INFO.address },
    ],
    guests: ["1 fő", "2 fő", "3 - 4 fő", "5 - 6 fő", "7 - 10 fő", "10+ fő"],
    fullName: "Teljes Név *",
    phone: "Telefonszám *",
    email: "E-mail Cím *",
    numGuests: "Vendégek Száma *",
    date: "Dátum *",
    time: "Időpont *",
    specialRequests: "Különleges Kérések",
    phName: "Kovács János",
    phPhone: "+36 (30) 000-0000",
    phEmail: "te@email.com",
    phRequests: "Allergiák, étkezési igények, különleges alkalmak...",
    booking: "Foglalás...",
    confirm: "Foglalás Megerősítése",
    success: "Asztal lefoglalva! Hamarosan e-mailben visszaigazoljuk.",
  },
  newsletter: {
    label: "Maradj Kapcsolatban",
    titleLead: "Iratkozz Fel Exkluzív",
    titleHl: "Ajánlatokért",
    desc: "15% kedvezmény az első rendelésedre, plusz korai hozzáférés az új menüpontokhoz",
    placeholder: "Add meg az e-mail címed...",
    subscribe: "Feliratkozás",
    subscribed: "✓ Feliratkozva!",
    noSpam: "Nincs spam, bármikor leiratkozhatsz.",
  },
  contactSection: {
    label: "Lépj Kapcsolatba",
    titleLead: "Kapcsolat",
    titleHl: "Velünk",
    desc: "Van kérdésed, visszajelzésed, vagy különleges eseményt terveznél? Örömmel hallunk felőled.",
    talk: "Beszéljünk",
    talkSub: "Nyitvatartási időben általában 2 órán belül válaszolunk.",
    info: [
      { label: "Cím", value: "42 Flavor Street, Manhattan, New York, NY 10001" },
      { label: "Telefon", value: CONTACT_INFO.phone },
      { label: "E-mail", value: CONTACT_INFO.email },
      { label: "Nyitvatartás", value: "Sze - Vas: 9:00 - 23:00" },
    ],
    subjects: ["Általános Kérdés", "Catering és Események", "Visszajelzés", "Partnerség", "Média és Sajtó"],
    yourName: "A Neved *",
    email: "E-mail Cím *",
    phone: "Telefonszám",
    subject: "Tárgy *",
    message: "Üzenet *",
    phName: "Kovács János",
    phEmail: "te@email.com",
    phPhone: "+36 (30) 000-0000",
    phMessage: "Írd ide az üzeneted...",
    sending: "Küldés...",
    send: "Üzenet Küldése",
    success: "Üzenet elküldve! 2 órán belül válaszolunk.",
  },
  footer: {
    desc: "A világ legfinomabb ízeit hozzuk össze gyors, barátságos és megfizethető élményben. Minden fogás szeretettel készül.",
    quickLinksTitle: "Gyors Linkek",
    quickLinks: [
      { href: "#hero", label: "Kezdőlap" },
      { href: "#about", label: "Rólunk" },
      { href: "#menu", label: "Étlapunk" },
      { href: "#reservation", label: "Foglalás" },
      { href: "#blog", label: "Blog" },
      { href: "#contact-section", label: "Kapcsolat" },
    ],
    ourMenuTitle: "Étlapunk",
    ourMenu: ["Burgerek", "Pizza", "Rántott Csirke", "Tekercsek", "Tészta", "Desszertek"],
    getInTouchTitle: "Lépj Kapcsolatba",
    addressLabel: "Cím",
    addressValue: "42 Flavor Street, Manhattan, NY 10001",
    phoneLabel: "Telefon",
    hoursLabel: "Nyitva",
    hoursValue: "Sze - Vas: 09:00 - 23:00",
    copyright: "Minden jog fenntartva. Készült",
    legal: ["Adatvédelem", "Feltételek", "Sütik"],
  },
  search: {
    craving: "Mire vágysz ma?",
    placeholder: "Keress burgert, pizzát, csirkét...",
    categories: searchCats,
    trendingTitle: "Népszerű Keresések",
    trending: ["Smash Burger", "Nashville Csirke", "Szarvasgombás Pizza", "Lávasütemény", "Megpakolt Sültkrumpli", "Mangós Turmix"],
  },
  blog: {
    homeLabel: "Hírek és Újdonságok",
    homeTitleLead: "Legfrissebb",
    homeTitleHl: "Blog",
    homeTitleTail: "Bejegyzéseink",
    viewAll: "Összes Bejegyzés",
    readMore: "Tovább",
    pageLabel: "Hírek és Újdonságok",
    pageTitleLead: "A",
    pageTitleHl: "Blogunk",
    crumbHome: "Kezdőlap",
    crumbBlog: "Blog",
    relatedLabel: "Olvass Tovább",
    relatedTitleLead: "Kapcsolódó",
    relatedTitleHl: "Bejegyzések",
    backToAll: "Vissza az összes bejegyzéshez",
    notFound: "A bejegyzés nem található",
    listTitle: "Blog - Cafe Delites",
    listDescription: "Történetek, receptek és gasztronómiai olvasmányok a Cafe Delites konyhájából.",
  },
};

export default hu;
