export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  // New detailed fields
  longDescription: string;
  dimensions: string;
  material: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'Đang xử lý' | 'Đang giao' | 'Hoàn thành';
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  avatar?: string;
  orders: Order[];
  cart: CartItem[];
}

export enum ViewState {
  HOME = 'HOME',
  PRODUCTS = 'PRODUCTS',
  CONTACT = 'CONTACT',
  DETAIL = 'DETAIL',
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER',
  FORGOT_PASS = 'FORGOT_PASS',
  PROFILE = 'PROFILE'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}