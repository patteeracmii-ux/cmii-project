export type Lang = 'th' | 'en' | 'my';

export type PageView = 'dashboard' | 'order' | 'quotation' | 'signin';

export type TxType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string; // YYYY-MM-DD
  type: TxType;
  category: string;
  amount: number;
  note: string;
}

export interface ProductMenuItem {
  id: string;
  categoryKey: string; // 'all' or exact category string
  label: string;
  mobileLabel: string;
  priceRange: string;
  mobilePriceRange: string;
  subtitle: string;
  img: string;
  alt: string;
}

export interface Product {
  id: string;
  name: string;
  pack: string;
  price: number;
  unit: string;
  img: string;
  cat: string;
}

export interface CustomerBill {
  id: string;
  customer: string;
  date: string;
  items: string[];
  totalKg: number;
  discountPct: number;
  netTotal: number;
  paid: boolean;
}

export interface QuoteItem {
  id: string;
  name: string;
  pack: string;
  price: number;
  checked: boolean;
  qty: number;
}

export interface SavedQuotation {
  id: string;
  customer: string;
  phone: string;
  date: string;
  items: QuoteItem[];
  totalKg: number;
  discountPct: number;
  netTotal: number;
}

export interface UserProfile {
  uid?: string;
  name: string;
  email: string;
  mode: 'demo-gmail' | 'firebase-gmail' | 'local';
  projectId: string;
}

export interface FirebaseConfig {
  projectId: string;
  authDomain?: string;
  apiKey: string;
  appId: string;
}
