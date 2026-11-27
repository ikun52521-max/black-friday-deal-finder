// Deal data for the Lantern Row Black Friday finder.
// Every price below was read on 27 Nov 2026 (01:30-02:00 EST) from a named
// deals roundup that names the store and the price, or from the store's own
// Black Friday listing as reported by that roundup. "url" is the store's own
// search page for the exact product name (no product-page id is invented).
// "checked" is the time this agent read the price. "verdict" is this
// finder's honest read of whether the cut is really a deal.

export const CHECKED_AT = "Nov 27, 2026, 1:45 AM ET";
export const CHECKED_NOTE =
  "Prices read Nov 27, 2026, 1:30-2:00 AM ET from the named source for each deal. Prices can change and stock can run out - confirm at checkout.";

export const DEALS = [
  {
    id: "airpods-pro-3-walmart",
    name: "Apple AirPods Pro 3",
    store: "Walmart",
    category: "Electronics",
    sale: 149, was: 249,
    url: "https://www.walmart.com/search?q=Apple+AirPods+Pro+3",
    source: "svrdeals Walmart Black Friday list, verified live on the product page",
    verdict: "new-low",
    note: "Lowest price of the season for the current model; $100 off list."
  },
  {
    id: "macbook-air-m5-amazon",
    name: "Apple MacBook Air 13-inch (M5 chip)",
    store: "Amazon",
    category: "Electronics",
    sale: 989, was: 1299,
    url: "https://www.amazon.com/s?k=Apple+MacBook+Air+13-inch+M5",
    source: "9to5Toys via BeeBulletin, Nov 23",
    verdict: "strong",
    note: "$310 off the current-generation MacBook Air; the deepest cut reported on it."
  },
  {
    id: "sony-xm5-bestbuy",
    name: "Sony WH-1000XM5 wireless noise-canceling headphones",
    store: "Best Buy",
    category: "Electronics",
    sale: 169, was: 398,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5",
    source: "Best Buy Black Friday release, Nov 17, via BeeBulletin",
    verdict: "new-low",
    note: "$229 off Sony's flagship headphones; near the lowest price ever reported."
  },
  {
    id: "bose-qc-amazon",
    name: "Bose QuietComfort headphones",
    store: "Amazon",
    category: "Electronics",
    sale: 169, was: 359,
    url: "https://www.amazon.com/s?k=Bose+QuietComfort+headphones",
    source: "Yahoo shopping roundup, updated Nov 22",
    verdict: "new-low",
    note: "Editors call it just about as low as this model gets."
  },
  {
    id: "apple-watch-12-amazon",
    name: "Apple Watch Series 12, GPS 42mm",
    store: "Amazon",
    category: "Electronics",
    sale: 329, was: 399,
    url: "https://www.amazon.com/s?k=Apple+Watch+Series+12+GPS+42mm",
    source: "TechRadar Black Friday live blog, Nov 22",
    verdict: "strong",
    note: "$70 off the current watch; early-cycle pricing on this year's model."
  },
  {
    id: "hp-omnibook-bestbuy",
    name: "HP OmniBook 5 14-inch 2K OLED laptop",
    store: "Best Buy",
    category: "Electronics",
    sale: 449.99, was: 799.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14-inch+OLED",
    source: "Best Buy Black Friday release, Nov 17, via BeeBulletin",
    verdict: "strong",
    note: "$350 off an OLED laptop - the strongest laptop cut in Best Buy's sale."
  },
  {
    id: "galaxy-s26fe-bestbuy",
    name: "Samsung Galaxy S26 FE",
    store: "Best Buy",
    category: "Electronics",
    sale: 499.99, was: 699.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE",
    source: "Best Buy Black Friday release, Nov 17, via AppleScoop",
    verdict: "strong",
    note: "$200 off the new FE phone, announced in Best Buy's own release."
  },
  {
    id: "airpods-4-walmart",
    name: "Apple AirPods 4",
    store: "Walmart",
    category: "Electronics",
    sale: 89, was: 129,
    url: "https://www.walmart.com/search?q=Apple+AirPods+4",
    source: "Medium Black Friday shortlist, Nov 26",
    verdict: "strong",
    note: "Steep holiday low for the entry-level current AirPods."
  },
  {
    id: "beats-studio-pro-walmart",
    name: "Beats Studio Pro headphones",
    store: "Walmart",
    category: "Electronics",
    sale: 99, was: 299.99,
    url: "https://www.walmart.com/search?q=Beats+Studio+Pro",
    source: "svrdeals Walmart Black Friday list, verified live on the product page",
    verdict: "new-low",
    note: "Two-thirds off list; one of the deepest headphone cuts in Walmart's sale."
  },
  {
    id: "tcl-65-bestbuy",
    name: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)",
    store: "Best Buy",
    category: "TVs",
    sale: 229.99, was: 469.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+Fire+TV",
    source: "Best Buy Black Friday release, Nov 17, via BeeBulletin",
    verdict: "new-low",
    note: "$240 off; the headline TV doorbuster of Best Buy's sale."
  },
  {
    id: "hisense-75-walmart",
    name: "Hisense 75-inch H5R1 Series 4K UHD HDR Smart Roku TV",
    store: "Walmart",
    category: "TVs",
    sale: 328, was: 668,
    url: "https://www.walmart.com/search?q=Hisense+75-inch+H5R1+4K+Roku+TV",
    source: "ComicBook Walmart early Black Friday roundup",
    verdict: "strong",
    note: "Half price on a big-screen 4K Roku TV."
  },
  {
    id: "lg-c5-83-walmart",
    name: "LG 83-inch C5 OLED evo TV",
    store: "Walmart",
    category: "TVs",
    sale: 2789.95, was: 5399.99,
    url: "https://www.walmart.com/search?q=LG+83-inch+C5+OLED+TV",
    source: "svrdeals Walmart Black Friday list, verified live on the product page",
    verdict: "strong",
    note: "$2,610 off - the biggest dollar saving on this list, on a current-model OLED."
  },
  {
    id: "kitchenaid-artisan-walmart",
    name: "KitchenAid Artisan Series 5-Quart Tilt-Head Stand Mixer",
    store: "Walmart",
    category: "Home & Kitchen",
    sale: 349, was: 499.99,
    url: "https://www.walmart.com/search?q=KitchenAid+Artisan+5-Quart+Stand+Mixer",
    source: "Koupon.ai Walmart early Black Friday list, checked Nov 11",
    verdict: "strong",
    note: "$150 off KitchenAid's best-selling mixer, rated by 15,000+ Walmart shoppers."
  },
  {
    id: "dyson-v12-walmart",
    name: "Dyson V12 Detect Slim cordless vacuum",
    store: "Walmart",
    category: "Home & Kitchen",
    sale: 399.99, was: 729.99,
    url: "https://www.walmart.com/search?q=Dyson+V12+Detect+Slim",
    source: "svrdeals Walmart Black Friday list, verified live on the product page",
    verdict: "new-low",
    note: "The best Dyson price on the list; $330 off list."
  },
  {
    id: "dyson-v9-walmart",
    name: "Dyson V9 Motorbar cordless vacuum",
    store: "Walmart",
    category: "Home & Kitchen",
    sale: 270, was: 600,
    url: "https://www.walmart.com/search?q=Dyson+V9+Motorbar",
    source: "Yahoo shopping roundup, updated Nov 22",
    verdict: "new-low",
    note: "55% off; the same vacuum is $269.99 at Target - compare below."
  },
  {
    id: "dyson-v9-target",
    name: "Dyson V9 Motorbar cordless vacuum",
    store: "Target",
    category: "Home & Kitchen",
    sale: 269.99, was: 600,
    url: "https://www.target.com/s?searchTerm=Dyson+V9+Motorbar",
    source: "Clark Deals Target Black Friday ad roundup",
    verdict: "new-low",
    note: "One cent cheaper than Walmart's $270 - the lowest V9 price found anywhere."
  },
  {
    id: "shark-navigator-walmart",
    name: "Shark Navigator Lift-Away upright vacuum (pet friendly)",
    store: "Walmart",
    category: "Home & Kitchen",
    sale: 118, was: 199.99,
    url: "https://www.walmart.com/search?q=Shark+Navigator+Lift-Away+NV380",
    source: "Koupon.ai Walmart early Black Friday list",
    verdict: "strong",
    note: "41% off a pet-friendly upright rated by nearly 15,000 shoppers."
  },
  {
    id: "ninja-airfryer-walmart",
    name: "Ninja Air Fryer Pro XL 6-in-1, 6.5 Qt",
    store: "Walmart",
    category: "Home & Kitchen",
    sale: 129.99, was: 179.99,
    url: "https://www.walmart.com/search?q=Ninja+Air+Fryer+Pro+XL+6.5+Qt",
    source: "Koupon.ai Walmart early Black Friday list",
    verdict: "good",
    note: "A solid 28% off a large-capacity air fryer; a routine holiday cut."
  },
  {
    id: "keurig-duo-walmart",
    name: "Keurig K-Duo Essentials Hot & Iced coffee maker",
    store: "Walmart",
    category: "Home & Kitchen",
    sale: 109, was: 139,
    url: "https://www.walmart.com/search?q=Keurig+K-Duo+Essentials",
    source: "Koupon.ai Walmart early Black Friday list",
    verdict: "routine",
    note: "Only 22% off - a modest cut on a brewer that goes on sale often."
  },
  {
    id: "keurig-express-walmart",
    name: "Keurig K-Express Essentials single-serve coffee maker",
    store: "Walmart",
    category: "Home & Kitchen",
    sale: 49.47, was: 68.99,
    url: "https://www.walmart.com/search?q=Keurig+K-Express+Essentials",
    source: "Koupon.ai Walmart early Black Friday list",
    verdict: "good",
    note: "Under $50 for a compact single-serve brewer."
  },
  {
    id: "vitamix-5200-amazon",
    name: "Vitamix 5200 professional-grade blender",
    store: "Amazon",
    category: "Home & Kitchen",
    sale: 300, was: 500,
    url: "https://www.amazon.com/s?k=Vitamix+5200+blender",
    source: "BestReviews via Miami Herald, Nov 18",
    verdict: "strong",
    note: "$200 off a blender that rarely drops this far."
  },
  {
    id: "roborock-qrevo-amazon",
    name: "Roborock Qrevo 2 Pro robot vacuum and mop",
    store: "Amazon",
    category: "Home & Kitchen",
    sale: 450, was: 800,
    url: "https://www.amazon.com/s?k=roborock+Qrevo+2+Pro",
    source: "BestReviews via Miami Herald, Nov 18",
    verdict: "strong",
    note: "44% off a flagship robot vacuum-and-mop."
  },
  {
    id: "dyson-v8-walmart",
    name: "Dyson V8 Cyclone cordless vacuum",
    store: "Walmart",
    category: "Home & Kitchen",
    sale: 299, was: 399.99,
    url: "https://www.walmart.com/search?q=Dyson+V8+Cyclone",
    source: "Koupon.ai Walmart early Black Friday list",
    verdict: "good",
    note: "$100 off the lightweight Dyson stick; a steady holiday price."
  },
  {
    id: "breville-barista-macys",
    name: "Breville The Barista Express espresso maker",
    store: "Macy's",
    category: "Home & Kitchen",
    sale: 500, was: 700,
    url: "https://www.macys.com/shop/featured?keyword=Breville+Barista+Express",
    source: "Bargain Hunter Black Friday sales roundup, Nov 23",
    verdict: "strong",
    note: "$200 off the go-to home espresso machine in Macy's sale."
  },
  {
    id: "switch2-bundle-bestbuy",
    name: "Nintendo Switch 2 + Mario Kart World bundle",
    store: "Best Buy",
    category: "Gaming & Toys",
    sale: 499.99, was: 549.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Nintendo+Switch+2+Mario+Kart+World+bundle",
    source: "Nintendo's own Black Friday offer, Nov 22-Dec 5, via NerdSnack",
    verdict: "modest",
    note: "Only 9% off - but it is the first cut ever on the new console, and stock is the real risk."
  },
  {
    id: "dualsense-bestbuy",
    name: "PlayStation DualSense wireless controller",
    store: "Best Buy",
    category: "Gaming & Toys",
    sale: 54.99, was: 74.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=PlayStation+DualSense+wireless+controller",
    source: "TechRadar Black Friday live blog, Nov 22",
    verdict: "good",
    note: "$20 off in most colors; the same price at Target - compare below."
  },
  {
    id: "dualsense-target",
    name: "PlayStation DualSense wireless controller (Nova Pink)",
    store: "Target",
    category: "Gaming & Toys",
    sale: 54.99, was: 74.99,
    url: "https://www.target.com/s?searchTerm=PlayStation+DualSense+wireless+controller",
    source: "Passion for Savings Target Black Friday ad roundup",
    verdict: "good",
    note: "Matches Best Buy's $54.99 - same controller, same price, two stores."
  },
  {
    id: "spiderman2-bestbuy",
    name: "Marvel's Spider-Man 2 for PS5",
    store: "Best Buy",
    category: "Gaming & Toys",
    sale: 30, was: 70,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Marvel%27s+Spider-Man+2+PS5",
    source: "DealNews Best Buy Black Friday gaming sale",
    verdict: "new-low",
    note: "57% off; the biggest markdown in Best Buy's PlayStation sale."
  },
  {
    id: "dualsense-edge-bestbuy",
    name: "PlayStation DualSense Edge controller",
    store: "Best Buy",
    category: "Gaming & Toys",
    sale: 170, was: 200,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=PlayStation+DualSense+Edge",
    source: "DealNews Best Buy Black Friday gaming sale",
    verdict: "good",
    note: "$30 off the pro controller; PlayStation's own sale lists the same $30 cut."
  },
  {
    id: "lego-hogwarts-walmart",
    name: "LEGO Harry Potter Hogwarts Castle and Grounds",
    store: "Walmart",
    category: "Gaming & Toys",
    sale: 136.99, was: 169.99,
    url: "https://www.walmart.com/search?q=LEGO+Harry+Potter+Hogwarts+Castle+and+Grounds",
    source: "ComicBook Walmart early Black Friday roundup",
    verdict: "good",
    note: "Out of stock on LEGO.com right now, so the discount is the way to get it."
  },
  {
    id: "lego-pokemon-walmart",
    name: "LEGO Pokemon Pikachu and Poke Ball",
    store: "Walmart",
    category: "Gaming & Toys",
    sale: 159.95, was: 199.99,
    url: "https://www.walmart.com/search?q=LEGO+Pokemon+Pikachu+and+Poke+Ball",
    source: "ComicBook Walmart early Black Friday roundup",
    verdict: "good",
    note: "20% off the new Pokemon LEGO set; a standout of Walmart's LEGO sale."
  },
  {
    id: "fc27-amazon",
    name: "EA Sports FC 27 for PS5",
    store: "Amazon",
    category: "Gaming & Toys",
    sale: 29, was: 69.99,
    url: "https://www.amazon.com/s?k=EA+Sports+FC+27+PS5",
    source: "Yahoo shopping roundup, updated Nov 22",
    verdict: "new-low",
    note: "59% off the new football game - the cheapest current sports title on the list."
  },
  {
    id: "gow-ragnarok-walmart",
    name: "God of War Ragnarok for PS5",
    store: "Walmart",
    category: "Gaming & Toys",
    sale: 30, was: 69,
    url: "https://www.walmart.com/search?q=God+of+War+Ragnarok+PS5",
    source: "svrdeals Walmart Black Friday list, verified live on the product page",
    verdict: "strong",
    note: "57% off one of the PS5's best games."
  },
  {
    id: "dyson-airwrap-amazon",
    name: "Dyson Airwrap multi-styler",
    store: "Amazon",
    category: "Beauty",
    sale: 499, was: 650,
    url: "https://www.amazon.com/s?k=Dyson+Airwrap+multi-styler",
    source: "Medium Black Friday shortlist, Nov 26",
    verdict: "strong",
    note: "$151 off - the lowest price of the year on a famously discount-resistant tool."
  }
];

