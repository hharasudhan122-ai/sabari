/**
 * QUOTES DATA FILE - Easy to Edit!
 *
 * HOW TO ADD A NEW QUOTE:
 * 1. Copy the template below
 * 2. Paste it inside the quotes array
 * 3. Fill in your quote details
 * 4. Save the file - changes will appear instantly when you reload
 *
 * TEMPLATE:
 * {
 *   id: 1, // Unique number for each quote
 *   text: "Your quote text here",
 *   author: "Author Name",
 *   category: "wisdom", // See CATEGORIES below
 *   spaceScene: "starfield-moon" // See SPACE SCENES below
 * },
 *
 * CATEGORIES (use these or create your own):
 * - wisdom, inspiration, motivation, love, life, success, philosophy, courage, happiness
 *
 * SPACE SCENES (unique 3D celestial scene for each quote):
 * - starfield-moon     = Starfield with a glowing moon
 * - ringed-planet      = Saturn-like planet with rings
 * - pulsar-star        = Pulsating star with rotating light beams
 * - nebula             = Colorful gas clouds and dust particles
 * - meteor-shower      = Shooting stars streaking across sky
 * - binary-stars       = Two stars orbiting each other
 * - earth-orbit        = Earth viewed from space
 * - earth-atmosphere   = Entering Earth's atmosphere (clouds, terrain)
 * - solar-flare        = Sun with dramatic flares
 * - black-hole         = Black hole with accretion disk
 */

export type SpaceSceneType =
  | 'starfield-moon'
  | 'ringed-planet'
  | 'pulsar-star'
  | 'nebula'
  | 'meteor-shower'
  | 'binary-stars'
  | 'earth-orbit'
  | 'earth-atmosphere'
  | 'solar-flare'
  | 'black-hole';

export type QuoteCategory =
  | 'wisdom'
  | 'inspiration'
  | 'motivation'
  | 'love'
  | 'life'
  | 'success'
  | 'philosophy'
  | 'courage'
  | 'happiness'
  | 'creativity'
  | 'nature'
  | 'time';

export interface Quote {
  id: number;
  text: string;
  author: string;
  category: QuoteCategory;
  spaceScene: SpaceSceneType;
}

/**
 * QUOTES ARRAY
 * Edit the quotes below to customize your collection.
 * Each quote creates a unique 3D space scene as users scroll.
 */
export const quotes: Quote[] = [
  { id: 1, text: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "inspiration", spaceScene: "earth-orbit" },
  { id: 2, text: "some things gets old by time but some gets precious by time.", author: "sabari priya", category: "wisdom", spaceScene: "ringed-planet" },
  { id: 3, text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson", category: "philosophy", spaceScene: "nebula" },
  { id: 4, text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt", category: "motivation", spaceScene: "binary-stars" },
  { id: 5, text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle", category: "courage", spaceScene: "black-hole" },
  { id: 6, text: "beauty of life depends on burdens of heart.", author: "sabari priya", category: "life", spaceScene: "earth-atmosphere" },
  { id: 7, text: "The only impossible journey is the one you never begin.", author: "Tony Robbins", category: "motivation", spaceScene: "meteor-shower" },
  { id: 8, text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill", category: "success", spaceScene: "solar-flare" },
  { id: 9, text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama", category: "happiness", spaceScene: "pulsar-star" },
  { id: 10, text: "The greatest glory in living lies not in never falling, but in rising every time we fall.", author: "Nelson Mandela", category: "courage", spaceScene: "starfield-moon" },
  { id: 11, text: "We are made of star-stuff. We are a way for the cosmos to know itself.", author: "Carl Sagan", category: "philosophy", spaceScene: "nebula" },
  { id: 12, text: "Stars can't shine without darkness.", author: "D.H. Sidebottom", category: "wisdom", spaceScene: "starfield-moon" },
  { id: 13, text: "Look up at the stars and not down at your feet.", author: "Stephen Hawking", category: "inspiration", spaceScene: "binary-stars" },
  { id: 14, text: "The cosmos is within us. We are made of star-stuff.", author: "Carl Sagan", category: "philosophy", spaceScene: "pulsar-star" },
  { id: 15, text: "Not all those who wander are lost.", author: "J.R.R. Tolkien", category: "life", spaceScene: "meteor-shower" },
  { id: 16, text: "Shoot for the moon. Even if you miss, you'll land among the stars.", author: "Norman Vincent Peale", category: "motivation", spaceScene: "starfield-moon" },
  { id: 17, text: "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.", author: "Albert Einstein", category: "wisdom", spaceScene: "black-hole" },
  { id: 18, text: "Somewhere, something incredible is waiting to be known.", author: "Carl Sagan", category: "inspiration", spaceScene: "ringed-planet" },
  { id: 19, text: "The Earth is the cradle of humanity, but mankind cannot stay in the cradle forever.", author: "Konstantin Tsiolkovsky", category: "philosophy", spaceScene: "earth-orbit" },
  { id: 20, text: "Across the sea of space, the stars are other suns.", author: "Carl Sagan", category: "wisdom", spaceScene: "solar-flare" },
];

// Category display names for the UI
export const categoryLabels: Record<QuoteCategory, string> = {
  wisdom: 'Wisdom',
  inspiration: 'Inspiration',
  motivation: 'Motivation',
  love: 'Love',
  life: 'Life',
  success: 'Success',
  philosophy: 'Philosophy',
  courage: 'Courage',
  happiness: 'Happiness',
  creativity: 'Creativity',
  nature: 'Nature',
  time: 'Time',
};

/**
 * Get all unique categories from quotes
 */
export const getCategories = (): QuoteCategory[] => {
  const categories = new Set(quotes.map(q => q.category));
  return Array.from(categories);
};

/**
 * Filter quotes by category
 */
export const getQuotesByCategory = (category: QuoteCategory): Quote[] => {
  return quotes.filter(q => q.category === category);
};

/**
 * Shuffle quotes using Fisher-Yates algorithm
 */
export const shuffleQuotes = (quoteArray: Quote[] = quotes): Quote[] => {
  const shuffled = [...quoteArray];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Get a random quote
 */
export const getRandomQuote = (): Quote => {
  return quotes[Math.floor(Math.random() * quotes.length)];
};
