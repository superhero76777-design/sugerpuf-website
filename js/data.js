/* ==========================================================================
   sugerpuf — Store Configuration & Catalog Data
   --------------------------------------------------------------------------
   Real catalog extracted from your 5 ebooks & mockup images.
   Next step: paste each real price, originalPrice, and payhipUrl below,
   then set demoMode: false to enable live Payhip checkout redirects.
   ========================================================================== */

const STORE_CONFIG = {
  name: 'sugerpuf',
  currencySymbol: '$',
  // Set true until real Payhip checkout URLs and prices are added
  demoMode: false,
  promoBar: {
    enabled: true,
    showCountdown: false,
    badge: 'Bundle offer',
    text: 'Save 52% on the complete 5-book bundle ($29 instead of $61)',
    // Set showCountdown: true and paste a fixed ISO date string when running a timed promo.
    endDate: null,
    ctaText: 'Claim bundle',
    ctaHref: '#bundle'
  }
};

// Complete 5-Ebook Bundle (Replace price, originalPrice, and payhipUrl when ready)
const BUNDLE_PRODUCT = {
  id: 'bundle-all-5',
  payhipProductId: 'wRZFg',
  payhipUrl: 'https://payhip.com/b/wRZFg',
  title: 'The Complete sugerpuf Library',
  subtitle: 'All 5 recipe ebooks in one download',
  description:
    'Get 200 tested dessert recipes across 249 printable PDF pages, including chia puddings and fruit smoothies, no-bake cheesecakes, high-protein bakes, viral sweets, and 5-ingredient treats.',
  price: 29,
  originalPrice: 61,
  recipesCount: 200,
  pagesCount: 249,
  image: 'assets/images/products/protein-packed-desserts/mockup-1.webp',
  gallery: [
    'assets/images/products/chia-puddings-smoothies/mockup-1.webp',
    'assets/images/products/no-oven-no-problem/mockup-1.webp',
    'assets/images/products/protein-packed-desserts/mockup-1.webp',
    'assets/images/products/simple-sweets/mockup-1.webp',
    'assets/images/products/skip-the-oven/mockup-1.webp'
  ],
  format: '5 Instant PDF Downloads'
};

