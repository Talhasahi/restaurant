// ============================================================
// Central content/data for the Cafe Delites site.
// Edit here to change menu items, chefs, testimonials, etc.
// ============================================================

export type FilterKey =
  | "all"
  | "burgers"
  | "pizza"
  | "chicken"
  | "wraps"
  | "desserts"
  | "pasta";

export interface MenuItem {
  id: string;
  category: FilterKey; // used for filtering
  categoryLabel: string; // display label
  img: string;
  title: string;
  shortDesc: string;
  desc: string;
  price: string;
  oldPrice?: string;
  rating: number;
  reviews: number;
  cal: number;
  time: number;
  tags: string[];
  badge?: { text: string; kind?: "hot" | "new" | "" };
}

export interface CategoryCard {
  filter: FilterKey;
  img: string;
  name: string;
  count: string;
}

export interface GalleryItem {
  img: string;
  title: string;
  desc: string;
}

export interface Chef {
  img: string;
  name: string;
  role: string;
  exp: string;
}

export interface Testimonial {
  img: string;
  name: string;
  role: string;
  text: string;
}

export interface BlogSection {
  heading?: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  img: string;
  day: string;
  month: string;
  tag: string;
  title: string;
  author: string;
  comments: string;
  readTime: string;
  excerpt: string;
  content: BlogSection[];
}

export interface TimelineItem {
  year: string;
  title: string;
  text: string;
}

export interface HoursRow {
  day: string;
  time: string;
  open: boolean;
}

export const NAV_LINKS = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#chefs", label: "Chefs" },
  { href: "#reservation", label: "Reservation" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#contact-section", label: "Contact" },
];

export const MARQUEE_ITEMS = [
  "Crispy Fried Chicken",
  "Gourmet Burgers",
  "Artisan Pizzas",
  "Fresh Wraps & Rolls",
  "Loaded Fries",
  "Ice Cream Shakes",
  "Grilled Sandwiches",
];

export const HERO_STATS = [
  { num: "850+", label: "Happy Customers" },
  { num: "120+", label: "Menu Items" },
  { num: "15+", label: "Expert Chefs" },
  { num: "12yr", label: "Experience" },
];

export const CATEGORY_CARDS: CategoryCard[] = [
  { filter: "all", img: "/img/category/1.jpg", name: "All Items", count: "99 items" },
  { filter: "burgers", img: "/img/category/2.jpg", name: "Burgers", count: "24 items" },
  { filter: "pizza", img: "/img/category/3.jpg", name: "Pizza", count: "18 items" },
  { filter: "chicken", img: "/img/category/4.jpg", name: "Fried Chicken", count: "15 items" },
  { filter: "wraps", img: "/img/category/5.jpg", name: "Wraps", count: "12 items" },
  { filter: "desserts", img: "/img/category/6.jpg", name: "Desserts", count: "20 items" },
];

export const MENU_FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "burgers", label: "Burgers" },
  { key: "pizza", label: "Pizza" },
  { key: "chicken", label: "Chicken" },
  { key: "wraps", label: "Wraps" },
  { key: "desserts", label: "Desserts" },
  { key: "pasta", label: "Pasta" },
];

export const SEARCH_CATEGORIES: { cat: FilterKey; img: string; label: string }[] = [
  { cat: "all", img: "/img/menu/1.jpg", label: "All Items" },
  { cat: "burgers", img: "/img/menu/1.jpg", label: "Burgers" },
  { cat: "pizza", img: "/img/menu/2.jpg", label: "Pizza" },
  { cat: "chicken", img: "/img/menu/3.jpg", label: "Chicken" },
  { cat: "wraps", img: "/img/menu/4.jpg", label: "Wraps" },
  { cat: "pasta", img: "/img/menu/5.jpg", label: "Pasta" },
  { cat: "desserts", img: "/img/menu/6.jpg", label: "Desserts" },
];

