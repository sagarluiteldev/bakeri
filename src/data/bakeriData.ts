export type MenuCategory = "drinks" | "pastries" | "cakes";

export interface CategoryItem {
  id: MenuCategory;
  title: string;
  description: string;
  href: string;
  mainImage: string;
  thumbImage: string;
  accentBg: string;
}

export interface ProductCardItem {
  id: string;
  slug: string;
  title: string;
  category: MenuCategory;
  price: string;
  bgColor: string;
  image: string;
  description: string;
  ingredients: string[];
}

export interface ReviewQuote {
  author: string;
  quote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  cardColor: string;
}

export const BAKERI_ASSETS = {
  sectionStampShape:
    "https://framerusercontent.com/images/ol7FlU9sBWrOdmzw1ylUg5kPL6M.svg?width=145&height=75",
  buttonArrow:
    "https://framerusercontent.com/images/TIpCdHrtla7bLroUJGT86t7C8gM.svg?width=20&height=20",
  plusIcon:
    "https://framerusercontent.com/images/5z3tAkfDIS9CxyTlEo33R1Xqw.svg?width=30&height=30",
  carouselPrev:
    "https://framerusercontent.com/images/UHalb3BSMuuvzoMp3PLOgwS3160.svg?width=118&height=118",
  carouselNext:
    "https://framerusercontent.com/images/gG4SNhNov1BMz1cAToZ3g23LMk.svg?width=118&height=118",
  hero: {
    scallopBg:
      "https://framerusercontent.com/images/JmLdchalHbpf8OtlgolmRUXTBY.png?width=3534&height=3534",
    croissant:
      "https://framerusercontent.com/images/YTMkGGNL2VTW5EVcqXvwgyh4QD4.png?width=1542&height=1542",
    stampSvg:
      "https://framerusercontent.com/images/nfpFlIiR7WYwfqwK5z3IHJBb1M4.svg?width=321&height=182",
    flowerSticker:
      "https://framerusercontent.com/images/xvt7afS4lPbYLEExJgH15VMpm4k.svg?width=180&height=180",
    flowerIcon:
      "https://framerusercontent.com/images/tSvjTuoluT9BVQnmdhd5k6gdzIE.svg?width=85&height=97",
    scrollBadgeFlower:
      "https://framerusercontent.com/images/6m5E7ALKqBQuKN09JNtYbBqX4f4.svg?width=168&height=168",
    scrollBadgeArrow:
      "https://framerusercontent.com/images/miwxAFnUmnrwHC7cO5ZRJlGlVM.svg?width=45&height=45",
  },
  about: {
    shape:
      "https://framerusercontent.com/images/uDVTJ7CPxk5EkVlgGZYwBP38.png?width=581&height=679",
    croissantPhoto:
      "https://framerusercontent.com/images/bhgFDfCTuMBIoHzyKU6XzmZcw.png?width=1202&height=1550",
    floatIconOne:
      "https://framerusercontent.com/images/GRrWY4LSAoi4A56d1EKlJ32M.svg?width=45&height=50",
    floatIconTwo:
      "https://framerusercontent.com/images/MPrzrQGaarPFNKk05B5yVmoPU.svg?width=51&height=58",
  },
  whyChooseUs: {
    cloudShape:
      "https://framerusercontent.com/images/1dZvE3HmXLKQSFvYCXN6mJaIZU.png?width=3926&height=2262",
    badgeRing:
      "https://framerusercontent.com/images/WMCkAi0co2Fxqxh6KKAWXZ4VEZY.svg?width=155&height=155",
    badgeIcon:
      "https://framerusercontent.com/images/WOkOnZ3D16yFWaXluSNBe9kiUA.svg?width=43&height=43",
    cardOnePhoto:
      "https://framerusercontent.com/images/QlJLleWVkSIZDfXR34jBsvnbiA.png?width=2840&height=3400",
    cardOneBlob:
      "https://framerusercontent.com/images/PMbDQdGjMDfKUIPvTqPVOQof5SQ.png?width=1605&height=1605",
    cardOneIcon:
      "https://framerusercontent.com/images/JuRJBnitk2lJa8YhYVAezWPVDhU.svg?width=67&height=77",
    cardTwoPaper:
      "https://framerusercontent.com/images/nghP8KbVnDVGxLpTslFzl81Q5Y4.png?width=740&height=920",
    cardTwoSticker:
      "https://framerusercontent.com/images/SIx3ypypo4KOYzzeYkxlX1ue28.svg?width=110&height=110",
    cardTwoThumb:
      "https://framerusercontent.com/images/fB7y1WoOkpeHS6TyOP923GRpqk.png?width=510&height=510",
  },
  drinks: {
    starShape:
      "https://framerusercontent.com/images/ooWMh4OOb4EYyTI6QUpcR2fFGk.png?width=775&height=884",
    splashPhoto:
      "https://framerusercontent.com/images/EfirZvwiebQMQaspOALSfafz7Q.png?width=1102&height=1624",
    badgeBg:
      "https://framerusercontent.com/images/ZOOX9Mbllp25mTJQooYgy8mPuU.svg?width=200&height=200",
    badgeRing:
      "https://framerusercontent.com/images/xg42HVnbkObbX0AYyzTYQvaLUm8.svg?width=146&height=146",
    badgeIcon:
      "https://framerusercontent.com/images/kNBoB3qc61TjtW28xHnq7Iu8Vzw.svg?width=40&height=40",
  },
  testimonials: {
    reviewSticker:
      "https://framerusercontent.com/images/jxva9ITJry1tRkh1IycsPo1MXPc.svg?width=120&height=120",
    reviewStickerIcon:
      "https://framerusercontent.com/images/93nNh4NWnULUs5IwK7DfVBNcO6k.svg?width=57&height=65",
    emmaMain:
      "https://framerusercontent.com/images/A4jEAtLBK4kJlBTHzG7N3k0zQs.png?width=1420&height=1700",
    emmaThumb:
      "https://framerusercontent.com/images/u74EA4gWWtoHgUH9fND7iKUNVo.png?width=668&height=600",
    badgeRing:
      "https://framerusercontent.com/images/tQbznCiHguudCsfxC9Pm3pypM9s.svg?width=154&height=155",
    badgeIcon:
      "https://framerusercontent.com/images/bDi4sAF0vjuF9jJztN4k6fkfvc.svg?width=55&height=34",
    heartIcon:
      "https://framerusercontent.com/images/7yOTdmjDljZNDKh5JrVbLdSxxvM.svg?width=20&height=20",
    socialCards: [
      "https://framerusercontent.com/images/RcggaZpniibwqwoh6TGCQZgXo.png?width=904&height=1200",
      "https://framerusercontent.com/images/01OBu9gH3L8UcKHv1u8vqgpfc.png?width=1200&height=1566",
      "https://framerusercontent.com/images/anza5fEiwA18lQBuUSSQ40XUwdc.png?width=1200&height=1566",
      "https://framerusercontent.com/images/HEj9PTPWenVoHsO9UP4E0m2bM.png?width=1200&height=1566",
    ],
  },
  cta: {
    mainPhoto:
      "https://framerusercontent.com/images/Q6aXbSdCctTH7aWUhUlIvlviWM.jpg?width=1416&height=1548",
    treatsThumb:
      "https://framerusercontent.com/images/hAO54xht0sNHptFufBrdS9dvxs.png?width=388&height=348",
    tasteThumb:
      "https://framerusercontent.com/images/aum9ywU84b1DqoMWe7hDLaEeaA.png?width=388&height=348",
    supportRing:
      "https://framerusercontent.com/images/mfE2HewgyKKTOC58k2y1Sbc4Gw.svg?width=156&height=156",
    supportIcon:
      "https://framerusercontent.com/images/dTQnRD8IV9ZGns2NL6zl13HyWCI.svg?width=61&height=29",
    outerFlower:
      "https://framerusercontent.com/images/8aiV9r3tqCDRPA5nNOAe9Qwo0rI.svg?width=178&height=178",
    innerFlower:
      "https://framerusercontent.com/images/2DinTkO2fyxq1lI1LslvHGAUwc.svg?width=118&height=118",
    arrowIcon:
      "https://framerusercontent.com/images/1jSjllmtk1zKD6UdXYR63KyylZo.svg?width=32&height=32",
  },
  footer: {
    newsletterArrow:
      "https://framerusercontent.com/images/7WVvbkGLuPjD5Yy8fkgISiz7fk.svg?width=18&height=18",
    socials: [
      {
        name: "Facebook",
        href: "https://facebook.com",
        icon: "https://framerusercontent.com/images/QI12eOQY8ALF0kgbrrOOekhoxYY.svg?width=15&height=15",
      },
      {
        name: "X",
        href: "https://x.com",
        icon: "https://framerusercontent.com/images/Vi4HOihqXI0JoaOQNRqoLHzNo.svg?width=27&height=27",
      },
      {
        name: "LinkedIn",
        href: "https://linkedin.com",
        icon: "https://framerusercontent.com/images/BX5JHgoUZkEOf105YedE49POY.svg?width=15&height=15",
      },
      {
        name: "YouTube",
        href: "https://youtube.com",
        icon: "https://framerusercontent.com/images/OS4uwWWyQogjIBEG8v43xiswd0.svg?width=21&height=21",
      },
    ],
  },
} as const;

