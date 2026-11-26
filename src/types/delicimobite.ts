export type Language = 'fr' | 'en';

export type MenuCategoryId =
  | 'burgers'
  | 'pizza'
  | 'sandwiches'
  | 'salads'
  | 'mains'
  | 'desserts'
  | 'drinks';

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  image: string;
  prepMinutes: number;
  calories: number;
  defaultPriceMad: number;
  name: Record<Language, string>;
  description: Record<Language, string>;
  ingredients: Record<Language, string[]>;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  note?: string;
}

export type PhoneScreenId =
  | 'splash'
  | 'auth'
  | 'home'
  | 'menu'
  | 'categories'
  | 'details'
  | 'cart'
  | 'checkout'
  | 'tracking'
  | 'profile';

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  quote: Record<Language, string>;
}

export interface ContactPlaceholders {
  email: string;
  phone: string;
  whatsappNumber: string;
  address: string;
  instagram: string;
  facebook: string;
  tiktok: string;
}
