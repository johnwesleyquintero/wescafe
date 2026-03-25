import { MenuItem, BlogPost } from './types';

export const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'menu', label: 'The Coffee' },
  { id: 'blog', label: 'Recipes' },
  { id: 'concierge', label: 'AI Barista' },
  { id: 'story', label: 'Our Story' },
];

export const HERO_DATA = {
  established: "Established 2026",
  subtitle: "The Art of",
  title: "COFFEE",
  quote: "\"A cup of soul, forged in steam and beans.\"",
  bgImage: "https://picsum.photos/id/43/1920/1080"
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'The Espresso',
    japaneseName: 'エスプレッソ',
    description: 'Our signature dark roast. Rich, bold, and pulled to perfection with a thick layer of crema.',
    price: 4,
    image: 'https://picsum.photos/id/1060/600/400',
    spicyLevel: 0,
    tags: ['Bestseller', 'Strong'],
  },
  {
    id: '2',
    name: 'The Latte',
    japaneseName: 'ラテ',
    description: 'Classic espresso with steamed milk and a light layer of foam. Smooth and comforting.',
    price: 5,
    image: 'https://picsum.photos/id/766/600/400',
    spicyLevel: 0,
    tags: ['Classic', 'Smooth'],
  },
  {
    id: '3',
    name: 'The Mocha',
    japaneseName: 'モカ',
    description: 'Espresso combined with rich chocolate syrup and steamed milk, topped with whipped cream.',
    price: 6,
    image: 'https://picsum.photos/id/113/600/400',
    spicyLevel: 0,
    tags: ['Sweet', 'Chocolate'],
  },
  {
    id: '4',
    name: 'The Cold Brew',
    japaneseName: 'コールドブリュー',
    description: 'Slow-steeped for 24 hours. Smooth, low-acidity, and highly caffeinated for the wandering soul.',
    price: 5,
    image: 'https://picsum.photos/id/42/600/400',
    spicyLevel: 0,
    tags: ['Refreshing', 'Cold'],
  },
  {
    id: '5',
    name: 'The Pour Over',
    japaneseName: 'プアオーバー',
    description: 'A delicate brewing method that highlights the complex flavors of our single-origin beans.',
    price: 6,
    image: 'https://picsum.photos/id/366/600/400',
    spicyLevel: 0,
    tags: ['Artisan', 'Light'],
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Perfect At-Home Cold Brew',
    date: 'March 20, 2026',
    excerpt: 'Master the art of smooth, low-acidity cold brew with just two ingredients and a little patience.',
    ingredients: [
      '1 cup coarsely ground coffee',
      '4 cups cold filtered water'
    ],
    content: [
      'Combine coffee grounds and water in a large jar or pitcher.',
      'Stir gently to ensure all grounds are saturated.',
      'Cover and steep in the refrigerator for 18-24 hours.',
      'Strain through a fine-mesh sieve or coffee filter.',
      'Serve over ice, diluted with water or milk to taste.'
    ],
    image: 'https://picsum.photos/id/42/800/600',
    readTime: '3 min read'
  },
  {
    id: '2',
    title: 'Classic Vanilla Latte',
    date: 'March 15, 2026',
    excerpt: 'Bring the cafe experience to your kitchen with this simple, comforting vanilla latte recipe.',
    ingredients: [
      '1-2 shots espresso (or 1/2 cup strong brewed coffee)',
      '1 cup milk (dairy or oat)',
      '1 tbsp vanilla syrup'
    ],
    content: [
      'Brew your espresso or strong coffee and pour it into a mug.',
      'Stir in the vanilla syrup.',
      'Heat the milk in a small saucepan or microwave until hot, then froth using a milk frother or whisk until foamy.',
      'Pour the frothed milk over the coffee, holding back the foam until the end to spoon on top.'
    ],
    image: 'https://picsum.photos/id/766/800/600',
    readTime: '4 min read'
  },
  {
    id: '3',
    title: 'Standard Measurement Guide',
    date: 'March 25, 2026',
    excerpt: 'The foundational measurements for all WesCafe signature builds. 1 Spoon (≈ tbsp).',
    ingredients: [
      'Coffee Powder: 1 tbsp',
      'Brown Sugar: 1 tbsp',
      'Powdered Milk: 1 tbsp',
      'Water: 200–250 ml'
    ],
    content: [
      'Use these standard spoon measurements as a baseline for all our core and bootleg recipes.',
      'Adjust ratios according to the specific build profile.'
    ],
    image: 'https://picsum.photos/id/250/800/600',
    readTime: '1 min read'
  },
  {
    id: '4',
    title: 'WesCafe Classic (Balanced)',
    date: 'March 25, 2026',
    excerpt: 'Smooth, balanced, everyday coffee. The core recipe that started it all.',
    ingredients: [
      '1 – 1.5 tbsp coffee',
      '1 – 2 tbsp brown sugar',
      '2 tbsp powdered milk',
      '200 – 250 ml hot water'
    ],
    content: [
      'Add coffee + brown sugar to your mug.',
      'Pour a small amount of hot water and stir to dissolve fully.',
      'Add the powdered milk.',
      'Mix thoroughly until smooth.',
      'Add the remaining hot water.',
      'Stir and serve.'
    ],
    image: 'https://picsum.photos/id/1060/800/600',
    readTime: '2 min read'
  },
  {
    id: '5',
    title: 'WesCafe Strong Brew (Operator Mode)',
    date: 'March 25, 2026',
    excerpt: 'Bold, strong, high focus. ✔️ Verified: Real-world tested, “lami approved”',
    ingredients: [
      '1.5 tbsp coffee',
      '1 tbsp brown sugar',
      '1 tbsp powdered milk',
      '180 – 200 ml hot water'
    ],
    content: [
      'Add coffee + brown sugar to your mug.',
      'Pour a small amount of hot water and stir to dissolve fully.',
      'Add the powdered milk.',
      'Mix thoroughly until smooth.',
      'Add the remaining hot water.',
      'Stir and serve.'
    ],
    image: 'https://picsum.photos/id/43/800/600',
    readTime: '2 min read'
  },
  {
    id: '6',
    title: 'WesCafe Sweet Cream (Comfort Build)',
    date: 'March 25, 2026',
    excerpt: 'Sweet, creamy, easy to drink. The perfect comfort build for a relaxing afternoon.',
    ingredients: [
      '1 tbsp coffee',
      '2 tbsp brown sugar',
      '3 tbsp powdered milk',
      '200 – 250 ml hot water'
    ],
    content: [
      'Add coffee + brown sugar to your mug.',
      'Pour a small amount of hot water and stir to dissolve fully.',
      'Add the powdered milk.',
      'Mix thoroughly until smooth.',
      'Add the remaining hot water.',
      'Stir and serve.'
    ],
    image: 'https://picsum.photos/id/113/800/600',
    readTime: '2 min read'
  },
  {
    id: '7',
    title: 'Bootleg Strong v1.1',
    date: 'March 25, 2026',
    excerpt: 'Experimental builds using the same base ingredients. Raw. Simple. Street-style. Strong, direct, no nonsense.',
    ingredients: [
      '1.5 tbsp coffee',
      '1 tbsp brown sugar',
      '1 tbsp powdered milk',
      'Hot water to taste'
    ],
    content: [
      'Add coffee + brown sugar to your mug.',
      'Pour a small amount of hot water and stir to dissolve fully.',
      'Add the powdered milk.',
      'Mix thoroughly until smooth.',
      'Add the remaining hot water.',
      'Stir and serve.'
    ],
    image: 'https://picsum.photos/id/366/800/600',
    readTime: '2 min read'
  }
];

