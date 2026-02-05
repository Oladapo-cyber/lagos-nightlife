export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'cocktails' | 'spirits' | 'wine' | 'food' | 'hookah';
  image?: string;
  popular?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  tableNumber: string;
  total: number;
  status: 'pending' | 'confirmed' | 'completed';
  paymentMethod: 'cash' | 'transfer';
  customerName?: string;
  notes?: string;
}

export type ViewState = 'landing' | 'menu' | 'qr-generator';
