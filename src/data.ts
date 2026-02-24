import { Deal, AppEvent, Location, Category, EventCategory } from './types';

export const DHAKA_LOCATIONS: Location[] = Array.from({ length: 50 }, (_, i) => ({
  id: `loc-${i}`,
  name: [
    'Gulshan', 'Banani', 'Dhanmondi', 'Uttara', 'Mirpur', 'Bashundhara', 'Mohammadpur', 'Badda', 'Tejgaon', 'Farmgate',
    'Shahbagh', 'Paltan', 'Motijheel', 'Wari', 'Lalbagh', 'Azimpur', 'Hazaribagh', 'Khilgaon', 'Rampura', 'Malibagh',
    'Moghbazar', 'Eskaton', 'Bailey Road', 'Shantinagar', 'Kakrail', 'Segunbagicha', 'Bijoy Sarani', 'Agargaon', 'Shewrapara', 'Kazipara',
    'Pallabi', 'Cantonment', 'Nikunja', 'Khilkhet', 'Baridhara', 'Aftabnagar', 'Banasree', 'Basabo', 'Mugdapara', 'Jatrabari',
    'Demra', 'Savar', 'Ashulia', 'Gazipur', 'Narayanganj', 'Keraniganj', 'Purbachal', 'Bosila', 'Kamrangirchar', 'Dohar'
  ][i] || `Area ${i + 1}`
}));

const generateDeals = (category: Category, count: number): Deal[] => {
  return Array.from({ length: count }, (_, i) => {
    // Logic for New, Expiring, and Top deals
    const isNew = i < 10; // First 10 are new
    const expiryDays = i >= 10 && i < 20 ? Math.floor(Math.random() * 2) + 1 : Math.floor(Math.random() * 10) + 4; // Next 10 are expiring soon
    const rating = i >= 20 && i < 30 ? 4.8 + (Math.random() * 0.2) : 4 + (Math.random() * 0.8); // Next 10 are top rated
    const isTop = rating > 4.8;
    
    let storeName = '';
    let image = '';
    
    if (category === 'Restaurant') {
      const names = ['Burger King', 'Star Kabab', 'Chillox', 'Takeout', 'Sultan\'s Dine', 'KFC', 'Pizza Hut', 'Madchef', 'Nando\'s', 'Gloria Jean\'s'];
      const foodTypes = ['gourmet-burger', 'traditional-kebab', 'crispy-chicken', 'premium-steak', 'authentic-biryani', 'fried-chicken-bucket', 'pepperoni-pizza', 'artisan-pasta', 'grilled-chicken', 'specialty-coffee'];
      storeName = names[i % names.length];
      const seed = foodTypes[i % foodTypes.length];
      image = `https://picsum.photos/seed/${seed}-${i}/1200/800`;
    } else if (category === 'Apparel Shop') {
      const names = ['Aarong', 'Gentle Park', 'Yellow', 'Richman', 'Cats Eye', 'Ecstasy', 'Sailor', 'Apex', 'Bata', 'Lotto'];
      const fashionTypes = ['ethnic-wear', 'modern-suit', 'summer-dress', 'mens-fashion', 'casual-wear', 'boutique-clothing', 'designer-outfit', 'leather-shoes', 'sneakers', 'sports-apparel'];
      storeName = names[i % names.length];
      const seed = fashionTypes[i % fashionTypes.length];
      image = `https://picsum.photos/seed/${seed}-${i}/1200/800`;
    } else if (category === 'Retail') {
      const names = ['Shwapno', 'Agora', 'Meena Bazar', 'Unimart', 'Daily Shopping', 'Prince Bazar', 'Lazz Pharma', 'Best Buy', 'Vision', 'Walton'];
      const retailTypes = ['supermarket-aisle', 'fresh-produce', 'grocery-store', 'electronics-display', 'pharmacy-interior', 'department-store', 'home-appliances', 'gadgets', 'modern-retail', 'shopping-mall'];
      storeName = names[i % names.length];
      const seed = retailTypes[i % retailTypes.length];
      image = `https://picsum.photos/seed/${seed}-${i}/1200/800`;
    }

    return {
      id: `${category.toLowerCase()}-${i}`,
      title: `${Math.floor(Math.random() * 50) + 10}% Off ${category} Items`,
      storeName,
      category,
      discount: `${Math.floor(Math.random() * 50) + 10}% OFF`,
      location: DHAKA_LOCATIONS[Math.floor(Math.random() * DHAKA_LOCATIONS.length)].name,
      expiryDays,
      isNew,
      isTop,
      image,
      description: `Get amazing discounts on all ${category.toLowerCase()} items at ${storeName}. Limited time offer!`,
      validity: 'Feb 20, 2026 - Mar 10, 2026',
      terms: 'While stocks last. Cannot be combined with other offers.',
      rating: 4 + Math.random(),
      reviews: [
        { id: 'r1', username: 'Fatima', rating: 5, comment: 'Great deal!', date: '2026-02-23' }
      ]
    };
  });
};

export const MOCK_DEALS: Deal[] = [
  ...generateDeals('Restaurant', 50),
  ...generateDeals('Apparel Shop', 50),
  ...generateDeals('Retail', 50)
];

const eventCategories: EventCategory[] = ['Concert', 'Exhibition', 'Food', 'Education', 'Job', 'Tech', 'Sports', 'Art', 'Workshop', 'Community'];

export const MOCK_EVENTS: AppEvent[] = eventCategories.flatMap((cat, catIdx) => 
  Array.from({ length: 10 }, (_, i) => ({
    id: `event-${catIdx}-${i}`,
    title: `${cat} Event ${i + 1}`,
    category: cat,
    location: DHAKA_LOCATIONS[Math.floor(Math.random() * DHAKA_LOCATIONS.length)].name,
    date: 'Mar 5, 2026',
    image: `https://picsum.photos/seed/event-${catIdx}-${i}/800/600`,
    description: `Join us for the most exciting ${cat.toLowerCase()} event in Dhaka!`,
    isLive: Math.random() > 0.7,
    interestCount: Math.floor(Math.random() * 500) + 50
  }))
);