export const CATEGORIES: CategoryItem[] = [
  {
    id: "pastries",
    title: "PASTRIES",
    description: "Flaky, buttery, and baked fresh",
    href: "/menu?category=pastries",
    mainImage:
      "https://framerusercontent.com/images/dvFdYFMaopafwrtQXCkfO69SDc.png?width=880&height=1087",
    thumbImage:
      "https://framerusercontent.com/images/XXZ1ITH16cICd9gBy0WDEPKGHU.jpg?width=1457&height=2092",
    accentBg: "#F9E47C",
  },
  {
    id: "cakes",
    title: "CAKES",
    description: "Cake begins before the first bite",
    href: "/menu?category=cakes",
    mainImage:
      "https://framerusercontent.com/images/VO9fqqkD74OQVKmcZwGjl8Tcz0.png?width=917&height=1121",
    thumbImage:
      "https://framerusercontent.com/images/hnXod6pc5i0ctK0BCEvUGjEgUa0.jpg?width=1272&height=1163",
    accentBg: "#D6DE67",
  },
  {
    id: "drinks",
    title: "DRINKS",
    description: "Smooth and creamy consistency",
    href: "/menu?category=drinks",
    mainImage:
      "https://framerusercontent.com/images/jy3FNq5zGoTn0M22iCqumo5YQ.png?width=758&height=1086",
    thumbImage:
      "https://framerusercontent.com/images/skoF31ljFDED1S7hVJ290BEsvw.png?width=303&height=303",
    accentBg: "#FF95C3",
  },
];

