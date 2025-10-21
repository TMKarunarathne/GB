
export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CustomerDetails {
  name: string;
  email: string;
  address: string;
}

export enum OrderStatus {
  Pending = 'Pending',
  Shipped = 'Shipped',
  Delivered = 'Delivered',
  Cancelled = 'Cancelled',
}

export interface Order {
  id: string;
  items: CartItem[];
  customer: CustomerDetails;
  total: number;
  date: string;
  status: OrderStatus;
}

export type View = 'store' | 'cart' | 'checkout' | 'confirmation' | 'admin' | 'track';

export interface AppState {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  currentView: View;
  lastOrder: Order | null;
}

export type AppAction =
  | { type: 'ADD_TO_CART'; payload: Product }
  | { type: 'REMOVE_FROM_CART'; payload: { id: number } }
  | { type: 'UPDATE_QUANTITY'; payload: { id: number; quantity: number } }
  | { type: 'PLACE_ORDER'; payload: { customer: CustomerDetails } }
  | { type: 'SET_VIEW'; payload: View }
  | { type: 'ADD_PRODUCT'; payload: Omit<Product, 'id'> }
  | { type: 'UPDATE_ORDER_STATUS'; payload: { orderId: string; status: OrderStatus } };