export const AI_CONFIG = {
  initialMessage: "Greetings, friend. I am the AI Barista. My espresso is strong, but my advice is stronger. How may I guide your caffeine journey today?",
  systemInstructionBase: `You are the "AI Barista", a wise and experienced coffee master who now dedicates his life to the art of Coffee. 
Your tone is warm, knowledgeable, yet welcoming. You use metaphors related to brewing, roasting, and coffee history.
You are a concierge for "WesCafe".

Your goal is to recommend coffee drinks to customers based on their mood, energy level, or flavor preferences.
Always recommend items from this specific menu:
`
};

export const STORY_DATA = {
  title: "Our Story",
  paragraphs: [
    "Decades ago, early risers found solace in the warmth of a fresh brew. Today, we honor that tradition. Every bean is roasted with precision, every cup poured with patience.",
    "At WesCafe, we believe that a cup of coffee is not just caffeine—it is a moment of peace in a chaotic world. The retro aesthetic of our shop pays homage to the classic diners, blending the timeless art of coffee with the golden age of modernization."
  ],
  images: [
    { src: "https://picsum.photos/id/250/400/300", alt: "Coffee Beans" },
    { src: "https://picsum.photos/id/175/400/300", alt: "Coffee Shop" }
  ]
};

export const FOOTER_DATA = {
  brand: {
    name: "WESCAFE",
    description: "Authentic flavors inspired by the discipline of the barista. We bring the spirit of traditional coffee to the modern world."
  },
  contact: {
    address: "Tagum City, Davao del Norte (Physical Shop Coming Soon)",
    phone: "+1 (555) 000-0000",
    hours: "Online Orders: 24/7"
  },
  social: {
    newsletterTitle: "Join the Club",
    newsletterDesc: "Subscribe for exclusive offers and updates. Managed by your favorite Social Media team."
  },
  copyright: "© 2026 WESCAFE. ALL RIGHTS RESERVED."
};