export const ALL_PRODUCTS: ProductCardItem[] = [
  {
    id: "velvet-mocha",
    slug: "velvet-mocha",
    title: "VELVET MOCHA",
    category: "drinks",
    price: "$5.50 USD",
    bgColor: "#D6DE67",
    image:
      "https://framerusercontent.com/images/oQoBF8rYlYNiB3Wdu6oJ0QsNc.png?width=1200&height=1468",
    description:
      "Silky cold foam layered over rich roasted espresso and melted dark chocolate ganache.",
    ingredients: ["Dark Chocolate", "Double Espresso", "Sweet Cream Foam", "Oat Milk"],
  },
  {
    id: "berry-bliss",
    slug: "berry-bliss",
    title: "BERRY BLISS",
    category: "cakes",
    price: "$7.50 USD",
    bgColor: "#C9CAF8",
    image:
      "https://framerusercontent.com/images/6NjGoGI4qynUGzxlMpaPtKQaVOA.png?width=766&height=856",
    description:
      "Light vanilla sponge layered with whipped mascarpone cream and house macerated seasonal berries.",
    ingredients: ["Mascarpone", "Fresh Strawberries", "Raspberries", "Madagascar Vanilla"],
  },
  {
    id: "choco-ring",
    slug: "choco-ring",
    title: "CHOCO RING",
    category: "pastries",
    price: "$4.50 USD",
    bgColor: "#F9E47C",
    image:
      "https://framerusercontent.com/images/sszTNOohEUhjQGdoKsPNJvE1aPc.png?width=678&height=856",
    description:
      "Pillow soft brioche ring dipped in glossy Belgian chocolate glaze and finished with crunchy cacao nibs.",
    ingredients: ["Brioche Dough", "Belgian Dark Chocolate", "Cacao Nibs", "Sea Salt"],
  },
  {
    id: "iced-mocha",
    slug: "iced-mocha",
    title: "ICED MOCHA",
    category: "drinks",
    price: "$5.00 USD",
    bgColor: "#B9DBFD",
    image:
      "https://framerusercontent.com/images/E2dHbAGFs16kwtnQLYZkWbtIPs.png?width=574&height=856",
    description:
      "Double shot espresso poured over velvety cocoa syrup, chilled milk, and crystal ice for a crisp finish.",
    ingredients: ["House Espresso", "Dutch Cocoa", "Whole Milk", "Cane Syrup"],
  },
  {
    id: "blueberry-muffin",
    slug: "blueberry-muffin",
    title: "BLUEBERRY MUFFIN",
    category: "pastries",
    price: "$4.00 USD",
    bgColor: "#FF95C3",
    image:
      "https://framerusercontent.com/images/Wb4EAjqPijMF4DPCl7nUPbQfBA.png?width=676&height=856",
    description:
      "Golden bakery dome packed with wild blueberries, sour cream crumb, and a sparkling raw sugar crust.",
    ingredients: ["Wild Blueberries", "Cultured Butter", "Organic Flour", "Vanilla Bean"],
  },
  {
    id: "berry-bubble",
    slug: "berry-bubble",
    title: "BERRY BUBBLE",
    category: "drinks",
    price: "$9.50 USD",
    bgColor: "#C9CAF8",
    image:
      "https://framerusercontent.com/images/ViikfSg2lAYAV8FabFL3Bty15AU.png?width=1200&height=1542",
    description:
      "Sparkling mixed berry cooler infused with hibiscus tea and chewy fruit pearls.",
    ingredients: ["Hibiscus Tea", "Mixed Berry Puree", "Sparkling Water", "Fruit Pearls"],
  },
  {
    id: "citrus-glow",
    slug: "citrus-glow",
    title: "CITRUS GLOW",
    category: "drinks",
    price: "$4.50 USD",
    bgColor: "#B9DBFD",
    image:
      "https://framerusercontent.com/images/qQlzECRPca5Q52gMLKXEG24bzfs.png?width=1200&height=1456",
    description:
      "Freshly squeezed blood orange and yuzu tonic over crushed ice with a bright rosemary aroma.",
    ingredients: ["Blood Orange", "Yuzu Juice", "Botanical Tonic", "Fresh Rosemary"],
  },
];

