import { BLOG_POSTS, type BlogPost, type BlogSection } from "@/lib/data";
import type { Locale } from "./config";

// Hungarian overlay for the blog posts, keyed by slug. Structural fields
// (slug, img, day, author) come from lib/data.ts; only text is translated here.
type BlogTranslation = {
  month: string;
  tag: string;
  title: string;
  comments: string;
  readTime: string;
  excerpt: string;
  content: BlogSection[];
};

const BLOG_HU: Record<string, BlogTranslation> = {
  "healthy-fast-food-myth-or-reality": {
    month: "Márc",
    tag: "Étel és Egészség",
    title: "Egészséges Gyorsétel: Mítosz vagy Szép Valóság",
    comments: "24 hozzászólás",
    readTime: "6 perc olvasás",
    excerpt:
      "A gyorsétel és az „egészséges” ritkán kerül egy mondatba - de ez gyorsan változik. Így szolgálhat fel egy modern konyha sebességet és tápértéket ugyanazon a tányéron.",
    content: [
      {
        paragraphs: [
          "Évtizedeken át a „gyors” és az „egészséges” szavak ellentétnek tűntek. A gyorsaság olajsütőket, nehéz szószokat és inkább élvezetre, mint táplálásra tervezett adagokat jelentett. De ahogy főzünk - és ahogy a vendégek esznek - megváltozott, és a konyhák új generációja bizonyítja, hogy a kompromisszum sosem volt olyan kőbe vésett, mint hittük.",
          "A Cafe Delites-nél egy egyszerű kérdésből indultunk ki: mi lenne, ha a tíz perc alatt megérkező étel lehetne az, amitől egy órával később is jól érzed magad? A válasz kevésbé a dolgok elhagyásáról szólt, inkább arról, hogy minden fogást jobb alapokra építsünk.",
        ],
      },
      {
        heading: "Az Alapanyagokkal Kezdődik",
        paragraphs: [
          "Egy burger csak annyira jó, mint ami belekerül. Nyílt lángon grillezünk ahelyett, hogy mindent olajba fojtanánk, minden reggel frissen sütjük a bucijainkat, és fűszerekre és citrusra támaszkodunk, hogy olyan ízt hozzunk, amely egyébként sóból és cukorból jönne.",
          "Ha egyetlen sült köretet egy grillezett zöldségesre cserélsz, vagy egy cukros üdítőt egy házi jeges teára, az egész étkezés egyensúlya megváltozik anélkül, hogy bárkinek le kellene mondania arról az ételről, amiért jött.",
        ],
      },
      {
        heading: "Egyensúly, Nem Megvonás",
        paragraphs: [
          "Az egészséges gyorsétel nem szomorú saláták étlapja. Arról szól, hogy valódi választást adjunk a vendégeknek - könnyedebb adagokat, amikor arra vágynak, növényközpontú fogásokat, amelyek nem tűnnek kompromisszumnak, és teljes ízű klasszikusokat tisztább alapanyagokból.",
          "Szóval mítosz az egészséges gyorsétel? Már nem. Ez egy gyönyörű, finom valóság - és sokkal jobb az íze, mint az a hírnév, amelyet a gyorsétel évek alatt szerzett.",
        ],
      },
    ],
  },
  "is-fast-food-getting-healthier": {
    month: "Feb",
    tag: "Élelmiszertudomány",
    title: "Egészségesebb Lesz a Gyorsétel? Íme, Amit Találtunk",
    comments: "18 hozzászólás",
    readTime: "5 perc olvasás",
    excerpt:
      "Beleástuk magunkat az étlapokba, a beszerzésbe és a mai gyors ételek mögötti tudományba. Röviden: a gyorsétel-tányér csendben átalakult.",
    content: [
      {
        paragraphs: [
          "Egy egész szezont töltöttünk annak alapos vizsgálatával, hogyan is működnek valójában a gyorséttermi konyhák - a zöldségek beszerzésétől az elkészítésükig -, és a kép sokkal biztatóbb, mint amit a szalagcímek sugallnak. A gyorsétel változik, és a változás szerkezeti, nem kozmetikai.",
        ],
      },
      {
        heading: "Tisztább Olajok és Okosabb Főzés",
        paragraphs: [
          "A legnagyobb változás rejtve történik. A konyhák elhagyják a részben hidrogénezett zsírokat, forrólevegős sütést alkalmaznak ott, ahol korábban olajban sütöttek, és úgy grillezik a húsokat, hogy a zsír kisüljön, ne pedig benne maradjon. Az eredmény olyan étel, amely ugyanazt a ropogósságot és pörzsöt hozza, a nehézség töredékével.",
        ],
      },
      {
        heading: "Az Átláthatóság az Új Norma",
        paragraphs: [
          "A vendégek ma már elvárják, hogy tudják, mi van a tányérjukon. A kalóriaértékek, allergénjelölések és őszinte összetevőlisták az apró betűs részből előre és középre kerültek - és ez a nyomás az egész iparágat arra késztette, hogy csendben újrafogalmazza a recepteket a háttérben.",
          "Kutatásunk verdiktje egyértelmű: a gyorsétel egészségesebb lesz, és az ezt a változást vezető konyhák azok, amelyek a tápértéket funkcióként kezelik, nem utólagos gondolatként.",
        ],
      },
    ],
  },
  "hot-chickpea-flake-crackin-recipe": {
    month: "Jan",
    tag: "Receptek",
    title: "Innovatív Csípős Csicseriborsó-Pehely Recept Otthonra",
    comments: "32 hozzászólás",
    readTime: "8 perc olvasás",
    excerpt:
      "Ropogós, csípős és veszélyesen falatnyi - Marcus séf megosztja a csicseriborsó-pehely receptet, amely folyton eltűnik a pultunkról.",
    content: [
      {
        paragraphs: [
          "Minden konyhának van egy olyan nasija, amit a személyzet nem tud abbahagyni lopkodni a pultról. Nálunk ezek a csípős csicseriborsó-pelyhek - ropogósak, hólyagosak, és olyan fűszerkeverékbe forgatva, amely egyszerre édes, füstös és csípős. A legjobb az egészben, hogy otthon is elkészítheted egyetlen tepsivel és egy forró sütővel.",
        ],
      },
      {
        heading: "Amire Szükséged Lesz",
        paragraphs: [
          "Két konzerv csicseriborsó (lecsöpögtetve és nagyon szárazra törölve), három evőkanál olívaolaj, egy-egy teáskanál füstölt paprika és kömény, fél teáskanál chilipehely, egy csipet cukor és pikkelyes só a végére. A csicseriborsó alapos szárítása a legfontosabb lépés - a nedvesség a ropogósság ellensége.",
        ],
      },
      {
        heading: "Az Elkészítés",
        paragraphs: [
          "Forgasd a szárazra törölt csicseriborsót az olajba, és süsd 200 °C-on 25-30 percig, félidőben megrázva a tepsit, amíg zörögnek és mélyaranybarnára pirulnak. Amint kikerülnek a sütőből, keverd össze a fűszerkeverékkel, hogy rátapadjon a forró olajra.",
          "A végén szórd meg pikkelyes sóval, és melegen edd, amíg még ropognak. Szórd salátára, kanalazd hummuszra, vagy egyszerűen edd egyenesen a tálból - nem ítélkezünk, mert pontosan ezt tesszük mi is.",
        ],
      },
    ],
  },
};

// Localized blog posts. English returns the base data unchanged; Hungarian
// overlays the translated text onto each post's structural fields.
export function getBlogPosts(locale: Locale): BlogPost[] {
  if (locale === "en") return BLOG_POSTS;
  return BLOG_POSTS.map((p) => {
    const t = BLOG_HU[p.slug];
    return t ? { ...p, ...t } : p;
  });
}

export function getPostBySlug(locale: Locale, slug: string): BlogPost | undefined {
  return getBlogPosts(locale).find((p) => p.slug === slug);
}
