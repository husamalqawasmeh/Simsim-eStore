export type CategoryId = 'all' | 'smartphones' | 'laptops' | 'audio' | 'gaming' | 'cameras' | 'wearables' | 'smart-home';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: CategoryId;
  priceAED: number;
  originalPriceAED?: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  tag?: 'Bestseller' | 'Hot Deal' | 'New' | 'Exclusive' | 'Dubai Express';
  stock: number;
  specs: { [key: string]: string };
  shortSpec?: string;
  isSale?: boolean;
  description: string;
  features: string[];
  isExpressDubaiDelivery: boolean;
  warranty: string;
  colors?: { name: string; hex: string }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface FlashDeal {
  id: string;
  product: Product;
  discountPercentage: number;
  soldCount: number;
  totalStock: number;
  endsAt: string; // ISO date or target time string
}

export interface StoreBranch {
  id: string;
  name: string;
  location: string;
  area: string;
  address: string;
  timing: string;
  phone: string;
  isExpressPickupAvailable: boolean;
}
