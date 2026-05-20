/* ============================================================
   products.js — Dressify Central Product Database v2.1
   All image paths use clean URL-safe folder & file names.
   ============================================================ */

const DRESSIFY_PRODUCTS = [

  // ── T-SHIRTS / POLO / VESTS ───────────────────────────────
  {
    id: 1, category: "tshirts", brand: "H&M",
    name: "Regular Fit Linen-Blend Polo Shirt",
    price: 2199, originalPrice: null, rating: 5, reviews: 128,
    img:  "img/products/tshirts-polo-vests/men-s-h-m-polo-t-shirt-1-option-1-regular-fit-linen-blend-polo-shirt.avif",
    imgs: ["img/products/tshirts-polo-vests/men-s-h-m-polo-t-shirt-1-option-1-regular-fit-linen-blend-polo-shirt.avif",
           "img/products/tshirts-polo-vests/men-s-h-m-polo-t-shirt-1-option-2-regular-fit-linen-blend-polo-shirt.avif"],
    badge: "bestseller",
    description: "Step into understated sophistication with this Regular Fit Linen-Blend Polo Shirt. Crafted from a breathable linen-cotton blend, it keeps you cool on warm days while the classic polo collar adds a polished, refined touch.",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 2, category: "tshirts", brand: "H&M",
    name: "Regular Fit Textured Overshirt",
    price: 2499, originalPrice: null, rating: 5, reviews: 94,
    img:  "img/products/tshirts-polo-vests/men-s-h-m-t-shirt-2-regular-fit-textured-overshirt.avif",
    imgs: ["img/products/tshirts-polo-vests/men-s-h-m-t-shirt-2-regular-fit-textured-overshirt.avif"],
    badge: "new",
    description: "A modern textured overshirt with a refined woven surface that adds visual depth without effort. The regular fit sits comfortably over a tee — the perfect layering piece for transitional weather.",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 3, category: "tshirts", brand: "H&M",
    name: "Relaxed Fit Twill Overshirt",
    price: 2299, originalPrice: null, rating: 5, reviews: 87,
    img:  "img/products/tshirts-polo-vests/men-s-h-m-t-shirt-3-option-1-relaxed-fit-twill-overshirt.avif",
    imgs: ["img/products/tshirts-polo-vests/men-s-h-m-t-shirt-3-option-1-relaxed-fit-twill-overshirt.avif",
           "img/products/tshirts-polo-vests/men-s-h-m-t-shirt-3-option-2-relaxed-fit-twill-overshirt.avif"],
    badge: "",
    description: "Laid-back styling meets premium fabric in this Relaxed Fit Twill Overshirt. Made from soft cotton twill with an easy silhouette that works effortlessly over your favourite basics.",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 4, category: "tshirts", brand: "H&M",
    name: "Regular Fit Denim Resort Shirt",
    price: 2799, originalPrice: null, rating: 5, reviews: 203,
    img:  "img/products/tshirts-polo-vests/men-s-h-m-t-shirt-4-option-1-regular-fit-denim-resort-shirt.avif",
    imgs: ["img/products/tshirts-polo-vests/men-s-h-m-t-shirt-4-option-1-regular-fit-denim-resort-shirt.avif",
           "img/products/tshirts-polo-vests/men-s-h-m-t-shirt-4-option-2-regular-fit-denim-resort-shirt.avif"],
    badge: "bestseller",
    description: "Escape to resort mode with this lightweight denim resort shirt. The open-collar cut and relaxed silhouette add a vacation-ready vibe. Pair with linen trousers or shorts for the perfect sun-soaked ensemble.",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 5, category: "tshirts", brand: "H&M",
    name: "Slim Fit Ribbed Vest Top",
    price: 1999, originalPrice: null, rating: 5, reviews: 76,
    img:  "img/products/tshirts-polo-vests/men-s-h-m-vest-5-option-1-slim-fit-ribbed-vest-top.avif",
    imgs: ["img/products/tshirts-polo-vests/men-s-h-m-vest-5-option-1-slim-fit-ribbed-vest-top.avif",
           "img/products/tshirts-polo-vests/men-s-h-m-vest-5-option-2-slim-fit-ribbed-vest-top.avif"],
    badge: "",
    description: "A sleek slim-fit ribbed vest top — works as a standalone summer piece or a layering essential. Fine rib texture with a clean athletic silhouette.",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 6, category: "tshirts", brand: "H&M",
    name: "Loose Fit Resort Shirt",
    price: 2299, originalPrice: null, rating: 5, reviews: 65,
    img:  "img/products/tshirts-polo-vests/men-s-h-m-t-shirt-6-loose-fit-resort-shirt.avif",
    imgs: ["img/products/tshirts-polo-vests/men-s-h-m-t-shirt-6-loose-fit-resort-shirt.avif"],
    badge: "new",
    description: "An airy, loose-fit resort shirt that captures the effortless energy of a beach holiday. Lightweight breathable fabric, relaxed open collar.",
    sizes: ["S","M","L","XL","XXL"]
  },

  // ── JEANS — MEN ───────────────────────────────────────────
  {
    id: 7, category: "jeans", brand: "Shein",
    name: "Men's Relaxed Fit Mid-Wash Jeans",
    price: 1699, originalPrice: null, rating: 5, reviews: 143,
    img:  "img/products/jeans-men/men-s-jeans-1-type-shein-relaxed-fit-full-length-fly-with-button-closure-mid-wash-jeans.webp",
    imgs: ["img/products/jeans-men/men-s-jeans-1-type-shein-relaxed-fit-full-length-fly-with-button-closure-mid-wash-jeans.webp"],
    badge: "bestseller",
    description: "A relaxed fit essential in a timeless mid-wash. Full-length cut with button closure and a comfortable silhouette through the hip and thigh.",
    sizes: ["28","30","32","34","36"]
  },
  {
    id: 8, category: "jeans", brand: "Myntra",
    name: "Men Relaxed Fit Mid-Rise Jeans",
    price: 1799, originalPrice: null, rating: 5, reviews: 118,
    img:  "img/products/jeans-men/men-s-jeans-2-type-men-relaxed-fit-mid-rise-jeans.webp",
    imgs: ["img/products/jeans-men/men-s-jeans-2-type-men-relaxed-fit-mid-rise-jeans.webp"],
    badge: "",
    description: "Classic mid-rise relaxed jeans built for all-day comfort. Wider leg and mid-rise waist with a clean wash.",
    sizes: ["28","30","32","34","36"]
  },
  {
    id: 9, category: "jeans", brand: "Shein",
    name: "Men's Plus Fit Mid-Wash Button Closure Jeans",
    price: 1749, originalPrice: null, rating: 5, reviews: 87,
    img:  "img/products/jeans-men/men-s-jeans-3-type-shein-plus-full-length-fly-with-button-closure-mid-wash-jeans.webp",
    imgs: ["img/products/jeans-men/men-s-jeans-3-type-shein-plus-full-length-fly-with-button-closure-mid-wash-jeans.webp"],
    badge: "",
    description: "Plus-fit mid-wash jeans designed for maximum comfort. Full-length cut with classic fly-and-button closure.",
    sizes: ["32","34","36","38","40"]
  },
  {
    id: 10, category: "jeans", brand: "StyleCast x Revolte",
    name: "Men Wide Leg Mid-Rise Printed Jeans",
    price: 1999, originalPrice: null, rating: 5, reviews: 94,
    img:  "img/products/jeans-men/men-s-jeans-4-type-stylecast-x-revolte-men-wide-leg-mid-rise-printed-jeans.webp",
    imgs: ["img/products/jeans-men/men-s-jeans-4-type-stylecast-x-revolte-men-wide-leg-mid-rise-printed-jeans.webp"],
    badge: "trending",
    description: "Make a bold statement with wide-leg printed jeans. Mid-rise waist and dramatically wide leg with all-over print.",
    sizes: ["28","30","32","34","36"]
  },
  {
    id: 11, category: "jeans", brand: "StyleCast x Revolte",
    name: "Men Wide Leg Light Fade Printed Jeans",
    price: 2049, originalPrice: null, rating: 5, reviews: 112,
    img:  "img/products/jeans-men/men-s-jeans-5-type-stylecast-x-revolte-men-wide-leg-mid-rise-light-fade-printed-jeans.webp",
    imgs: ["img/products/jeans-men/men-s-jeans-5-type-stylecast-x-revolte-men-wide-leg-mid-rise-light-fade-printed-jeans.webp"],
    badge: "new",
    description: "Fashion-forward wide-leg denim with a light fade finish and graphic print.",
    sizes: ["28","30","32","34","36"]
  },
  {
    id: 12, category: "jeans", brand: "Myntra",
    name: "Men Comfort Straight Fit Heavy Fade Jeans",
    price: 1699, originalPrice: null, rating: 5, reviews: 98,
    img:  "img/products/jeans-men/men-s-jeans-6-type-men-comfort-straight-fit-mid-rise-heavy-fade-jeans.webp",
    imgs: ["img/products/jeans-men/men-s-jeans-6-type-men-comfort-straight-fit-mid-rise-heavy-fade-jeans.webp"],
    badge: "",
    description: "Straight-fit jean with heavy fade for that authentic worn-in look. Mid-rise waist and versatile straight leg.",
    sizes: ["28","30","32","34","36"]
  },
  {
    id: 13, category: "jeans", brand: "Myntra",
    name: "Men High-Rise Distressed Stretchable Jeans",
    price: 1849, originalPrice: null, rating: 5, reviews: 156,
    img:  "img/products/jeans-men/men-s-jeans-7-type-men-high-rise-highly-distressed-light-fade-stretchable-jeans.webp",
    imgs: ["img/products/jeans-men/men-s-jeans-7-type-men-high-rise-highly-distressed-light-fade-stretchable-jeans.webp"],
    badge: "bestseller",
    description: "High-rise distressed stretchable jeans — heavy rips give raw character while stretch denim ensures free movement all day.",
    sizes: ["28","30","32","34","36"]
  },
  {
    id: 14, category: "jeans", brand: "Drift",
    name: "Drift Bootcut Jeans For Men",
    price: 1999, originalPrice: null, rating: 5, reviews: 73,
    img:  "img/products/jeans-men/men-s-jeans-8-type-drift-bootcut-jeans.webp",
    imgs: ["img/products/jeans-men/men-s-jeans-8-type-drift-bootcut-jeans.webp"],
    badge: "premium",
    description: "The classic bootcut in premium Drift edition. A slight flare below the knee gives a flattering elongated silhouette.",
    sizes: ["28","30","32","34","36"]
  },
  {
    id: 15, category: "jeans", brand: "Drift",
    name: "Bootcut Denim Raw Static Jeans",
    price: 2049, originalPrice: null, rating: 5, reviews: 68,
    img:  "img/products/jeans-men/men-s-jeans-9-type-bootcut-denim-raw-static.webp",
    imgs: ["img/products/jeans-men/men-s-jeans-9-type-bootcut-denim-raw-static.webp"],
    badge: "",
    description: "Raw edge meets refined silhouette. Untreated raw denim that moulds to your body over time.",
    sizes: ["28","30","32","34","36"]
  },

  // ── JEANS — WOMEN ─────────────────────────────────────────
  {
    id: 16, category: "jeans", brand: "Grunge Edge",
    name: "Double Button High-Waisted Denim (Women)",
    price: 1899, originalPrice: null, rating: 5, reviews: 134,
    img:  "img/products/jeans-women/jeans-1-grunge-edge-double-button-high-waisted-denim.webp",
    imgs: ["img/products/jeans-women/jeans-1-grunge-edge-double-button-high-waisted-denim.webp"],
    badge: "bestseller",
    description: "High-waist drama with double-button detail. Accentuates curves, dark wash gives a sleek evening-ready look.",
    sizes: ["24","26","28","30","32"]
  },
  {
    id: 17, category: "jeans", brand: "Myntra",
    name: "Grey Vintage Washed Wide Leg Baggy Jeans",
    price: 1999, originalPrice: null, rating: 5, reviews: 88,
    img:  "img/products/jeans-women/jeans-2-grey-vintage-washed-wide-leg-baggy-jeans.webp",
    imgs: ["img/products/jeans-women/jeans-2-grey-vintage-washed-wide-leg-baggy-jeans.webp"],
    badge: "new",
    description: "The '90s baggy jean in cool grey vintage wash. Relaxed, effortless silhouette perfect with crop tops and chunky sneakers.",
    sizes: ["24","26","28","30","32"]
  },
  {
    id: 18, category: "jeans", brand: "Stellar",
    name: "Stellar Grey Extra Flare Fit Jeans",
    price: 2099, originalPrice: null, rating: 5, reviews: 76,
    img:  "img/products/jeans-women/jeans-3-stellar-grey-extra-flare-fit-jeans.webp",
    imgs: ["img/products/jeans-women/jeans-3-stellar-grey-extra-flare-fit-jeans.webp"],
    badge: "trending",
    description: "Dramatic flare below the knee creates a striking silhouette that elongates the legs. Versatile grey wash for day-to-night styling.",
    sizes: ["24","26","28","30","32"]
  },
  {
    id: 19, category: "jeans", brand: "Myntra",
    name: "Tinted Vintage Washed Wide Leg Baggy Jeans",
    price: 1999, originalPrice: null, rating: 5, reviews: 102,
    img:  "img/products/jeans-women/jeans-4-tinted-vintage-washed-wide-leg-baggy-jeans.webp",
    imgs: ["img/products/jeans-women/jeans-4-tinted-vintage-washed-wide-leg-baggy-jeans.webp"],
    badge: "",
    description: "Tinted vintage wash gives these wide-leg baggy jeans a unique aged character. Channels laid-back '70s energy.",
    sizes: ["24","26","28","30","32"]
  },
  {
    id: 20, category: "jeans", brand: "Backfield",
    name: "Backfield Aura Wide Leg Jeans",
    price: 2099, originalPrice: null, rating: 5, reviews: 91,
    img:  "img/products/jeans-women/jeans-5-backfield-aura-wide-leg-jeans.webp",
    imgs: ["img/products/jeans-women/jeans-5-backfield-aura-wide-leg-jeans.webp"],
    badge: "premium",
    description: "High-rise cut flows into a dramatically wide leg, creating an aura of chic relaxed confidence. Premium denim with a hint of stretch.",
    sizes: ["24","26","28","30","32"]
  },
  {
    id: 21, category: "jeans", brand: "Bold",
    name: "Bold Streak Panel Wide Leg Jeans",
    price: 2199, originalPrice: null, rating: 5, reviews: 74,
    img:  "img/products/jeans-women/jeans-6-bold-streak-pannel-wide-leg-jeans.webp",
    imgs: ["img/products/jeans-women/jeans-6-bold-streak-pannel-wide-leg-jeans.webp"],
    badge: "new",
    description: "Multi-tonal panel construction creates a streak effect along the leg — a modern artistic dimension to classic denim.",
    sizes: ["24","26","28","30","32"]
  },
  {
    id: 22, category: "jeans", brand: "Always",
    name: "Always Extra Wide Leg Jeans",
    price: 2099, originalPrice: null, rating: 5, reviews: 67,
    img:  "img/products/jeans-women/jeans-7-always-extra-wide-leg-jeans.webp",
    imgs: ["img/products/jeans-women/jeans-7-always-extra-wide-leg-jeans.webp"],
    badge: "",
    description: "Maximum width, maximum style. Pair with a fitted tee and strappy heels for a runway-ready look.",
    sizes: ["24","26","28","30","32"]
  },
  {
    id: 23, category: "jeans", brand: "Copper",
    name: "Copper Statement Flare Jeans",
    price: 2299, originalPrice: null, rating: 5, reviews: 89,
    img:  "img/products/jeans-women/jeans-8-copper-statement-flare-jeans.webp",
    imgs: ["img/products/jeans-women/jeans-8-copper-statement-flare-jeans.webp"],
    badge: "trending",
    description: "Rich copper-toned denim with an exaggerated flare that demands attention. Dramatic silhouette from knee to floor.",
    sizes: ["24","26","28","30","32"]
  },
  {
    id: 24, category: "jeans", brand: "Stale",
    name: "Stale Blue Baggy Wide Leg Jeans",
    price: 1899, originalPrice: null, rating: 5, reviews: 113,
    img:  "img/products/jeans-women/jeans-9-stale-blue-baggy-wide-leg-jeans.webp",
    imgs: ["img/products/jeans-women/jeans-9-stale-blue-baggy-wide-leg-jeans.webp"],
    badge: "bestseller",
    description: "Faded stale-blue wash for authentic vintage feel. Roomy cut for total freedom of movement.",
    sizes: ["24","26","28","30","32"]
  },

  // ── HOODIES ───────────────────────────────────────────────
  {
    id: 25, category: "hoodies", brand: "Liberation",
    name: "Men's Liberation Beige Oversized Hoodie",
    price: 1749, originalPrice: null, rating: 5, reviews: 128,
    img:  "img/products/hoodies-jackets/dress-1-men-s-liberation-beige-oversized-hoodie.webp",
    imgs: ["img/products/hoodies-jackets/dress-1-men-s-liberation-beige-oversized-hoodie.webp"],
    badge: "new",
    description: "Effortless cool meets laid-back comfort. Dropped shoulders, relaxed fit, warm beige tone with soft fleece interior.",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 26, category: "hoodies", brand: "Spiderman",
    name: "Women's Spiderman Oversized Zipper Hoodie",
    price: 1849, originalPrice: null, rating: 5, reviews: 94,
    img:  "img/products/hoodies-jackets/dress-2-women-s-spiderman-inspired-oversized-zipper-hoodie.webp",
    imgs: ["img/products/hoodies-jackets/dress-2-women-s-spiderman-inspired-oversized-zipper-hoodie.webp"],
    badge: "trending",
    description: "Channel your inner superhero with this Spiderman-inspired Oversized Zipper Hoodie. Graphic design, zip-up front, oversized fit.",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 27, category: "hoodies", brand: "Myntra",
    name: "Women's Black Graph Hooded Loose Fit Jacket",
    price: 1949, originalPrice: null, rating: 4, reviews: 87,
    img:  "img/products/hoodies-jackets/dress-3-women-s-black-graph-hooded-loose-fit-jacket.webp",
    imgs: ["img/products/hoodies-jackets/dress-3-women-s-black-graph-hooded-loose-fit-jacket.webp"],
    badge: "",
    description: "Sleek black hoodie-jacket hybrid with a subtle graph-print pattern. Loose fit with hooded construction.",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 28, category: "hoodies", brand: "Tribal Depth",
    name: "Men's Tribal Depth Hoodie",
    price: 1799, originalPrice: null, rating: 5, reviews: 102,
    img:  "img/products/hoodies-jackets/dress-4-men-s-tribal-depth-hoodie.webp",
    imgs: ["img/products/hoodies-jackets/dress-4-men-s-tribal-depth-hoodie.webp"],
    badge: "bestseller",
    description: "Deep, bold tribal graphic on premium fleece. Thick and warm — perfect for cooler months.",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 29, category: "hoodies", brand: "Pirates",
    name: "Men's Brown Pirates Graphic Oversized Hoodie",
    price: 1849, originalPrice: null, rating: 5, reviews: 67,
    img:  "img/products/hoodies-jackets/dress-5-men-s-brown-pirates-graphic-oversized-hoodie.webp",
    imgs: ["img/products/hoodies-jackets/dress-5-men-s-brown-pirates-graphic-oversized-hoodie.webp"],
    badge: "",
    description: "Warm brown Pirates Graphic Oversized Hoodie with adventurous graphic print and thick fleece lining.",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 30, category: "hoodies", brand: "Paklon",
    name: "Women's Hooded Mesh Black Casual Hoodie",
    price: 1749, originalPrice: null, rating: 5, reviews: 102,
    img:  "img/products/hoodies-jackets/dress-6-option-1-paklon-women-s-hooded-mesh-black-full-sleeve-casual-hoodie.webp",
    imgs: ["img/products/hoodies-jackets/dress-6-option-1-paklon-women-s-hooded-mesh-black-full-sleeve-casual-hoodie.webp",
           "img/products/hoodies-jackets/dress-6-option-2-paklon-women-s-hooded-mesh-black-full-sleeve-casual-hoodie.webp"],
    badge: "trending",
    description: "Modern black hoodie with subtle mesh panelling for breathability and fashion-forward texture contrast.",
    sizes: ["S","M","L","XL","XXL"]
  },

  // ── JACKETS ───────────────────────────────────────────────
  {
    id: 31, category: "jackets", brand: "Myntra",
    name: "Men Brown Button Down Full Sleeve Jacket",
    price: 1899, originalPrice: null, rating: 5, reviews: 89,
    img:  "img/products/hoodies-jackets/dress-7-men-brown-button-down-full-sleeve-jacket.webp",
    imgs: ["img/products/hoodies-jackets/dress-7-men-brown-button-down-full-sleeve-jacket.webp"],
    badge: "new",
    description: "Warm earthy brown button-down jacket. Clean button closure and structured cut for casual days or relaxed evenings.",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 32, category: "jackets", brand: "Ferrari",
    name: "Men's Ferrari F1 Premium Turbo Racer Jacket",
    price: 2149, originalPrice: null, rating: 5, reviews: 134,
    img:  "img/products/hoodies-jackets/dress-8-men-s-black-ferrari-jacket-premium-turbo-racer-jacket-f1-luxury-wear.webp",
    imgs: ["img/products/hoodies-jackets/dress-8-men-s-black-ferrari-jacket-premium-turbo-racer-jacket-f1-luxury-wear.webp"],
    badge: "premium",
    description: "Inspired by Scuderia Ferrari — a luxury statement piece. Premium materials, bold branding, sleek black finish.",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 33, category: "jackets", brand: "Myntra",
    name: "Men's Black Boxy Leather Jacket",
    price: 1999, originalPrice: null, rating: 5, reviews: 88,
    img:  "img/products/hoodies-jackets/dress-9-men-s-black-boxy-leather-jacket.webp",
    imgs: ["img/products/hoodies-jackets/dress-9-men-s-black-boxy-leather-jacket.webp"],
    badge: "",
    description: "Oversized squared boxy leather jacket channelling contemporary streetwear energy. Premium faux-leather with clean zip-front.",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 34, category: "jackets", brand: "Leriya Fashion",
    name: "Women's Peplum Zip-Up Jacket",
    price: 1949, originalPrice: null, rating: 5, reviews: 76,
    img:  "img/products/hoodies-jackets/dress-10-leriya-fashion-women-s-peplum-zip-up-jacket.webp",
    imgs: ["img/products/hoodies-jackets/dress-10-leriya-fashion-women-s-peplum-zip-up-jacket.webp"],
    badge: "new",
    description: "Feminine meets functional — peplum hem adds a flirty flare at the waist while the zip-up front keeps it polished.",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 35, category: "jackets", brand: "Myntra",
    name: "Women's Wine PU Bomber Jacket",
    price: 1849, originalPrice: null, rating: 5, reviews: 102,
    img:  "img/products/hoodies-jackets/dress-11-women-s-wine-pu-bomber-jacket.webp",
    imgs: ["img/products/hoodies-jackets/dress-11-women-s-wine-pu-bomber-jacket.webp"],
    badge: "trending",
    description: "Rich wine-red PU leather bomber jacket. Classic silhouette elevated by deep burgundy tone and glossy surface.",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 36, category: "jackets", brand: "Myntra",
    name: "Women's Suede Brown Button Down Jacket",
    price: 1799, originalPrice: null, rating: 5, reviews: 67,
    img:  "img/products/hoodies-jackets/dress-12-women-s-suede-brown-button-down-full-sleeve-jacket.webp",
    imgs: ["img/products/hoodies-jackets/dress-12-women-s-suede-brown-button-down-full-sleeve-jacket.webp"],
    badge: "",
    description: "Soft suede in warm brown — the ultimate autumnal layer with full-sleeve construction and clean button closure.",
    sizes: ["S","M","L","XL","XXL"]
  },

  // ── DRESSES ───────────────────────────────────────────────
  {
    id: 37, category: "dresses", brand: "Shein",
    name: "Square Neck Ruched Split Bowknot Maxi Dress",
    price: 1599, originalPrice: null, rating: 5, reviews: 128,
    img:  "img/products/dresses-women/dress-1-front-dress-type-square-neck-ruched-split-bowknot-maxi-dress.webp",
    imgs: ["img/products/dresses-women/dress-1-front-dress-type-square-neck-ruched-split-bowknot-maxi-dress.webp",
           "img/products/dresses-women/dress-1-back-dress-type-square-neck-ruched-split-bowknot-maxi-dress.webp"],
    badge: "new",
    description: "Effortlessly elegant maxi dress with square neckline, ruched bodice, thigh-high split, and delicate bowknot tie.",
    sizes: ["XS","S","M","L","XL"]
  },
  {
    id: 38, category: "dresses", brand: "Cherry",
    name: "Cherry Ruched Square Neck Ruffle Midi Dress",
    price: 1699, originalPrice: null, rating: 5, reviews: 94,
    img:  "img/products/dresses-women/dress-2-dress-type-cherry-ruched-square-neck-ruffle-midi-dress.webp",
    imgs: ["img/products/dresses-women/dress-2-dress-type-cherry-ruched-square-neck-ruffle-midi-dress.webp"],
    badge: "trending",
    description: "Sweet and sophisticated with a square neckline, delicate ruffle trim, and strategic ruching. Elegant midi length.",
    sizes: ["XS","S","M","L","XL"]
  },
  {
    id: 39, category: "dresses", brand: "H&M",
    name: "Ladies H&M Maxi Strappy Dress",
    price: 1799, originalPrice: null, rating: 5, reviews: 87,
    img:  "img/products/dresses-women/dress-3-option-1-dress-type-ladies-h-m-maxi-strappy-dress.webp",
    imgs: ["img/products/dresses-women/dress-3-option-1-dress-type-ladies-h-m-maxi-strappy-dress.webp",
           "img/products/dresses-women/dress-3-option-2-dress-type-ladies-h-m-maxi-strappy.webp"],
    badge: "bestseller",
    description: "H&M's iconic maxi strappy dress — adjustable spaghetti straps, flowing maxi length, lightweight fabric.",
    sizes: ["XS","S","M","L","XL"]
  },
  {
    id: 40, category: "dresses", brand: "Myntra",
    name: "Maroon Ruched Ruffle Mesh Bodycon Dress",
    price: 1599, originalPrice: null, rating: 5, reviews: 102,
    img:  "img/products/dresses-women/dress-4-dress-type-maroon-ruched-ruffle-mesh-sleeveless-bodycon-dress.webp",
    imgs: ["img/products/dresses-women/dress-4-dress-type-maroon-ruched-ruffle-mesh-sleeveless-bodycon-dress.webp"],
    badge: "new",
    description: "Sultry and sophisticated — sheer mesh panelling, delicate ruffle trim, and strategic ruching in deep maroon.",
    sizes: ["XS","S","M","L","XL"]
  },
  {
    id: 41, category: "dresses", brand: "Myntra",
    name: "Solid Cowl Neck Maxi Dress",
    price: 1699, originalPrice: null, rating: 5, reviews: 88,
    img:  "img/products/dresses-women/dress-5-front-dress-type-solid-cowl-neck-maxi-dress.webp",
    imgs: ["img/products/dresses-women/dress-5-front-dress-type-solid-cowl-neck-maxi-dress.webp",
           "img/products/dresses-women/dress-5-back-dress-type-solid-cowl-neck-maxi-dress.webp"],
    badge: "",
    description: "Elegant draped cowl neckline cascading into a flowing maxi skirt. Minimalist design for quiet sophistication.",
    sizes: ["XS","S","M","L","XL"]
  },
  {
    id: 42, category: "dresses", brand: "Party Wear",
    name: "Women's Red Stripes Sleeveless Party Dress",
    price: 1799, originalPrice: null, rating: 5, reviews: 76,
    img:  "img/products/dresses-women/dress-6-front-dress-type-women-s-red-stripes-sleeveless-party-dress.webp",
    imgs: ["img/products/dresses-women/dress-6-front-dress-type-women-s-red-stripes-sleeveless-party-dress.webp",
           "img/products/dresses-women/dress-6-back-dress-type-women-s-red-stripes-sleeveless-party-dress.webp"],
    badge: "trending",
    description: "Bold vertical stripes create an elongating effect. Sleeveless cut and fitted silhouette built for dancing the night away.",
    sizes: ["XS","S","M","L","XL"]
  },
  {
    id: 43, category: "dresses", brand: "Myntra",
    name: "Women's Bodycon Cape Dress",
    price: 1899, originalPrice: null, rating: 5, reviews: 67,
    img:  "img/products/dresses-women/dress-7-dress-type-women-s-bodycon-cape-dress.webp",
    imgs: ["img/products/dresses-women/dress-7-dress-type-women-s-bodycon-cape-dress.webp"],
    badge: "premium",
    description: "Drama and elegance collide — sleek bodycon body elevated by a flowing cape overlay. Perfect for formal events.",
    sizes: ["XS","S","M","L","XL"]
  },
  {
    id: 44, category: "dresses", brand: "Myntra",
    name: "Off Shoulder Mesh Ruched Long Sleeve Dress",
    price: 1799, originalPrice: null, rating: 5, reviews: 102,
    img:  "img/products/dresses-women/dress-8-front-dress-type-off-shoulder-mesh-ruched-fitted-long-sleeve-dress.webp",
    imgs: ["img/products/dresses-women/dress-8-front-dress-type-off-shoulder-mesh-ruched-fitted-long-sleeve-dress.webp",
           "img/products/dresses-women/dress-8-back-dress-type-off-shoulder-mesh-ruched-fitted-long-sleeve-dress.webp"],
    badge: "new",
    description: "Sensual and sophisticated — sheer long sleeves, strategic ruching, off-shoulder neckline adds romance.",
    sizes: ["XS","S","M","L","XL"]
  },
  {
    id: 45, category: "dresses", brand: "Cami",
    name: "Pleated Waist Cami Short Dress",
    price: 1599, originalPrice: null, rating: 5, reviews: 89,
    img:  "img/products/dresses-women/dress-9-option-1-dress-type-pleated-waist-cami-short-dress.webp",
    imgs: ["img/products/dresses-women/dress-9-option-1-dress-type-pleated-waist-cami-short-dress.webp",
           "img/products/dresses-women/dress-9-option-2-dress-type-pleated-waist-cami-short-dress.webp"],
    badge: "bestseller",
    description: "Light, fresh, and charming summer companion. Delicate cami straps, defined pleated waist, and flirty short hem.",
    sizes: ["XS","S","M","L","XL"]
  },

  // ── SALE — 45% OFF ────────────────────────────────────────
  {
    id: 46, category: "hoodies", brand: "Myntra",
    name: "Women's Contrast Half Placket Sweatshirt",
    price: 1925, originalPrice: 3500, rating: 5, reviews: 134,
    img:  "img/products/sale-45off/item-1-womens-sweatshirt-contrast-half-placket-sweatshirt.webp",
    imgs: ["img/products/sale-45off/item-1-womens-sweatshirt-contrast-half-placket-sweatshirt.webp"],
    badge: "sale",
    description: "Stylish contrast half-placket sweatshirt with modern colour-block finish and premium fleece. 45% OFF!",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 47, category: "hoodies", brand: "Myntra",
    name: "Women's Varsity Printed Sweatshirt",
    price: 1925, originalPrice: 3500, rating: 5, reviews: 88,
    img:  "img/products/sale-45off/item-2-womens-sweatshirt-women-varsity-printed-sweatshirt.webp",
    imgs: ["img/products/sale-45off/item-2-womens-sweatshirt-women-varsity-printed-sweatshirt.webp"],
    badge: "sale",
    description: "Classic varsity energy with bold printed graphic detailing in premium cotton-fleece blend. 45% OFF!",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 48, category: "jackets", brand: "Myntra",
    name: "Women's Drawstring Windbreaker Jacket",
    price: 2200, originalPrice: 4000, rating: 5, reviews: 102,
    img:  "img/products/sale-45off/item-3-womens-jacket-drawstring-windbreaker-jacket.webp",
    imgs: ["img/products/sale-45off/item-3-womens-jacket-drawstring-windbreaker-jacket.webp"],
    badge: "sale",
    description: "Lightweight water-resistant windbreaker with adjustable drawstring waist and hood. 45% OFF!",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 49, category: "jackets", brand: "Myntra",
    name: "Women's Contrast Bomber Jacket",
    price: 2475, originalPrice: 4500, rating: 5, reviews: 76,
    img:  "img/products/sale-45off/item-4-womens-jacket-contrast-bomber-jacket.webp",
    imgs: ["img/products/sale-45off/item-4-womens-jacket-contrast-bomber-jacket.webp"],
    badge: "sale",
    description: "Striking colour-block panelling on a classic bomber silhouette. Trendy and timeless in one. 45% OFF!",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 50, category: "hoodies", brand: "Myntra",
    name: "Men's Printed Hooded Sweatshirt",
    price: 1925, originalPrice: 3500, rating: 5, reviews: 89,
    img:  "img/products/sale-45off/item-5-men-printed-hooded-sweatshirt.webp",
    imgs: ["img/products/sale-45off/item-5-men-printed-hooded-sweatshirt.webp"],
    badge: "sale",
    description: "Premium hooded sweatshirt with eye-catching graphic chest print and thick fleece lining. 45% OFF!",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 51, category: "jackets", brand: "Myntra",
    name: "Men's Hooded Colourblocked Bomber Jacket",
    price: 2200, originalPrice: 4000, rating: 5, reviews: 67,
    img:  "img/products/sale-45off/item-6-mens-jacket-men-hooded-colourblocked-casual-bomber-jacket.webp",
    imgs: ["img/products/sale-45off/item-6-mens-jacket-men-hooded-colourblocked-casual-bomber-jacket.webp"],
    badge: "sale",
    description: "Hooded bomber with bold colour-block design — casual hoodie meets structured bomber. 45% OFF!",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 52, category: "hoodies", brand: "Myntra",
    name: "Men's Casual Sweatshirt",
    price: 1925, originalPrice: 3500, rating: 5, reviews: 112,
    img:  "img/products/sale-45off/item-7-men-sweatshirt.webp",
    imgs: ["img/products/sale-45off/item-7-men-sweatshirt.webp"],
    badge: "sale",
    description: "Premium cotton-fleece blend, relaxed fit, clean minimalist design. The sweatshirt you reach for every chilly day. 45% OFF!",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 53, category: "jackets", brand: "McLaren",
    name: "McLaren Racing Puffer Jacket",
    price: 2475, originalPrice: 4500, rating: 5, reviews: 156,
    img:  "img/products/sale-45off/item-8-mens-jacket-mclaren-racing-puffer-jacket.webp",
    imgs: ["img/products/sale-45off/item-8-mens-jacket-mclaren-racing-puffer-jacket.webp"],
    badge: "sale",
    description: "Track-side glamour for everyday wear. Premium puffer with bold McLaren branding and signature papaya accents. 45% OFF!",
    sizes: ["S","M","L","XL","XXL"]
  }

];

function getProductById(id) {
  return DRESSIFY_PRODUCTS.find(p => p.id === parseInt(id)) || null;
}
function getProductsByCategory(cat) {
  if (!cat || cat === "all") return DRESSIFY_PRODUCTS;
  return DRESSIFY_PRODUCTS.filter(p => p.category === cat);
}
function searchProducts(query) {
  const q = query.toLowerCase();
  return DRESSIFY_PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    (p.description && p.description.toLowerCase().includes(q))
  );
}
function getSaleProducts() {
  return DRESSIFY_PRODUCTS.filter(p => p.originalPrice !== null);
}
