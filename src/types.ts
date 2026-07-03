export interface Product {
  id: string;
  name: string;
  category: string; // 'watch-winder' | 'watch-safe' | 'watch-case' | 'jewelry-storage' | 'luggage' | 'gifts'
  price: number; // in USD
  originalPrice?: number;
  image: string;
  gallery: string[];
  description: string;
  capacity: number; // number of watch winders/slots
  woodType: string; // 'Ebony' | 'Macassar' | 'Carbon Fiber' | 'Leather'
  biometric: boolean; // has fingerprint access
  led: boolean; // has LED illumination
  silentMotor: boolean; // has silent motor
  specs: { label: string; value: string }[];
  warranty: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type ViewState = 'home' | 'listing' | 'detail' | 'tpd-finder' | 'showrooms' | 'circle' | 'private-vault' | 'compare' | 'wishlist';

export interface FilterState {
  category: string;
  capacity: string; // 'all' | '1-2' | '4-8' | '12+'
  woodType: string; // 'all' | 'Ebony' | 'Macassar' | 'Carbon Fiber' | 'Leather'
  biometric: boolean | null;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
