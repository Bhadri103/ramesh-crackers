// src/types/product.ts

export interface Category {
  _id: string; // MongoDB ID
  name: string;
  slug: string; // From backend populate
  isActive: boolean;
  globalDiscount: number;
  sortOrder: number;
  image?: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  _id: string; // MongoDB ID
  name: string;
  description: string;
  category: Category; // Now an object matching the Category interface
  price: number; // Original price from backend
  discount: number; // Discount percentage (0-100) from backend
  content?: string;
  features: string[];
  image?: string; 
  stock: number;
  lowStockThreshold: number;
  isActive: boolean;
  isFeatured: boolean;
  rating: number;
  reviews: number;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  
  // Frontend derived properties (optional, can be calculated where needed)
  actualPrice: number; // This will be the 'price' from backend
  discountedPrice: number; // Calculated: price * (1 - discount/100)
}