export const TRENDING_SEARCHES = [
  "Smash Burger",
  "Nashville Chicken",
  "Truffle Pizza",
  "Lava Cake",
  "Loaded Fries",
  "Mango Shake",
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "smash-burger",
    category: "burgers",
    categoryLabel: "Burgers",
    img: "/img/menu/1.jpg",
    title: "Classic Smash Burger",
    shortDesc:
      "Double smashed patty, cheddar, caramelized onions, pickles & special sauce",
    desc: "Double smashed patty, cheddar cheese, caramelized onions, house pickles and our legendary special sauce. Made fresh to order on a toasted brioche bun.",
    price: "$14.99",
    oldPrice: "$18.99",
    rating: 4.9,
    reviews: 128,
    cal: 620,
    time: 12,
    tags: ["Spicy", "Bestseller", "Beef"],
    badge: { text: "Hot", kind: "hot" },
  },
  {
    id: "margherita-royale",
    category: "pizza",
    categoryLabel: "Pizza",
    img: "/img/menu/2.jpg",
    title: "Margherita Royale",
    shortDesc:
      "San Marzano tomatoes, buffalo mozzarella, basil & truffle oil on sourdough",
    desc: "San Marzano tomatoes, fresh buffalo mozzarella, fragrant basil leaves, drizzled with Italian truffle oil on a hand-stretched sourdough base.",
    price: "$19.99",
    oldPrice: "$24.99",
    rating: 4.8,
    reviews: 95,
    cal: 480,
    time: 18,
    tags: ["Vegetarian", "New", "Italian"],
    badge: { text: "New", kind: "new" },
  },
  {
    id: "nashville-chicken",
    category: "chicken",
    categoryLabel: "Chicken",
    img: "/img/menu/3.jpg",
    title: "Nashville Hot Chicken",
    shortDesc:
      "Crispy fried chicken in fiery Nashville spice blend with honey drizzle",
    desc: "Extra-crispy fried chicken tossed in our signature fiery Nashville spice blend, served with honey drizzle and house pickles on a toasted brioche bun.",
    price: "$12.99",
    oldPrice: "$16.99",
    rating: 5.0,
    reviews: 210,
    cal: 710,
    time: 15,
    tags: ["Spicy", "Bestseller", "Crispy"],
    badge: { text: "Best Seller", kind: "" },
  },
  {
    id: "fajita-wrap",
    category: "wraps",
    categoryLabel: "Wraps",
    img: "/img/menu/4.jpg",
    title: "Loaded Fajita Wrap",
    shortDesc:
      "Grilled chicken, peppers, sour cream & guacamole in a warm tortilla",
    desc: "Grilled chicken strips, sauteed bell peppers and onions, sour cream, fresh guacamole and salsa wrapped in a warm flour tortilla with melted cheddar.",
    price: "$10.99",
    rating: 4.5,
    reviews: 74,
    cal: 520,
    time: 10,
    tags: ["Grilled", "Fresh", "Mexican"],
  },
  {
    id: "lava-cake",
    category: "desserts",
    categoryLabel: "Desserts",
    img: "/img/menu/5.jpg",
    title: "Nutella Lava Cake",
    shortDesc:
      "Molten chocolate cake with Nutella center, vanilla ice cream & caramel",
    desc: "Warm molten chocolate cake with a gooey Nutella center, served alongside Madagascar vanilla bean ice cream with salted caramel drizzle and fresh berries.",
    price: "$8.99",
    oldPrice: "$11.99",
    rating: 4.9,
    reviews: 56,
    cal: 390,
    time: 8,
    tags: ["Sweet", "New", "Chocolate"],
    badge: { text: "New", kind: "new" },
  },
  {
    id: "truffle-pasta",
    category: "pasta",
    categoryLabel: "Pasta",
    img: "/img/menu/6.jpg",
    title: "Truffle Mushroom Pasta",
    shortDesc:
      "Al dente tagliatelle, wild mushrooms, black truffle, parmesan & thyme",
    desc: "Al dente tagliatelle tossed with mixed wild mushrooms, freshly shaved black truffle, aged parmesan, fresh thyme and a touch of cream in garlic butter.",
    price: "$16.99",
    rating: 4.9,
    reviews: 88,
    cal: 560,
    time: 20,
    tags: ["Vegetarian", "Chef's Pick", "Italian"],
    badge: { text: "Chef's Pick", kind: "hot" },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    img: "/img/portfolio/work1.jpg",
    title: "Gourmet Burgers",
    desc: "Our award-winning smash burgers, hand-crafted with 100% premium beef, aged cheddar and house-made sauces.",
  },
  {
    img: "/img/portfolio/work2.jpg",
    title: "Wood-Fired Pizza",
    desc: "Authentic Neapolitan-style pizzas fired at 900deg F in our wood-burning stone oven for the perfect char.",
  },
  {
    img: "/img/portfolio/work3.jpg",
    title: "Crispy Fried Chicken",
    desc: "Double-brined, hand-battered chicken fried to golden perfection using our 15-spice secret blend.",
  },
  {
    img: "/img/portfolio/work4.jpg",
    title: "Sweet Desserts",
    desc: "Handcrafted desserts - from molten lava cakes to artisan ice cream sundaes and seasonal pastries.",
  },
  {
    img: "/img/portfolio/work5.jpg",
    title: "Fresh Wraps & Rolls",
    desc: "Loaded fresh wraps packed with grilled proteins, crunchy vegetables and our house-made sauces.",
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    year: "2012",
    title: "Evolution of Restaurants",
    text: "Cafe Delites opens its first 20-seat diner on Flavor Street. Within 3 months, lines stretch around the block every evening as word of our food spreads.",
  },
  {
    year: "2015",
    title: "Fine Dining & The Concept",
    text: "Expanding the vision - we introduced our signature tasting menu and hired our first Michelin-trained chef, elevating our craft to remarkable new heights.",
  },
  {
    year: "2019",
    title: "Modern Fast Food Origins",
    text: "Launched our signature fast-food line, merging gourmet quality with speed and convenience. Within 6 months we won 3 prestigious culinary awards nationally.",
  },
  {
    year: "2026",
    title: "National Expansion",
    text: "Now operating in 8 cities across the US with an online delivery platform handling 10,000+ orders weekly - and growing every single day.",
  },
];