// Exact visual order from desktop recording 00:08
export const GOODIES_ITEMS: ProductCardItem[] = [
  ALL_PRODUCTS[0], // VELVET MOCHA (#D6DE67)
  ALL_PRODUCTS[1], // BERRY BLISS (#C9CAF8)
  ALL_PRODUCTS[2], // CHOCO RING (#F9E47C)
  ALL_PRODUCTS[3], // ICED MOCHA (#B9DBFD)
  ALL_PRODUCTS[4], // BLUEBERRY MUFFIN (#FF95C3)
];

// Exact visual order from desktop recording 00:13
export const DRINKS_ITEMS: ProductCardItem[] = [
  ALL_PRODUCTS[6], // CITRUS GLOW (#B9DBFD)
  ALL_PRODUCTS[3], // ICED MOCHA (#B9DBFD)
  ALL_PRODUCTS[0], // VELVET MOCHA (#D6DE67)
  ALL_PRODUCTS[5], // BERRY BUBBLE (#C9CAF8)
  { ...ALL_PRODUCTS[6], id: "citrus-glow-2" },
];

export const REVIEW_QUOTES: ReviewQuote[] = [
  {
    author: "Emma Carter",
    quote: "“EVERY VISIT FEELS SPECIAL AND DELICIOUS.”",
  },
  {
    author: "Noah Williams",
    quote: "“BEAUTIFUL CAKES AND PASTRIES, EVERY TIME.”",
  },
  {
    author: "Sophia Miller",
    quote: "“THE PERFECT SPOT FOR SOMETHING SWEET.”",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "HOW CAN I PLACE AN ORDER?",
    answer:
      "You can place your order directly through our website by choosing your favorite cakes, pastries, or drinks and adding them to your cart. For custom requests or larger celebrations, you can also reach out to our team and we will be happy to help you choose the right options.",
  },
  {
    question: "HOW EARLY SHOULD I ORDER A CUSTOM CAKE?",
    answer:
      "We recommend placing custom cake and event box inquiries at least 48 hours ahead so our pastry chefs can bake your sponges fresh and prepare bespoke decorations.",
  },
  {
    question: "DO YOU BAKE EVERYTHING FRESH EVERY MORNING?",
    answer:
      "Yes. Our ovens start before sunrise every day so croissants, muffins, and celebration cakes are served at peak flaky texture and aroma.",
  },
  {
    question: "DO YOU OFFER DAIRY FREE OR PLANT BASED TREATS?",
    answer:
      "Every espresso and iced drink can be made with oat, almond, or soy milk, and our counter features a rotating daily selection of plant based bakes.",
  },
  {
    question: "DO YOU CATER FOR OFFICES AND PRIVATE EVENTS?",
    answer:
      "We prepare curated pastry boxes, dessert tables, and coffee carafes for studios, offices, weddings, and private gatherings across the city.",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "CLARA BENNETT",
    role: "Head Pastry Chef",
    bio: "Dedicated to 27 layer laminated dough, cultured butter, and seasonal fruit fillings.",
    image: BAKERI_ASSETS.testimonials.socialCards[0],
    cardColor: "#F9E47C",
  },
  {
    name: "LUCAS MEYER",
    role: "Lead Barista & Roaster",
    bio: "Crafts balanced espresso blends and cold foam signatures tailored to pair with pastries.",
    image: BAKERI_ASSETS.testimonials.socialCards[1],
    cardColor: "#B9DBFD",
  },
  {
    name: "MAYA PATEL",
    role: "Cake Architect",
    bio: "Designs celebration cakes with light sponge textures and restrained, fresh sweetness.",
    image: BAKERI_ASSETS.testimonials.socialCards[2],
    cardColor: "#FF95C3",
  },
  {
    name: "OLIVER GRANT",
    role: "Bakery Operations",
    bio: "Keeps every counter box ribboned, every delivery punctual, and every guest smiling.",
    image: BAKERI_ASSETS.testimonials.socialCards[3],
    cardColor: "#D6DE67",
  },
];
