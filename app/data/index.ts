export interface Location {
  id: string;
  name: string;
  category: 'landmarks' | 'restaurants' | 'nightlife' | 'shopping';
  description: string;
  shortDescription: string;
  image: string;
  rating: number;
  reviewCount: number;
  priceRange?: '$' | '$$' | '$$$' | '$$$$';
  coordinates: {
    lat: number;
    lng: number;
  };
  address: string;
  openingHours?: string;
  contact?: string;
  highlights: string[];
}

export const sriLankanLocations: Location[] = [
  // Landmarks
  {
    id: '1',
    name: 'Sigiriya Rock Fortress',
    category: 'landmarks',
    description: 'An ancient rock fortress and palace ruins located in the central Matale District near the town of Dambulla. This archaeological site features the remains of King Kasapa\'s 5th-century palace built on a 200-meter high rock. The site is famous for its ancient frescoes and the Mirror Wall with ancient graffiti. It\'s considered one of the best-preserved examples of ancient urban planning.',
    shortDescription: 'Ancient rock fortress with stunning frescoes and panoramic views',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
    rating: 4.8,
    reviewCount: 12450,
    coordinates: { lat: 7.9568, lng: 80.7600 },
    address: 'Sigiriya, Matale District, Central Province',
    openingHours: '7:00 AM - 5:30 PM',
    contact: '+94 66 228 6729',
    highlights: ['UNESCO World Heritage Site', 'Ancient Frescoes', 'Mirror Wall', 'Palace Ruins']
  },
  {
    id: '2',
    name: 'Temple of the Sacred Tooth Relic',
    category: 'landmarks',
    description: 'The Temple of the Sacred Tooth Relic or Sri Dalada Maligawa is a Buddhist temple in Kandy, Sri Lanka. It houses the relic of the tooth of the Buddha. Since ancient times, the relic has played an important role in local politics because it is believed that whoever holds the relic holds the governance of the country.',
    shortDescription: 'Sacred Buddhist temple housing Buddha\'s tooth relic in Kandy',
    image: 'https://images.unsplash.com/photo-1571841849072-1c19c2b9e5a0?w=800&h=600&fit=crop',
    rating: 4.7,
    reviewCount: 8932,
    coordinates: { lat: 7.2936, lng: 80.6412 },
    address: 'Kandy 20000, Central Province',
    openingHours: '5:30 AM - 8:00 PM',
    contact: '+94 81 222 3456',
    highlights: ['Buddha\'s Tooth Relic', 'Daily Puja Ceremonies', 'Traditional Architecture', 'Royal History']
  },
  {
    id: '3',
    name: 'Galle Dutch Fort',
    category: 'landmarks',
    description: 'Galle Fort is a fortification first built by the Portuguese on the Southwestern coast of Sri Lanka, then extensively fortified by the Dutch during the 17th century from 1649 onwards. It is a historical, archaeological and architectural heritage monument, which even after more than 432 years maintains a polished appearance.',
    shortDescription: 'Historic Dutch colonial fort with cobblestone streets and ocean views',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&h=600&fit=crop',
    rating: 4.6,
    reviewCount: 7821,
    coordinates: { lat: 6.0218, lng: 80.2168 },
    address: 'Galle Fort, Galle, Southern Province',
    openingHours: '24 hours',
    highlights: ['UNESCO World Heritage Site', 'Colonial Architecture', 'Lighthouse', 'Art Galleries']
  },

  // Restaurants
  {
    id: '4',
    name: 'Ministry of Crab',
    category: 'restaurants',
    description: 'World-renowned restaurant specializing in Sri Lankan mud crabs and seafood. Located in a beautifully restored Dutch colonial building in Colombo Fort, this award-winning restaurant offers innovative preparations of local seafood with traditional Sri Lankan flavors.',
    shortDescription: 'Award-winning restaurant famous for Sri Lankan mud crabs',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=600&fit=crop',
    rating: 4.9,
    reviewCount: 3421,
    priceRange: '$$$$',
    coordinates: { lat: 6.9342, lng: 79.8454 },
    address: '2nd Floor, Old Dutch Hospital, Colombo 01',
    openingHours: '12:00 PM - 2:30 PM, 6:30 PM - 11:00 PM',
    contact: '+94 11 234 2722',
    highlights: ['World Famous Crabs', 'Colonial Architecture', 'Award Winning', 'Waterfront Dining']
  },
  {
    id: '5',
    name: 'Upali\'s by Nawaloka',
    category: 'restaurants',
    description: 'One of Colombo\'s most beloved restaurants serving authentic Sri Lankan cuisine for over three decades. Known for their traditional curries, hoppers, and extensive rice and curry spreads in a warm, family-friendly atmosphere.',
    shortDescription: 'Authentic Sri Lankan cuisine in a traditional family restaurant',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=600&fit=crop',
    rating: 4.4,
    reviewCount: 2156,
    priceRange: '$$',
    coordinates: { lat: 6.9147, lng: 79.8658 },
    address: '32 Chatham Street, Colombo 01',
    openingHours: '11:00 AM - 11:00 PM',
    contact: '+94 11 244 7435',
    highlights: ['Traditional Sri Lankan', 'Family Recipes', 'Rice & Curry', 'Hoppers']
  },

  // Nightlife
  {
    id: '6',
    name: 'Cloud Red',
    category: 'nightlife',
    description: 'Colombo\'s premier rooftop bar and lounge offering panoramic city views, craft cocktails, and vibrant nightlife. Located on the 24th floor, it features both indoor and outdoor seating with a sophisticated atmosphere perfect for evening entertainment.',
    shortDescription: 'Rooftop bar with stunning city views and craft cocktails',
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&h=600&fit=crop',
    rating: 4.5,
    reviewCount: 1892,
    priceRange: '$$$',
    coordinates: { lat: 6.9271, lng: 79.8612 },
    address: '24th Floor, World Trade Center, Colombo 01',
    openingHours: '5:00 PM - 2:00 AM',
    contact: '+94 11 244 0000',
    highlights: ['Panoramic Views', 'Craft Cocktails', 'Live DJ', 'Rooftop Experience']
  },

  // Shopping
  {
    id: '7',
    name: 'Pettah Market',
    category: 'shopping',
    description: 'Colombo\'s bustling traditional bazaar district offering everything from spices and textiles to electronics and jewelry. This historic market area provides an authentic local shopping experience with narrow streets filled with vendors and traditional shops.',
    shortDescription: 'Traditional bazaar with spices, textiles, and local goods',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
    rating: 4.2,
    reviewCount: 5632,
    priceRange: '$',
    coordinates: { lat: 6.9395, lng: 79.8533 },
    address: 'Pettah, Colombo 11',
    openingHours: '9:00 AM - 8:00 PM',
    highlights: ['Traditional Market', 'Local Spices', 'Authentic Shopping', 'Cultural Experience']
  },
  {
    id: '8',
    name: 'Odel',
    category: 'shopping',
    description: 'Sri Lanka\'s premier fashion and lifestyle department store offering local and international brands, home decor, and unique Sri Lankan products. Known for supporting local designers and artisans while providing a modern shopping experience.',
    shortDescription: 'Premier department store with fashion and local designer goods',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
    rating: 4.3,
    reviewCount: 2341,
    priceRange: '$$',
    coordinates: { lat: 6.9147, lng: 79.8531 },
    address: '5 Alexandra Place, Colombo 07',
    openingHours: '10:00 AM - 10:00 PM',
    contact: '+94 11 268 1151',
    highlights: ['Local Designers', 'Fashion & Lifestyle', 'Sri Lankan Products', 'Modern Shopping']
  }
];

export const categories = [
  { id: 'landmarks', name: 'Landmarks', icon: '🏛️', color: 'primary' },
  { id: 'restaurants', name: 'Restaurants', icon: '🍽️', color: 'accent' },
  { id: 'nightlife', name: 'Nightlife', icon: '🌙', color: 'ocean' },
  { id: 'shopping', name: 'Shopping', icon: '🛍️', color: 'gold' }
] as const;