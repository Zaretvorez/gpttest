export type ID = string;

export interface UserProfile {
  id: ID;
  name: string;
  email: string;
  login: string;
  phone: string;
}

export interface Product {
  id: ID;
  title: string;
  description: string;
  price: number;
  category: string;
  available: boolean;
}

export interface CartItem {
  productId: ID;
  quantity: number;
}
