export interface Location {
  id: string;
  slug: string;
  name: string;
  province: string;
  category: "Nature" | "Historical" | "Cultural" | "Adventure";
  rating: number;
  image: string;
  heroImages: string[];
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  travelTips: string[];
  bestTimeToVisit: string;
  gallery: string[];
}

export const locations: Location[] = [
  {
    id: "1",
    slug: "band-e-amir",
    name: "Band-e-Amir National Park",
    province: "Bamiyan",
    category: "Nature",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    heroImages: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80",
      "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=1920&q=80",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80"
    ],
    shortDescription: "Six stunning turquoise lakes in the Hindu Kush mountains",
    fullDescription: "Band-e-Amir National Park features six deep blue lakes separated by natural travertine dams. Located at 3,000 meters elevation, these mineral-rich waters create an otherworldly blue color that contrasts dramatically with the surrounding red cliffs. Afghanistan's first national park offers breathtaking scenery and opportunities for hiking and photography.",
    highlights: [
      "Six turquoise lakes with natural dams",
      "Unique travertine mineral formations",
      "UNESCO World Heritage candidate",
      "Hiking and boating opportunities"
    ],
    travelTips: [
      "Best visited June to September",
      "Bring warm clothing for evening temperatures",
      "Hire local guides for the best experience",
      "Respect natural environment and local customs"
    ],
    bestTimeToVisit: "June - September",
    gallery: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&q=80",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
    ]
  },
  {
    id: "2",
    slug: "bamiyan-valley",
    name: "Bamiyan Valley",
    province: "Bamiyan",
    category: "Historical",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&q=80",
    heroImages: [
      "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=1920&q=80",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80"
    ],
    shortDescription: "Ancient Buddhist heritage site with dramatic cliff faces",
    fullDescription: "Bamiyan Valley is a UNESCO World Heritage Site known for its ancient Buddhist cave complexes carved into dramatic cliff faces. Though the giant Buddha statues were destroyed, the valley remains a site of immense historical significance with thousands of cave dwellings, ancient monasteries, and stunning mountain scenery.",
    highlights: [
      "UNESCO World Heritage Site",
      "Ancient Buddhist cave complexes",
      "Site of former giant Buddha statues",
      "Rich archaeological significance"
    ],
    travelTips: [
      "Visit cultural center for historical context",
      "Explore cave networks with a guide",
      "Respect archaeological sites",
      "Support local artisan communities"
    ],
    bestTimeToVisit: "May - October",
    gallery: [
      "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&q=80",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
      "https://images.unsplash.com/photo-1580837119756-563d608dd119?w=800&q=80"
    ]
  },
  {
    id: "3",
    slug: "panjshir-valley",
    name: "Panjshir Valley",
    province: "Panjshir",
    category: "Nature",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    heroImages: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80"
    ],
    shortDescription: "Lush green valley known as the Valley of Five Lions",
    fullDescription: "Panjshir Valley, meaning 'Five Lions,' is one of Afghanistan's most beautiful regions. The valley features lush greenery, fruit orchards, and the crystal-clear Panjshir River, all surrounded by towering Hindu Kush mountains. Traditional villages dot the landscape, offering authentic cultural experiences.",
    highlights: [
      "Stunning mountain landscapes",
      "Lush orchards and farmland",
      "Traditional Afghan villages",
      "Crystal-clear Panjshir River"
    ],
    travelTips: [
      "Spring and summer are ideal",
      "Try local fruits and nuts",
      "Experience village hospitality",
      "Hire guides for mountain trekking"
    ],
    bestTimeToVisit: "April - September",
    gallery: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
      "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&q=80"
    ]
  },
  {
    id: "4",
    slug: "herat-citadel",
    name: "Herat Citadel",
    province: "Herat",
    category: "Historical",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&q=80",
    heroImages: [
      "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=1920&q=80",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80"
    ],
    shortDescription: "Ancient fortress showcasing Persian-Afghan architecture",
    fullDescription: "The Herat Citadel, also known as Alexander's Citadel, has stood for over 2,500 years. This massive fortress features impressive mud-brick walls, towering bastions, and intricate Islamic architecture. Recently restored, it houses a museum and offers panoramic views of Herat city.",
    highlights: [
      "Over 2,500 years of history",
      "Persian-Islamic architecture",
      "Museum with historical artifacts",
      "Panoramic city views"
    ],
    travelTips: [
      "Allow 2-3 hours for tour",
      "Visit museum for historical context",
      "Best photos during golden hour",
      "Combine with mosque visits"
    ],
    bestTimeToVisit: "March - May, September - November",
    gallery: [
      "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&q=80",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
      "https://images.unsplash.com/photo-1580837119756-563d608dd119?w=800&q=80"
    ]
  },
  {
    id: "5",
    slug: "nuristan-valleys",
    name: "Nuristan Valleys",
    province: "Nuristan",
    category: "Adventure",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
    heroImages: [
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
    ],
    shortDescription: "Remote mountainous region with unique culture and pristine nature",
    fullDescription: "Nuristan, the 'Land of Light,' is one of Afghanistan's most remote regions. Featuring dramatic valleys, dense forests, and snow-capped peaks, it's home to the unique Nuristani culture with distinctive wooden architecture and ancient traditions. Perfect for adventure seekers.",
    highlights: [
      "Unique Nuristani culture",
      "Traditional wooden architecture",
      "Pristine mountain landscapes",
      "Dense alpine forests"
    ],
    travelTips: [
      "Requires permits and planning",
      "Best for experienced trekkers",
      "Respect local traditions",
      "Hire local guides for safety"
    ],
    bestTimeToVisit: "June - September",
    gallery: [
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&q=80"
    ]
  },
  {
    id: "6",
    slug: "blue-mosque-mazar",
    name: "Blue Mosque of Mazar-i-Sharif",
    province: "Balkh",
    category: "Cultural",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&q=80",
    heroImages: [
      "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=1920&q=80",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80"
    ],
    shortDescription: "Stunning Islamic architecture with blue-tiled domes and minarets",
    fullDescription: "The Blue Mosque of Mazar-i-Sharif is one of the most beautiful mosques in Afghanistan. Known for its stunning blue tiles, intricate Islamic calligraphy, and peaceful courtyards, it's a major pilgrimage site and architectural masterpiece that attracts visitors from around the world.",
    highlights: [
      "Magnificent blue-tiled architecture",
      "Sacred Islamic pilgrimage site",
      "Beautiful courtyards and gardens",
      "Intricate tile work and calligraphy"
    ],
    travelTips: [
      "Dress modestly and respectfully",
      "Remove shoes before entering",
      "Visit during non-prayer times",
      "Photography restrictions apply"
    ],
    bestTimeToVisit: "March - May, September - November",
    gallery: [
      "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&q=80",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
      "https://images.unsplash.com/photo-1580837119756-563d608dd119?w=800&q=80"
    ]
  },
  {
    id: "7",
    slug: "wakhan-corridor",
    name: "Wakhan Corridor",
    province: "Badakhshan",
    category: "Adventure",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    heroImages: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80"
    ],
    shortDescription: "Remote high-altitude valley bordering the Pamir Mountains",
    fullDescription: "The Wakhan Corridor is Afghanistan's most remote region, a narrow strip of land bordered by the towering Pamir and Hindu Kush mountains. This high-altitude valley offers spectacular scenery, encounters with Wakhi and Kyrgyz nomads, and some of the world's most challenging trekking routes.",
    highlights: [
      "Pamir Mountains scenery",
      "Wakhi and Kyrgyz nomadic culture",
      "High-altitude trekking",
      "Snow leopard territory"
    ],
    travelTips: [
      "Requires special permits",
      "Only for experienced adventurers",
      "Prepare for extreme altitude",
      "Limited infrastructure"
    ],
    bestTimeToVisit: "July - August",
    gallery: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
      "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&q=80"
    ]
  },
  {
    id: "8",
    slug: "jam-minaret",
    name: "Minaret of Jam",
    province: "Ghor",
    category: "Historical",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&q=80",
    heroImages: [
      "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=1920&q=80",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80"
    ],
    shortDescription: "12th-century architectural masterpiece in remote mountains",
    fullDescription: "The Minaret of Jam is a UNESCO World Heritage Site and one of the finest examples of Islamic architecture. Standing 65 meters tall in a remote river valley, this 12th-century minaret is adorned with intricate brickwork and Kufic inscriptions, representing the artistic and architectural achievements of the Ghurid dynasty.",
    highlights: [
      "UNESCO World Heritage Site",
      "65-meter tall minaret",
      "Intricate Islamic calligraphy",
      "12th-century Ghurid architecture"
    ],
    travelTips: [
      "Remote location requires planning",
      "4x4 vehicle recommended",
      "Combine with local guide",
      "Bring camping equipment"
    ],
    bestTimeToVisit: "May - September",
    gallery: [
      "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&q=80",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
      "https://images.unsplash.com/photo-1580837119756-563d608dd119?w=800&q=80"
    ]
  }
];

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find(location => location.slug === slug);
}

export function getAllLocationSlugs(): string[] {
  return locations.map(location => location.slug);
}

export function filterLocationsByCategory(category: string): Location[] {
  if (category === "All") return locations;
  return locations.filter(location => location.category === category);
}

export function searchLocations(query: string): Location[] {
  const lowerQuery = query.toLowerCase();
  return locations.filter(
    location =>
      location.name.toLowerCase().includes(lowerQuery) ||
      location.province.toLowerCase().includes(lowerQuery) ||
      location.shortDescription.toLowerCase().includes(lowerQuery)
  );
}