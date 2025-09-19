export interface MenuItem {
  id: string;
  name: string;
  price?: number;
  category: 'drinks' | 'food' | 'snacks';
  image?: string;
  description?: string;
  variants?: MenuVariant[];
}

export interface MenuVariant {
  id: string;
  name: string;
  price: number;
  description?: string;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  category: 'drinks' | 'food' | 'snacks';
  description?: string;
  variantId?: string;
  variantName?: string;
  quantity: number;
}

export interface Order {
  id: string;
  tableNumber: number;
  items: OrderItem[];
  total: number;
  status: 'draft' | 'confirmed' | 'cooking' | 'ready' | 'completed';
  createdAt: Date;
  confirmedAt?: Date;
}

export interface TableOrder {
  tableNumber: number;
  items: OrderItem[];
  lastUpdated: Date;
  status: 'draft' | 'confirmed' | 'cooking' | 'ready' | 'completed';
}

export type TabType = 'tables' | 'menu';

export interface Staff {
  id: string;
  name: string;
  role: 'admin' | 'cashier' | 'waiter';
  phone: string;
  email: string;
  salary: number;
  startDate: Date;
  isActive: boolean;
}

export interface SalesReport {
  date: string;
  totalOrders: number;
  totalRevenue: number;
  topItems: {
    itemName: string;
    quantity: number;
    revenue: number;
  }[];
  hourlyData: {
    hour: number;
    orders: number;
    revenue: number;
  }[];
}

export interface Table {
  id: string;
  number: number;
  capacity: number;
  location: string;
  isActive: boolean;
  description?: string;
  createdAt: Date;
}

export type AdminTabType = 'dashboard' | 'products' | 'kitchen' | 'reports' | 'staff' | 'tables' | 'settings';