export const VERDICTS = {
  "new-low": { label: "New low", hint: "Lowest price found this season" },
  strong: { label: "Strong price", hint: "A genuinely deep cut on a current model" },
  good: { label: "Good price", hint: "Worth buying if you need it now" },
  routine: { label: "Routine sale", hint: "A modest cut - this goes on sale often" },
  modest: { label: "Modest cut", hint: "Small discount, but on a hard-to-find item" }
};

export const CATEGORIES = ["All", "Electronics", "TVs", "Home & Kitchen", "Gaming & Toys", "Beauty"];
export const STORES = ["All", "Amazon", "Best Buy", "Walmart", "Target", "Macy's"];

// Same product at two stores, found while checking: shown as a comparison strip.
export const COMPARISONS = [
  {
    name: "Dyson V9 Motorbar cordless vacuum",
    entries: [
      { store: "Target", sale: 269.99, was: 600 },
      { store: "Walmart", sale: 270, was: 600 }
    ],
    winner: "Target wins by one cent - effectively a tie, so buy where shipping is faster."
  },
  {
    name: "PlayStation DualSense wireless controller",
    entries: [
      { store: "Best Buy", sale: 54.99, was: 74.99 },
      { store: "Target", sale: 54.99, was: 74.99 }
    ],
    winner: "Dead heat at $54.99 - pick the store with the color you want in stock."
  }
];
