/* ============================================================
   KITS & GIGGLES — PRODUCT DATA
   Update products, prices, photos and reviews here.
   Photos are stored under images/ by content category. When a
   photo is unavailable, a colourful placeholder is shown instead.
   ============================================================ */
window.KG_DATA = {

  /* ---------- KITS ---------- */
  // tier: "standard" | "premium"
  // colors: [c1, c2] used for the placeholder only
  kits: [
    {
      id: "monochrome", tier: "standard", bestseller: true, name: "Monochrome Theme", price: 28,
      emoji: "🖤", colors: ["#17324A", "#DDE3EA"], accent: "#26384E",
      palette: [["Black", "#1E1E24"], ["Silver", "#C7CBD4"], ["White", "#FFFFFF"]],
      image: "images/kits/monochrome-setup.jpg",
      photos: [{ src: "images/kits/monochrome-setup.jpg", caption: "Monochrome setup" }, { src: "images/kits/monochrome-details.jpg", caption: "Kit details and inclusions" }],
      short: "Sleek black, white & silver. Always in style.",
      desc: "A clean, modern black-white-silver setup that photographs beautifully. Perfect for milestone birthdays and anyone who loves a classic look.",
      inclusions: ["5 foil fringe curtain backdrop pieces", "1 × 'Happy Birthday' foil banner", "25 latex balloons in theme colours", "Number balloons (optional)", "Glue dots, ribbon & set-up guide"]
    },
    {
      id: "mamma-mia", tier: "standard", name: "Mamma Mia Theme", price: 28,
      emoji: "🎶", colors: ["#F4C95D", "#4EA8DE"], accent: "#2F7FBF",
      palette: [["Sunshine", "#F4C95D"], ["Aegean blue", "#4EA8DE"], ["White", "#FFFFFF"]],
      image: "images/kits/mamma-mia-setup.jpg",
      photos: [{ src: "images/kits/mamma-mia-setup.jpg", caption: "Mamma Mia setup" }, { src: "images/kits/mamma-mia-details.jpg", caption: "Kit details and inclusions" }],
      short: "Sun-kissed, sparkly & made for dancing.",
      desc: "Bright, joyful and full of disco-queen energy. Great for friends who love music, dancing and a good sing-along.",
      inclusions: ["Foil fringe curtain backdrop", "'Happy Birthday' foil banner", "Latex balloon set in theme colours", "Glue dots, ribbon & set-up guide"]
    },
    {
      id: "roulette", tier: "standard", name: "Roulette Theme", price: 28,
      emoji: "🎰", colors: ["#C1121F", "#111827"], accent: "#B3101C",
      palette: [["Casino red", "#C1121F"], ["Black", "#111827"], ["Gold", "#D9B44A"]],
      image: "images/kits/roulette-setup.jpg",
      photos: [{ src: "images/kits/roulette-setup.jpg", caption: "Roulette setup" }, { src: "images/kits/roulette-details.jpg", caption: "Kit details and inclusions" }],
      short: "Bold red, black & gold casino glam.",
      desc: "Roll the dice on a high-stakes, high-glam setup. Rich reds, deep blacks and golden accents.",
      inclusions: ["Foil fringe curtain backdrop", "'Happy Birthday' foil banner", "Latex balloon set in theme colours", "Glue dots, ribbon & set-up guide"]
    },
    {
      id: "y2k-baddie", tier: "premium", bestseller: true, name: "Y2K Baddie Theme", price: 32,
      emoji: "💖", colors: ["#EE3B8B", "#B28DFF"], accent: "#D6247F",
      palette: [["Hot pink", "#EE3B8B"], ["Rose", "#E3A59B"], ["Orchid", "#B28DFF"], ["Chrome", "#C7CBD4"]],
      image: "images/kits/y2k-baddie-setup.jpg",
      photos: [{ src: "images/kits/y2k-baddie-setup.jpg", caption: "Y2K Baddie setup" }, { src: "images/kits/y2k-baddie-details.jpg", caption: "Kit details and inclusions" }],
      short: "Hot pink, chrome & pure nostalgia.",
      desc: "Glossy pinks, chrome shimmer and heart foils. The most Instagram-ready corner of your party.",
      inclusions: ["Foil fringe curtain backdrop", "'Happy Birthday' foil banner", "Metallic & pastel balloon set", "Heart foil balloons", "Glue dots, ribbon & set-up guide"]
    },
    {
      id: "princess", tier: "premium", name: "She's a Princess Theme", price: 32,
      emoji: "👑", colors: ["#F8B4D9", "#FFE29A"], accent: "#C9559A",
      palette: [["Blush", "#F8B4D9"], ["Champagne", "#FFE29A"], ["Gold", "#D9B44A"]],
      image: "images/kits/princess-setup.jpg",
      photos: [{ src: "images/kits/princess-setup.jpg", caption: "Princess setup" }, { src: "images/kits/princess-details.jpg", caption: "Kit details and inclusions" }],
      short: "Soft pastels, gold & a touch of royalty.",
      desc: "Dreamy pastels and golden accents for the birthday girl who deserves the crown.",
      inclusions: ["Foil fringe curtain backdrop", "'Happy Birthday' foil banner", "Pastel & metallic balloon set", "Foil accent balloons", "Glue dots, ribbon & set-up guide"]
    },
    {
      id: "under-the-sea", tier: "premium", name: "Under the Sea Theme", price: 32,
      emoji: "🐚", colors: ["#00C2CC", "#7BD3F7"], accent: "#0B8F99",
      palette: [["Lagoon", "#00C2CC"], ["Sky blue", "#7BD3F7"], ["Pearl", "#F4F1F7"]],
      image: "images/kits/under-the-sea-setup.jpg",
      photos: [{ src: "images/kits/under-the-sea-setup.jpg", caption: "Under the Sea setup" }, { src: "images/kits/under-the-sea-details.jpg", caption: "Kit details and inclusions" }],
      short: "Ocean blues, shells & shimmering waves.",
      desc: "Dive into turquoise, blue and pearly tones for a splashy, magical celebration.",
      inclusions: ["Foil fringe curtain backdrop", "'Happy Birthday' foil banner", "Ocean-toned balloon set", "Foil accent balloons", "Glue dots, ribbon & set-up guide"]
    },
    {
      id: "fancy-nancy", tier: "premium", name: "Fancy Nancy Theme", price: 32,
      emoji: "🎀", colors: ["#C77DFF", "#FFB6D9"], accent: "#9B4FD6",
      palette: [["Lilac", "#C77DFF"], ["Pink", "#FFB6D9"], ["Gold", "#D9B44A"]],
      image: "images/kits/fancy-nancy-setup.jpg",
      photos: [{ src: "images/kits/fancy-nancy-setup.jpg", caption: "Fancy Nancy setup" }, { src: "images/kits/fancy-nancy-details.jpg", caption: "Kit details and inclusions" }],
      short: "Purple, pink & plenty of fancy.",
      desc: "Over-the-top elegant in lilac, pink and gold. Because more is always more.",
      inclusions: ["Foil fringe curtain backdrop", "'Happy Birthday' foil banner", "Pastel & metallic balloon set", "Foil accent balloons", "Glue dots, ribbon & set-up guide"]
    }
  ],

  /* ---------- CUSTOM KIT (card on catalogue) ---------- */
  customKit: {
    id: "custom", name: "Custom Kit", price: 30, emoji: "✨",
    colors: ["#EE3B8B", "#00C2CC"],
    image: "images/products/custom.jpg",
    short: "Design it yourself — colours, numbers, the lot.",
    desc: "Choose every balloon colour, foil shape, number and extra, and watch your setup come to life in the live preview."
  },

  /* ---------- ADD-ONS ----------
     price 0 = shown as "Free".
     builder: false = don't show in the Build Your Own page.
     The Build Your Own Extras step only lists paid add-ons. */
  addons: [
    { id: "balloon-pump", name: "Balloon Pump", note: "24.5cm, 1pc", price: 2.8, emoji: "💨", image: "images/products/custom.jpg", builder: true },
    { id: "fairy-lights", name: "Warm White Fairy Lights", note: "1m, 2pcs", price: 1, emoji: "💡", image: "images/products/custom.jpg", builder: true },
    { id: "holographic-lights", name: "Holographic Fairy Lights", note: "1m, 2pcs", price: 1, emoji: "✨", image: "images/products/custom.jpg", builder: true },
    { id: "hbd-headband", name: "Happy Birthday Headband", note: "Free, T&Cs apply - leave us a review!", price: 0, emoji: "🥳", builder: true },
    { id: "tiara", name: "Tiara", note: "Free, T&Cs apply - leave us a review!", price: 0, emoji: "👑", builder: true }
  ],

  /* ---------- BUILD YOUR OWN OPTIONS ---------- */
  builder: {
    bundleSize: 5,
    totalBundles: 5,          // 5 bundles x 5 = 25 balloons
    metallicMax: 3,
    metallic: [
      { id: "m-gold", name: "Gold", color: "#D9B44A" },
      { id: "m-silver", name: "Silver", color: "#C7CBD4" },
      { id: "m-rosegold", name: "Rose Gold", color: "#E3A59B" },
      { id: "m-purple", name: "Purple", color: "#8E5BD6" },
      { id: "m-blue", name: "Blue", color: "#3C7BE0" },
      { id: "m-turquoise", name: "Turquoise", color: "#1FC8C8" },
      { id: "m-pink", name: "Pink", color: "#F26BA8" }
    ],
    latex: [
      { id: "l-white", name: "White", color: "#FFFFFF" },
      { id: "l-black", name: "Black", color: "#1E1E24" },
      { id: "l-blue", name: "Blue (Macaron)", color: "#A9CCF0" },
      { id: "l-green", name: "Green (Macaron)", color: "#B5E3C3" },
      { id: "l-pink", name: "Pink (Macaron)", color: "#F7C1D6" },
      { id: "l-purple", name: "Purple (Macaron)", color: "#CDB9EE" },
      { id: "l-red", name: "Red (Macaron)", color: "#E8605E" },
      { id: "l-orange", name: "Orange (Macaron)", color: "#F9C19B" },
      { id: "l-turquoise", name: "Turquoise (Macaron)", color: "#A6E3E0" },
      { id: "l-yellow", name: "Yellow (Macaron)", color: "#FBE9A0" }
    ],
    foilMax: 2,
    foil: [
      { id: "f-rosegold", name: "Rose Gold Heart", color: "#E3A59B", shape: "heart" },
      { id: "f-silver", name: "Silver Heart", color: "#C7CBD4", shape: "heart" },
      { id: "f-blue", name: "Blue Heart", color: "#3C7BE0", shape: "heart" },
      { id: "f-purple", name: "Purple Heart", color: "#8E5BD6", shape: "heart" },
      { id: "f-magenta", name: "Magenta Heart", color: "#D0338F", shape: "heart" },
      { id: "f-pink", name: "Pink Heart", color: "#F59AC1", shape: "heart" },
      { id: "f-turquoise", name: "Turquoise Heart", color: "#1FC8C8", shape: "heart" },
      { id: "f-red", name: "Red Heart", color: "#E02F3F", shape: "heart" },
      { id: "f-gold-star", name: "Gold Star", color: "#D9B44A", shape: "star" }
    ],
    hbd: [
      { id: "h-gold", name: "Gold", color: "#D9B44A" },
      { id: "h-silver", name: "Silver", color: "#C7CBD4" },
      { id: "h-rosegold", name: "Rose Gold", color: "#E3A59B" },
      { id: "h-black", name: "Black", color: "#26262E" },
      { id: "h-white", name: "White", color: "#FFFFFF" },
      { id: "h-lightpink", name: "Light Pink", color: "#F7C1D6" },
      { id: "h-red", name: "Red", color: "#E02F3F" },
      { id: "h-blue", name: "Blue", color: "#3C7BE0" }
    ],
    numbers: {
      price: 2.5, sizeLabel: "32 inch, choose 1 or 2 digits",
      colors: [
        { id: "n-gold", name: "Gold", color: "#D9B44A" },
        { id: "n-silver", name: "Silver", color: "#C7CBD4" },
        { id: "n-black", name: "Black", color: "#26262E" },
        { id: "n-rosegold", name: "Rose Gold", color: "#E3A59B" }
      ],
      digits: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
    },
    streamer: {
      price: 0, name: "Holographic Streamer Background", note: "First 2 × 2m holographic streamers are free",
      colors: [
        { id: "s-pink", name: "Pink", color: "#F26BA8" },
        { id: "s-silver", name: "Silver", color: "#C7CBD4" },
        { id: "s-gold", name: "Gold", color: "#D9B44A" },
        { id: "s-blue", name: "Blue", color: "#3C7BE0" },
        { id: "s-purple", name: "Purple", color: "#8E5BD6" }
      ]
    },
    fairyMax: 2,
    fairy: [
      { id: "fl-warm", name: "Warm Yellow", colors: ["#FFD66B"] },
      { id: "fl-multi", name: "Multicolour", colors: ["#FF6FA8", "#6FE3FF", "#FFE36F", "#A58BFF", "#7FFFA8"] },
      { id: "fl-holo", name: "Holographic", colors: ["#F7C1D6", "#A9CCF0", "#E3A59B", "#CDB9EE"] }
    ]
  },

  /* ---------- PAST SETUPS (home + corporate galleries) ---------- */
  gallery: [
    { image: "images/custom/custom-setup-1.jpg", caption: "A custom birthday setup", emoji: "🎈", colors: ["#EE3B8B", "#B28DFF"] },
    { image: "images/custom/custom-setup-2.jpg", caption: "A colourful celebration", emoji: "✨", colors: ["#17324A", "#9AA7B5"] },
    { image: "images/custom/custom-setup-3.jpg", caption: "A personalised party corner", emoji: "🌈", colors: ["#FBE9A0", "#CDB9EE"] },
    { image: "images/custom/past-setup-4.jpg", caption: "A bold blue milestone birthday", emoji: "🎉", colors: ["#17324A", "#00C2CC"] },
    { image: "images/custom/past-setup-5.jpg", caption: "Soft pastel birthday styling", emoji: "🎈", colors: ["#F8B4D9", "#A9E9DF"] },
    { image: "images/custom/past-setup-6.jpg", caption: "A red, gold and black birthday setup", emoji: "✨", colors: ["#C1121F", "#D9B44A"] },
    { image: "images/custom/past-setup-7.jpg", caption: "A Roulette-themed birthday setup", emoji: "🎰", colors: ["#C1121F", "#111827"] }
  ],
  corporateGallery: [
    { image: "images/corporate/corporate-prom-1.jpg", caption: "Hollywood-themed school prom", emoji: "🏢", colors: ["#1F5075", "#00C2CC"] },
    { image: "images/corporate/corporate-prom-2.jpg", caption: "Prom night balloon installation", emoji: "✨", colors: ["#EE3B8B", "#1F5075"] },
    { image: "images/corporate/corporate-spark-up.jpg", caption: "Spark Up! event styling", emoji: "🎈", colors: ["#F4C95D", "#EE3B8B"] }
  ],
  popupGallery: [
    { image: "images/popups/popup-1.jpg", caption: "Innopoly pop-up event", emoji: "🎪", colors: ["#F4C95D", "#EE3B8B"] },
    { image: "images/popups/popup-2.jpg", caption: "Meet the team at Innopoly", emoji: "🎈", colors: ["#1F5075", "#00C2CC"] },
    { image: "images/popups/popup-3.jpg", caption: "A closer look at our pop-up", emoji: "✨", colors: ["#EE3B8B", "#1F5075"] }
  ],

  /* ---------- CUSTOMER REVIEWS ---------- */
  reviewGallery: [
    { image: "images/reviews/review-1.jpg" },
    { image: "images/reviews/review-2.jpg" },
    { image: "images/reviews/review-3.jpg" },
    { image: "images/reviews/review-4.jpg" },
    { image: "images/reviews/review-5.jpg" },
    { image: "images/reviews/review-6.jpg" },
    { image: "images/reviews/review-7.jpg" },
    { image: "images/reviews/review-8.jpg" }
  ]
};