// 5 Real Ebooks
const EBOOKS = [
  {
    id: 'chia-puddings-smoothies',
    category: 'smoothies',
    categoryLabel: 'Chia & smoothies',
    badge: 'Everyday pick',
    title: '30 Chia Puddings & Fruit Smoothies',
    subtitle: 'Easy, creamy recipes for everyday enjoyment',
    description:
      'Fifteen make-ahead chia puddings and fifteen fruit smoothies with per-serving nutrition, swap ideas, and fridge storage times.',
    price: 9,
    originalPrice: null,
    recipesCount: 30,
    pagesCount: 36,
    image: 'assets/images/products/chia-puddings-smoothies/mockup-1.webp',
    gallery: [
      'assets/images/products/chia-puddings-smoothies/mockup-1.webp',
      'assets/images/products/chia-puddings-smoothies/mockup-2.webp',
      'assets/images/products/chia-puddings-smoothies/mockup-3.webp',
      'assets/images/products/chia-puddings-smoothies/mockup-4.webp',
      'assets/images/products/chia-puddings-smoothies/mockup-5.webp'
    ],
    payhipProductId: 'jwlFC',
    payhipUrl: 'https://payhip.com/b/jwlFC',
    chapters: [
      { name: 'Ch. 1: Chia puddings', count: '15 recipes' },
      { name: 'Ch. 2: Fruit smoothies', count: '15 recipes' },
      { name: 'Basics, make-ahead and storage index', count: 'p. 2 & 36' }
    ]
  },
  {
    id: 'no-oven-no-problem',
    category: 'nobake',
    categoryLabel: 'No-bake',
    badge: 'Most popular',
    title: 'No Oven, No Problem!',
    subtitle: '35 desserts you can make without baking',
    description:
      'Chill-and-serve cheesecakes, chocolate biscuit bars, creamy puddings, icebox cakes, and frozen bites made without turning on the oven.',
    price: 12,
    originalPrice: null,
    recipesCount: 35,
    pagesCount: 43,
    image: 'assets/images/products/no-oven-no-problem/mockup-1.webp',
    gallery: [
      'assets/images/products/no-oven-no-problem/mockup-1.webp',
      'assets/images/products/no-oven-no-problem/mockup-2.webp',
      'assets/images/products/no-oven-no-problem/mockup-3.webp',
      'assets/images/products/no-oven-no-problem/mockup-4.webp',
      'assets/images/products/no-oven-no-problem/mockup-5.webp'
    ],
    payhipProductId: 'ldyrt',
    payhipUrl: 'https://payhip.com/b/ldyrt',
    chapters: [
      { name: 'Ch. 1: No-bake cheesecakes', count: '7 recipes' },
      { name: 'Ch. 2: Chocolate treats and dessert bars', count: '7 recipes' },
      { name: 'Ch. 3: Creamy puddings and mousses', count: '7 recipes' },
      { name: 'Ch. 4: Icebox cakes and layered desserts', count: '7 recipes' },
      { name: 'Ch. 5: Frozen desserts and sweet bites', count: '7 recipes' }
    ]
  },
  {
    id: 'protein-packed-desserts',
    category: 'protein',
    categoryLabel: 'High-protein',
    badge: '50 recipes',
    title: 'Protein-Packed Desserts',
    subtitle: '50 high-protein brownies, cheesecakes, muffins and more',
    description:
      'Fudgy brownies, blondies, cheesecakes, muffins, and loaf cakes built with protein-rich ingredients and macros listed on each recipe.',
    price: 14,
    originalPrice: null,
    recipesCount: 50,
    pagesCount: 65,
    image: 'assets/images/products/protein-packed-desserts/mockup-1.webp',
    gallery: [
      'assets/images/products/protein-packed-desserts/mockup-1.webp',
      'assets/images/products/protein-packed-desserts/mockup-2.webp',
      'assets/images/products/protein-packed-desserts/mockup-3.webp',
      'assets/images/products/protein-packed-desserts/mockup-4.webp',
      'assets/images/products/protein-packed-desserts/mockup-5.webp'
    ],
    payhipProductId: 'x1JrD',
    payhipUrl: 'https://payhip.com/b/x1JrD',
    chapters: [
      { name: 'Ch. 1: Brownies and blondies', count: '8 recipes' },
      { name: 'Ch. 2: Cheesecakes', count: '8 recipes' },
      { name: 'Ch. 3: Muffins', count: '8 recipes' },
      { name: 'Ch. 4: Banana bread and loaf cakes', count: '6 recipes' },
      { name: 'Part 2: More high-protein treats', count: '20 recipes' }
    ]
  },
  {
    id: 'simple-sweets',
    category: 'baked',
    categoryLabel: 'Viral sweets',
    badge: 'US edition',
    title: 'Simple Sweets',
    subtitle: '50 viral dessert recipes (US Edition)',
    description:
      'Cakes, muffins, donuts, cookies, brownies, cheesecakes, pies, and no-bake spoon desserts written in clear US measurements.',
    price: 14,
    originalPrice: null,
    recipesCount: 50,
    pagesCount: 61,
    image: 'assets/images/products/simple-sweets/mockup-1.webp',
    gallery: [
      'assets/images/products/simple-sweets/mockup-1.webp',
      'assets/images/products/simple-sweets/mockup-2.webp',
      'assets/images/products/simple-sweets/mockup-3.webp',
      'assets/images/products/simple-sweets/mockup-4.webp',
      'assets/images/products/simple-sweets/mockup-5.webp'
    ],
    payhipProductId: 'WP603',
    payhipUrl: 'https://payhip.com/b/WP603',
    chapters: [
      { name: 'Ch. 1: Cakes, muffins and donuts', count: '11 recipes' },
      { name: 'Ch. 2: Cookies and brownies', count: '7 recipes' },
      { name: 'Ch. 3: Cheesecakes and pies', count: '9 recipes' },
      { name: 'Part 2: No-bake bites, bars, fudge and spoon desserts', count: '23 recipes' }
    ]
  },
  {
    id: 'skip-the-oven',
    category: 'nobake',
    categoryLabel: '5-ingredient',
    badge: 'Quickest',
    title: 'Skip the Oven',
    subtitle: '35 desserts with just 5 ingredients',
    description:
      'Truffles, bars, parfaits, no-bake pies, and frozen treats made with five ingredients each, plus bonus holiday and party dessert menus.',
    price: 12,
    originalPrice: null,
    recipesCount: 35,
    pagesCount: 44,
    image: 'assets/images/products/skip-the-oven/mockup-1.webp',
    gallery: [
      'assets/images/products/skip-the-oven/mockup-1.webp',
      'assets/images/products/skip-the-oven/mockup-2.webp',
      'assets/images/products/skip-the-oven/mockup-3.webp',
      'assets/images/products/skip-the-oven/mockup-4.webp',
      'assets/images/products/skip-the-oven/mockup-5.webp'
    ],
    payhipProductId: 'TqJzg',
    payhipUrl: 'https://payhip.com/b/TqJzg',
    chapters: [
      { name: 'Ch. 1: Bites and truffles', count: '7 recipes' },
      { name: 'Ch. 2: Bars and squares', count: '7 recipes' },
      { name: 'Ch. 3: Cups and parfaits', count: '7 recipes' },
      { name: 'Ch. 4: Pies and cheesecakes', count: '7 recipes' },
      { name: 'Ch. 5: Frozen treats', count: '7 recipes' },
      { name: 'Bonus: Holiday and party menus', count: 'p. 44' }
    ]
  }
];

