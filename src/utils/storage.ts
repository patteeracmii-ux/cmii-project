import { getSeedBills, getSeedTransactions } from '../data/catalog';
import {
  CustomerBill,
  FirebaseConfig,
  Lang,
  SavedQuotation,
  Transaction,
  UserProfile,
} from '../types';

export const STORAGE_KEYS = {
  transactions: 'sff_transactions_v1',
  bills: 'sff_customer_bills_v1',
  quotations: 'sff_quotations_v1',
  lang: 'sff_lang_v1',
  user: 'sff_current_user_v1',
  firebaseConfig: 'sff_firebase_config_v1',
};

export function safeGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function safeSet<T>(key: string, val: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadTransactions(): Transaction[] {
  const saved = safeGet<Transaction[] | null>(STORAGE_KEYS.transactions, null);
  if (saved && Array.isArray(saved) && saved.length > 0) return saved;
  const seed = getSeedTransactions();
  safeSet(STORAGE_KEYS.transactions, seed);
  return seed;
}

export function saveTransactions(list: Transaction[]): void {
  safeSet(STORAGE_KEYS.transactions, list);
}

export function loadBills(): CustomerBill[] {
  const saved = safeGet<CustomerBill[] | null>(STORAGE_KEYS.bills, null);
  if (saved && Array.isArray(saved) && saved.length > 0) return saved;
  const seed = getSeedBills();
  safeSet(STORAGE_KEYS.bills, seed);
  return seed;
}

export function saveBills(bills: CustomerBill[]): void {
  safeSet(STORAGE_KEYS.bills, bills);
}

export function loadQuotations(): SavedQuotation[] {
  const saved = safeGet<SavedQuotation[]>(STORAGE_KEYS.quotations, []);
  return Array.isArray(saved) ? saved : [];
}

export function saveQuotations(quotes: SavedQuotation[]): void {
  safeSet(STORAGE_KEYS.quotations, quotes);
}

export function loadLang(): Lang {
  const l = safeGet<string>(STORAGE_KEYS.lang, 'th');
  if (l === 'en' || l === 'my' || l === 'th') return l;
  return 'th';
}

export function saveLang(lang: Lang): void {
  safeSet(STORAGE_KEYS.lang, lang);
}

export function loadUser(): UserProfile {
  return safeGet<UserProfile>(STORAGE_KEYS.user, {
    name: 'นรินทร์ ยุรยาตร์สัมพันธ์',
    email: 'siamfeedandfood@gmail.com',
    mode: 'demo-gmail',
    projectId: 'cmii-project',
  });
}

export function saveUser(user: UserProfile): void {
  safeSet(STORAGE_KEYS.user, user);
}

export function loadFirebaseConfig(): FirebaseConfig {
  return safeGet<FirebaseConfig>(STORAGE_KEYS.firebaseConfig, {
    projectId: 'cmii-project',
    authDomain: 'cmii-project.firebaseapp.com',
    apiKey: '',
    appId: '',
  });
}

export function saveFirebaseConfig(cfg: FirebaseConfig): void {
  safeSet(STORAGE_KEYS.firebaseConfig, cfg);
}
