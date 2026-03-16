export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
  avatar?: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  image: string;
  rating?: number;
  reviews?: number;
  stock?: number;
  isSubscription?: boolean;
  subscriptionPeriod?: 'monthly' | 'yearly';
  features?: string[];
}

export type ProductCategory = 
  | 'enterprise'
  | 'ai-developer'
  | 'ecommerce'
  | 'digital-product'
  | 'saas';

export interface Order {
  id: string;
  userId: string;
  productId: string;
  status: 'pending' | 'success' | 'failed';
  paymentMethod: 'qris' | 'virtual-account' | 'e-wallet';
  createdAt: string;
  total: number;
}

export interface AILog {
  id: string;
  prompt: string;
  response: string;
  timestamp: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalUsers: number;
  totalProducts: number;
  revenueGrowth: number;
  ordersGrowth: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type UserRole = 'admin' | 'customer';

export type UserType = 'company' | 'ai-engineer' | 'shop-owner';