// Real interior page spreads shown in the "See inside" strip on index.html
const INSIDE_PREVIEWS = [
  {
    src: 'assets/images/products/no-oven-no-problem/mockup-3.webp',
    book: 'No Oven, No Problem!',
    caption: 'Organized table of contents with page numbers'
  },
  {
    src: 'assets/images/products/no-oven-no-problem/mockup-4.webp',
    book: 'No Oven, No Problem!',
    caption: 'No-Bake Chocolate Coconut Bites recipe layout'
  },
  {
    src: 'assets/images/products/chia-puddings-smoothies/mockup-4.webp',
    book: '30 Chia Puddings & Fruit Smoothies',
    caption: 'Kiwi Lime Chia Pudding with macros and swap note'
  },
  {
    src: 'assets/images/products/protein-packed-desserts/mockup-4.webp',
    book: 'Protein-Packed Desserts',
    caption: 'Pumpkin Cheesecake with per-slice nutrition'
  }
];

// 3 Real Sample Recipes (paired with your ebooks)
const FREE_RECIPES = [
  {
    id: 'kiwi-lime-chia-pudding',
    tag: 'Chia pudding',
    title: 'Kiwi Lime Chia Pudding',
    summary:
      'Make-ahead chia pudding with coconut milk, yogurt, fresh lime juice, and sliced kiwi.',
    prepTime: '10 mins',
    chillTime: '4 hrs',
    servings: '2 servings',
    difficulty: 'Easy',
    image: 'assets/images/products/chia-puddings-smoothies/mockup-4.webp',
    pairedEbookId: 'chia-puddings-smoothies',
    ingredients: [
      '3 tbsp chia seeds',
      '1 cup coconut milk',
      '½ cup yogurt',
      '1½ tbsp maple syrup',
      '2 tbsp lime juice',
      '2 peeled and sliced kiwis'
    ],
    steps: [
      'Hold the lime juice until after chilling so the coconut milk stays smooth.',
      'Whisk the chia seeds, milk, yogurt, and maple syrup together.',
      'Rest 5 minutes, whisk again to break up clumps, divide into two jars, and chill at least 4 hours.',
      'Stir in the lime juice and top with sliced kiwi just before serving.'
    ]
  },
  {
    id: 'no-bake-coconut-bites',
    tag: 'No-bake',
    title: 'No-Bake Chocolate Coconut Bites',
    summary:
      'Shredded coconut centers dipped in dark chocolate, chilled until the shell sets crisp.',
    prepTime: '15 mins',
    chillTime: '1 hr',
    servings: '18 bites',
    difficulty: 'Easy',
    image: 'assets/images/products/no-oven-no-problem/mockup-4.webp',
    pairedEbookId: 'no-oven-no-problem',
    ingredients: [
      '2½ cups (200 g) sweetened shredded coconut',
      '½ cup (150 g) sweetened condensed milk',
      '1 tsp (5 ml) pure vanilla extract',
      '¼ tsp (1.5 g) fine sea salt',
      '1½ cups (260 g) dark chocolate chips (60%–70%)',
      '1 tbsp (15 ml) refined coconut oil'
    ],
    steps: [
      'Stir shredded coconut, sweetened condensed milk, vanilla, and salt until evenly moistened.',
      'Scoop and roll firmly into 1-inch balls. Freeze on a lined sheet for 30 minutes until solid.',
      'Microwave chocolate chips and coconut oil in 30-second intervals until smooth.',
      'Dip each chilled bite in chocolate, place on parchment, and chill 30 minutes until crisp.'
    ]
  },
  {
    id: 'chocolate-banana-pops',
    tag: '5 ingredients',
    title: 'Chocolate Banana Pops',
    summary:
      'Frozen banana halves dipped in melted dark chocolate and rolled in chopped peanuts.',
    prepTime: '20 mins',
    chillTime: '2 hr 30 min',
    servings: '8 pops',
    difficulty: 'Beginner',
    image: 'assets/images/products/skip-the-oven/mockup-4.webp',
    pairedEbookId: 'skip-the-oven',
    ingredients: [
      '4 ripe bananas',
      '8 wooden sticks',
      '1½ cups semisweet chocolate chips',
      '1 tbsp coconut oil',
      '½ cup chopped peanuts'
    ],
    steps: [
      'Halve the bananas crosswise and insert wooden sticks.',
      'Freeze on a parchment-lined sheet for 2 hours.',
      'Melt the chocolate chips with coconut oil until smooth.',
      'Coat each banana pop in chocolate, sprinkle with chopped peanuts, and freeze 30 minutes.'
    ]
  }
];

