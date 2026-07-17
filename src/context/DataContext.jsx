import React, { createContext, useContext, useEffect, useState } from 'react';
import { LS, uid } from '../utils/storage.js';
import { emptyData } from '../data/defaults.js';
import { useAuth } from './AuthContext.jsx';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const { user } = useAuth();
  const storageKey = `ett_data_${user.username}`;
  const [data, setData] = useState(() => LS.get(storageKey, emptyData()));
  const [activeWallet, setActiveWallet] = useState(data.wallets[0]?.id || null);

  // Persist to LocalStorage on every change (requirement: keep data after page refresh)
  useEffect(() => {
    LS.set(storageKey, data);
  }, [data, storageKey]);

  const addTransaction = (tx) =>
    setData((d) => ({ ...d, transactions: [{ id: uid(), ...tx }, ...d.transactions] }));

  const updateTransaction = (id, patch) =>
    setData((d) => ({
      ...d,
      transactions: d.transactions.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    }));

  const deleteTransaction = (id) =>
    setData((d) => ({ ...d, transactions: d.transactions.filter((t) => t.id !== id) }));

  const addCategory = (cat) =>
    setData((d) => ({ ...d, categories: [...d.categories, { id: uid(), ...cat }] }));

  const deleteCategory = (id) =>
    setData((d) => ({ ...d, categories: d.categories.filter((c) => c.id !== id) }));

  const addWallet = (name, type) => {
    const w = { id: uid(), name, type };
    setData((d) => ({ ...d, wallets: [...d.wallets, w] }));
    setActiveWallet(w.id);
  };

  const deleteWallet = (id) =>
    setData((d) => {
      if (d.wallets.length <= 1) return d;
      const wallets = d.wallets.filter((w) => w.id !== id);
      if (activeWallet === id) setActiveWallet(wallets[0].id);
      return { ...d, wallets, transactions: d.transactions.filter((t) => t.walletId !== id) };
    });

  const transferBetweenWallets = (fromId, toId, amount, date) => {
    if (fromId === toId || !amount) return;
    setData((d) => ({
      ...d,
      transactions: [
        { id: uid(), walletId: fromId, type: 'expense', title: 'انتقال به کیف پول دیگر', amount, date, category: 'transfer' },
        { id: uid(), walletId: toId, type: 'income', title: 'انتقال از کیف پول دیگر', amount, date, category: 'transfer' },
        ...d.transactions,
      ],
    }));
  };

  const addReminder = (rem) =>
    setData((d) => ({ ...d, reminders: [...d.reminders, { id: uid(), ...rem }] }));

  const deleteReminder = (id) =>
    setData((d) => ({ ...d, reminders: d.reminders.filter((r) => r.id !== id) }));

  const importTransactions = (list) =>
    setData((d) => ({ ...d, transactions: [...list.map((t) => ({ id: uid(), ...t })), ...d.transactions] }));

  const value = {
    data,
    activeWallet,
    setActiveWallet,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    addCategory,
    deleteCategory,
    addWallet,
    deleteWallet,
    transferBetweenWallets,
    addReminder,
    deleteReminder,
    importTransactions,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export const useData = () => useContext(DataContext);
