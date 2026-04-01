export interface Rank {
  id: string;
  title: string;
  japaneseTitle: string;
  description: string;
  focus: string[];
}

export interface Clan {
  id: string;
  name: string;
  japaneseName: string;
  element: string;
  trait: string;
  color: string;
  description: string;
  trial: {
    title: string;
    challenge: string;
    reward: string;
  };
}

export interface CulturalModule {
  id: string;
  title: string;
  description: string;
  image: string;
}

export const RANKS: Rank[] = [
  {
    id: 'ashigaru',
    title: 'The Ashigaru',
    japaneseTitle: '足軽',
    description: 'The foundation of discipline. Focus on habits, physical conditioning, and basic cultural education.',
    focus: ['Habit Discipline', 'Focus Training', 'Physical Conditioning', 'Samurai History']
  },
  {
    id: 'ronin',
    title: 'The Ronin',
    japaneseTitle: '浪人',
    description: 'Independence and strategic thinking. Navigation of conflict and emotional control frameworks.',
    focus: ['Strategic Thinking', 'Emotional Control', 'Conflict Navigation', 'Leadership Fundamentals']
  },
  {
    id: 'daimyo',
    title: 'The Daimyō',
    japaneseTitle: '大名',
    description: 'Leadership mastery. Decision architecture, resource management, and legacy principles.',
    focus: ['Decision Architecture', 'Resource Management', 'Team Command', 'Wealth & Legacy']
  }
];

export const CLANS: Clan[] = [
  {
    id: 'fire',
    name: 'Clan of Fire',
    japaneseName: '火の氏族',
    element: 'Fire',
    trait: 'Action',
    color: 'from-red-900/40 to-orange-900/40',
    description: 'Decisive action and burning passion for mastery.',
    trial: {
      title: 'The Trial of Eternal Flame',
      challenge: 'Meditate within the Ring of Fire for three sunrises without breaking focus.',
      reward: 'The Crest of Unyielding Will'
    }
  },
  {
    id: 'water',
    name: 'Clan of Water',
    japaneseName: '水の氏族',
    element: 'Water',
    trait: 'Adaptability',
    color: 'from-blue-900/40 to-cyan-900/40',
    description: 'Fluidity in thought and resilience against the tide.',
    trial: {
      title: 'The Trial of the Silent Stream',
      challenge: 'Navigate the Mirror Lake blindfolded, guided only by the sound of falling petals.',
      reward: 'The Essence of Fluidity'
    }
  },
  {
    id: 'wind',
    name: 'Clan of Wind',
    japaneseName: '風の氏族',
    element: 'Wind',
    trait: 'Strategy',
    color: 'from-emerald-900/40 to-teal-900/40',
    description: 'Swift intelligence and invisible strategic influence.',
    trial: {
      title: 'The Trial of the Whispering Gale',
      challenge: 'Capture a single falling leaf from the Great Sakura using only the wind from your blade.',
      reward: 'The Mantle of the Unseen'
    }
  },
  {
    id: 'earth',
    name: 'Clan of Earth',
    japaneseName: '地の氏族',
    element: 'Earth',
    trait: 'Stability',
    color: 'from-stone-900/40 to-amber-900/40',
    description: 'Unshakable foundation and enduring strength.',
    trial: {
      title: 'The Trial of the Iron Mountain',
      challenge: 'Hold the Stance of the Stone for twelve hours while the mountain winds howl.',
      reward: 'The Sigil of Eternal Stability'
    }
  }
];

export const CULTURAL_MODULES: CulturalModule[] = [
  {
    id: 'armor',
    title: 'Armor Gallery',
    description: 'Explore the intricate craftsmanship of the O-yoroi and Do-maru.',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'katana',
    title: 'Katana Craftsmanship',
    description: 'The soul of the samurai. Understanding the forging process.',
    image: 'https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'castle',
    title: 'Castle Architecture',
    description: 'Strategic fortresses of the Sengoku period.',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'philosophy',
    title: 'Philosophy Scrolls',
    description: 'Wisdom from the Hagakure and The Book of Five Rings.',
    image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&q=80&w=800'
  }
];
