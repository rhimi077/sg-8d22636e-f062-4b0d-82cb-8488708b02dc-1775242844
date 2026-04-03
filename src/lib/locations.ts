export interface Location {
  id: string;
  slug: string;
  title: string;
  province: string;
  shortDescription: string;
  fullDescription: string;
  heroImage: string;
  gallery: string[];
  highlights: string[];
  travelTips: string[];
  bestTimeToVisit: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export const locations: Location[] = [
  {
    id: "1",
    slug: "band-e-amir",
    title: "Band-e-Amir National Park",
    province: "Bamiyan",
    shortDescription: "Afghanistan's first national park featuring stunning blue lakes surrounded by dramatic cliffs.",
    fullDescription: "Band-e-Amir National Park is a series of six deep blue lakes separated by natural dams made of travertine, a mineral deposit. The lakes are renowned for their intense blue color, created by the high mineral content of the water. Located in the Hindu Kush mountains at an elevation of approximately 3,000 meters, Band-e-Amir offers breathtaking scenery and is a popular destination for both local and international tourists. The park was designated as Afghanistan's first national park in 2009.",
    heroImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&q=80",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
    ],
    highlights: [
      "Six stunning turquoise lakes",
      "Natural travertine dams",
      "Hiking and boating opportunities",
      "UNESCO World Heritage Site candidate"
    ],
    travelTips: [
      "Best visited during summer months (June-September)",
      "Bring warm clothing as temperatures can drop",
      "Hire local guides for the best experience",
      "Respect the natural environment and local customs"
    ],
    bestTimeToVisit: "June to September",
    coordinates: { lat: 34.8478, lng: 67.2147 }
  },
  {
    id: "2",
    slug: "bamiyan-valley",
    title: "Bamiyan Valley",
    province: "Bamiyan",
    shortDescription: "Historic valley home to ancient Buddha statues and stunning mountain landscapes.",
    fullDescription: "Bamiyan Valley is a historic and cultural treasure located in central Afghanistan. The valley was once home to two giant Buddha statues that stood for over 1,500 years before their destruction in 2001. Despite this loss, Bamiyan remains a site of immense historical and cultural significance. The valley features dramatic cliff faces with numerous cave complexes, ancient monasteries, and stunning mountain scenery. The area has been designated a UNESCO World Heritage Site and continues to attract visitors interested in Afghanistan's rich Buddhist heritage and natural beauty.",
    heroImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&q=80",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80"
    ],
    highlights: [
      "UNESCO World Heritage Site",
      "Ancient cave complexes",
      "Site of the former Buddha statues",
      "Rich Buddhist heritage"
    ],
    travelTips: [
      "Visit the cultural center to learn about the valley's history",
      "Explore the cave networks with a guide",
      "Respect the archaeological sites",
      "Support local artisans and businesses"
    ],
    bestTimeToVisit: "May to October",
    coordinates: { lat: 34.8167, lng: 67.8167 }
  },
  {
    id: "3",
    slug: "panjshir-valley",
    title: "Panjshir Valley",
    province: "Panjshir",
    shortDescription: "Lush green valley known as the 'Valley of Five Lions' with spectacular mountain scenery.",
    fullDescription: "Panjshir Valley, meaning 'Five Lions' in Persian, is one of Afghanistan's most beautiful and strategic valleys. Located northeast of Kabul, the valley is carved by the Panjshir River and surrounded by towering Hindu Kush mountains. Known for its lush greenery, fruit orchards, and clear streams, Panjshir offers a stark contrast to much of Afghanistan's arid landscape. The valley is also historically significant and has never been successfully conquered by foreign forces. Today, it attracts visitors with its natural beauty, traditional villages, and warm hospitality.",
    heroImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
      "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&q=80"
    ],
    highlights: [
      "Stunning mountain landscapes",
      "Lush green valleys and orchards",
      "Traditional Afghan villages",
      "Crystal-clear Panjshir River"
    ],
    travelTips: [
      "Best time to visit is spring and summer",
      "Try local fruits and nuts from the orchards",
      "Visit traditional villages to experience local culture",
      "Hire local guides for mountain trekking"
    ],
    bestTimeToVisit: "April to September",
    coordinates: { lat: 35.3333, lng: 69.8333 }
  },
  {
    id: "4",
    slug: "herat-citadel",
    title: "Herat Citadel",
    province: "Herat",
    shortDescription: "Ancient fortress and cultural landmark showcasing centuries of Persian-Afghan architecture.",
    fullDescription: "The Herat Citadel, also known as the Citadel of Alexander, is a massive fortress complex that has stood for over 2,500 years. Located in the heart of Herat city, this architectural marvel has witnessed the rise and fall of numerous empires, from Alexander the Great to the Timurids. The citadel features impressive mud-brick walls, towering bastions, and intricate Islamic architecture. Recently restored, it now houses a museum showcasing Herat's rich history and serves as a cultural center. The citadel offers panoramic views of the city and surrounding landscape, making it a must-visit destination for history enthusiasts.",
    heroImage: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=1920&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&q=80",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
      "https://images.unsplash.com/photo-1580837119756-563d608dd119?w=800&q=80"
    ],
    highlights: [
      "Over 2,500 years of history",
      "Stunning Persian-Islamic architecture",
      "Museum with historical artifacts",
      "Panoramic city views"
    ],
    travelTips: [
      "Allow 2-3 hours for a complete tour",
      "Visit the museum to understand the citadel's history",
      "Best photographed during golden hour",
      "Combine with visits to Herat's mosques and bazaars"
    ],
    bestTimeToVisit: "March to May, September to November",
    coordinates: { lat: 34.3482, lng: 62.2003 }
  },
  {
    id: "5",
    slug: "nuristan-valleys",
    title: "Nuristan Valleys",
    province: "Nuristan",
    shortDescription: "Remote mountainous region with unique culture and pristine natural beauty.",
    fullDescription: "Nuristan, meaning 'Land of Light,' is one of Afghanistan's most remote and culturally unique regions. Nestled in the Hindu Kush mountains, Nuristan features dramatic valleys, dense forests, and snow-capped peaks. The region is home to the Nuristani people, who have their own distinct language, customs, and architecture. Traditional wooden houses with intricate carvings dot the mountainsides, and ancient traditions remain strong. Nuristan offers unparalleled opportunities for adventure tourism, including trekking, mountaineering, and cultural immersion. The region's isolation has preserved its natural beauty and cultural heritage, making it a fascinating destination for intrepid travelers.",
    heroImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
      "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&q=80"
    ],
    highlights: [
      "Unique Nuristani culture",
      "Traditional wooden architecture",
      "Pristine mountain landscapes",
      "Dense alpine forests"
    ],
    travelTips: [
      "Requires careful planning and permits",
      "Best for experienced trekkers",
      "Respect local customs and traditions",
      "Hire local guides for safety and cultural insight"
    ],
    bestTimeToVisit: "June to September",
    coordinates: { lat: 35.3265, lng: 70.9072 }
  },
  {
    id: "6",
    slug: "kandahar-friday-mosque",
    title: "Friday Mosque of Kandahar",
    province: "Kandahar",
    shortDescription: "Sacred Islamic site believed to house the cloak of Prophet Muhammad.",
    fullDescription: "The Friday Mosque of Kandahar, also known as the Shrine of the Cloak, is one of Islam's most sacred sites. According to tradition, the mosque houses the cloak (Kherqa) of Prophet Muhammad, brought to Kandahar in the 18th century by Ahmad Shah Durrani, the founder of modern Afghanistan. The mosque features beautiful Islamic architecture with blue-tiled domes, ornate minarets, and spacious courtyards. It serves as both a place of worship and a symbol of Kandahar's religious and historical significance. The site attracts thousands of pilgrims annually, especially during religious festivals. The mosque complex includes gardens, fountains, and prayer halls, creating a peaceful sanctuary in the heart of the city.",
    heroImage: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=1920&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&q=80",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
      "https://images.unsplash.com/photo-1580837119756-563d608dd119?w=800&q=80"
    ],
    highlights: [
      "Houses the cloak of Prophet Muhammad",
      "Beautiful Islamic architecture",
      "Historical significance",
      "Peaceful courtyards and gardens"
    ],
    travelTips: [
      "Dress modestly and respectfully",
      "Remove shoes before entering",
      "Visit during non-prayer times for better access",
      "Photography may be restricted in certain areas"
    ],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 31.6089, lng: 65.6954 }
  }
];

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find(location => location.slug === slug);
}

export function getAllLocationSlugs(): string[] {
  return locations.map(location => location.slug);
}