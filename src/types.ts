export type Category = 'All' | 'Restaurant' | 'Apparel Shop' | 'Retail';

export type EventCategory = 'Concert' | 'Exhibition' | 'Food' | 'Education' | 'Job' | 'Tech' | 'Sports' | 'Art' | 'Workshop' | 'Community';

export interface Deal {
  id: string;
  title: string;
  storeName: string;
  category: Category;
  discount: string;
  location: string;
  expiryDays: number;
  isNew: boolean;
  isTop: boolean;
  image: string;
  description: string;
  validity: string;
  terms: string;
  rating: number;
  reviews: Review[];
}

export interface Review {
  id: string;
  username: string;
  rating: number;
  comment: string;
  date: string;
}

export interface AppEvent {
  id: string;
  title: string;
  category: EventCategory;
  location: string;
  date: string;
  image: string;
  description: string;
  isLive: boolean;
  interestCount: number;
}

export interface Location {
  id: string;
  name: string;
}
