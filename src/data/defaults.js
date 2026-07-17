import { uid } from '../utils/storage.js';

export const DEFAULT_CATEGORIES = [
  { id: 'food', name: 'غذا', type: 'expense', color: '#FB6F92' },
  { id: 'transport', name: 'حمل‌ونقل', type: 'expense', color: '#F2B705' },
  { id: 'bills', name: 'قبوض', type: 'expense', color: '#9691C4' },
  { id: 'fun', name: 'تفریح', type: 'expense', color: '#2DD4BF' },
  { id: 'other_e', name: 'سایر', type: 'expense', color: '#7C7A9C' },
  { id: 'salary', name: 'حقوق', type: 'income', color: '#34D399' },
  { id: 'other_i', name: 'سایر درآمد', type: 'income', color: '#60A5FA' },
];

export const DEFAULT_WALLET = () => ({ id: uid(), name: 'کیف پول نقدی', type: 'cash' });

export const emptyData = () => ({
  wallets: [DEFAULT_WALLET()],
  transactions: [],
  categories: DEFAULT_CATEGORIES,
  reminders: [],
});