export const CHEFS: Chef[] = [
  { img: "/img/chefs/1.jpg", name: "Alice Mortal", role: "Head Chef", exp: "12 years experience" },
  { img: "/img/chefs/2.jpg", name: "Michael Corn", role: "Grill Master", exp: "8 years experience" },
  { img: "/img/chefs/3.jpg", name: "Faz Chowdel", role: "Pastry Chef", exp: "10 years experience" },
  { img: "/img/chefs/4.jpg", name: "William Latnum", role: "Pizza Artisan", exp: "9 years experience" },
];

export const HOURS: HoursRow[] = [
  { day: "Monday - Tuesday", time: "Closed", open: false },
  { day: "Wednesday - Thursday", time: "09:00 AM - 10:00 PM", open: true },
  { day: "Friday", time: "09:00 AM - 11:00 PM", open: true },
  { day: "Saturday", time: "10:00 AM - 11:30 PM", open: true },
  { day: "Sunday", time: "11:00 AM - 09:00 PM", open: true },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    img: "/img/testimonial/1.jpg",
    name: "Monica Wilber",
    role: "Regular Customer",
    text: "Honestly the best burgers I've ever had. The smash burger is incredible - perfectly crispy edges, juicy inside, and those pickles! We come every Friday now.",
  },
  {
    img: "/img/testimonial/2.jpg",
    name: "Cameron Fox",
    role: "Food Blogger",
    text: "Ordered delivery and the food arrived hot and fresh in 22 minutes. Portions are generous. Cafe Delites has become my go-to comfort food spot without question.",
  },
  {
    img: "/img/testimonial/3.jpg",
    name: "Priya Sharma",
    role: "Food Enthusiast",
    text: "The truffle pasta blew my mind. I didn't expect that quality from a fast food place. Great ambiance, super friendly staff. Highly recommended!",
  },
  {
    img: "/img/testimonial/4.jpg",
    name: "David Park",
    role: "Corporate Client",
    text: "Catered our office party of 50 people and everything was flawless. Fresh, delicious, on time and well presented. Nashville chicken was the absolute star!",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "healthy-fast-food-myth-or-reality",
    img: "/img/blog/1.jpg",
    day: "14",
    month: "Mar",
    tag: "Food & Health",
    title: "Healthy Fast Food: A Myth or Beautiful Reality",
    author: "James Writer",
    comments: "24 Comments",
    readTime: "6 min read",
    excerpt:
      "Fast food and \"healthy\" rarely share a sentence — but that's changing fast. Here's how a modern kitchen can serve speed and nutrition on the same plate.",
    content: [
      {
        paragraphs: [
          "For decades the words \"fast\" and \"healthy\" felt like opposites. Speed meant deep fryers, heavy sauces, and portions built for indulgence rather than nourishment. But the way we cook — and the way guests eat — has shifted, and a new generation of kitchens is proving the trade-off was never as fixed as we thought.",
          "At Cafe Delites we started from a simple question: what if the meal that arrives in ten minutes could be the one you feel good about an hour later? The answer turned out to be less about cutting things out and more about building every dish on a better foundation.",
        ],
      },
      {
        heading: "It Starts With the Ingredients",
        paragraphs: [
          "A burger is only as good as what goes into it. We grill over an open flame instead of drowning everything in oil, we bake our buns fresh each morning, and we lean on herbs and citrus to carry flavour that would otherwise come from salt and sugar.",
          "Swapping a single fried side for a charred-vegetable one, or a sugary soda for a house-made iced tea, changes the whole balance of a meal without asking anyone to give up the food they came for.",
        ],
      },
      {
        heading: "Balance, Not Restriction",
        paragraphs: [
          "Healthy fast food isn't about a menu of sad salads. It's about giving guests real choices — lighter portions when they want them, plant-forward plates that don't feel like a compromise, and full-flavour classics made with cleaner ingredients.",
          "So is healthy fast food a myth? Not anymore. It's a beautiful, delicious reality — and it tastes a lot better than the reputation fast food spent years earning.",
        ],
      },
    ],
  },
  {
    slug: "is-fast-food-getting-healthier",
    img: "/img/blog/2.jpg",
    day: "28",
    month: "Feb",
    tag: "Food Science",
    title: "Is Fast Food Getting Healthier? Here's What We Found",
    author: "Sarah Grain",
    comments: "18 Comments",
    readTime: "5 min read",
    excerpt:
      "We dug into the menus, the sourcing, and the science behind today's quick meals. The short version: the fast-food plate has quietly transformed.",
    content: [
      {
        paragraphs: [
          "We spent a season looking closely at how quick-service kitchens actually operate — from where they source produce to how they cook it — and the picture is far more encouraging than the headlines suggest. Fast food is changing, and the change is structural, not cosmetic.",
        ],
      },
      {
        heading: "Cleaner Oils and Smarter Cooking",
        paragraphs: [
          "The biggest shift happens out of sight. Kitchens are moving away from partially hydrogenated fats, air-frying where they once deep-fried, and grilling proteins to render fat instead of trapping it. The result is food that carries the same crunch and char with a fraction of the heaviness.",
        ],
      },
      {
        heading: "Transparency Is the New Normal",
        paragraphs: [
          "Guests now expect to know what's on their plate. Calorie counts, allergen labels, and honest ingredient lists have moved from fine print to front-and-centre — and that pressure has pushed the whole industry to reformulate quietly in the background.",
          "The verdict from our research is clear: fast food is getting healthier, and the kitchens leading that change are the ones treating nutrition as a feature, not an afterthought.",
        ],
      },
    ],
  },
  {
    slug: "hot-chickpea-flake-crackin-recipe",
    img: "/img/blog/3.jpg",
    day: "05",
    month: "Jan",
    tag: "Recipes",
    title: "Innovative Hot Chickpeas Flake Crackin' Recipe at Home",
    author: "Chef Marcus",
    comments: "32 Comments",
    readTime: "8 min read",
    excerpt:
      "Crunchy, spicy, and dangerously snackable — Chef Marcus shares the chickpea flake recipe that keeps disappearing from our pass.",
    content: [
      {
        paragraphs: [
          "Every kitchen has that one snack the staff can't stop stealing off the pass. For us it's these hot chickpea flakes — crisp, blistered, and coated in a spice blend that hits sweet, smoky, and hot all at once. The best part is you can make them at home with a single tray and a hot oven.",
        ],
      },
      {
        heading: "What You'll Need",
        paragraphs: [
          "Two cans of chickpeas (drained and patted very dry), three tablespoons of olive oil, a teaspoon each of smoked paprika and cumin, half a teaspoon of chilli flakes, a pinch of sugar, and flaky salt to finish. Drying the chickpeas thoroughly is the single most important step — moisture is the enemy of crunch.",
        ],
      },
      {
        heading: "The Method",
        paragraphs: [
          "Toss the dried chickpeas in the oil and roast at 200°C for 25 to 30 minutes, shaking the tray halfway, until they rattle and turn deep golden. The moment they leave the oven, tumble them with the spice mix so it clings to the hot oil.",
          "Finish with flaky salt and eat them warm, while they still crackle. Scatter them over a salad, spoon them onto hummus, or just eat them straight from the bowl — we won't judge, because that's exactly what we do.",
        ],
      },
    ],
  },
];

// Look up a single post by its URL slug (used by the /blog/[slug] route).
export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export const CONTACT_INFO = {
  phone: "+1 (800) 123-4567",
  email: "hello@cafedelites.com",
  address: "42 Flavor Street, NY",
  addressFull: "42 Flavor Street, Manhattan, New York, NY 10001",
  hours: "Wed - Sun: 9 AM - 11 PM",
};