// Testimonials Carousel (replace with verified buyer quotes once launched)
const TESTIMONIALS = [
  {
    quote:
      'The layouts are easy to read right on my tablet in the kitchen. Every recipe I tried set up cleanly on the first go.',
    author: 'Maya R.',
    label: 'Reader note · No Oven, No Problem!'
  },
  {
    quote:
      'I picked up the 5-book bundle and prepped chia puddings for the week plus frozen banana pops for the weekend.',
    author: 'Priya K.',
    label: 'Reader note · Complete Library Bundle'
  },
  {
    quote:
      'Clear measurements, ingredients I already keep at home, and nutrition facts right on the recipe card.',
    author: 'Hannah L.',
    label: 'Reader note · Protein-Packed Desserts'
  },
  {
    quote:
      'My PDF download arrived right after Payhip checkout. The 5-ingredient coconut bites disappeared the same evening.',
    author: 'Daniela M.',
    label: 'Reader note · Skip the Oven'
  }
];

// FAQ Data ordered by buyer objections
const FAQ_GROUPS = [
  {
    group: 'Buying on Payhip',
    items: [
      {
        q: 'How are payments processed?',
        a: 'Every order runs through Payhip checkout, which accepts major credit and debit cards and PayPal depending on your region. Payment details are never stored on this site.'
      },
      {
        q: 'Do I save money with the 5-book bundle?',
        a: 'Yes. The Complete 5-Book Bundle gives you all 200 recipes in one purchase for less than buying each PDF individually.'
      },
      {
        q: 'Is this a subscription?',
        a: 'No. Every ebook is a one-time payment with lifetime access to your downloaded PDF files.'
      }
    ]
  },
  {
    group: 'Downloads and devices',
    items: [
      {
        q: 'How fast do I get the ebooks after paying?',
        a: 'Right after Payhip confirms payment, your download link appears on screen and a backup link is sent straight to your email.'
      },
      {
        q: 'Which devices can I open the PDFs on?',
        a: 'Every ebook is a standard high-resolution PDF that opens cleanly on phones, iPads, tablets, laptops, and home printers.'
      },
      {
        q: 'What if I want to check a book before buying?',
        a: 'Scroll to "See inside the real pages" or click "Preview pages" on any book to inspect its Table of Contents and sample recipe layout before heading to Payhip.'
      }
    ]
  },
  {
    group: 'Recipes and ingredients',
    items: [
      {
        q: 'Are the recipes beginner-friendly?',
        a: 'Yes. Each recipe lists exact prep and chill or bake times, clear numbered steps, ingredient measurements, and practical storage or swap tips.'
      },
      {
        q: 'Do the books include nutrition info?',
        a: 'Books like Protein-Packed Desserts and 30 Chia Puddings & Fruit Smoothies include per-serving calories and macros right on the recipe card.'
      }
    ]
  }
];
